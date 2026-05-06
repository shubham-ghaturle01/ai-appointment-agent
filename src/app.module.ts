import { Module } from '@nestjs/common';
import { AgentService } from './modules/agent/agent.service';
import { CalendarService } from './modules/calendar/calendar.service';
import { ChatController } from './modules/chat/chat.controller';

@Module({
  controllers: [ChatController],
  providers: [AgentService, CalendarService],
})
export class AppModule {}