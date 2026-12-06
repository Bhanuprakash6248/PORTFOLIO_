import { NextResponse } from 'next/server';
import { agentSystemPrompt, answerQuestion } from '@/lib/answer';

export async function POST(request: Request) {
  let message = '';
  try {
    const body = (await request.json()) as { message?: unknown };
    message = typeof body.message === 'string' ? body.message.slice(0, 500) : '';
  } catch {
    message = '';
  }

  if (!message.trim()) {
    return NextResponse.json({ answer: answerQuestion(''), source: 'rules' });
  }

  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return NextResponse.json({ answer: answerQuestion(message), source: 'rules' });
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        temperature: 0.2,
        messages: [
          { role: 'system', content: agentSystemPrompt() },
          { role: 'user', content: message },
        ],
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ answer: answerQuestion(message), source: 'rules' });
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const answer = data.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      return NextResponse.json({ answer: answerQuestion(message), source: 'rules' });
    }
    return NextResponse.json({ answer, source: 'llm' });
  } catch {
    return NextResponse.json({ answer: answerQuestion(message), source: 'rules' });
  }
}
