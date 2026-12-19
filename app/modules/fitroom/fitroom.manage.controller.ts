import { Body, Controller, Delete, Get, Put, Query } from '@nestjs/common';
import { BaseController } from '@fsiaonma/elpis/nest';
import type { SavedProject } from '../../contracts/fitroom.types';
import { FitroomRepository } from './fitroom.repository';

function toRow(p: SavedProject) {
  return {
    id: p.id,
    title: p.title,
    templateName: p.templateName,
    presetName: p.presetName,
    areaSqm: p.areaSqm,
    budgetCny: p.budgetCny,
    score: p.score,
    unlocked: p.unlocked ? 'yes' : 'no',
    updatedAt: (p.updatedAt || '').replace('T', ' ').slice(0, 19),
  };
}

@Controller('api/fitroom/manage')
export class FitroomManageController extends BaseController {
  constructor(private readonly repo: FitroomRepository) {
    super();
  }

  @Get('list')
  list(
    @Query('title') title?: string,
    @Query('unlocked') unlocked?: string,
    @Query('page') page = '1',
    @Query('size') size = '10',
  ) {
    let all = this.repo.list();
    if (title) all = all.filter((p) => p.title.includes(title));
    if (unlocked === 'yes' || unlocked === 'no') {
      all = all.filter((p) => (p.unlocked ? 'yes' : 'no') === unlocked);
    }
    const p = Math.max(1, Number(page) || 1);
    const s = Math.max(1, Math.min(50, Number(size) || 10));
    return this.success(all.slice((p - 1) * s, p * s).map(toRow), { total: all.length });
  }

  @Get()
  getOne(@Query('id') id: string) {
    const found = this.repo.findById(id);
    if (!found) return this.fail('not found', 404);
    return this.success(toRow(found));
  }

  @Put()
  update(@Body() body: { id?: string; title?: string; unlocked?: string }) {
    if (!body?.id) return this.fail('missing id', 400);
    const found = this.repo.findById(body.id);
    if (!found) return this.fail('not found', 404);
    if (body.title) found.title = body.title;
    if (body.unlocked === 'yes' || body.unlocked === 'no') found.unlocked = body.unlocked === 'yes';
    found.updatedAt = new Date().toISOString();
    return this.success(toRow(this.repo.save(found)));
  }

  @Delete()
  remove(@Query('id') id: string) {
    if (!id) return this.fail('missing id', 400);
    return this.repo.remove(id) ? this.success({ id }) : this.fail('not found', 404);
  }
}
