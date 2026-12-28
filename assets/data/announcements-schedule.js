/* =========================================================
   BEHISTORICAL ANNOUNCEMENTS, THE SCHEDULE
   =========================================================

   THIS is the file you edit. Give a date, a cohort, and a topic
   number, and the learning targets and success criteria come
   straight out of that lesson's own data file.

   After editing, run:

       node scripts/build-announcements.js
       node scripts/build-canvas-events.js

   The first writes assets/data/announcements.js, which the
   classroom board reads. The second writes the paste-ready Canvas
   calendar events. Never edit either output by hand.

   ---------------------------------------------------------
   GREEN AND SILVER

   This is an alternating block. School days alternate strictly,
   Green then Silver, and each topic is taught to Green first and
   to Silver at the next meeting. They are DIFFERENT STUDENTS, so
   a topic is not a two-day arc: it is one 90-minute block, taught
   twice, to two rooms that never see each other's work.

   That is why every day carries a `cohort`, and why homework is
   written on BOTH of a topic's days rather than once on the
   second. The old file had one homework entry per topic pair,
   posted on the last day of the pair. On an alternating block
   that lands every assignment in front of one cohort and every
   blank row in front of the other: Green went into Topic 1.2
   with no reading assigned, and Silver's said due Friday, which
   is not a day Silver is in the building.

   The due date is NOT typed here. The builder derives it from the
   next date in this list carrying the same cohort, so a holiday,
   a snow day or a schedule change moves every due date with it by
   deleting one row. Type `homeworkDue` only to override.

   TOPIC NUMBERS you can use:

       F0 to F5        the Foundations meetings
       1.1 to 1.7      Unit 1
       2.1 to 2.7      Unit 2
       3.1 to 3.4      Unit 3
       4.1 to 4.8      Unit 4
       5.1 to 5.10     Unit 5
       6.1 to 6.8      Unit 6
       7.1 to 7.9      Unit 7
       8.1 to 8.9      Unit 8
       9.1 to 9.9      Unit 9
       5.57, 5.89      combined lessons, one page teaching two topics
                       (scripts/lib/combined-lessons.js); the board and
                       Canvas print their topic numbers, never this id

   A DAY ENTRY:

       date         required, 'YYYY-MM-DD'
       cohort       required, 'green' or 'silver'
       topic        the topic number above. This fills in the unit,
                    the title, the learning targets, and the
                    success criteria automatically.
       homework     plain tasks that leave the room tonight. One can
                    be a string; two or more go in a list.
       reading      a required-reading assignment, written as
                    structure rather than one long sentence, so the
                    board and Canvas both print real bullets:

                        reading: {
                          for: '1.3',                  // topic it prepares
                          where: 'ebook/unit-1.html',
                          required: ['01 ...', '02 ...'],
                          recommended: ['05 ...']      // optional
                        }

       modules      the modules this topic's Canvas assignment
                    actually requires, read off its DO THESE N row.
                    A topic runs ten cards and the assignment
                    collects a subset, so this is the normal case,
                    not a short-day exception:

                        modules: ['01', '02', '05', '06', '08', '10']

                    Only the numbers. The names still come from the
                    lesson, so a module cannot be renamed on the
                    board and nowhere else, and a number the topic
                    does not run fails the build.

                    BOTH of a topic's days must name the same list.
                    Canvas has one assignment per topic and splits
                    only the dates, so two rooms with two lists
                    cannot be expressed as one object.

                    Leave it out and the board lists all ten and no
                    Canvas assignment is generated for that topic.

       opensWith    optional, a topic number the class opens with a
                    short check on, before the day's own topic:
                    opensWith: '5.4' on a 5.6 day. The board and Canvas
                    then name both numbers ("5.4 + 5.6"). Both rooms
                    must open the same way.
       homeworkDue  optional override, e.g. 'Friday'. Leave it out
                    and the builder uses this cohort's next meeting.
       note         optional one line callout ('Bring your Chromebook')
       repeatsCohort  only when the school breaks the alternation on
                    purpose (finals week): a sentence saying why this
                    day has the same cohort as the class day before it.
                    Without it, two in a row fails the push.
       canvasEventIn  only when a day cannot be one generated Canvas
                    event per cohort (finals, split by period): the
                    file in docs/canvas/ that holds its event instead.
                    The generator skips the day and lists it, and the
                    push fails if that file does not name the date.

   OVERRIDES, for when the lesson wording is too long to project:

       topicTitle       replaces the topic title on the screen
       learningTargets  a list of plain strings, replaces the generated ones
       successCriteria  a list of plain strings, replaces the generated ones

   A day with no `topic` is fine, just write the fields yourself.

   ========================================================= */

