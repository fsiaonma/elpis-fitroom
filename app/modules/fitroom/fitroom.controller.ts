import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { BaseController } from '@fsiaonma/elpis/nest';
import type { Response } from 'express';
import * as crypto from 'crypto';
import type { AccessibilityMode, PlacedFurniture, RoomTemplate, SavedProject } from '../../contracts/fitroom.types';
import { CATALOG_MAP, CATEGORY_META, FURNITURE_CATALOG } from './fitroom.catalog';
import { planDailyRoutine } from './fitroom.pathfinding';
import { PRESETS_BY_TEMPLATE } from './fitroom.presets';
import { FitroomOrchestratorService } from './fitroom.orchestrator';
import { FitroomRepository } from './fitroom.repository';
import { evaluateRoom } from './fitroom.spatial';
import { getTemplate, ROOM_TEMPLATES } from './fitroom.templates';

function computeBudget(items: PlacedFurniture[]): number {
  return items.reduce((sum, it) => {
    const price = it.priceOverride !== undefined ? it.priceOverride : (CATALOG_MAP[it.catalogId]?.priceCny || 0);
    return sum + price;
  }, 0);
}

@Controller('api/fitroom')
export class FitroomController extends BaseController {
  constructor(
    private readonly repo: FitroomRepository,
    private readonly orchestrator: FitroomOrchestratorService,
  ) {
    super();
  }

  @Get('config')
  getConfig() {
    return this.success({
      name: 'FitRoom · 2.5D 小屋爆改沙盘',
      port: Number(process.env.PORT || 8032),
      llmEnabled: this.orchestrator.hasLlmConfigured(),
      vlEnabled: this.orchestrator.hasVlConfigured(),
      dashboardUrl: '/view/dashboard?proj_key=studio#/schema?key=projects',
    });
  }

  @Get('bootstrap')
  bootstrap() {
    return this.success({
      templates: ROOM_TEMPLATES,
      catalog: FURNITURE_CATALOG,
      categories: CATEGORY_META,
      presetsByTemplate: PRESETS_BY_TEMPLATE,
      dashboardUrl: '/view/dashboard?proj_key=studio#/schema?key=projects',
    });
  }

  @Post('evaluate')
  evaluate(@Body() body: { room?: RoomTemplate; items?: PlacedFurniture[]; mode?: AccessibilityMode }) {
    if (!body?.room || !Array.isArray(body?.items)) {
      return this.fail('missing room or items', 400);
    }
    const report = evaluateRoom(body.room, body.items, CATALOG_MAP, body.mode || 'standard');
    return this.success({ ...report, budgetCny: computeBudget(body.items) });
  }

  @Post('analyze/floorplan')
  async analyzeFloorplan(
    @Body()
    body: {
      imageDataUrl?: string;
      aspectRatio?: number;
      areaSqm?: number;
      mode?: 'auto' | 'offline';
    },
  ) {
    const result = await this.orchestrator.analyzeFloorplan(body || {});
    return this.success(result);
  }

  @Post('renovate/stream')
  async renovateStream(
    @Body()
    body: {
      prompt?: string;
      room?: RoomTemplate;
      items?: PlacedFurniture[];
      scope?: 'auto' | 'new' | 'current';
    },
    @Res() res: Response,
  ) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    if (typeof (res as unknown as { flushHeaders?: () => void }).flushHeaders === 'function') {
      (res as unknown as { flushHeaders: () => void }).flushHeaders();
    }

    const emit = (event: string, data: unknown) => {
      if (res.writableEnded) return;
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    const room = body?.room?.polygon?.length ? body.room : getTemplate('studio-28-l');
    const items = Array.isArray(body?.items) ? body.items : [];

    try {
      await this.orchestrator.renovateStream(body?.prompt || '', room, items, emit, { scope: body?.scope });
    } catch (err) {
      emit('error', {
        code: 500,
        message: err instanceof Error ? err.message : '爆改生成失败',
      });
    } finally {
      if (!res.writableEnded) res.end();
    }
  }

  @Post('routine')
  routine(@Body() body: { room?: RoomTemplate; items?: PlacedFurniture[]; mode?: AccessibilityMode }) {
    if (!body?.room || !Array.isArray(body?.items)) {
      return this.fail('missing room or items', 400);
    }
    return this.success(planDailyRoutine(body.room, body.items, CATALOG_MAP, body.mode || 'standard'));
  }

  @Get('projects')
  listProjects() {
    return this.success(this.repo.list());
  }

  @Post('save')
  saveProject(
    @Body()
    body: {
      id?: string;
      title?: string;
      room?: RoomTemplate;
      presetId?: string;
      presetName?: string;
      accessibilityMode?: AccessibilityMode;
      items?: PlacedFurniture[];
    },
  ) {
    const room = body?.room || getTemplate('studio-28-l');
    const items = Array.isArray(body?.items) ? body.items : [];
    const mode = body?.accessibilityMode || 'standard';
    const report = evaluateRoom(room, items, CATALOG_MAP, mode);
    const now = new Date().toISOString();
    const existing = body?.id ? this.repo.findById(body.id) : null;
    const project: SavedProject = {
      id: existing?.id || `fr-${crypto.randomBytes(4).toString('hex')}`,
      title: (body?.title || `${room.shortName} · ${body?.presetName || '自定义方案'}`).trim(),
      templateId: room.id,
      templateName: room.shortName,
      presetId: body?.presetId || 'custom',
      presetName: body?.presetName || '自定义微调',
      areaSqm: room.areaSqm,
      accessibilityMode: mode,
      items,
      budgetCny: computeBudget(items),
      score: report.score,
      room: body?.room,
      unlocked: existing?.unlocked || false,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    return this.success(this.repo.save(project));
  }

  @Post('unlock')
  unlockProject(
    @Body()
    body: {
      id?: string;
      title?: string;
      room?: RoomTemplate;
      presetId?: string;
      presetName?: string;
      accessibilityMode?: AccessibilityMode;
      items?: PlacedFurniture[];
    },
  ) {
    const room = body?.room || getTemplate('studio-28-l');
    const items = Array.isArray(body?.items) ? body.items : [];
    const mode = body?.accessibilityMode || 'standard';
    const report = evaluateRoom(room, items, CATALOG_MAP, mode);
    const now = new Date().toISOString();
    const existing = body?.id ? this.repo.findById(body.id) : null;
    const project: SavedProject = {
      id: existing?.id || `fr-${crypto.randomBytes(4).toString('hex')}`,
      title: (body?.title || `${room.shortName} · ${body?.presetName || '爆改方案'}`).trim(),
      templateId: room.id,
      templateName: room.shortName,
      presetId: body?.presetId || 'custom',
      presetName: body?.presetName || '自定义微调',
      areaSqm: room.areaSqm,
      accessibilityMode: mode,
      items,
      budgetCny: computeBudget(items),
      score: report.score,
      room: body?.room,
      unlocked: true,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };
    return this.success(this.repo.save(project));
  }
}
