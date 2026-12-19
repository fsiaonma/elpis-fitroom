import { Module } from '@nestjs/common';
import { FitroomController } from './fitroom.controller';
import { FitroomManageController } from './fitroom.manage.controller';
import { FitroomOrchestratorService } from './fitroom.orchestrator';
import { FitroomRepository } from './fitroom.repository';

@Module({
  controllers: [FitroomController, FitroomManageController],
  providers: [FitroomRepository, FitroomOrchestratorService],
  exports: [FitroomRepository, FitroomOrchestratorService],
})
export class FitroomModule {}