window.BEHISTORICAL_SCHEDULE = {

  settings: {
    courseName: 'AP World History',
    // Blank on purpose, so nothing personal projects on the screen.
    teacherName: '',
    roomName: '',
    slideSeconds: 15,
    apExamDate: '2027-05-06'
  },

  /* ---------------------------------------------------------
     THE CALENDAR
     One row per class day. Green first, Silver next meeting.
     --------------------------------------------------------- */
  days: [

    /* ---- Foundations 0 ---------------------------------- */
    {
      date: '2026-08-06',
      cohort: 'green',
      topic: 'F0',
      homework: [
        'Complete your F0 responses and submit them in Canvas.',
        'Read Theme 1, page 18, in the eBook.'
      ]
    },
    {
      date: '2026-08-07',
      cohort: 'silver',
      topic: 'F0',
      homework: [
        'Complete your F0 responses and submit them in Canvas.',
        'Read Theme 1, page 18, in the eBook.'
      ]
    },

    /* ---- Foundations 1 ---------------------------------- */
    {
      date: '2026-08-10',
      cohort: 'green',
      topic: 'F1',
      homework: [
        'Finish the Foundations 1 modules for Geography Shapes Civilization.',
        'Read Theme 2, Cultural Developments and Interactions, pages 19 and 20, in the eBook.'
      ]
    },
    {
      date: '2026-08-11',
      cohort: 'silver',
      topic: 'F1',
      homework: [
        'Finish the Foundations 1 modules for Geography Shapes Civilization.',
        'Read Theme 2, Cultural Developments and Interactions, pages 19 and 20, in the eBook.'
      ]
    },

    /* ---- Foundations 2 ---------------------------------- */
    { date: '2026-08-12', cohort: 'green',  topic: 'F2', homework: '' },
    { date: '2026-08-13', cohort: 'silver', topic: 'F2', homework: '' },

    /* ---- Foundations 3 ---------------------------------- */
    { date: '2026-08-14', cohort: 'green',  topic: 'F3', homework: '' },
    { date: '2026-08-17', cohort: 'silver', topic: 'F3', homework: '' },

    /* ---- Foundations 4 ---------------------------------- */
    { date: '2026-08-18', cohort: 'green',  topic: 'F4', homework: '' },
    { date: '2026-08-19', cohort: 'silver', topic: 'F4', homework: '' },

    /* ---- Foundations 5 ---------------------------------- */
    { date: '2026-08-20', cohort: 'green',  topic: 'F5', homework: '' },
    { date: '2026-08-21', cohort: 'silver', topic: 'F5', homework: '' },

    /* ---- Foundations Assessment ------------------------- */
    // The Topic 1.1 reading is assigned at the end of each cohort's own
    // assessment day, due at that cohort's next meeting. One Canvas
    // assignment naming every required section, not one per section.
    {
      date: '2026-08-24',
      cohort: 'green',
      topicTitle: 'Foundations Assessment',
      unit: 'Foundations',
      reading: {
        for: '1.1',
        where: 'ebook/unit-1.html',
        required: [
          '01 The Founding Problem',
          '02 The Exam',
          '03 Neo-Confucianism',
          '04 The Economy',
          '05 The Frontier and the End'
        ]
      }
    },
    {
      date: '2026-08-25',
      cohort: 'silver',
      topicTitle: 'Foundations Assessment',
      unit: 'Foundations',
      reading: {
        for: '1.1',
        where: 'ebook/unit-1.html',
        required: [
          '01 The Founding Problem',
          '02 The Exam',
          '03 Neo-Confucianism',
          '04 The Economy',
          '05 The Frontier and the End'
        ]
      }
    },

    /* ---- Topic 1.1, Song China -------------------------- */
    {
      date: '2026-08-26',
      cohort: 'green',
      topic: '1.1',
      reading: {
        for: '1.2',
        where: 'ebook/unit-1.html',
        required: [
          '01 The Unraveling of the Caliphate',
          '02 The Turkic Successor States',
          '03 How Islam Actually Spread',
          '04 The Knowledge Machine'
        ],
        recommended: ['05 Who Was on Top, and Who Was Not']
      }
    },
    {
      date: '2026-08-27',
      cohort: 'silver',
      topic: '1.1',
      reading: {
        for: '1.2',
        where: 'ebook/unit-1.html',
        required: [
          '01 The Unraveling of the Caliphate',
          '02 The Turkic Successor States',
          '03 How Islam Actually Spread',
          '04 The Knowledge Machine'
        ],
        recommended: ['05 Who Was on Top, and Who Was Not']
      }
    },

    /* ---- Topic 1.2, Dar al-Islam ------------------------ */
    {
      date: '2026-08-28',
      cohort: 'green',
      topic: '1.2',
      homework: 'Finish BeInTheRoom, the scholars council, if it did not fit in the block.',
      reading: {
        for: '1.3',
        where: 'ebook/unit-1.html',
        required: [
          '01 South Asia After the Sultanate Arrived',
          '02 Belief and the Social Order in South Asia',
          '03 The Sea States',
          '04 The Land States',
          '05 Religion as Governance'
        ]
      }
    },
    {
      date: '2026-08-31',
      cohort: 'silver',
      topic: '1.2',
      homework: 'Finish BeInTheRoom, the scholars council, if it did not fit in the block.',
      reading: {
        for: '1.3',
        where: 'ebook/unit-1.html',
        required: [
          '01 South Asia After the Sultanate Arrived',
          '02 Belief and the Social Order in South Asia',
          '03 The Sea States',
          '04 The Land States',
          '05 Religion as Governance'
        ]
      }
    },

    /* ---- Topic 1.3, South and Southeast Asia ------------ */
    {
      date: '2026-09-01',
      cohort: 'green',
      topic: '1.3',
      reading: {
        for: '1.4',
        where: 'ebook/unit-1.html',
        required: [
          '01 The Maya City-States',
          '02 The Mexica',
          '03 The Inca',
          '04 North America',
          '05 The Evidence, and Who Wrote It'
        ]
      }
    },
    {
      date: '2026-09-02',
      cohort: 'silver',
      topic: '1.3',
      reading: {
        for: '1.4',
        where: 'ebook/unit-1.html',
        required: [
          '01 The Maya City-States',
          '02 The Mexica',
          '03 The Inca',
          '04 North America',
          '05 The Evidence, and Who Wrote It'
        ]
      }
    },

    /* ---- Topic 1.4, The Americas ------------------------ */
    // Green's 1.5 reading crosses the long weekend: Monday 9/7 is Labor Day,
    // so Green's next meeting is Tuesday 9/8. The builder works that out
    // from the calendar below rather than from a typed due date.
    {
      date: '2026-09-03',
      cohort: 'green',
      topic: '1.4',
      reading: {
        for: '1.5',
        where: 'ebook/unit-1.html',
        required: [
          '02 The Hausa City-States',
          '03 Great Zimbabwe',
          '05 Ethiopia'
        ],
        recommended: ['01 Mali', '04 The Swahili Coast']
      }
    },
    {
      date: '2026-09-04',
      cohort: 'silver',
      topic: '1.4',
      reading: {
        for: '1.5',
        where: 'ebook/unit-1.html',
        required: [
          '02 The Hausa City-States',
          '03 Great Zimbabwe',
          '05 Ethiopia'
        ],
        recommended: ['01 Mali', '04 The Swahili Coast']
      }
    },

    /* ---- Topic 1.5, Africa ------------------------------ */
    // Monday 9/7 is Labor Day, so this block starts Tuesday.
    {
      date: '2026-09-08',
      cohort: 'green',
      topic: '1.5',
      modules: ['01', '02', '05', '06', '08', '10'],
      reading: {
        for: '1.6',
        where: 'ebook/unit-1.html',
        required: [
          '01 Fragmentation',
          '02 The Church',
          '03 The Monarchies',
          '04 Towns, Guilds, and the Commercial Revolution'
        ],
        recommended: ['05 The Fourteenth-Century Crisis']
      }
    },
    {
      date: '2026-09-09',
      cohort: 'silver',
      topic: '1.5',
      modules: ['01', '02', '05', '06', '08', '10'],
      reading: {
        for: '1.6',
        where: 'ebook/unit-1.html',
        required: [
          '01 Fragmentation',
          '02 The Church',
          '03 The Monarchies',
          '04 Towns, Guilds, and the Commercial Revolution'
        ],
        recommended: ['05 The Fourteenth-Century Crisis']
      }
    },

    /* ---- Topic 1.6, Europe ------------------------------ */
    // 9/10 and 9/11 confirmed against the Canvas assignment for 1.6, which
    // names Green Thursday September 10 and Silver Friday September 11.
    {
      date: '2026-09-10',
      cohort: 'green',
      topic: '1.6',
      modules: ['02', '05', '06', '09', '10'],
      reading: {
        for: '1.7',
        where: 'ebook/unit-1.html',
        required: [
          '01 What Comparison Actually Is',
          '05 Writing It Without Collapsing'
        ],
        note: 'Sections 02 to 04 are reference material for building your comparison, not required reading.'
      }
    },
    {
      date: '2026-09-11',
      cohort: 'silver',
      topic: '1.6',
      modules: ['02', '05', '06', '09', '10'],
      reading: {
        for: '1.7',
        where: 'ebook/unit-1.html',
        required: [
          '01 What Comparison Actually Is',
          '05 Writing It Without Collapsing'
        ],
        note: 'Sections 02 to 04 are reference material for building your comparison, not required reading.'
      }
    },

    /* ---- Topic 1.7, Comparison -------------------------- */
    // 9/14 and 9/15 confirmed by Jeff on 2026-09-14: Green Monday
    // September 14, Silver Tuesday September 15.
    {
      date: '2026-09-14',
      cohort: 'green',
      topic: '1.7',
      modules: ['02', '05', '06', '07', '09'],
      reading: {
        for: '2.1',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Road at Its Peak",
          "02 The Caravan as a Firm",
          "03 Caravanserai and Credit",
          "04 Demand and Productive Response"
        ]
      }
    },
    {
      date: '2026-09-15',
      cohort: 'silver',
      topic: '1.7',
      modules: ['02', '05', '06', '07', '09'],
      reading: {
        for: '2.1',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Road at Its Peak",
          "02 The Caravan as a Firm",
          "03 Caravanserai and Credit",
          "04 Demand and Productive Response"
        ]
      }
    },

    /* ---- Topic 2.1, Silk Roads --------------------------- */
    // Unit 2 dates and required-module subsets are the current Canvas schedule.
    {
      date: '2026-09-16',
      cohort: 'green',
      topic: '2.1',
      modules: ['01', '02', '06', '10'],
      note: 'Unit 1 Quiz at the start of class today.',
      reading: {
        for: '2.2',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Steppe Problem, and What Temujin Changed",
          "02 How They Won",
          "03 How They Ruled",
          "04 What Moved Under Them"
        ]
      }
    },
    {
      date: '2026-09-17',
      cohort: 'silver',
      topic: '2.1',
      modules: ['01', '02', '06', '10'],
      note: 'Unit 1 Quiz at the start of class today.',
      reading: {
        for: '2.2',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Steppe Problem, and What Temujin Changed",
          "02 How They Won",
          "03 How They Ruled",
          "04 What Moved Under Them"
        ]
      }
    },

    /* ---- Topic 2.2, Mongol Empire ------------------------ */
    {
      date: '2026-09-18',
      cohort: 'green',
      topic: '2.2',
      modules: ['01', '02', '05', '06', '09', '10'],
      reading: {
        for: '2.3',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Ships and the Sky",
          "02 What a Shipload Changes",
          "03 The Port City, and Trade Without a Policeman",
          "04 The Merchant Communities"
        ]
      }
    },
    {
      date: '2026-09-21',
      cohort: 'silver',
      topic: '2.2',
      modules: ['01', '02', '05', '06', '09', '10'],
      reading: {
        for: '2.3',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Ships and the Sky",
          "02 What a Shipload Changes",
          "03 The Port City, and Trade Without a Policeman",
          "04 The Merchant Communities"
        ]
      }
    },

    /* ---- Topic 2.3, Indian Ocean -------------------------- */
    {
      date: '2026-09-22',
      cohort: 'green',
      topic: '2.3',
      modules: ['01', '02', '06', '07', '09', '10'],
      reading: {
        for: '2.4',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Desert, and the Animal That Solved It",
          "02 Gold and Salt",
          "03 The Caravan Cities, and Who Took a Cut",
          "04 What Islam Did for the Trade"
        ]
      }
    },
    {
      date: '2026-09-23',
      cohort: 'silver',
      topic: '2.3',
      modules: ['01', '02', '06', '07', '09', '10'],
      reading: {
        for: '2.4',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Desert, and the Animal That Solved It",
          "02 Gold and Salt",
          "03 The Caravan Cities, and Who Took a Cut",
          "04 What Islam Did for the Trade"
        ]
      }
    },

    /* ---- Topic 2.4, Trans-Saharan Trade ------------------- */
    {
      date: '2026-09-24',
      cohort: 'green',
      topic: '2.4',
      modules: ['01', '02', '05', '06', '10'],
      reading: {
        for: '2.5',
        where: 'ebook/unit-2.html',
        required: [
          "01 How a Thing Travels",
          "02 Religions in Motion",
          "03 Techniques, With Dates",
          "04 Cities Rise, Cities Decline"
        ]
      }
    },
    {
      date: '2026-09-25',
      cohort: 'silver',
      topic: '2.4',
      modules: ['01', '02', '05', '06', '10'],
      reading: {
        for: '2.5',
        where: 'ebook/unit-2.html',
        required: [
          "01 How a Thing Travels",
          "02 Religions in Motion",
          "03 Techniques, With Dates",
          "04 Cities Rise, Cities Decline"
        ]
      }
    },

    /* ---- Topic 2.5, Cultural Consequences ----------------- */
    {
      date: '2026-09-28',
      cohort: 'green',
      topic: '2.5',
      modules: ['02', '06', '08', '10'],
      reading: {
        for: '2.6',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Pathway",
          "02 The Same Mortality, Opposite Results",
          "03 Three Required Crop Diffusion Cases",
          "04 Living Things on the Move"
        ]
      }
    },
    {
      date: '2026-09-29',
      cohort: 'silver',
      topic: '2.5',
      modules: ['02', '06', '08', '10'],
      reading: {
        for: '2.6',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Pathway",
          "02 The Same Mortality, Opposite Results",
          "03 Three Required Crop Diffusion Cases",
          "04 Living Things on the Move"
        ]
      }
    },

    /* ---- Topic 2.6, Environmental Consequences ------------ */
    {
      date: '2026-09-30',
      cohort: 'green',
      topic: '2.6',
      modules: ['01', '02', '06', '09', '10'],
      reading: {
        for: '2.7',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Three Profiles",
          "02 What All Three Shared",
          "03 What Differed, and the One Mechanism Behind It",
          "04 Consequences Compared"
        ]
      }
    },
    {
      date: '2026-10-01',
      cohort: 'silver',
      topic: '2.6',
      modules: ['01', '02', '06', '09', '10'],
      reading: {
        for: '2.7',
        where: 'ebook/unit-2.html',
        required: [
          "01 The Three Profiles",
          "02 What All Three Shared",
          "03 What Differed, and the One Mechanism Behind It",
          "04 Consequences Compared"
        ]
      }
    },

    /* ---- Topic 2.7, Comparison ----------------------------- */
    // The last topic before the Eras 2 Exam, so tonight's work is exam
    // review: the Unit 1 and Unit 2 Progress Checks in AP Classroom and the
    // Eras 2 study guide. There is no later class day in this list before
    // the exam, so the due date is typed: each cohort's own exam day.
    // `outsideWork` and `resources` are read by build-canvas-events.js and
    // become clickable links in the Canvas event and assignment; the plain
    // homework lines carry the same tasks to the board.
    // Module 09 exists for 2.7, but the Canvas required-work subset
    // intentionally remains 05, 06, 07, and 10. BeInTheRoom is optional.
    {
      date: '2026-10-02',
      cohort: 'green',
      topic: '2.7',
      modules: ['05', '06', '07', '10'],
      homework: [
        'Complete the Unit 1 and Unit 2 Progress Checks in AP Classroom before your Eras 2 Exam.',
        'Study with the Eras 2 Exam Study Guide, linked in Canvas and on the Unit 1 and Unit 2 pages.'
      ],
      homeworkDue: 'Wednesday, October 7',
      outsideWork: {
        where: 'AP Classroom',
        href: 'https://apclassroom.collegeboard.org/',
        tasks: ['Unit 1 Progress Check', 'Unit 2 Progress Check'],
        note: 'Sign in with your College Board account, open AP World History: Modern, and find both progress checks under Assignments. Complete every part your teacher has unlocked there before your Eras 2 Exam.'
      },
      resources: [
        { text: 'Eras 2 Exam Study Guide', href: 'study-guides/era-2-exam-study-guide.html', desc: 'Units 1 and 2, c. 1200 to c. 1450.' }
      ]
    },
    {
      date: '2026-10-05',
      cohort: 'silver',
      topic: '2.7',
      modules: ['05', '06', '07', '10'],
      homework: [
        'Complete the Unit 1 and Unit 2 Progress Checks in AP Classroom before your Eras 2 Exam.',
        'Study with the Eras 2 Exam Study Guide, linked in Canvas and on the Unit 1 and Unit 2 pages.'
      ],
      homeworkDue: 'Thursday, October 8',
      outsideWork: {
        where: 'AP Classroom',
        href: 'https://apclassroom.collegeboard.org/',
        tasks: ['Unit 1 Progress Check', 'Unit 2 Progress Check'],
        note: 'Sign in with your College Board account, open AP World History: Modern, and find both progress checks under Assignments. Complete every part your teacher has unlocked there before your Eras 2 Exam.'
      },
      resources: [
        { text: 'Eras 2 Exam Study Guide', href: 'study-guides/era-2-exam-study-guide.html', desc: 'Units 1 and 2, c. 1200 to c. 1450.' }
      ]
    },

    /* ---- Eras 2 Exam ---------------------------------------- */
    // The exam is its own class-day entry so the TODAY board shows the
    // assessment, exam-aligned learning targets and success criteria, and
    // the simple 3.1 eBook reading that follows it.
    {
      date: '2026-10-07',
      cohort: 'green',
      topicTitle: 'Eras 2 Exam, c. 1200 to c. 1450',
      unit: 'Units 1 and 2',
      learningTargets: [
        'I can explain and compare how states developed, maintained power, and organized societies across different regions from c. 1200 to c. 1450.',
        'I can explain the causes and effects of the growth of the Silk Roads, Indian Ocean, and Trans-Saharan trade networks.',
        'I can analyze how increased connectivity led to cultural, technological, economic, and environmental change across Afro-Eurasia.'
      ],
      successCriteria: [
        'I can use specific historical evidence from multiple regions to explain similarities and differences in state building and governance.',
        'I can connect transportation technology, commercial practices, empire building, and environmental knowledge to the growth of long-distance trade.',
        'I can use historical reasoning, especially causation and comparison, to explain how exchange networks changed societies.'
      ],
      homework: 'Read the 3.1 eBook — Empires Expand.'
    },
    {
      date: '2026-10-08',
      cohort: 'silver',
      topicTitle: 'Eras 2 Exam, c. 1200 to c. 1450',
      unit: 'Units 1 and 2',
      learningTargets: [
        'I can explain and compare how states developed, maintained power, and organized societies across different regions from c. 1200 to c. 1450.',
        'I can explain the causes and effects of the growth of the Silk Roads, Indian Ocean, and Trans-Saharan trade networks.',
        'I can analyze how increased connectivity led to cultural, technological, economic, and environmental change across Afro-Eurasia.'
      ],
      successCriteria: [
        'I can use specific historical evidence from multiple regions to explain similarities and differences in state building and governance.',
        'I can connect transportation technology, commercial practices, empire building, and environmental knowledge to the growth of long-distance trade.',
        'I can use historical reasoning, especially causation and comparison, to explain how exchange networks changed societies.'
      ],
      homework: 'Read the 3.1 eBook — Empires Expand.'
    },

    /* ---- Topic 3.1, Empires Expand ------------------------- */
    // Green Friday 2026-10-09, the first class after the Eras 2 exam. Silver
    // Monday 2026-10-19, the first Monday back after fall break (dates from
    // Jeff, 2026-10-04; the repo has no break calendar). Module 02, the First
    // & 10, is read in class, so the 2.7 days carry no reading block for 3.1.
    // BeInTheRoom (09) exists and is optional; the required subset is 02, 06,
    // 07 and 10, and the Skill Builder (05) is not required for this topic.
    // The homework line is the standing rule that Checkpoint 2 and any
    // unfinished required module are finished at home. Its due date derives
    // from each cohort's 3.2 day below.
    {
      date: '2026-10-09',
      cohort: 'green',
      topic: '3.1',
      modules: ['02', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.1 module you did not complete in class.'
    },
    {
      date: '2026-10-19',
      cohort: 'silver',
      topic: '3.1',
      modules: ['02', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.1 module you did not complete in class.'
    },

    /* ---- Topic 3.2, Empires: Administration ---------------- */
    // Green Tuesday 2026-10-20, Silver Wednesday 2026-10-21 (dates from Jeff,
    // 2026-10-04). Required modules set by Jeff 2026-10-06: 02 (the First &
    // 10, read in class), 06, 07 and 10, so the 3.1 days carry no reading
    // block for 3.2. BeInTheRoom (09) added to the required set by Jeff on
    // 2026-10-19; the Skill Builder (05) stays optional. The homework due date
    // derives from each cohort's 3.3 day below; never type a homeworkDue in
    // its place.
    {
      date: '2026-10-20',
      cohort: 'green',
      topic: '3.2',
      modules: ['02', '06', '07', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.2 module you did not complete in class.'
    },
    {
      date: '2026-10-21',
      cohort: 'silver',
      topic: '3.2',
      modules: ['02', '06', '07', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.2 module you did not complete in class.'
    },

    /* ---- Topic 3.3, Empires: Belief Systems ---------------- */
    // Green Thursday 2026-10-22, Silver Friday 2026-10-23, confirmed from
    // Jeff's 2026-27 Green/Silver calendar on 2026-10-06.
    // Required modules approved with the Topic 3.3 story: 02 First & 10,
    // 06 Checkpoint 1, 07 Evidence Lab and 10 Checkpoint 2. BeInTheRoom (09)
    // added to the required set by Jeff on 2026-10-19; the Skill Builder
    // remains optional.
    {
      date: '2026-10-22',
      cohort: 'green',
      topic: '3.3',
      modules: ['02', '06', '07', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.3 module you did not complete in class.'
    },
    {
      date: '2026-10-23',
      cohort: 'silver',
      topic: '3.3',
      modules: ['02', '06', '07', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.3 module you did not complete in class.'
    },

    /* ---- Topic 3.4, Comparison in Land-Based Empires ------ */
    // Green Monday 2026-10-26 and Silver Tuesday 2026-10-27, confirmed from
    // Jeff's 2026-27 Green/Silver calendar image on 2026-10-06.
    // Required subset approved with the 3.4 story: 02 First & 10, 05 Skill
    // Builder, 07 Evidence Lab and 10 Checkpoint 2. BeInTheRoom (09) added to
    // the required set by Jeff on 2026-10-19; Checkpoint 1 remains optional.
    {
      date: '2026-10-26',
      cohort: 'green',
      topic: '3.4',
      modules: ['02', '05', '07', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.4 module you did not complete in class. Then review Topics 3.1 to 3.4 for the Unit 3 Quiz.',
      // The Unit 3 Quiz is each cohort's next meeting (Jeff, 2026-10-06).
      // It is an assessment, not a topic day, so the due date is stated here.
      homeworkDue: 'Wednesday, October 28'
    },
    {
      date: '2026-10-27',
      cohort: 'silver',
      topic: '3.4',
      modules: ['02', '05', '07', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 3.4 module you did not complete in class. Then review Topics 3.1 to 3.4 for the Unit 3 Quiz.',
      // The Unit 3 Quiz is each cohort's next meeting (Jeff, 2026-10-06).
      // It is an assessment, not a topic day, so the due date is stated here.
      homeworkDue: 'Thursday, October 29'
    },

    /* ---- Topic 4.1, Technological Innovations from 1450 to 1750 ------ */
    // Green Wednesday 2026-10-28 and Silver Thursday 2026-10-29 (Jeff,
    // 2026-10-12), in the same block as the Unit 3 Quiz on each cohort's day.
    // Required subset (Jeff, 2026-10-12): 02 First & 10, 06 Checkpoint 1,
    // 07 Evidence Lab and 10 Checkpoint 2. Kept at four, the quiz day's load,
    // in Jeff's Unit 4 module review of 2026-10-23.
    {
      date: '2026-10-28',
      cohort: 'green',
      topic: '4.1',
      modules: ['02', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.1 module you did not complete in class.'
    },
    {
      date: '2026-10-29',
      cohort: 'silver',
      topic: '4.1',
      modules: ['02', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.1 module you did not complete in class.'
    },

    /* ---- Topic 4.2, Exploration: Causes and Events from 1450 to 1750 ------ */
    // Green Friday 2026-10-30 and Silver Monday 2026-11-02: the days Jeff named
    // on 2026-10-12 as each cohort's class after 4.1 (they were 4.1's
    // homeworkDue lines, which these entries replace; 4.1's due dates are now
    // derived from them).
    // Required subset reset by Jeff, 2026-10-23 (Unit 4 module review; 02, 06
    // and 10 are now required on every topic): 02 First & 10, 06 Checkpoint 1,
    // 09 BeInTheRoom (the Santa Fe Bargain, whose reflection is the CED's 5.B
    // Making Connections) and 10 Checkpoint 2. Skill Builder and Evidence Lab
    // optional. The 4.2 build's subset (02, 05, 07, 10) is superseded.
    {
      date: '2026-10-30',
      cohort: 'green',
      topic: '4.2',
      modules: ['02', '06', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.2 module you did not complete in class.'
    },
    {
      date: '2026-11-02',
      cohort: 'silver',
      topic: '4.2',
      modules: ['02', '06', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.2 module you did not complete in class.'
    },

    /* ---- Topic 4.3, Columbian Exchange ------ */
    // Corrected by Jeff's calendar and clarification, 2026-10-14:
    // 4.2 Green is October 30, Silver November 2; 4.3 follows on
    // Green November 3 and Silver November 4.
    // Required subset reset by Jeff, 2026-10-23 (Unit 4 module review): 02
    // First & 10, 05 Skill Builder (3.B, the CED's suggested skill), 06
    // Checkpoint 1, 08 Primary Source (the Nahua smallpox account, 3.B applied)
    // and 10 Checkpoint 2. Evidence Lab and BeInTheRoom optional.
    {
      date: '2026-11-03',
      cohort: 'green',
      topic: '4.3',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.3 module you did not complete in class.'
    },
    {
      date: '2026-11-04',
      cohort: 'silver',
      topic: '4.3',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.3 module you did not complete in class.'
    },

    /* ---- Topic 4.4, Maritime Empires Established ------ */
    // Green Thursday 2026-11-05 and Silver Friday 2026-11-06, from Jeff's
    // corrected November calendar (2026-10-14).
    // Required subset reset by Jeff, 2026-10-23 (Unit 4 module review): 02
    // First & 10, 06 Checkpoint 1, 08 Primary Source (Afonso I's letter, whose
    // questions are the CED's 2.A Sourcing and Situation), 09 BeInTheRoom (the
    // Goa Fort Council) and 10 Checkpoint 2. Skill Builder and Evidence Lab
    // optional.
    {
      date: '2026-11-05',
      cohort: 'green',
      topic: '4.4',
      modules: ['02', '06', '08', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.4 module you did not complete in class.'
    },
    {
      date: '2026-11-06',
      cohort: 'silver',
      topic: '4.4',
      modules: ['02', '06', '08', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.4 module you did not complete in class.'
    },

    /* ---- Topic 4.5, Maritime Empires Maintained and Developed ------ */
    // Green Monday 2026-11-09 and Silver Tuesday 2026-11-10, from Jeff's
    // corrected November calendar (2026-10-14).
    // Required subset reset by Jeff, 2026-10-23 (Unit 4 module review): 02
    // First & 10, 05 Skill Builder (3.A, the CED's suggested skill), 06
    // Checkpoint 1, 09 BeInTheRoom (the Manila Silver Council) and 10
    // Checkpoint 2. Evidence Lab and Primary Source optional.
    {
      date: '2026-11-09',
      cohort: 'green',
      topic: '4.5',
      modules: ['02', '05', '06', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.5 module you did not complete in class.'
    },
    {
      date: '2026-11-10',
      cohort: 'silver',
      topic: '4.5',
      modules: ['02', '05', '06', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.5 module you did not complete in class.'
    },

    /* ---- Topic 4.6, Internal and External Challenges to State Power ------ */
    // Green Wednesday 2026-11-11 and Silver Thursday 2026-11-12, from Jeff's
    // corrected November calendar (2026-10-14).
    // Required subset reset by Jeff, 2026-10-23 (Unit 4 module review): 02
    // First & 10, 05 Skill Builder (4.B, the CED's suggested skill), 06
    // Checkpoint 1, 08 Primary Source (Pedro Naranjo, the CED's own sample
    // activity for 4.6) and 10 Checkpoint 2. Evidence Lab and BeInTheRoom
    // optional.
    {
      date: '2026-11-11',
      cohort: 'green',
      topic: '4.6',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.6 module you did not complete in class.'
    },
    {
      date: '2026-11-12',
      cohort: 'silver',
      topic: '4.6',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.6 module you did not complete in class.'
    },

    /* ---- Topic 4.7, Changing Social Hierarchies ------ */
    // Green Friday 2026-11-13 and Silver Monday 2026-11-16, from Jeff's
    // corrected November calendar (2026-10-14).
    // Required subset reset by Jeff, 2026-10-23 (Unit 4 module review): 02
    // First & 10, 05 Skill Builder (3.D, the CED's suggested skill), 06
    // Checkpoint 1, 09 BeInTheRoom (the Identity Dossier) and 10 Checkpoint 2.
    // Evidence Lab and Primary Source optional.
    {
      date: '2026-11-13',
      cohort: 'green',
      topic: '4.7',
      modules: ['02', '05', '06', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.7 module you did not complete in class.'
    },
    {
      date: '2026-11-16',
      cohort: 'silver',
      topic: '4.7',
      modules: ['02', '05', '06', '09', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.7 module you did not complete in class.'
    },

    /* ---- Topic 4.8, Continuity and Change from 1450 to 1750 ------ */
    // Green Tuesday 2026-11-17 and Silver Wednesday 2026-11-18, from Jeff's
    // corrected November calendar (2026-10-14).
    // Required subset reset by Jeff, 2026-10-23 (Unit 4 module review): 02
    // First & 10, 05 Skill Builder (6.C Argumentation, the CED's suggested
    // skill), 06 Checkpoint 1, 07 Evidence Lab (evidence from 4.3 to 4.7 for
    // the argument) and 10 Checkpoint 2. 4.8 has no BeInTheRoom.
    {
      date: '2026-11-17',
      cohort: 'green',
      topic: '4.8',
      modules: ['02', '05', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.8 module you did not complete in class.'
    },
    {
      date: '2026-11-18',
      cohort: 'silver',
      topic: '4.8',
      modules: ['02', '05', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 4.8 module you did not complete in class.'
    },

    /* ---- Era 3 Study Guide Work Day ------------------------- */
    // Jeff confirmed November 19/20 replace the earlier November 18/19 dates.
    {
      date: '2026-11-19',
      cohort: 'green',
      topicTitle: 'Era 3 Study Guide Work Day',
      unit: 'Units 3 and 4',
      learningTargets: ['I can identify which Unit 3 and Unit 4 concepts I need to review before the Era 3 exam.'],
      successCriteria: ['I can use my study guide to identify gaps and plan my review.'],
      homework: [
        'Complete the Unit 3 and Unit 4 Progress Checks in AP Classroom before your Era 3 Exam.',
        'Finish your Era 3 study guide and review Units 3 and 4 for the Era 3 Exam.'
      ],
      // Progress checks added by Jeff, 2026-10-23, as for the Eras 2 Exam.
      outsideWork: {
        where: 'AP Classroom',
        href: 'https://apclassroom.collegeboard.org/',
        tasks: ['Unit 3 Progress Check', 'Unit 4 Progress Check'],
        note: 'Sign in with your College Board account, open AP World History: Modern, and find both progress checks under Assignments. Complete every part your teacher has unlocked there before your Era 3 Exam.'
      },
      resources: [
        { text: 'Era 3 Exam Study Guide', href: 'study-guides/era-3-exam-study-guide.html', desc: 'Units 3 and 4, c. 1450 to c. 1750.' }
      ]
    },
    {
      date: '2026-11-20',
      cohort: 'silver',
      topicTitle: 'Era 3 Study Guide Work Day',
      unit: 'Units 3 and 4',
      learningTargets: ['I can identify which Unit 3 and Unit 4 concepts I need to review before the Era 3 exam.'],
      successCriteria: ['I can use my study guide to identify gaps and plan my review.'],
      homework: [
        'Complete the Unit 3 and Unit 4 Progress Checks in AP Classroom before your Era 3 Exam.',
        'Finish your Era 3 study guide and review Units 3 and 4 for the Era 3 Exam.'
      ],
      // Progress checks added by Jeff, 2026-10-23, as for the Eras 2 Exam.
      outsideWork: {
        where: 'AP Classroom',
        href: 'https://apclassroom.collegeboard.org/',
        tasks: ['Unit 3 Progress Check', 'Unit 4 Progress Check'],
        note: 'Sign in with your College Board account, open AP World History: Modern, and find both progress checks under Assignments. Complete every part your teacher has unlocked there before your Era 3 Exam.'
      },
      resources: [
        { text: 'Era 3 Exam Study Guide', href: 'study-guides/era-3-exam-study-guide.html', desc: 'Units 3 and 4, c. 1450 to c. 1750.' }
      ]
    },
    {
      date: '2026-11-23',
      cohort: 'green',
      topicTitle: 'Era 3 Exam, c. 1450 to c. 1750',
      unit: 'Units 3 and 4',
      // Targets and criteria written 2026-10-23 from the Unit 3 and Unit 4
      // CED learning objectives, in the shape of the Eras 2 Exam entries.
      learningTargets: [
        'I can explain how land-based empires expanded, administered their territory, and justified their rule, and how belief systems changed, from c. 1450 to c. 1750.',
        'I can explain the causes and effects of European maritime exploration, the Columbian Exchange, and the maritime empires that grew from them.',
        'I can explain how state power, resistance to it, labor systems, and social hierarchies changed and continued from c. 1450 to c. 1750.'
      ],
      successCriteria: [
        'I can use specific evidence from more than one empire to compare how rulers expanded and kept their power.',
        'I can connect new technology, state sponsorship, and economic motives to transoceanic trade, new labor systems, and the Columbian Exchange.',
        'I can use historical reasoning, especially causation, comparison, and continuity and change, to explain how new connections across the oceans changed societies.'
      ]
    },
    {
      date: '2026-11-24',
      cohort: 'silver',
      topicTitle: 'Era 3 Exam, c. 1450 to c. 1750',
      unit: 'Units 3 and 4',
      // Targets and criteria written 2026-10-23 from the Unit 3 and Unit 4
      // CED learning objectives, in the shape of the Eras 2 Exam entries.
      learningTargets: [
        'I can explain how land-based empires expanded, administered their territory, and justified their rule, and how belief systems changed, from c. 1450 to c. 1750.',
        'I can explain the causes and effects of European maritime exploration, the Columbian Exchange, and the maritime empires that grew from them.',
        'I can explain how state power, resistance to it, labor systems, and social hierarchies changed and continued from c. 1450 to c. 1750.'
      ],
      successCriteria: [
        'I can use specific evidence from more than one empire to compare how rulers expanded and kept their power.',
        'I can connect new technology, state sponsorship, and economic motives to transoceanic trade, new labor systems, and the Columbian Exchange.',
        'I can use historical reasoning, especially causation, comparison, and continuity and change, to explain how new connections across the oceans changed societies.'
      ]
    },

    /* ==== UNIT 5, REVOLUTIONS ==================================== */
    // Dates from Jeff's Canvas calendar (December 2026) and confirmed by him
    // on 2026-11-02: the alternation runs straight through Thanksgiving week,
    // so Monday November 30 is Green. Required modules (Jeff, 2026-11-08): 02
    // First & 10, 05 Skill Builder, 06 Checkpoint 1, 10 Checkpoint 2, under his
    // rule of 2026-10-23 (02, 06 and 10 on every topic, plus at least one
    // chosen). The 5.1 to 5.3 builds predated that rule and chose 07 Evidence
    // Lab instead of 06; the Evidence Lab is now the early-finisher option.
    // Jeff's Unit 5 module review (2026-11-21) then chose each topic's extra
    // module: 5.1 keeps 05; 5.2 adds 09 (the Saint-Domingue Constitution); 5.3
    // swaps 05 for 09 (the Mill Partners), because its Skill Builder repeated
    // the Checkpoints.
    // Superseded 2026-11-22 (Jeff, the exam-writing spine): from 5.1 onward
    // every topic requires 02 First & 10, 05 Skill Builder, 06 Checkpoint 1,
    // 08 Primary Source and 10 Checkpoint 2, so students practice the writing
    // moves and the source-based short answers the May 2027 exam requires.
    // BeInTheRoom (09) is no longer required on a regular topic: Jeff is
    // weighing it for the capstone topics once the scenarios are rebuilt, and
    // until then it is an optional activity where a scenario exists. The
    // Evidence Lab stays the early-finisher option. Decision recorded in
    // AndersonLogic-OS 04_PRODUCTS/BeHistorical/Decisions.md.

    /* ---- Topic 5.1, The Enlightenment ------ */
    {
      date: '2026-11-30',
      cohort: 'green',
      topic: '5.1',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.1 module you did not complete in class.'
    },
    {
      date: '2026-12-01',
      cohort: 'silver',
      topic: '5.1',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.1 module you did not complete in class.'
    },

    /* ---- Topic 5.2, Nationalism and Revolutions, two class days ------ */
    // Jeff, 2026-12-01: "WAY too much content to cover in one class period."
    // 5.2 is taught over two meetings per cohort, cut at the story's own seam.
    // `part` says which day of the topic this is; `targets` picks the
    // learning targets and success criteria, by number, that the board and the
    // Canvas event show that day (they stay written once, in the lesson data).
    // Day 1: the revolutions, sections I to IV; 02 (sections 1 to 5), 05, 06.
    // Day 2: opens with Class Pulse on Checkpoint 1, then sections V and VI;
    // 02 (sections 6 and 7), 07 (Jeff, 2026-12-02), 08, 10. Canvas gets one
    // event per day and one assignment for the topic
    // (scripts/build-canvas-events.js).
    // 5.3's first days, Green Friday December 4 and Silver Monday December 7,
    // became Day 2 (2026-12-01).
    {
      date: '2026-12-02',
      cohort: 'green',
      topic: '5.2',
      part: 1,
      targets: [1, 2],
      modules: ['02', '05', '06'],
      homework: 'Submit Checkpoint 1 if you did not finish it in class. Next class starts with a look at the whole class\'s answers.'
    },
    {
      date: '2026-12-03',
      cohort: 'silver',
      topic: '5.2',
      part: 1,
      targets: [1, 2],
      modules: ['02', '05', '06'],
      homework: 'Submit Checkpoint 1 if you did not finish it in class. Next class starts with a look at the whole class\'s answers.'
    },
    {
      date: '2026-12-04',
      cohort: 'green',
      topic: '5.2',
      part: 2,
      targets: [3],
      modules: ['02', '07', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.2 module you did not complete in class.'
    },
    {
      date: '2026-12-07',
      cohort: 'silver',
      topic: '5.2',
      part: 2,
      targets: [3],
      modules: ['02', '07', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.2 module you did not complete in class.'
    },

    /* ---- Topic 5.3, Industrial Revolution Begins ------ */
    // Jeff, 2026-12-02: 5.3 stays this semester and on the Semester 1 Final.
    // With 5.2 over two days it moves to Green Tuesday December 8 and Silver
    // Wednesday December 9, the days that were to be Intro to the SAQ; the
    // SAQ intro moves to next semester. Its homework is due at the next
    // meeting, each cohort's first review day, which the builder derives.
    {
      date: '2026-12-08',
      cohort: 'green',
      topic: '5.3',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.3 module you did not complete in class.'
    },
    {
      date: '2026-12-09',
      cohort: 'silver',
      topic: '5.3',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.3 module you did not complete in class.'
    },

    /* ---- Semester 1 Finals Week ------------------------- */
    // From the school's 2026-2027 Finals Week Schedule Adjustment memo and
    // Jeff, 2026-11-02. PowerSchool cannot put a Green and a Silver period on
    // one day, so Monday, December 14 became a Silver Day and Tuesday,
    // December 15 a Green Day. AP World meets in G4 (Green) and S1 to S4
    // (Silver). G4's final IS its December 15 class, so its review day is
    // December 10, its last regular class. Silver meets December 11 and 14 in
    // a row; Jeff made both review days. Silver finals split by period:
    // S1 and S2 Thursday, December 17; S3 and S4 Friday, December 18.
    // Wednesday, December 16 (G1 and G3 finals) has no AP World class.
    //
    // `repeatsCohort` marks the two places the memo breaks the alternation on
    // purpose. `canvasEventIn` sends these days' Canvas events to a
    // per-period file, because one generated event per cohort cannot say
    // "S1 and S2 Thursday, S3 and S4 Friday".
    {
      date: '2026-12-10',
      cohort: 'green',
      topicTitle: 'Semester 1 Final Review',
      unit: 'Units 1 to 4 and Topics 5.1 to 5.3',
      learningTargets: [
        'I can identify which concepts from Units 1 to 4 and Topics 5.1 to 5.3 I need to review before my Semester 1 Final.',
        'I can explain the major developments of each unit and connect them across time, from c. 1200 to the start of the Industrial Revolution.'
      ],
      successCriteria: [
        'I can name the topics I am least sure of and make a plan to review them before my final.',
        'I can explain at least one development from each unit using specific historical evidence.'
      ],
      homework: [
        'Review Units 1 to 4 and Topics 5.1 to 5.3 for your Semester 1 Final, starting with the topics you marked as weakest today.',
        'Bring your questions to MAP on Tuesday, December 15. It meets before your G4 final.'
      ],
      resources: [
        { text: 'Semester 1 Final Study Guide', href: 'study-guides/semester-1-final-study-guide.html', desc: 'Every topic on the final, 1.1 to 5.3, with Teach Socrates.' }
      ],
      canvasEventIn: 'docs/canvas/finals-week-semester-1.md'
    },
    {
      date: '2026-12-11',
      cohort: 'silver',
      topicTitle: 'Semester 1 Final Review',
      unit: 'Units 1 to 4 and Topics 5.1 to 5.3',
      learningTargets: [
        'I can identify which concepts from Units 1 to 4 and Topics 5.1 to 5.3 I need to review before my Semester 1 Final.',
        'I can explain the major developments of each unit and connect them across time, from c. 1200 to the start of the Industrial Revolution.'
      ],
      successCriteria: [
        'I can name the topics I am least sure of and make a plan to review them before my final.',
        'I can explain at least one development from each unit using specific historical evidence.'
      ],
      homework: [
        'Review Units 1 to 4 and Topics 5.1 to 5.3 for your Semester 1 Final, starting with the topics you marked as weakest today.',
        'Bring your list of weakest topics to your second review day on Monday, December 14.'
      ],
      resources: [
        { text: 'Semester 1 Final Study Guide', href: 'study-guides/semester-1-final-study-guide.html', desc: 'Every topic on the final, 1.1 to 5.3, with Teach Socrates.' }
      ],
      canvasEventIn: 'docs/canvas/finals-week-semester-1.md'
    },
    {
      date: '2026-12-14',
      cohort: 'silver',
      repeatsCohort: 'Finals week memo: Monday, December 14 changed from Green to Silver.',
      topicTitle: 'Semester 1 Final Review',
      unit: 'Units 1 to 4 and Topics 5.1 to 5.3',
      learningTargets: [
        'I can identify which concepts from Units 1 to 4 and Topics 5.1 to 5.3 I need to review before my Semester 1 Final.',
        'I can explain the major developments of each unit and connect them across time, from c. 1200 to the start of the Industrial Revolution.'
      ],
      successCriteria: [
        'I can name the topics I am least sure of and make a plan to review them before my final.',
        'I can explain at least one development from each unit using specific historical evidence.'
      ],
      homework: [
        'Keep reviewing Units 1 to 4 and Topics 5.1 to 5.3 for your Semester 1 Final, focusing on the topics you are still least sure of.',
        'Office hours run 12:40 to 3:40 on Wednesday, December 16 and Thursday, December 17, in person, through Canvas, or by email.'
      ],
      // Silver's next meeting is December 17, but S3 and S4 sit their final
      // on December 18, so the derived date would be wrong for half the room.
      homeworkDue: 'S1 and S2 Thursday, December 17; S3 and S4 Friday, December 18',
      note: 'Schedule change: today is a Silver Day, and tomorrow, Tuesday, December 15, is a Green Day.',
      resources: [
        { text: 'Semester 1 Final Study Guide', href: 'study-guides/semester-1-final-study-guide.html', desc: 'Every topic on the final, 1.1 to 5.3, with Teach Socrates.' }
      ],
      canvasEventIn: 'docs/canvas/finals-week-semester-1.md'
    },
    {
      date: '2026-12-15',
      cohort: 'green',
      topicTitle: 'Semester 1 Final Exam',
      unit: 'Units 1 to 4 and Topics 5.1 to 5.3',
      // Written 2026-11-02 in the shape of the Era exam entries. The third
      // target is the CED's Unit 5 Learning Objectives A, C and D, the ones
      // Topics 5.1 to 5.3 carry (scripts/lib/ced-source/unit-5.js).
      learningTargets: [
        'I can explain and compare how states formed, kept power, and connected through trade from c. 1200 to c. 1450.',
        'I can explain how land-based and maritime empires expanded, ruled, and changed societies from c. 1450 to c. 1750.',
        'I can explain the ideas behind the revolutions of 1750 to 1900, their causes and effects, and how environmental factors helped start industrialization.'
      ],
      successCriteria: [
        'I can support my claims with specific historical evidence from more than one region.',
        'I can use historical reasoning, especially causation, comparison, and continuity and change, to explain developments across Units 1 to 5.'
      ],
      note: 'G4 Semester 1 Final today, in the regular G4 block.',
      canvasEventIn: 'docs/canvas/finals-week-semester-1.md'
    },
    {
      date: '2026-12-17',
      cohort: 'silver',
      topicTitle: 'Semester 1 Final Exam',
      unit: 'Units 1 to 4 and Topics 5.1 to 5.3',
      learningTargets: [
        'I can explain and compare how states formed, kept power, and connected through trade from c. 1200 to c. 1450.',
        'I can explain how land-based and maritime empires expanded, ruled, and changed societies from c. 1450 to c. 1750.',
        'I can explain the ideas behind the revolutions of 1750 to 1900, their causes and effects, and how environmental factors helped start industrialization.'
      ],
      successCriteria: [
        'I can support my claims with specific historical evidence from more than one region.',
        'I can use historical reasoning, especially causation, comparison, and continuity and change, to explain developments across Units 1 to 5.'
      ],
      note: 'Half day. S1 final 8:30 to 10:00, S2 final 10:10 to 11:40. Release at 11:40.',
      canvasEventIn: 'docs/canvas/finals-week-semester-1.md'
    },
    {
      date: '2026-12-18',
      cohort: 'silver',
      repeatsCohort: 'Finals week memo: S3 and S4 finals fall on Friday, the day after S1 and S2.',
      topicTitle: 'Semester 1 Final Exam',
      unit: 'Units 1 to 4 and Topics 5.1 to 5.3',
      learningTargets: [
        'I can explain and compare how states formed, kept power, and connected through trade from c. 1200 to c. 1450.',
        'I can explain how land-based and maritime empires expanded, ruled, and changed societies from c. 1450 to c. 1750.',
        'I can explain the ideas behind the revolutions of 1750 to 1900, their causes and effects, and how environmental factors helped start industrialization.'
      ],
      successCriteria: [
        'I can support my claims with specific historical evidence from more than one region.',
        'I can use historical reasoning, especially causation, comparison, and continuity and change, to explain developments across Units 1 to 5.'
      ],
      note: 'Half day. S3 final 8:30 to 10:00, S4 final 10:10 to 11:40. Release at 11:40.',
      canvasEventIn: 'docs/canvas/finals-week-semester-1.md'
    },

    /* ==== SEMESTER 2, JANUARY 2027 PAIRED-LESSON PILOT ============ */
    // Jeff, 2026-12-19: Spring 2027 condenses Units 5 to 9 by pairing related
    // topics inside the routine students already know (the five required
    // modules of 2026-11-22, gathered into one Canvas submission). The
    // alternation carries on from finals week: Silver met last, on
    // December 18, so Green meets first.
    //
    //   Day 1  5.4 + 5.6        the existing 5.6 page, opened by a 5.4 check
    //   Day 2  5.5 + 5.7        a combined lesson page, internal id 5.57
    //   Day 3  5.8 + 5.9, 5.10  a combined lesson page, internal id 5.89
    //
    // Combined lessons are registered in scripts/lib/combined-lessons.js; a
    // day names one by its internal id (topic: '5.57') and the board and
    // Canvas print its topic numbers. Days 2 and 3 are added here only once
    // their pages exist. See docs/claude/combined-lessons.md.

    /* ---- Day 1, Topics 5.4 and 5.6 ------ */
    // The existing 5.6 page, unchanged. `opensWith: '5.4'` is the brief
    // map-and-manufacturing-share check that opens class (oral, or two lines
    // jotted; nothing extra is turned in), so the board and Canvas name both
    // topic numbers; the required modules and Checkpoint 2 are 5.6's, the same
    // for both rooms. The opener and the timed plan for Green's 90 minutes and
    // Silver's 80 are teacher-only, in scripts/lib/day-plans.js.
    {
      date: '2027-01-05',
      cohort: 'green',
      topic: '5.6',
      opensWith: '5.4',
      topicTitle: 'How Industry Spread, and Why a Few States Built Industry Themselves',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.6 module you did not complete in class.'
    },
    {
      date: '2027-01-06',
      cohort: 'silver',
      topic: '5.6',
      opensWith: '5.4',
      topicTitle: 'How Industry Spread, and Why a Few States Built Industry Themselves',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required 5.6 module you did not complete in class.'
    },

    /* ---- Day 2, Topics 5.5 and 5.7 ------ */
    // The combined lesson page (internal id 5.57, unit-5/lesson-5-57-power-
    // money-and-markets.html): one story that joins the technology of the
    // industrial age (5.5) to free trade, banking and finance, and cheaper
    // goods (5.7). Both rooms meet for 90 minutes and run the same activities
    // and the same Checkpoint 2; the timed plan is teacher-only, in
    // scripts/lib/day-plans.js. Students see "5.5 + 5.7", never the id.
    {
      date: '2027-01-07',
      cohort: 'green',
      topic: '5.57',
      topicTitle: 'Power, Money, and Markets',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required module you did not complete in class, then submit once with Gather All My Work.'
    },
    {
      date: '2027-01-08',
      cohort: 'silver',
      topic: '5.57',
      topicTitle: 'Power, Money, and Markets',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required module you did not complete in class, then submit once with Gather All My Work.'
    },

    /* ---- Day 3, Topics 5.8 and 5.9, closing with 5.10 ------ */
    // The combined lesson page (internal id 5.89, unit-5/lesson-5-89-
    // industrial-society-and-calls-for-change.html): one story that joins how
    // industry changed society (5.9) to the calls for change it caused (5.8),
    // and closes on 5.10's question, how much changed. Both rooms meet for 90
    // minutes and run the same activities and the same Checkpoint 2; the timed
    // plan is teacher-only, in scripts/lib/day-plans.js. Students see
    // "5.8 + 5.9 + 5.10", never the id.
    // `homeworkDue` is typed on these two days only because the class days that
    // follow them are not on the schedule yet. The next dated days are Topic
    // 7.8's in February, and without the override this homework would print as
    // due then. Delete both lines when the next January days are added.
    {
      date: '2027-01-11',
      cohort: 'green',
      topic: '5.89',
      topicTitle: 'Industrial Society and Calls for Change',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required module you did not complete in class, then submit once with Gather All My Work.',
      homeworkDue: 'the next class meeting'
    },
    {
      date: '2027-01-12',
      cohort: 'silver',
      topic: '5.89',
      topicTitle: 'Industrial Society and Calls for Change',
      modules: ['02', '05', '06', '08', '10'],
      homework: 'Finish Checkpoint 2, and any other required module you did not complete in class, then submit once with Gather All My Work.',
      homeworkDue: 'the next class meeting'
    },

    /* ==== FEBRUARY 2027 =========================================== */

    /* ---- Topic 7.8 ------ */
    // Jeff, 2026-12-28: "use Feb 11 and 12 for 7.8". Its own day, never paired:
    // mass atrocities do not share a block. The days between January 12 and
    // here are not on the schedule yet. Module 07 is required in place of 08:
    // the CED's suggested skill is 5.B, and the Evidence Lab holds the law,
    // the orders and the warnings themselves.
    {
      date: '2027-02-11',
      cohort: 'green',
      topic: '7.8',
      topicTitle: 'Mass Atrocities After 1900',
      modules: ['02', '05', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 7.8 module you did not complete in class.'
    },
    {
      date: '2027-02-12',
      cohort: 'silver',
      topic: '7.8',
      topicTitle: 'Mass Atrocities After 1900',
      modules: ['02', '05', '06', '07', '10'],
      homework: 'Finish Checkpoint 2, and any other required 7.8 module you did not complete in class.'
    }
  ],

  /* ---------------------------------------------------------
     QUIZZES AND EXAMS
     type is 'Quiz', 'Test', or 'Exam'. All three project in red.
     Past dates drop off the board on their own.
     Leave `date` empty and the board shows it as Date TBD, which is
     how you announce something before you have scheduled it.

     greenDate / silverDate are optional. Add both and
     build-canvas-events.js also emits a real, paste-ready Canvas
     calendar event for this entry (its own masthead and Assign to
     table, one row per cohort), appended after the topic events in
     docs/canvas/calendar-events.md. Without them, the entry still
     shows on the board's Quizzes & Exams slide, exactly like
     Foundations Assessment above, it just gets no Canvas event
     built from it.
     --------------------------------------------------------- */
  assessments: [
    {
      // Dated on the Silver day so the reminder stays on the board through
      // both cohorts' meetings.
      date: '2026-08-25',
      title: 'Foundations Assessment',
      detail: 'Covers Foundations 0 to 5, in class Monday, August 24 for Green and Tuesday, August 25 for Silver',
      type: 'Test'
    },
    {
      // Shares its class day with Topic 2.1, not a separate day: the quiz
      // runs at the start of that block, then the lesson continues. See
      // the `note` on Topic 2.1's two schedule days below.
      date: '2026-09-17',
      title: 'Unit 1 Quiz',
      detail: 'Covers Topics 1.1 to 1.7, state building and societal organization across six Unit 1 regions, c. 1200 to c. 1450. Given at the start of the block on the same day Topic 2.1 begins, Wednesday, September 16 for Green and Thursday, September 17 for Silver, not on a separate day.',
      type: 'Quiz',
      greenDate: '2026-09-16',
      silverDate: '2026-09-17'
    },
    {
      date: '2026-10-08',
      title: 'Eras 2 Exam, c. 1200 to c. 1450',
      detail: 'Covers Units 1 and 2 in full: state building across six Unit 1 regions, plus the three Afro-Eurasian trade networks of Unit 2 and their cultural, environmental, and comparative consequences. PSAT scheduling shift: Tuesday, October 6 is not a Green or Silver day; Green takes the exam Wednesday, October 7, and Silver takes it Thursday, October 8.',
      type: 'Exam',
      greenDate: '2026-10-07',
      silverDate: '2026-10-08'
    },
    {
      date: '2026-10-29',
      title: 'Unit 3 Quiz',
      detail: 'Covers Topics 3.1 to 3.4, land-based empires, c. 1450 to c. 1750: how empires expanded, how rulers administered and justified their rule, how belief systems shaped and divided them, and how to compare them. In class Wednesday, October 28 for Green and Thursday, October 29 for Silver.',
      type: 'Quiz',
      greenDate: '2026-10-28',
      silverDate: '2026-10-29'
    },
    {
      date: '2026-11-24',
      title: 'Era 3 Exam, c. 1450 to c. 1750',
      detail: 'Covers Units 3 and 4, c. 1450 to c. 1750. In class Monday, November 23 for Green and Tuesday, November 24 for Silver.',
      type: 'Exam',
      greenDate: '2026-11-23',
      silverDate: '2026-11-24'
    },
    {
      // Dated on the last finals day so it stays on the board through all
      // three. No greenDate/silverDate on purpose: its Canvas event is
      // per period, in docs/canvas/finals-week-semester-1.md.
      date: '2026-12-18',
      title: 'Semester 1 Final Exam',
      detail: 'Covers Units 1 to 4 and Topics 5.1 to 5.3. G4: Tuesday, December 15, in the G4 block. S1 and S2: Thursday, December 17. S3 and S4: Friday, December 18.',
      type: 'Exam'
    }
  ],

  /* ---------------------------------------------------------
     REMINDERS
     Off by default. Add an entry and a Reminders slide joins the
     loop; leave the list empty and no slide appears.
     --------------------------------------------------------- */
  reminders: []
};
