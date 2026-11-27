import { email } from '../data/profile';

export function inquiryLink(project?: string) {
  const subject = project ? `Project inquiry about ${project}` : 'Freelance project inquiry';
  const body = 'Hi Shadman,\n\nProblem:\n\nCurrent process:\n\nDesired result:\n';
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
