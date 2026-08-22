/**
 * @file tests/templateService.test.ts
 * @description Unit tests for template retrieval and LaTeX rendering.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { TemplateService, ResumeData } from '../backend/services/templateService.js';

test('TemplateService - retrieves list of templates', () => {
  const templates = TemplateService.getTemplates();
  assert.ok(Array.isArray(templates));
  assert.ok(templates.length >= 12);
  assert.equal(templates[0].id, 'jakes_resume');
});

test('TemplateService - renders LaTeX template with sample data', () => {
  const sampleResume: ResumeData = {
    personalInfo: {
      fullName: 'Alice Developer',
      email: 'alice@example.com',
      phone: '555-1234',
      location: 'Seattle, WA',
      linkedIn: 'https://linkedin.com/in/alice',
      gitHub: 'https://github.com/alice',
      portfolio: 'https://alice.dev',
      summary: 'Senior Engineer specializing in React & Node.',
    },
    education: [
      {
        institution: 'University of Washington',
        degree: 'B.S.',
        field: 'Computer Science',
        startDate: '2018',
        endDate: '2022',
        gpa: '3.9',
      },
    ],
    experience: [
      {
        company: 'TechCorp',
        role: 'Senior Software Engineer',
        startDate: '2022',
        endDate: 'Present',
        location: 'Seattle, WA',
        bulletPoints: ['Architected microservices handling 10M requests/day.'],
      },
    ],
    projects: [
      {
        name: 'LaTeX Builder',
        description: 'Open source resume tool.',
        technologies: ['React', 'Express', 'Tectonic'],
        bulletPoints: ['Built live PDF renderer.'],
      },
    ],
    skills: {
      languages: ['TypeScript', 'Python'],
      frameworks: ['React', 'Express'],
      databases: ['PostgreSQL'],
      tools: ['Docker', 'Git'],
      cloud: ['AWS'],
    },
  };

  const rendered = TemplateService.renderLatex('minimal_ats', sampleResume);
  assert.ok(rendered.includes('Alice Developer'));
  assert.ok(rendered.includes('TechCorp'));
  assert.ok(rendered.includes('TypeScript'));
  assert.ok(rendered.includes('\\begin{document}'));
});
