import { Injectable } from '@nestjs/common';

import {
  openai,
  groq,
} from '../../common/services/openai.service';

import { CalendarService } from '../calendar/calendar.service';

@Injectable()
export class AgentService {
  constructor(private calendarService: CalendarService) {}

  async process(message: string) {

    // ===== SELECT PROVIDER =====
    const USE_GROQ = true;

    const response = USE_GROQ
      ? await groq.chat.completions.create({
          model: 'llama-3.3-70b-versatile',

          messages: [
            {
              role: 'system',
              content: 'You are an appointment booking assistant.',
            },
            {
              role: 'user',
              content: message,
            },
          ],
        })
      : await openai.chat.completions.create({
          model: 'gpt-4.1-mini',

          messages: [
            {
              role: 'system',
              content: 'You are an appointment booking assistant.',
            },
            {
              role: 'user',
              content: message,
            },
          ],

          tools: [
            {
              type: 'function',
              function: {
                name: 'check_availability',
                parameters: {
                  type: 'object',
                  properties: {
                    date: { type: 'string' },
                    time: { type: 'string' },
                  },
                },
              },
            },
            {
              type: 'function',
              function: {
                name: 'book_appointment',
                parameters: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    date: { type: 'string' },
                    time: { type: 'string' },
                  },
                },
              },
            },
          ],
        });

    // ===== OpenAI Tool Calling =====
    if (!USE_GROQ) {
      const toolCall = response.choices[0].message.tool_calls;

      if (toolCall) {
        return this.handleTool(toolCall[0]);
      }
    }

    return response.choices[0].message.content;
  }

  async handleTool(tool) {
    const args = JSON.parse(tool.function.arguments);

    switch (tool.function.name) {
      case 'check_availability':
        return this.calendarService.check(args);

      case 'book_appointment':
        return this.calendarService.book(args);
    }
  }
}