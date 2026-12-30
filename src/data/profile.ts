export type Job = { title: string; company: string; start: string; end: string | null; points: string[] };

export const profile = {
  name: 'Jomol Jose',
  headline: 'Web analytics & tag implementation',
  toolsLine: 'GA4 · GTM · Adobe Analytics · Tealium · Python',
  intro: 'I am a Senior Software Engineer at Indegene. I implement tags and analytics with GA4, GTM, Adobe Analytics and Tealium, and I automate checks with Python. I started in SEO in 2019.',
  location: 'India',
  linkedin: 'https://www.linkedin.com/in/jomol-jose/',
  email: 'jomoljose1997@gmail.com',
};

export const experience: Job[] = [
  { title: 'Senior Software Engineer', company: 'Indegene', start: '2026-08', end: null, points: [] },
  { title: 'Software Engineer', company: 'Indegene', start: '2023-10', end: '2026-08', points: ['Digital enablement and tag implementation'] },
  {
    title: 'Programmer Analyst', company: 'Cognizant', start: '2021-11', end: '2023-10',
    points: ['Universal Analytics to GA4 migration', 'GTM implementation', 'Dashboards and reporting'],
  },
  { title: 'SEO Analyst', company: 'OrisysIndia Consultancy Services', start: '2020-07', end: '2021-11', points: [] },
  { title: 'SEO Analyst', company: 'Infozign Technologies', start: '2019-05', end: '2020-07', points: [] },
  { title: 'Web Developer / SEO Intern', company: 'Nestsoft Technologies', start: '2018-12', end: '2019-03', points: [] },
];

export const focusAreas = [
  { title: 'Tag implementation', items: 'Google Tag Manager, Tealium' },
  { title: 'Analytics', items: 'GA4, GA4 migration, Adobe Analytics' },
  { title: 'Reporting', items: 'Reports and dashboards' },
  { title: 'Automation', items: 'Python, Playwright, Flask' },
  { title: 'SEO', items: 'Technical, on-page and off-page SEO' },
];

export const certificates: { name: string; issuer: string; issued: string; expires?: string }[] = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', issued: '2026-05', expires: '2029-05' },
  { name: 'Advanced Google Analytics 4 Implementation with Tag Manager', issuer: 'Udemy', issued: '2022-09' },
  { name: 'Implement Adobe Analytics', issuer: 'Udemy', issued: '2022-01' },
];

export const education = [
  { degree: 'Master of Computer Applications (MCA)', college: 'Marian College Kuttikkanam', years: '2017 to 2019' },
  { degree: 'Bachelor of Computer Applications (BCA)', college: 'Mar Sleeva College of Arts and Science', years: '2014 to 2017' },
];
