import { profile } from '@/data/profile';

export function answerQuestion(question: string): string {
  const text = question.toLowerCase().trim();
  if (!text) {
    return 'Ask about Bhanu’s work, skills, StarAgent, or how to get in touch.';
  }

  let bestScore = 0;
  let bestAnswer = '';

  for (const faq of profile.faqs) {
    let score = 0;
    for (const pattern of faq.patterns) {
      if (text.includes(pattern)) score += pattern.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = faq.answer;
    }
  }

  if (!bestScore) {
    return 'I answer from Bhanu’s portfolio: try “Harman”, “Epson”, “StarAgent”, “skills”, or “contact”.';
  }

  return bestAnswer;
}

export function agentSystemPrompt(): string {
  const projects = profile.projects
    .map((project) => `- ${project.title} (${project.client}): ${project.summary}`)
    .join('\n');

  return [
    `You are a concise portfolio assistant for ${profile.name}, ${profile.title} at ${profile.company} in ${profile.location}.`,
    'Answer only with facts from this profile. If you do not know, say so and point to email or LinkedIn.',
    `Summary: ${profile.summary}`,
    `Experience: ${profile.experienceYears}`,
    `Education: ${profile.education.degree}, ${profile.education.specialization}, ${profile.education.institution}, ${profile.education.year}, CGPA ${profile.education.cgpa}.`,
    `Email: ${profile.email}`,
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    `Products: ${profile.products.map((item) => `${item.name}: ${item.description}`).join(' ')}`,
    'Projects:',
    projects,
  ].join('\n');
}
