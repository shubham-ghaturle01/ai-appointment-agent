import { Injectable } from '@nestjs/common';

@Injectable()
export class CalendarService {
  async check({ date, time }) {
    return { status: 'available' };
  }

  async book({ name, date, time }) {
    return {
      message: `Booked for ${name} on ${date} at ${time}`,
    };
  }
}