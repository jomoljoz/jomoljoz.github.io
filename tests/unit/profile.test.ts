import { expect, test } from 'vitest';
import { profile, experience, focusAreas, certificates, education } from '../../src/data/profile';

test('profile and history match the spec', () => {
  expect(profile.headline).toBe('Web analytics & tag implementation');
  expect(profile.toolsLine).toBe('GA4 · GTM · Adobe Analytics · Tealium · Python');
  expect(profile.email).toBe('jomoljose1997@gmail.com');
  expect(profile.linkedin).toBe('https://www.linkedin.com/in/jomol-jose/');
  expect(profile.intro).toBe('I am a Senior Software Engineer at Indegene. I implement tags and analytics with GA4, GTM, Adobe Analytics and Tealium, and I automate checks with Python. I started in SEO in 2019.');
  expect(experience.map((j) => j.start)).toEqual(['2026-08', '2023-10', '2021-11', '2020-07', '2019-05', '2018-12']);
  expect(experience[0].end).toBeNull();
  expect(certificates).toHaveLength(3);
  expect(education).toHaveLength(2);
  expect(JSON.stringify({ profile, experience, focusAreas })).not.toMatch(/open to work|%/i);
});
