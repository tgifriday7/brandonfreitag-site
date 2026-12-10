/*
  The map for /work-that-holds. Substack is the home of the essays; this
  file holds the argument in six claims and the one essay to read first
  for each problem. It mirrors src/data/essays.ts and the problems list in
  src/pages/writing.astro of worththatholds-site: when a claim or a link
  changes there, change it here.
*/
const P = 'https://www.workthatholds.com/p/';

export interface Paper {
  paper: number;
  claim: string;
  title: string;
  url: string;
}

// The Why Change Fails series, in reading order.
export const series: Paper[] = [
  {
    paper: 1,
    claim: 'Transformations rarely fail for lack of activity. They fail at five predictable breakpoints nobody designed against.',
    title: 'The Five Breakpoints Leaders Miss in Transformation',
    url: P + 'the-five-breakpoints-leaders-miss',
  },
  {
    paper: 2,
    claim: 'Most leaders can name what is going wrong. The change still fails when nobody’s job is to keep it alive after launch.',
    title: 'The Stewardship Gap',
    url: P + 'the-stewardship-gap',
  },
  {
    paper: 3,
    claim: 'Stalls are built in: the accountability system rewards visible motion, so capable leaders keep skipping the design work.',
    title: 'Designed to Stall',
    url: P + 'designed-to-stall',
  },
  {
    paper: 4,
    claim: 'AI doesn’t create organizational failure. It removes the slack that used to hide it, and the results come back in months.',
    title: 'The AI Mirror',
    url: P + 'the-ai-mirror',
  },
  {
    paper: 5,
    claim: 'Whether a change holds is mostly settled before launch: one outcome everyone describes the same way, the veto holders, the handoffs, the first ninety days.',
    title: 'Before It Breaks',
    url: P + 'before-it-breaks',
  },
  {
    paper: 6,
    claim: 'Every structure sits downstream of what the leader believes about people, and whether they act on it when it costs something.',
    title: 'The Leader the Work Requires',
    url: P + 'the-leader-the-work-requires',
  },
];

// The essay that gathers the series into one argument.
export const capstone = { title: 'Why Change Fails', url: P + 'why-change-fails' };

// One essay to read first per problem, in the reader's words. The link
// text is the phrase people search for.
export const problems = [
  {
    problem: 'The AI pilot worked. The rollout has stalled.',
    label: 'Why AI programs stall after the pilot',
    title: 'The pilot worked. Then nothing happened.',
    url: P + 'the-pilot-worked-then-nothing-happened',
  },
  {
    problem: 'The AI agents work in testing and fail in production.',
    label: 'Why AI agents fail in production',
    title: 'Your AI Agent Won’t Save You',
    url: P + 'your-ai-agent-wont-save-you',
  },
  {
    problem: 'The dashboard is green and the results aren’t.',
    label: 'Watermelon metrics: green on the dashboard, red underneath',
    title: 'When Good Enough Isn’t',
    url: P + 'when-good-enough-isnt',
  },
  {
    problem: 'The sales win rate won’t move.',
    label: 'What your sales win rate is hiding',
    title: 'The Win Rate Illusion',
    url: P + 'the-win-rate-illusion',
  },
  {
    problem: 'You are weighing a leadership role.',
    label: 'Questions to ask before accepting a leadership role',
    title: 'The Interview Audit',
    url: P + 'the-interview-audit',
  },
];

// Shown as "Newest" only when the feed cannot be read at build time.
export const fallbackNewest = {
  title: 'A Model Small Enough to Carry',
  url: P + 'a-model-small-enough-to-carry',
  date: '2026-12-08',
};
