import * as THREE from 'three';

export function buildAgentMesh() {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const skinMat = new THREE.MeshStandardMaterial({ color: '#F9D8C0', roughness: 0.72 });
  const sweaterMat = new THREE.MeshStandardMaterial({ color: '#E07A5F', roughness: 0.78 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#3D405B', roughness: 0.85 });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#3B2F2F', roughness: 0.8 });

  const legGeo = new THREE.CapsuleGeometry(0.06, 0.34, 6, 10);
  const leftLeg = new THREE.Mesh(legGeo, pantsMat);
  leftLeg.position.set(-0.085, 0.24, 0); leftLeg.castShadow = true; body.add(leftLeg);
  const rightLeg = new THREE.Mesh(legGeo, pantsMat);
  rightLeg.position.set(0.085, 0.24, 0); rightLeg.castShadow = true; body.add(rightLeg);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.165, 0.36, 8, 14), sweaterMat);
  torso.position.y = 0.74; torso.castShadow = true; body.add(torso);

  const armGeo = new THREE.CapsuleGeometry(0.048, 0.28, 6, 10);
  const leftArm = new THREE.Mesh(armGeo, sweaterMat);
  leftArm.position.set(-0.22, 0.74, 0); leftArm.castShadow = true; body.add(leftArm);
  const rightArm = new THREE.Mesh(armGeo, sweaterMat);
  rightArm.position.set(0.22, 0.74, 0); rightArm.castShadow = true; body.add(rightArm);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.175, 16, 14), skinMat);
  head.position.y = 1.24; head.castShadow = true; body.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.184, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
  hair.position.y = 1.255; hair.castShadow = true; body.add(hair);
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), hairMat);
  bun.position.set(0, 1.44, -0.08); body.add(bun);

  const eyeGeo = new THREE.SphereGeometry(0.018, 8, 8);
  const eyeL = new THREE.Mesh(eyeGeo, hairMat); eyeL.position.set(-0.058, 1.24, 0.158); body.add(eyeL);
  const eyeR = new THREE.Mesh(eyeGeo, hairMat); eyeR.position.set(0.058, 1.24, 0.158); body.add(eyeR);

  const ringGeo = new THREE.RingGeometry(0.22, 0.28, 28);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.7, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = 0.018;
  group.add(ring);
  group.visible = false;
  return { group, body, leftLeg, rightLeg, leftArm, rightArm, ring, ringMat };
}
