import { Body, Controller, Post } from '@nestjs/common';
import { AgentService } from '../agent/agent.service';

@Controller('chat')
export class ChatController {
  constructor(private agent: AgentService) {}

  @Post()
  async chat(@Body('message') message: string) {
    return this.agent.process(message);
  }
}