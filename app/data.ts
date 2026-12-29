export const EMAIL = 'alfredo.zunigadiaz@outlook.com'
export const GITHUB = 'https://github.com/alfredough07'
export const LINKEDIN = 'https://www.linkedin.com/in/alfredo-zuniga/'
export const RESUME = '/Alfredo-Zuniga-Resume.pdf'

export const projects = [
  {
    id: 'alfredo-hub',
    name: 'Alfredo Hub',
    category: 'Full-stack app',
    summary: 'A mobile dashboard for daily routines, fitness, and spending.',
    tags: ['React', 'TypeScript', 'Cloudflare D1'],
    intro:
      'I wanted one place to check my day without opening a spreadsheet, a fitness app, and a handful of reminders.',
    challenge: 'Did that save go through?',
    problem:
      'On a phone, I might tap Save, switch apps, and return before I see a confirmation. The server might already have saved the entry. A second tap could log the same thing twice.',
    approach:
      'I brought the daily check-in, spending review, and morning brief into a single dashboard. When a save is interrupted, the app can check the original day and receipt before offering another action. It keeps the draft intact if the result is uncertain.',
    evidence:
      'The tests use fictional records to explore double taps, lost replies, and changes around midnight. The project also includes a comparison view that can flag a small difference in two monthly spending totals.',
    role: 'Personal project, developed with ChatGPT and Codex. I shaped the daily workflows, tested the mobile experience, and refined the recovery rules.',
  },
  {
    id: 'ai-memory',
    name: 'AI Memory',
    category: 'Developer tool',
    summary:
      'A shared memory service with separate access for each AI assistant.',
    tags: ['MCP', 'Cloudflare Workers', 'Auth0'],
    intro:
      'When I switched between assistants, I kept repeating the same project decisions. I wanted to share context while choosing what each assistant could see.',
    challenge: 'What should an assistant be able to remember?',
    problem:
      'A shared database solves repetition, but a search result, count, or revision history can reveal information an assistant should never see.',
    approach:
      'Each assistant signs in separately. A Cloudflare Worker checks the identity and permissions of the requesting client before reading or updating the D1 database. Access to sensitive entries requires an additional permission and a separate client setting.',
    evidence:
      'The test suite checks that hidden records stay out of searches, counts, edits, and history. Individual access can be switched off while the remaining assistants continue working.',
    role: 'Personal backend project built with Claude and Codex. I defined how the assistants should share context and which access rules the service should enforce.',
  },
  {
    id: 'study-board',
    name: 'Study Board',
    category: 'Academic tool',
    summary:
      'A Canvas dashboard that brings grades, deadlines, and exam dates together across three courses.',
    tags: ['Canvas API', 'MCP', 'Claude Code'],
    intro:
      'My assignments lived in Canvas, but an important exam date could appear only in a course announcement. I needed both in the same view.',
    challenge: 'Where did the professor post the exam date?',
    problem:
      'A list of upcoming assignments missed information in announcements. Checking each course, its calendar, and the latest lecture notes made it easy to overlook a deadline.',
    approach:
      'I extended an open-source Canvas MCP server with a tool called find_exam_dates. It looks for exam dates in course announcements. I combined that information with assignments and grades for three courses.',
    evidence:
      'Scheduled Claude tasks refreshed Canvas information and collected lecture transcripts. The board also became a source for my morning brief, so I could see upcoming coursework alongside the rest of my day.',
    role: 'Personal academic project. I used Claude Code to extend an existing Canvas integration and assemble the dashboard and scheduled workflows.',
  },
  {
    id: 'stockfolio',
    name: 'Stockfolio',
    category: 'Research app',
    summary:
      'A private workspace for comparing companies and tracking the reasoning behind an investment idea.',
    tags: ['ChatGPT Sites', 'Research', 'Product design'],
    intro:
      'I wanted a record of what I thought about a company before the next news cycle changed the conversation.',
    challenge: 'Why was I interested in this company?',
    problem:
      'A watchlist can tell me which companies I follow. It rarely captures the assumptions I was making when I added one.',
    approach:
      'I designed a workspace where I can research one business, compare it with another, and write down what would change my mind.',
    evidence:
      'I published the first version privately using ChatGPT Sites. The focus is on revisiting a thesis over time. The illustration here uses fictional companies and sample values.',
    role: 'Personal design and research project built with ChatGPT Sites. I defined the comparison workflow and the purpose of the thesis tracker.',
  },
] as const

export type Project = (typeof projects)[number]
export type ProjectID = Project['id']

export const positions = [
  {
    company: 'JPMorgan Chase & Co.',
    role: 'Software Engineer Intern',
    date: '2026',
    detail:
      'Summer and academic-year internship in Plano, Texas, working with React, TypeScript, and Spring Boot.',
  },
  {
    company: 'JPMorgan Chase Code for Good',
    role: 'Hackathon participant',
    date: 'Oct 2025',
    detail:
      'In 24 hours, our team prototyped a student portal for International Girls Academy. I worked on a Next.js interface and moved spreadsheet data into Supabase.',
  },
  {
    company: 'Sponsors for Educational Opportunity',
    role: 'Tech Developer Intern',
    date: 'Jun – Aug 2025',
    detail:
      'On a four-person team, I built sign-in and a dashboard for CardNest. It turns spending CSVs into categorized totals and charts using Flask and pandas.',
  },
] as const

export const experiments = [
  {
    name: 'Alfredo Lab',
    description: 'Three mobile prototypes built with sample data.',
    detail:
      'I used ChatGPT Sites to try out touch shortcuts in Pocket Hub, an illustrated week outdoors, and a daily brief with quick and full reading modes.',
  },
  {
    name: 'Market Cards',
    description: 'A read-only research plugin for ChatGPT.',
    detail:
      'I separated company research from presentation. First the plugin gathers the information, then it turns each company into a consistent card for side-by-side reading on a phone.',
  },
] as const
