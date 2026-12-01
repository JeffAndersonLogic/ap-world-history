'use strict';

/**
 * The AP Exam Guide, the hub page and the guide-wide settings.
 *
 * `pages` is the guide's one declared list. The builder, validate.js, the test
 * and the teacher decks all read it, so adding a page here is the only step;
 * nothing scans the folder (the same rule as the eBook's VOLUMES).
 *
 * `links` are the College Board pages every guide page points to for real
 * scored samples. Checked live on 2026-12-01: the past-questions page listed
 * 2023 to 2026, with sample responses and commentary through 2025. Outbound
 * links are allowed only to collegeboard.org (scripts/test/ap-guide.test.js).
 */

module.exports = {
  outputFile: 'ap-guide/index.html',
  docTitle: 'The AP Exam Guide · BeHistorical',
  eyebrow: 'BeHistorical &nbsp;·&nbsp; The AP Exam Guide',
  titleHtml: 'The AP <em>Exam</em> Guide',
  deck: 'Every kind of question on the AP World History exam, one at a time: what it asks, how it is read, how to work it on the clock, and what a strong answer looks like.',
  howTo: [
    'Start with the question type you are practicing in class. Each page stands on its own.',
    'The writing moves on these pages are the same ones in your lessons’ Writing Move boxes, word for word.',
    'Every free-response page’s “how it is read” section shows the College Board’s own rubric wording, with the points each part is worth, so you can plan your time on exam day.'
  ],

  pages: ['short-answer', 'document-based', 'long-essay', 'multiple-choice'],

  links: {
    pastQuestions: {
      href: 'https://apcentral.collegeboard.org/courses/ap-world-history/exam/past-exam-questions',
      label: 'Past free-response questions, scoring guidelines and scored samples (College Board, AP Central)'
    },
    updates: {
      href: 'https://apcentral.collegeboard.org/courses/ap-history-exam-updates',
      label: 'What changed for the May 2027 exam (College Board, AP Central)'
    },
    ced: {
      href: 'https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description.pdf',
      label: 'The Course and Exam Description, with official sample questions (College Board, PDF)'
    }
  }
};
