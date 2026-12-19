'use strict';

/**
 * TEACHER DAY PLANS for the paired-lesson days of the January 2027 pilot.
 *
 * Teacher-only. Built into teacher/day-plans.html by scripts/build-day-plans.js
 * and opened from the command center's Today panel on the day itself. Never
 * linked from a student page, and the minutes never reach a student surface:
 * the board, Canvas and the lesson pages carry none of this.
 *
 * Why it exists. A paired day teaches more than one topic number inside the
 * routine students already know, to two rooms on two block lengths: Green
 * meets for 90 minutes, Silver for 80 (Jeff, 2026-12-19). Both rooms do every
 * activity and the same Checkpoint 2; on Silver's day the lecture examples are
 * shorter, and the students' own writing time is protected. The decks carry
 * one plan each, for one topic, so the day's plan lives here instead, and the
 * decks stay exactly as they are on an ordinary day.
 *
 * What is written here, and what is not. The opener reuses existing deck
 * slides by their `phase` id; build-day-plans.js reads the slide number, title
 * and Key Concept from the deck itself, so nothing here retells the history.
 * The prompts and the listen-for lines are drawn from those slides' own text
 * and notes. Nothing here gives away a Checkpoint answer of the day's lesson.
 *
 * Each plan names the schedule days it serves; the build fails if the schedule
 * no longer has them, if a cohort's steps do not add up to its block, if the
 * two rooms do not run the same activities, or if the Work Time step does not
 * name every module the schedule requires that day.
 */

const DAY_PLANS = [
  {
    id: 'day-1',
    // The schedule days this plan serves: assets/data/announcements-schedule.js.
    days: { green: '2027-01-05', silver: '2027-01-06' },
    lesson: { topic: '5.6', opensWith: '5.4' },
    deck: { topic: '5.6', href: 'topic-5-6-os.html' },
    summary: 'The existing 5.6 lesson and deck, unchanged, opened by a short check on Topic 5.4. Students answer the two opener questions aloud or jot two lines; nothing extra is turned in. The five required modules and Checkpoint 2 are the same in both rooms.',

    opener: {
      deck: { topic: '5.4', href: 'topic-5-4-os.html', base: 'teacher/data/topic-5-4-teaching-base.js' },
      how: 'Open the 5.4 deck and go straight to these two slides. This class has not had a 5.4 lesson, so show each slide for a moment, then ask. Take quick answers aloud, or have students jot two lines; nothing is collected.',
      slides: [
        {
          phase: 'spread',
          prompt: 'How did factory methods reach a new country?',
          listenFor: 'Someone brought them: people who knew the machines (Slater in the United States, Cockerill in Belgium, Hughes in Russia), British machines (the English engine on the 1835 German railway, the spindles in Osaka), and money to pay before the factory earned. The map shows where they went: other parts of Europe, the United States, Russia and Japan.',
          backup: 'If the room is stuck on "how," the next 5.4 slide, "Three things traveled together.", names the three carriers: people, machines and money.'
        },
        {
          phase: 'shares',
          prompt: 'Which regions gained or lost a share of world manufacturing between 1750 and 1900?',
          listenFor: 'Europe and the United States gained: about a quarter of the world\'s manufacturing in 1750, over four-fifths by 1900. China (about a third to about 6 percent) and India (about a quarter to under 2 percent) lost share. Say "estimates." A smaller share is not the same as making nothing: India and China kept making goods, much of it by hand.'
        }
      ],
      bridge: 'Japan is the last stop on the 5.4 map. Turn to 5.6 with the question on its BeReady slide: if factories made some countries strong, and you ruled a country without them, would you wait for private owners to build them, or build them yourself?'
    },

    // Shared by both rooms, said once.
    notes: [
      'Skip the 5.6 deck\'s BeReady slide (slide 2) on this day. Its questions retrieve 5.4 and 5.5, and this class meets 5.5 on Day 2; the opener stands in for it. Ask its closing question aloud as the bridge (above).',
      'The 5.6 First & 10 says "Topic 5.5 showed how steam, steel, railroads, and the telegraph let industry make far more." This class meets 5.5 next class. If a student asks, say so; the reading does not need it to make sense.',
      'Work Time runs the four modules on the 5.6 deck\'s Work Time slide, in order. Checkpoint 2 not finished in class is homework, due at the next class.'
    ],

    plans: {
      green: {
        minutes: 90,
        steps: [
          { activity: 'opener', label: 'Opener: the 5.4 check', minutes: 8, slides: '5.4 deck, the two slides above', what: 'Both prompts, about four minutes a slide, then the bridge.' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: '5.6 deck, slides 3 and 4', what: 'Pose the question over the 1872 railway print; show the six sections.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 12, slides: '5.6 deck, slide 5', what: 'Students read "Industry on Purpose" and build the two chains.' },
          { activity: 'lecture', label: 'The story', minutes: 25, slides: '5.6 deck, slides 6 to 18', what: 'Egypt (slides 6 to 10), Japan (11 to 15), the pattern and the difference (16 to 18), at the deck\'s own pace.' },
          { activity: 'retell', label: 'Retell and say it in one sentence', minutes: 5, slides: '5.6 deck, slides 19 and 20', what: 'Students redraw the two chains; correct the myths here.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 36, slides: '5.6 deck, slide 21', what: 'Skill Builder, Checkpoint 1 with no coach, the Primary Source (the Charter Oath), then Checkpoint 2. Give feedback in the room.' },
          { activity: 'close', label: 'Landing sentence', minutes: 2, slides: '5.6 deck, slide 22', what: 'Land the answer.' }
        ]
      },
      silver: {
        minutes: 80,
        steps: [
          { activity: 'opener', label: 'Opener: the 5.4 check', minutes: 6, slides: '5.4 deck, the two slides above', what: 'Both prompts, aloud only, then the bridge.' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: '5.6 deck, slides 3 and 4', what: 'As Green.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 12, slides: '5.6 deck, slide 5', what: 'The full reading time, as Green. Do not cut it.' },
          { activity: 'lecture', label: 'The story, with shorter examples', minutes: 19, slides: '5.6 deck, slides 6 to 18', what: 'Six minutes shorter than Green. Give each case one example, not every one: on slide 10 name the four causes and take one ranking, not a debate; on slide 12 read Article 5 only, because the Primary Source returns to the Oath in Work Time; skip slide 16, the everyday race model, because the Skill Builder models the same frame.' },
          { activity: 'retell', label: 'Retell and say it in one sentence', minutes: 4, slides: '5.6 deck, slides 19 and 20', what: 'One minute shorter: take the one-sentence answer from two students, not the whole room.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 36, slides: '5.6 deck, slide 21', what: 'Protected: the same 36 minutes as Green. Skill Builder, Checkpoint 1 with no coach, the Primary Source (the Charter Oath), then Checkpoint 2.' },
          { activity: 'close', label: 'Landing sentence', minutes: 1, slides: '5.6 deck, slide 22', what: 'One sentence, then dismiss.' }
        ]
      }
    }
  }
];

module.exports = { DAY_PLANS };
