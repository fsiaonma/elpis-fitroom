import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import type { SavedProject } from '../../contracts/fitroom.types';

@Injectable()
export class FitroomRepository {
  private readonly dir = path.resolve(process.cwd(), 'data/projects');

  constructor() {
    if (!fs.existsSync(this.dir)) {
      fs.mkdirSync(this.dir, { recursive: true });
    }
    this.ensureSeeds();
  }

  private ensureSeeds() {
    const existing = fs.readdirSync(this.dir).filter((f) => f.endsWith('.json'));
    if (existing.length > 0) return;
    const now = new Date().toISOString();
    const seed: SavedProject = {
      id: 'seed-28-gaming',
      title: '粉丝投稿 · 28㎡ 养猫电竞爆改',
      templateId: 'studio-28-l',
      templateName: '28㎡ L型出租屋',
      presetId: 'cat-gaming-5k',
      presetName: '¥5000 养猫电竞',
      areaSqm: 28.2,
      accessibilityMode: 'standard',
      items: [],
      budgetCny: 4997,
      score: 100,
      unlocked: true,
      createdAt: now,
      updatedAt: now,
    };
    this.save(seed);
  }

  private filePath(id: string): string {
    const safe = id.replace(/[^a-zA-Z0-9_-]/g, '');
    return path.join(this.dir, `${safe}.json`);
  }

  list(): SavedProject[] {
    if (!fs.existsSync(this.dir)) return [];
    const files = fs.readdirSync(this.dir).filter((f) => f.endsWith('.json'));
    const out: SavedProject[] = [];
    for (const f of files) {
      try {
        out.push(JSON.parse(fs.readFileSync(path.join(this.dir, f), 'utf-8')));
      } catch {
        // skip corrupted file
      }
    }
    return out.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  }

  findById(id: string): SavedProject | null {
    const fp = this.filePath(id);
    if (!fs.existsSync(fp)) return null;
    try {
      return JSON.parse(fs.readFileSync(fp, 'utf-8'));
    } catch {
      return null;
    }
  }

  save(project: SavedProject): SavedProject {
    fs.writeFileSync(this.filePath(project.id), JSON.stringify(project, null, 2), 'utf-8');
    return project;
  }

  remove(id: string): boolean {
    const fp = this.filePath(id);
    if (!fs.existsSync(fp)) return false;
    fs.unlinkSync(fp);
    return true;
  }
}
