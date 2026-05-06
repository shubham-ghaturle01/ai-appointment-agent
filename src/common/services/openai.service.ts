import * as dotenv from 'dotenv';
dotenv.config();

import OpenAI from 'openai';
import Groq from 'groq-sdk';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});