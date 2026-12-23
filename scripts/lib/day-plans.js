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
 * routine students already know, to two rooms whose block length is set per day:
 * most days are 90 minutes, and Silver's Wednesday, 2027-01-06, is 80 (Jeff,
 * 2026-12-19). Both rooms do every
 * activity and the same Checkpoint 2; on a shorter day the lecture examples are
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
      how: 'Open the 5.4 deck and go straight to these three slides. This class has not had a 5.4 lesson, so this is a first look, not a review: show each slide for a moment, then ask. Take quick answers aloud, or have students jot two lines; nothing is collected.',
      slides: [
        {
          phase: 'spread',
          show: 'No question yet. Walk the six stops in date order: Britain, then other parts of Europe, the United States, Russia and Japan.'
        },
        {
          phase: 'carriers',
          prompt: 'How did factory methods reach a new country?',
          listenFor: 'Three things traveled together: people who knew the machines (Slater, Cockerill, Hughes), machines from Britain (the Nuremberg engine, the Osaka spindles), and money to pay before the factory earned (the Boston merchants at Lowell).'
        },
        {
          phase: 'shares',
          prompt: 'Which regions gained or lost a share of world manufacturing between 1750 and 1900?',
          listenFor: 'Europe and the United States gained: about a quarter of the world\'s manufacturing in 1750, over four-fifths by 1900. China (about a third to about 6 percent) and India (about a quarter to under 2 percent) lost share. Say "estimates." A smaller share is not the same as making nothing: India and China kept making goods, much of it by hand.'
        }
      ],
      bridge: 'Ask who paid for the factories so far: private owners, like Arkwright at Cromford (Topic 5.3) and the Boston merchants at Lowell. The 5.6 deck\'s slide 6 starts from that rule, so this class needs it before slide 6. Then turn to 5.6 with the closing question on its BeReady slide: if factories made some countries strong, and you ruled a country without them, would you wait for private owners to build them, or build them yourself? If a student points out that Japan\'s stop on the map, the Osaka Spinning Company, was private: it was, and 5.6 shows the government building mills first, from 1872, then selling most of them from 1880.'
    },

    // Shared by both rooms, said once.
    notes: [
      'Skip the 5.6 deck\'s BeReady slide (slide 2) on this day. Its questions retrieve 5.3, 5.4 and 5.5, and this class meets 5.5 on Day 2; the opener and its bridge stand in for it.',
      'The 5.6 First & 10 says "Topic 5.5 showed how steam, steel, railroads, and the telegraph let industry make far more and reach far farther." This class meets 5.5 next class. If a student asks, say so; the reading does not need it to make sense.',
      'Work Time runs the four modules on the 5.6 deck\'s Work Time slide, in order. The minutes below replace the deck\'s own run of show for this day. Homework, as the board and Canvas say: finish Checkpoint 2, and any other required 5.6 module you did not complete in class.',
      'The deck\'s last slide says "Next, Topic 5.7." The next class is Topics 5.5 and 5.7 together, so say both.'
    ],

    plans: {
      green: {
        minutes: 90,
        steps: [
          { activity: 'opener', label: 'Opener: the 5.4 check', minutes: 8, slides: '5.4 deck, the three slides above', what: 'About a minute on the map, about two and a half minutes on each prompt, then the bridge.' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: '5.6 deck, slides 3 and 4', what: 'Pose the question over the 1872 railway print; show the six sections.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 12, slides: '5.6 deck, slide 5', what: 'Students read "Industry on Purpose" and build the two chains.' },
          { activity: 'lecture', label: 'The story', minutes: 25, slides: '5.6 deck, slides 6 to 18', what: 'The exception and Egypt (slides 6 to 10), Japan (11 to 15), the pattern and the difference (16 to 18), about two minutes faster than the deck\'s own pace.' },
          { activity: 'retell', label: 'Retell and say it in one sentence', minutes: 5, slides: '5.6 deck, slides 19 and 20', what: 'Students redraw the two chains; correct the myths here.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 36, slides: '5.6 deck, slide 21', what: 'Skill Builder, Checkpoint 1 with no coach, the Primary Source (the Charter Oath), then Checkpoint 2. Give feedback in the room.' },
          { activity: 'close', label: 'Landing sentence', minutes: 2, slides: '5.6 deck, slide 22', what: 'Land the answer.' }
        ]
      },
      silver: {
        minutes: 80,
        steps: [
          { activity: 'opener', label: 'Opener: the 5.4 check', minutes: 6, slides: '5.4 deck, the three slides above', what: 'The map briefly, then both prompts answered aloud, with no time to jot, then the bridge.' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: '5.6 deck, slides 3 and 4', what: 'As Green.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 12, slides: '5.6 deck, slide 5', what: 'The full reading time, as Green. Do not cut it.' },
          { activity: 'lecture', label: 'The story, with shorter examples', minutes: 19, slides: '5.6 deck, slides 6 to 18', what: 'Six minutes shorter than Green. Give each case one example, not every one: on slide 10 name the four causes and take one ranking, not a debate; on slide 12 read the article once and move on, because the Primary Source returns to the Oath in Work Time; skip slide 16, the everyday race model, because the Skill Builder models the same frame.' },
          { activity: 'retell', label: 'Retell and say it in one sentence', minutes: 4, slides: '5.6 deck, slides 19 and 20', what: 'One minute shorter: take the one-sentence answer from two students, not the whole room.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 36, slides: '5.6 deck, slide 21', what: 'Protected: the same 36 minutes as Green. Skill Builder, Checkpoint 1 with no coach, the Primary Source (the Charter Oath), then Checkpoint 2.' },
          { activity: 'close', label: 'Landing sentence', minutes: 1, slides: '5.6 deck, slide 22', what: 'One sentence, then dismiss.' }
        ]
      }
    }
  },
  {
    id: 'day-2',
    days: { green: '2027-01-07', silver: '2027-01-08' },
    lesson: { topic: '5.57' },
    deck: { topic: '5.5 and 5.7', href: 'topic-5-57-os.html' },
    summary: 'The combined lesson for Topics 5.5 and 5.7: one story in which new machines and new money build each other, on one page with its own deck. Both rooms meet for 90 minutes on this day (Silver meets on a Friday), so they run the same plan, the same five required modules and the same Checkpoint 2.',

    notes: [
      'This is the first day students meet 5.5. Day 1\'s 5.6 reading mentioned it; if a student says so, today is that story.',
      'The deck has two halves, technology (sections II to IV) and the economy (V to VII). Say the two hinges aloud, because Checkpoint 2 needs them: cheap wheat from far away needed free trade to reach British families (end of IV), and railways cost more than any family could pay (start of VI).',
      'Do not let the technology half eat the free-trade section: if time runs short, shorten slides 8 to 10, never slides 14 to 16.',
      'Work Time runs the four modules on the deck\'s Work Time slide, in order: Skill Builder, Checkpoint 1 with no coach, the Primary Source (Adam Smith), then Checkpoint 2. Students submit once, with Gather All My Work. Homework, as the board and Canvas say: finish Checkpoint 2 and any other required module, then submit once.',
      'The deck\'s last slide says "Next, Topic 5.8." The next class is Topics 5.8 and 5.9 together, closing with 5.10, so say so.'
    ],

    plans: {
      green: {
        minutes: 90,
        steps: [
          { activity: 'beready', label: 'BeReady', minutes: 4, slides: 'Deck, slide 2', what: 'Three prompts from memory (5.3, 4.5, 5.6), then the bridge: power and money, both scarce in 1750.' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: 'Deck, slides 3 and 4', what: 'Pose the question over the picture of the factory city; show the seven sections.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 15, slides: 'Deck, slide 5', what: 'Students read "Power, Money, and Markets" and build one chain. It covers two topics, so it is longer than one topic\'s reading. Do not cut it.' },
          { activity: 'lecture', label: 'The story', minutes: 27, slides: 'Deck, slides 6 to 22', what: 'Power and new methods (slides 6 to 10), reach (11 to 13), new rules for trade (14 to 16), new money and bigger business (17 to 20), cheaper goods for some (21 and 22).' },
          { activity: 'retell', label: 'Retell, then both objectives in a sentence', minutes: 5, slides: 'Deck, slides 23 to 25', what: 'Students redraw the five-link chain; correct the myths here; then one sentence for each topic.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 35, slides: 'Deck, slide 26', what: 'Skill Builder, Checkpoint 1 with no coach, the Primary Source (Adam Smith, 1776), then Checkpoint 2. Give feedback in the room; protect the writing time.' },
          { activity: 'close', label: 'Landing sentence', minutes: 2, slides: 'Deck, slide 27', what: 'Land the spine; Day 3 is 5.8 and 5.9.' }
        ]
      },
      silver: {
        minutes: 90,
        steps: [
          { activity: 'beready', label: 'BeReady', minutes: 4, slides: 'Deck, slide 2', what: 'As Green.' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: 'Deck, slides 3 and 4', what: 'As Green.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 15, slides: 'Deck, slide 5', what: 'As Green. Do not cut it.' },
          { activity: 'lecture', label: 'The story', minutes: 27, slides: 'Deck, slides 6 to 22', what: 'As Green.' },
          { activity: 'retell', label: 'Retell, then both objectives in a sentence', minutes: 5, slides: 'Deck, slides 23 to 25', what: 'As Green.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 35, slides: 'Deck, slide 26', what: 'As Green: the same modules, the same Checkpoint 2, the same protected writing time.' },
          { activity: 'close', label: 'Landing sentence', minutes: 2, slides: 'Deck, slide 27', what: 'As Green.' }
        ]
      }
    }
  },
  {
    id: 'day-3',
    days: { green: '2027-01-11', silver: '2027-01-12' },
    lesson: { topic: '5.89' },
    deck: { topic: '5.8 and 5.9, with 5.10', href: 'topic-5-89-os.html' },
    summary: 'The combined lesson for Topics 5.8 and 5.9, closing with 5.10: what industry changed in society, who answered and how, and how much changed, on one page with its own deck. Both rooms meet for 90 minutes on this day, so they run the same plan, the same five required modules and the same Checkpoint 2.',

    notes: [
      'The deck tells 5.9 first (sections I to III, what industry changed) and 5.8 second (IV to VI, who answered), then 5.10\'s question (VII). Say the hinge aloud, because Checkpoint 2 needs it: every change in I to III has an answer in IV to VI.',
      'Do not let Britain eat the old empires: if time runs short, shorten the 5.10 review slides (25 to 29), never slides 22 and 23 (the Ottoman Empire and Qing China).',
      'Do not give a verdict on how much changed. The deck gives the evidence and the frame (slide 30 and the retelling table); the judgment is the students\', in Checkpoint 2.',
      'Work Time runs the four modules on the deck\'s Work Time slide, in order: Skill Builder (Engels and the directory), Checkpoint 1 with no coach, the Primary Source (the Communist Manifesto), then Checkpoint 2. Students submit once, with Gather All My Work. Homework, as the board and Canvas say: finish Checkpoint 2 and any other required module, then submit once.',
      'No later class is on the schedule yet, so Canvas shows no due date for Day 3. Add Day 4 to the schedule, or type a homeworkDue, once the date is set.'
    ],

    plans: {
      green: {
        minutes: 90,
        steps: [
          { activity: 'beready', label: 'BeReady', minutes: 3, slides: 'Deck, slide 2', what: 'Three prompts from memory (5.7, 5.3, 5.5), then the bridge: what did industry do to the people who made the goods?' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: 'Deck, slides 3 and 4', what: 'Pose the question over the picture of families walking to the mills; show the seven sections.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 16, slides: 'Deck, slide 5', what: 'Students read "Industrial Society and Calls for Change" and keep three columns. It covers two topics and 5.10\'s question, so it is longer than one topic\'s reading. Do not cut it.' },
          { activity: 'lecture', label: 'The story', minutes: 31, slides: 'Deck, slides 6 to 30', what: 'A new ladder (slides 6 to 8), work and home (9 and 10), crowded cities and the sourcing model (11 to 15), workers and thinkers (16 to 19), reformers and governments (20 and 21), old empires (22 and 23), how much changed (24 to 30).' },
          { activity: 'retell', label: 'Retell, then both objectives in a sentence', minutes: 5, slides: 'Deck, slides 31 to 33', what: 'Students redraw the change-and-answer table; correct the myths here; then one sentence for each topic.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 32, slides: 'Deck, slide 34', what: 'Skill Builder, Checkpoint 1 with no coach, the Primary Source (Marx and Engels, 1848), then Checkpoint 2, the independent writing. Give feedback in the room; protect the writing time.' },
          { activity: 'close', label: 'Landing sentence', minutes: 1, slides: 'Deck, slide 35', what: 'Land the spine; next is Unit 6.' }
        ]
      },
      silver: {
        minutes: 90,
        steps: [
          { activity: 'beready', label: 'BeReady', minutes: 3, slides: 'Deck, slide 2', what: 'As Green.' },
          { activity: 'launch', label: 'The question and the road map', minutes: 2, slides: 'Deck, slides 3 and 4', what: 'As Green.' },
          { activity: 'first10', label: 'First & 10 (Module 02)', minutes: 16, slides: 'Deck, slide 5', what: 'As Green. Do not cut it.' },
          { activity: 'lecture', label: 'The story', minutes: 31, slides: 'Deck, slides 6 to 30', what: 'As Green.' },
          { activity: 'retell', label: 'Retell, then both objectives in a sentence', minutes: 5, slides: 'Deck, slides 31 to 33', what: 'As Green.' },
          { activity: 'worktime', label: 'Work Time: 05, 06, 08, 10', minutes: 32, slides: 'Deck, slide 34', what: 'As Green: the same modules, the same Checkpoint 2, the same protected writing time.' },
          { activity: 'close', label: 'Landing sentence', minutes: 1, slides: 'Deck, slide 35', what: 'As Green.' }
        ]
      }
    }
  }
];

module.exports = { DAY_PLANS };
