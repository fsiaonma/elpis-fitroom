import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildAgentMesh } from './agentMesh.js';
import { buildFurnitureMesh } from './furnitureBuilder.js';
import { clamp, CM, easeOutBack, easeOutCubic, lerp } from './math.js';
import { buildRoomMesh } from './roomBuilder.js';
import { getLiveClearanceSegments } from './spatial-client.js';

export class RoomEngine {
  constructor(container, callbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.catalogMap = {};
    this.furnitureGroup = new THREE.Group();
    this.overlayGroup = new THREE.Group();
    this.dragLineGroup = new THREE.Group();
    this.pathGroup = new THREE.Group();
    this.puffGroup = new THREE.Group();
    this.instances = new Map();
    this.puffs = [];
    this.roomRoot = null;
    this.currentRoom = null;
    this.currentItems = [];
    this.currentReport = null;
    this.currentMode = 'standard';
    this.selectedUid = null;
    this.eveningFactor = 0;
    this.frustumSize = 8.8;
    this.targetYawDelta = 0;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.draggingUid = null;
    this.dragOffset = new THREE.Vector3();
    this.pointerDownPos = { x: 0, y: 0 };
    this.didDrag = false;

    this.routinePlan = null;
    this.agentActive = false;
    this.agentPaused = false;
    this.agentCompleted = false;
    this.agentDistCm = 0;
    this.agentCumDist = [];
    this.agentWalkPhase = 0;
    this.agentAlertHoldUntil = 0;
    this.agentAlertText = null;

    this.lastTimeMs = performance.now();
    this.lastOverlayEmitMs = 0;
    this.disposed = false;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const aspect = width / height;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(
      (-this.frustumSize * aspect) / 2, (this.frustumSize * aspect) / 2,
      this.frustumSize / 2, -this.frustumSize / 2, -40, 80,
    );
    this.camera.position.set(11, 10.5, 11);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.screenSpacePanning = true;
    this.controls.minZoom = 0.55;
    this.controls.maxZoom = 2.4;
    this.controls.minPolarAngle = 0.42;
    this.controls.maxPolarAngle = 1.18;

    this.hemiLight = new THREE.HemisphereLight('#FFF9F0', '#EFE1CF', 1.05);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#FFF1D9', 2.35);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 36;
    const sc = 6.8;
    Object.assign(this.sunLight.shadow.camera, { left: -sc, right: sc, top: sc, bottom: -sc });
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.fillLight = new THREE.DirectionalLight('#FFF7EE', 0.55);
    this.fillLight.position.set(8, 9, 10);
    this.scene.add(this.fillLight);

    this.interiorLight = new THREE.PointLight('#FFC978', 0, 9, 1.4);
    this.interiorLight.position.set(3, 2.2, 2.5);
    this.scene.add(this.interiorLight);

    this.scene.add(this.furnitureGroup, this.overlayGroup, this.dragLineGroup, this.pathGroup, this.puffGroup);
    this.agent = buildAgentMesh();
    this.scene.add(this.agent.group);

    this.onDown = this.handlePointerDown.bind(this);
    this.onMove = this.handlePointerMove.bind(this);
    this.onUp = this.handlePointerUp.bind(this);
    this.renderer.domElement.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);
    this.animate = this.animate.bind(this);
    this.rafId = requestAnimationFrame(this.animate);
  }

  setCatalogMap(map) { this.catalogMap = map; }

  setRoom(room, resetCamera = true) {
    this.currentRoom = room;
    if (this.roomRoot) {
      this.scene.remove(this.roomRoot.group);
      this.disposeObject(this.roomRoot.group);
    }
    this.roomRoot = buildRoomMesh(room);
    this.scene.add(this.roomRoot.group);
    this.interiorLight.position.set(this.roomRoot.centerX, 2.2, this.roomRoot.centerZ);
    this.sunLight.target.position.set(this.roomRoot.centerX, 0, this.roomRoot.centerZ);
    this.sunLight.target.updateMatrixWorld();
    if (resetCamera) this.resetCamera();
  }

  resetCamera() {
    if (!this.roomRoot) return;
    const { centerX, centerZ, span } = this.roomRoot;
    this.frustumSize = clamp(span * 1.56, 8.2, 11.4);
    this.handleResize();
    this.controls.target.set(centerX + 0.95, 0.45, centerZ - 0.15);
    this.camera.position.set(centerX + 9.8, 9.0, centerZ + 9.8);
    this.camera.zoom = 1;
    this.camera.updateProjectionMatrix();
    this.controls.update();
  }

  rotateBy90() { this.targetYawDelta += Math.PI / 2; }

  setSun(sun) {
    this.eveningFactor = sun.eveningFactor;
    const cx = this.roomRoot?.centerX ?? 3;
    const cz = this.roomRoot?.centerZ ?? 2.6;
    this.sunLight.position.set(cx + sun.dirX * 16, sun.dirY * 16, cz + sun.dirZ * 16);
    this.sunLight.color.set(sun.lightColor);
    this.sunLight.intensity = sun.lightIntensity;
    this.hemiLight.color.set(sun.skyColor);
    this.hemiLight.groundColor.set(sun.groundColor);
    this.hemiLight.intensity = sun.ambientIntensity;
    this.interiorLight.intensity = sun.eveningFactor * 3.8;
    for (const inst of this.instances.values()) {
      for (const em of inst.built.emissiveMaterials) em.mat.emissiveIntensity = lerp(0.18, em.maxIntensity, sun.eveningFactor);
    }
  }

  clearFurniture() {
    for (const inst of this.instances.values()) {
      this.furnitureGroup.remove(inst.built.group);
      this.disposeObject(inst.built.group);
    }
    this.instances.clear();
    this.currentItems = [];
  }

  syncFurniture(items, animateDrop) {
    this.currentItems = items;
    const now = performance.now();
    const incoming = new Set(items.map((i) => i.uid));
    for (const [uid, inst] of this.instances.entries()) {
      if (!incoming.has(uid)) {
        this.furnitureGroup.remove(inst.built.group);
        this.disposeObject(inst.built.group);
        this.instances.delete(uid);
      }
    }
    const orderIndex = new Map([...items].sort((a, b) => a.x + a.z - (b.x + b.z)).map((it, idx) => [it.uid, idx]));
    for (const item of items) {
      let inst = this.instances.get(item.uid);
      const isNew = !inst || inst.catalogId !== item.catalogId;
      if (isNew) {
        if (inst) { this.furnitureGroup.remove(inst.built.group); this.disposeObject(inst.built.group); }
        const cat = this.catalogMap[item.catalogId];
        if (!cat) continue;
        const built = buildFurnitureMesh(cat);
        built.group.traverse((c) => { c.userData.uid = item.uid; });
        for (const em of built.emissiveMaterials) em.mat.emissiveIntensity = lerp(0.18, em.maxIntensity, this.eveningFactor);
        this.furnitureGroup.add(built.group);
        inst = { uid: item.uid, catalogId: item.catalogId, built };
        this.instances.set(item.uid, inst);
        if (animateDrop) {
          const idx = orderIndex.get(item.uid) ?? 0;
          inst.anim = { startMs: now, delayMs: idx * 45, durationMs: 460, fromY: 2.3 + (idx % 3) * 0.25, puffed: false };
          built.group.position.set(item.x * CM, inst.anim.fromY, item.z * CM);
          built.group.scale.setScalar(0.001);
        } else {
          built.group.position.set(item.x * CM, 0, item.z * CM);
        }
      } else if (!inst.anim) {
        inst.built.group.position.set(item.x * CM, 0, item.z * CM);
      }
      inst.built.group.rotation.y = (-item.rotation * Math.PI) / 180;
      inst.built.selectionBox.visible = item.uid === this.selectedUid;
    }
  }

  setSelected(uid) {
    this.selectedUid = uid;
    for (const inst of this.instances.values()) inst.built.selectionBox.visible = inst.uid === uid;
  }

  setSpatialReport(report, mode) {
    this.currentReport = report;
    this.currentMode = mode;
    this.rebuildSpatialOverlays(report);
    const bad = new Set();
    for (const d of report.diagnostics) if (d.kind === 'overlap' || d.kind === 'out_of_bounds') d.uids.forEach((u) => bad.add(u));
    const redTint = new THREE.Color('#FF6B6B');
    for (const inst of this.instances.values()) {
      const isBad = bad.has(inst.uid);
      for (const bm of inst.built.baseMaterials) bm.mat.color.copy(bm.baseColor).lerp(redTint, isBad ? 0.32 : 0);
    }
  }

  rebuildSpatialOverlays(report) {
    while (this.overlayGroup.children.length) {
      const c = this.overlayGroup.children[0]; this.overlayGroup.remove(c); this.disposeObject(c);
    }
    for (const dz of report.doorZones) {
      const w = (dz.rect.maxX - dz.rect.minX) * CM, d = (dz.rect.maxZ - dz.rect.minZ) * CM;
      const cx = ((dz.rect.minX + dz.rect.maxX) / 2) * CM, cz = ((dz.rect.minZ + dz.rect.maxZ) / 2) * CM;
      if (dz.blocked || dz.kind === 'room-door') {
        const fill = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: dz.blocked ? 0xef4444 : 0x6b7280, transparent: true, opacity: dz.blocked ? 0.24 : 0.06, depthWrite: false }));
        fill.rotation.x = -Math.PI / 2; fill.position.set(cx, 0.011, cz); this.overlayGroup.add(fill);
        const border = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, d)), new THREE.LineBasicMaterial({ color: dz.blocked ? 0xdc2626 : 0x8b7e74, transparent: true, opacity: dz.blocked ? 0.85 : 0.35 }));
        border.rotation.x = -Math.PI / 2; border.position.set(cx, 0.014, cz); this.overlayGroup.add(border);
      }
      if (dz.arc) {
        const pts = []; let a0 = dz.arc.startAngle, a1 = dz.arc.endAngle;
        while (a1 - a0 > Math.PI) a1 -= Math.PI * 2;
        while (a1 - a0 < -Math.PI) a1 += Math.PI * 2;
        for (let i = 0; i <= 20; i++) {
          const a = lerp(a0, a1, i / 20);
          pts.push(new THREE.Vector3((dz.arc.cx + Math.cos(a) * dz.arc.radius) * CM, 0.016, (dz.arc.cz + Math.sin(a) * dz.arc.radius) * CM));
        }
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: dz.blocked ? 0xdc2626 : 0x7c6f64, dashSize: 0.07, gapSize: 0.05, transparent: true, opacity: dz.blocked ? 0.9 : 0.55 }));
        line.computeLineDistances(); this.overlayGroup.add(line);
      }
    }
    for (const diag of report.diagnostics) {
      if (!diag.segment) continue;
      const [p1, p2] = diag.segment;
      const color = diag.severity === 'error' ? 0xdc2626 : 0xea580c;
      this.overlayGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(p1.x * CM, 0.035, p1.z * CM), new THREE.Vector3(p2.x * CM, 0.035, p2.z * CM)]), new THREE.LineBasicMaterial({ color })));
      for (const p of [p1, p2]) {
        const dot = new THREE.Mesh(new THREE.CircleGeometry(0.055, 14), new THREE.MeshBasicMaterial({ color }));
        dot.rotation.x = -Math.PI / 2; dot.position.set(p.x * CM, 0.036, p.z * CM); this.overlayGroup.add(dot);
      }
    }
  }

  startRoutine(plan) {
    this.routinePlan = plan;
    this.agentActive = plan.waypoints.length > 1;
    this.agentPaused = false;
    this.agentCompleted = false;
    this.agentDistCm = 0;
    this.agentAlertText = null;
    this.agentCumDist = [0];
    for (let i = 1; i < plan.waypoints.length; i++) {
      this.agentCumDist.push(this.agentCumDist[i - 1] + Math.hypot(plan.waypoints[i].x - plan.waypoints[i - 1].x, plan.waypoints[i].z - plan.waypoints[i - 1].z));
    }
    this.rebuildPathTrail(plan);
    if (this.agentActive) {
      this.agent.group.position.set(plan.waypoints[0].x * CM, 0, plan.waypoints[0].z * CM);
      this.agent.group.visible = true;
    } else this.agent.group.visible = false;
  }

  stopRoutine() {
    this.agentActive = false; this.agentCompleted = false; this.routinePlan = null;
    this.agent.group.visible = false;
    while (this.pathGroup.children.length) { const c = this.pathGroup.children[0]; this.pathGroup.remove(c); this.disposeObject(c); }
  }

  toggleAgentPause() {
    if (!this.agentActive) return;
    if (this.agentCompleted) { this.agentDistCm = 0; this.agentCompleted = false; this.agentPaused = false; return; }
    this.agentPaused = !this.agentPaused;
  }

  rebuildPathTrail(plan) {
    while (this.pathGroup.children.length) { const c = this.pathGroup.children[0]; this.pathGroup.remove(c); this.disposeObject(c); }
    if (plan.waypoints.length < 2) return;
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(plan.waypoints.map((w) => new THREE.Vector3(w.x * CM, 0.025, w.z * CM))), new THREE.LineDashedMaterial({ color: 0x3b82f6, dashSize: 0.09, gapSize: 0.06, transparent: true, opacity: 0.72 }));
    line.computeLineDistances(); this.pathGroup.add(line);
    for (const w of plan.waypoints) {
      if (!w.tight) continue;
      const bead = new THREE.Mesh(new THREE.CircleGeometry(0.05, 10), new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.75 }));
      bead.rotation.x = -Math.PI / 2; bead.position.set(w.x * CM, 0.028, w.z * CM); this.pathGroup.add(bead);
    }
    for (const b of plan.blockedSteps) {
      const bl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(b.stopPoint.x * CM, 0.04, b.stopPoint.z * CM), new THREE.Vector3(b.targetPoint.x * CM, 0.04, b.targetPoint.z * CM)]), new THREE.LineDashedMaterial({ color: 0xdc2626, dashSize: 0.08, gapSize: 0.06 }));
      bl.computeLineDistances(); this.pathGroup.add(bl);
    }
  }

  spawnPuff(x, z) {
    const geo = new THREE.RingGeometry(0.08, 0.14, 24); geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65, depthWrite: false });
    const mesh = new THREE.Mesh(geo, mat); mesh.position.set(x, 0.015, z);
    this.puffGroup.add(mesh); this.puffs.push({ mesh, mat, startMs: performance.now(), durationMs: 360 });
  }

  updatePointer(e) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  handlePointerDown(e) {
    if (e.button !== 0) return;
    this.updatePointer(e);
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
    this.didDrag = false;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.furnitureGroup.children, true);
    if (!hits.length) return;
    const chosen = hits.find((h) => {
      const it = this.currentItems.find((i) => i.uid === h.object.userData.uid);
      return it && !this.catalogMap[it.catalogId]?.walkable;
    }) || hits[0];
    const uid = chosen.object.userData.uid;
    const inst = this.instances.get(uid);
    if (!inst) return;
    this.draggingUid = uid;
    this.controls.enabled = false;
    this.renderer.domElement.style.cursor = 'grabbing';
    const hitPt = new THREE.Vector3();
    this.raycaster.ray.intersectPlane(this.floorPlane, hitPt);
    this.dragOffset.copy(inst.built.group.position).sub(hitPt);
    this.callbacks.onSelect(uid);
  }

  handlePointerMove(e) {
    this.updatePointer(e);
    if (this.draggingUid) {
      if (Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) > 3) this.didDrag = true;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hitPt = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.floorPlane, hitPt)) {
        const snap = e.shiftKey ? 1 : 5;
        this.callbacks.onMoveFurniture(this.draggingUid, Math.round(((hitPt.x + this.dragOffset.x) / CM) / snap) * snap, Math.round(((hitPt.z + this.dragOffset.z) / CM) / snap) * snap);
      }
      return;
    }
    this.raycaster.setFromCamera(this.pointer, this.camera);
    this.renderer.domElement.style.cursor = this.raycaster.intersectObjects(this.furnitureGroup.children, true).length ? 'grab' : 'default';
  }

  handlePointerUp(e) {
    if (this.draggingUid) {
      this.draggingUid = null; this.controls.enabled = true; this.renderer.domElement.style.cursor = 'grab';
      while (this.dragLineGroup.children.length) { const c = this.dragLineGroup.children[0]; this.dragLineGroup.remove(c); this.disposeObject(c); }
      return;
    }
    if (e.button === 0 && !this.didDrag && Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) < 4) {
      const rect = this.renderer.domElement.getBoundingClientRect();
      if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        this.updatePointer(e);
        this.raycaster.setFromCamera(this.pointer, this.camera);
        if (!this.raycaster.intersectObjects(this.furnitureGroup.children, true).length) this.callbacks.onSelect(null);
      }
    }
  }

  handleResize() {
    const w = Math.max(1, this.container.clientWidth), h = Math.max(1, this.container.clientHeight), aspect = w / h;
    this.camera.left = (-this.frustumSize * aspect) / 2;
    this.camera.right = (this.frustumSize * aspect) / 2;
    this.camera.top = this.frustumSize / 2;
    this.camera.bottom = -this.frustumSize / 2;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  project(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return { x: (v.x * 0.5 + 0.5) * this.container.clientWidth, y: (-v.y * 0.5 + 0.5) * this.container.clientHeight, visible: v.z >= -1 && v.z <= 1 };
  }

  animate(nowMs) {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, (nowMs - this.lastTimeMs) / 1000);
    this.lastTimeMs = nowMs;

    if (Math.abs(this.targetYawDelta) > 0.002) {
      const step = this.targetYawDelta * Math.min(1, dt * 10);
      this.targetYawDelta -= step;
      const offset = this.camera.position.clone().sub(this.controls.target).applyAxisAngle(new THREE.Vector3(0, 1, 0), step);
      this.camera.position.copy(this.controls.target).add(offset);
    }
    this.controls.update();

    if (this.roomRoot) {
      const dx = this.camera.position.x - this.controls.target.x, dz = this.camera.position.z - this.controls.target.z;
      const len = Math.hypot(dx, dz) || 1, vx = dx / len, vz = dz / len;
      for (const w of this.roomRoot.walls) {
        const dot = w.nx * vx + w.nz * vz;
        const isFrontStub = w.lengthM < 2.2 && (w.relX * vx + w.relZ * vz) > 0.12;
        w.currentScaleY = lerp(w.currentScaleY, dot > 0.12 || isFrontStub ? 0.065 : 1.0, Math.min(1, dt * 12));
        w.group.scale.y = w.currentScaleY;
      }
    }

    for (const inst of this.instances.values()) {
      if (!inst.anim) continue;
      const elapsed = nowMs - inst.anim.startMs - inst.anim.delayMs;
      if (elapsed < 0) continue;
      const t = clamp(elapsed / inst.anim.durationMs, 0, 1);
      inst.built.group.position.y = Math.max(0, lerp(inst.anim.fromY, 0, easeOutBack(t, 0.9)));
      const s = easeOutCubic(Math.min(1, t * 2.4));
      let sx = s, sy = s, sz = s;
      if (t > 0.72) {
        const b = Math.sin(((t - 0.72) / 0.28) * Math.PI) * 0.11;
        sy = 1 - b; sx = 1 + b * 0.55; sz = 1 + b * 0.55;
        if (!inst.anim.puffed) { inst.anim.puffed = true; this.spawnPuff(inst.built.group.position.x, inst.built.group.position.z); }
      }
      inst.built.group.scale.set(sx, sy, sz);
      if (t >= 1) { inst.built.group.position.y = 0; inst.built.group.scale.set(1, 1, 1); inst.anim = undefined; }
    }

    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i], t = clamp((nowMs - p.startMs) / p.durationMs, 0, 1);
      p.mesh.scale.setScalar(1 + easeOutCubic(t) * 3.4); p.mat.opacity = (1 - t) * 0.55;
      if (t >= 1) { this.puffGroup.remove(p.mesh); p.mesh.geometry.dispose(); p.mat.dispose(); this.puffs.splice(i, 1); }
    }

    let agentHud = null;
    if (this.agentActive && this.routinePlan && this.routinePlan.waypoints.length > 1) {
      const plan = this.routinePlan, totalDist = this.agentCumDist[this.agentCumDist.length - 1];
      if (!this.agentPaused && !this.agentCompleted) {
        this.agentDistCm += 105 * dt;
        if (this.agentDistCm >= totalDist) { this.agentDistCm = totalDist; this.agentCompleted = true; }
      }
      let seg = 0;
      while (seg < this.agentCumDist.length - 2 && this.agentCumDist[seg + 1] < this.agentDistCm) seg++;
      const d0 = this.agentCumDist[seg], d1 = this.agentCumDist[seg + 1], u = d1 > d0 ? (this.agentDistCm - d0) / (d1 - d0) : 0;
      const wpA = plan.waypoints[seg], wpB = plan.waypoints[seg + 1];
      const ax = lerp(wpA.x, wpB.x, u), az = lerp(wpA.z, wpB.z, u);
      this.agent.group.position.set(ax * CM, 0, az * CM);
      if (Math.hypot(wpB.x - wpA.x, wpB.z - wpA.z) > 0.1) {
        let diff = Math.atan2(wpB.x - wpA.x, wpB.z - wpA.z) - this.agent.body.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.agent.body.rotation.y += diff * Math.min(1, dt * 12);
      }
      const isTight = wpA.tight || wpB.tight, isBlockedEnd = this.agentCompleted && plan.blockedSteps.length > 0;
      if (isTight) { this.agentAlertText = `走道约 ${Math.min(wpA.passageWidthCm, wpB.passageWidthCm)}cm，撞腿！`; this.agentAlertHoldUntil = nowMs + 1100; }
      const showAlert = nowMs < this.agentAlertHoldUntil ? this.agentAlertText : null;
      if (!this.agentPaused && !this.agentCompleted) {
        this.agentWalkPhase += dt * (isTight ? 13 : 9.5);
        const sw = Math.sin(this.agentWalkPhase) * 0.42;
        this.agent.leftLeg.rotation.x = sw; this.agent.rightLeg.rotation.x = -sw;
        this.agent.leftArm.rotation.x = -sw * 0.8; this.agent.rightArm.rotation.x = sw * 0.8;
        this.agent.body.position.y = Math.abs(Math.sin(this.agentWalkPhase)) * 0.04;
        this.agent.body.rotation.z = isTight ? Math.sin(this.agentWalkPhase * 1.4) * 0.14 : 0;
      } else {
        this.agent.leftLeg.rotation.x = this.agent.rightLeg.rotation.x = this.agent.leftArm.rotation.x = this.agent.rightArm.rotation.x = 0;
        this.agent.body.position.y = 0;
        this.agent.body.rotation.z = isBlockedEnd ? Math.sin(nowMs * 0.015) * 0.12 : 0;
      }
      this.agent.ringMat.color.setHex(isBlockedEnd || isTight || showAlert ? 0xef4444 : this.agentCompleted ? 0x10b981 : 0x3b82f6);
      const pulse = 1 + Math.sin(nowMs * 0.008) * (isTight || isBlockedEnd ? 0.18 : 0.06);
      this.agent.ring.scale.set(pulse, pulse, 1);
      const step = plan.steps[wpB.stepIndex] || plan.steps[plan.steps.length - 1];
      const proj = this.project(ax * CM, 1.68, az * CM);
      agentHud = {
        active: true, completed: this.agentCompleted, paused: this.agentPaused,
        stepLabel: this.agentCompleted ? (plan.blockedSteps.length ? `卡在「${plan.blockedSteps[0].label}」` : '日常动线全通！') : step.label,
        stepEmoji: this.agentCompleted ? (plan.blockedSteps.length ? '🚫' : '✨') : step.emoji,
        status: isBlockedEnd ? 'blocked' : isTight || showAlert ? 'tight' : this.agentCompleted ? 'done' : 'walking',
        alertText: isBlockedEnd ? '无法通过，被挡住了！' : showAlert,
        screenX: proj.x, screenY: proj.y, visible: proj.visible,
      };
    }

    this.renderer.render(this.scene, this.camera);

    if (nowMs - this.lastOverlayEmitMs >= (this.draggingUid || this.agentActive ? 16 : 33)) {
      this.lastOverlayEmitMs = nowMs;
      const diagnostics = (this.currentReport?.diagnostics || []).slice(0, 5).map((d) => {
        const p = this.project(d.anchor.x * CM, 0.95, d.anchor.z * CM);
        return { id: d.id, screenX: p.x, screenY: p.y, visible: p.visible };
      });
      let selectedAnchor = null;
      if (this.selectedUid) {
        const it = this.currentItems.find((i) => i.uid === this.selectedUid);
        const cat = it && this.catalogMap[it.catalogId];
        if (it && cat) selectedAnchor = this.project(it.x * CM, Math.max(cat.heightCm, 55) * CM + 0.35, it.z * CM);
      }
      const dragMeasures = [];
      while (this.dragLineGroup.children.length) { const c = this.dragLineGroup.children[0]; this.dragLineGroup.remove(c); this.disposeObject(c); }
      if (this.draggingUid && this.currentRoom) {
        const dragged = this.currentItems.find((i) => i.uid === this.draggingUid);
        if (dragged) {
          for (const s of getLiveClearanceSegments(dragged, this.currentRoom, this.currentItems, this.catalogMap, this.currentMode)) {
            const color = s.status === 'bad' ? 0xdc2626 : s.status === 'tight' ? 0xea580c : 0x059669;
            this.dragLineGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(s.x1 * CM, 0.05, s.z1 * CM), new THREE.Vector3(s.x2 * CM, 0.05, s.z2 * CM)]), new THREE.LineBasicMaterial({ color })));
            const mid = this.project(((s.x1 + s.x2) / 2) * CM, 0.16, ((s.z1 + s.z2) / 2) * CM);
            dragMeasures.push({ ...s, midScreenX: mid.x, midScreenY: mid.y });
          }
        }
      }
      this.callbacks.onOverlayFrame({ diagnostics, selectedAnchor, dragMeasures, agentHud });
    }
  }

  disposeObject(obj) {
    obj.traverse((c) => {
      if (c.geometry) c.geometry.dispose();
      if (Array.isArray(c.material)) c.material.forEach((m) => m.dispose());
      else if (c.material) c.material.dispose();
    });
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    this.renderer.domElement.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) this.container.removeChild(this.renderer.domElement);
  }
}
