#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { renderRoomPage } = require('./lib/room-v2-page');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'beintheroom', 'unit-7');
const R = (id, name, position, power, goals, fears, lens, preference, blindSpot) => ({ id, name, position, power, goals, fears, lens, preference, blindSpot });
const E = (id, label, text, why) => ({ id, label, text, why });
const O = (id, title, action, benefits, worries, tradeoff) => ({ id, title, action, benefits, worries, tradeoff });
const D = (id, title, prompt, options) => ({ id, title, prompt, options });

const scenarios = [
  {
    id: '7.1', unit: '7', topicTitle: 'Shifting Power After 1900', file: 'the-petrograd-order.html',
    title: 'The *Petrograd Order*', location: 'Petrograd Soviet meeting hall', date: 'March 1917',
    lessonUrl: '../../unit-7/lesson-7-1-shifting-power.html',
    alignment: { theme: 'Governance (GOV)', objective: 'Explain how internal and external factors contributed to change in various states after 1900.', skill: 'Continuity and change, with contextualization', keyConcepts: ['KC-6.2.I', 'KC-6.2.I.A', 'KC-6.2.II.D'] },
    premise: [
      'The tsar has abdicated after military defeats, food shortages, strikes, and mutiny. A Provisional Government claims legal authority, while the Petrograd Soviet represents workers and soldiers and can influence the capital’s armed forces.',
      'Russia remains at war. Peasants demand land, urban workers demand food and control, and soldiers question whether officers can order them against civilians. The state is not replaced by one clear successor; power is divided between institutions with different sources of legitimacy.',
      'You must decide how the Soviet will handle military obedience, participation in government, and demands for peace and land without knowing whether cooperation will stabilize Russia or postpone another revolution.'
    ],
    centralQuestion: 'How should the Petrograd Soviet use its power after the tsar’s fall when continuing war, land inequality, food shortages, and divided authority threaten the new order?',
    roles: [
      R('soldier', 'Soldier Delegate', 'You represent troops exhausted by casualties and uncertain command.', 'Armed soldiers can determine order in the capital, but desertion or disunity could collapse the front.', 'Protect soldiers from arbitrary officers and secure a credible path to peace.', 'The government may send troops back into a war they no longer trust.', 'External war can destroy imperial legitimacy from within.', 'Condition military obedience on civilian oversight and defensive operations.', 'You may underestimate how army breakdown could expose civilians and territories.'),
      R('worker', 'Factory Worker Delegate', 'You represent strikers facing hunger, inflation, and employer control.', 'Factories and streets give workers leverage, but work stoppages deepen shortages.', 'Win food security, labor rights, and a meaningful voice in production.', 'Elite ministers may use the revolution to preserve property and hierarchy.', 'Economic crisis turns political legitimacy into a daily material question.', 'Demand elected factory committees and immediate relief.', 'You may treat continued production as surrender even when cities need supplies.'),
      R('minister', 'Provisional Government Minister', 'You claim authority through the Duma and promise a future constituent assembly.', 'You can issue laws and negotiate with allies, but officials and soldiers may obey the Soviet instead.', 'Preserve state continuity, elections, and Russia’s international commitments.', 'Immediate radical changes may trigger military collapse or civil war.', 'Political transitions need institutions and legal continuity.', 'Cooperate with the Soviet while postponing permanent land decisions to elections.', 'You may mistake procedural delay for stability while public confidence disappears.'),
      R('bolshevik', 'Bolshevik Organizer', 'You distrust the liberal ministers and want the soviet to press them hard for peace and land.', 'Your party has disciplined organizers but is still a minority in many soviets.', 'Turn dual power into rule by soviets and withdraw from the war.', 'Compromise may demobilize revolutionary energy and restore elite control.', 'Class conflict makes coalition government temporary and unstable.', 'Oppose ministerial participation and campaign for peace, land, and soviet power.', 'You may assume a party program can govern a vast, divided empire without coercion.')
    ],
    evidence: [
      E('war', 'Military Defeat', 'Mass casualties, supply failures, and battlefield reverses discredited the tsarist state.', 'Shows the external pressure accelerating internal collapse.'),
      E('food', 'Food and Inflation', 'Transport disruption and inflation produced severe urban shortages and bread protests.', 'Connects economic crisis to political revolt.'),
      E('abdication', 'Tsar’s Abdication', 'Nicholas II abdicated after commanders and political elites withdrew support.', 'Shows collapse inside the ruling coalition.'),
      E('dual', 'Dual Power', 'The Provisional Government held formal authority while the Petrograd Soviet held popular and military influence.', 'Defines the central institutional dilemma.'),
      E('order1', 'Soviet Order No. 1', 'The Soviet asserted soldier committees and limited obedience to orders conflicting with Soviet directives.', 'Shows authority moving into representative military structures.'),
      E('land', 'Peasant Land Demands', 'Peasants expected redistribution of noble and church land and often acted before national legislation.', 'Adds the rural majority to the crisis.'),
      E('nationalities', 'Imperial Nationalities', 'Poles, Finns, Ukrainians, and others pressed claims as the Russian imperial center weakened.', 'Shows imperial collapse beyond Petrograd.'),
      E('assembly', 'Constituent Assembly Promise', 'The Provisional Government promised elections but delayed major structural decisions.', 'Explains both its legal claim and its vulnerability.')
    ],
    decisions: [
      D('army', 'Set military authority', 'How should soldiers respond to officers and government orders?', [
        O('conditional', 'Conditional obedience', 'Obey defensive orders that do not conflict with elected soldier committees and Soviet directives.', 'The front retains some coordination while arbitrary authority is checked.', 'Conflicting chains of command can paralyze the army.', 'Democratic control weakens military unity.'),
        O('traditional', 'Restore the officer chain', 'Return operational command to officers while keeping committees for grievances.', 'The government gains a clearer army during wartime.', 'Soldiers may see restoration as betrayal and mutiny again.', 'Military effectiveness is prioritized over revolutionary control.'),
        O('demobilize', 'Begin controlled demobilization', 'Withdraw unreliable units, defend essential fronts, and negotiate for peace.', 'Casualties and mutiny may fall.', 'Allies and enemies exploit the retreat and the state loses territory.', 'Peace reduces one crisis while creating strategic vulnerability.')
      ]),
      D('government', 'Choose the Soviet’s relationship to government', 'Should Soviet leaders enter the cabinet?', [
        O('coalition', 'Join a coalition cabinet', 'Take ministries and make food, labor, and elections joint responsibilities.', 'Popular representatives gain direct administrative power.', 'The Soviet shares blame for policies it cannot fully control.', 'Participation increases capacity while weakening independence.'),
        O('oversight', 'Support with strict oversight', 'Keep separate institutions and condition support on published commitments.', 'The Soviet preserves leverage and can expose broken promises.', 'Dual power and unclear responsibility continue.', 'Autonomy protects legitimacy but prolongs instability.'),
        O('replace', 'Demand an all-soviet government', 'Transfer executive authority to elected worker and soldier councils.', 'Formal and popular power may align.', 'Rural representation and opposition parties may reject the move.', 'Revolutionary clarity risks civil conflict and one-party dominance.')
      ]),
      D('program', 'Set the immediate program', 'What should happen before national elections?', [
        O('peace', 'Peace first', 'Open negotiations and redirect transport and industry toward civilian supply.', 'War pressure and shortages may ease.', 'Russia could accept severe terms and lose allied support.', 'Ending external war may deepen territorial collapse.'),
        O('land', 'Land and food first', 'Authorize local land committees and emergency grain distribution.', 'Peasant and urban demands receive tangible answers.', 'Uncoordinated seizures and requisitions may reduce production.', 'Immediate legitimacy competes with administrative control.'),
        O('elections', 'Elections first', 'Protect civil liberties and schedule the constituent assembly before structural decrees.', 'A nationally elected body gains authority to settle major questions.', 'Delay leaves war, land, and hunger unresolved.', 'Procedure builds legitimacy only if people can survive the wait.')
      ])
    ],
    reflectionPrompt: 'Name one pressure from inside Russia and one from outside it that brought the tsar down, and explain how they worked together. Then name one thing that changed and one thing that kept going in Russia after 1917.',
    sources: [
      { label: 'Encyclopaedia Britannica, Russian Revolution', url: 'https://www.britannica.com/event/Russian-Revolution' },
      { label: 'Library of Congress, Russian Revolution collections', url: 'https://www.loc.gov/collections/russian-revolutionary-posters/' },
      { label: 'Marxists Internet Archive, Order No. 1 of the Petrograd Soviet', url: 'https://www.marxists.org/history/ussr/government/1917/03/01.htm' }
    ]
  },
  {
    id: '7.2', unit: '7', topicTitle: 'Causes of World War I', file: 'the-july-crisis-telegram.html',
    title: 'The *July Crisis Telegram*', location: 'Government offices in Vienna, Berlin, St. Petersburg, Paris and London', date: '23–30 July 1914',
    lessonUrl: '../../unit-7/lesson-7-2-causes-wwi.html',
    alignment: { theme: 'Governance (GOV)', objective: 'Explain the causes and consequences of World War I.', skill: 'Causation, with developments and processes (1.B)', keyConcepts: ['KC-6.2.IV.B.i'] },
    premise: [
      'Austria-Hungary has delivered an ultimatum to Serbia after Archduke Franz Ferdinand’s assassination. Russia considers support for Serbia; Germany supports Austria-Hungary; France is tied to Russia; Britain has friendships and interests, but no promise to join a war in Europe.',
      'Military planners argue that delay is dangerous, and every government wants to look strong enough that others take its threats seriously. Each fears that waiting will help its rival, yet each decision leaves the next government less room to give ground. Competition for empire, quarrels over land, a web of promises and pride in the nation make one murder dangerous; the murder alone does not explain the war.',
      'Your group speaks for several countries at once, drafting the last telegrams before the armies march.'
    ],
    centralQuestion: 'How should Europe’s governments answer the July Crisis, when backing down looks weak and gathering armies looks safe, but each step could start a war across Europe?',
    roles: [
      R('vienna', 'Austro-Hungarian Foreign Minister', 'You want to deal firmly with Serbian nationalism before it breaks up your empire.', 'You can set demands and military action, but you depend on German backing and on an army drawn from many peoples who speak many languages.', 'Punish the groups threatening the empire without starting a war with Russia.', 'Giving ground again will tell the world your empire is growing weak.', 'A local quarrel can become a world war when empires fight to protect their pride.', 'Make demands Serbia must meet, in ways you can check, with a short deadline.', 'You may blame Serbia’s government for a murder its cabinet did not order, though Serbian army officers helped arm the killers.'),
      R('berlin', 'German Chancellor', 'You decide how firmly to support Austria-Hungary while facing Russia and France.', 'Germany’s army can gather quickly and may scare rivals off, but its war plan means marching through neutral Belgium.', 'Keep the alliance and avoid being surrounded by enemies.', 'A delayed decision may leave Germany fighting stronger enemies later.', 'Steps one country takes to protect itself can look like a threat to its neighbors.', 'Back Vienna, but push for outside powers to help settle it after Serbia replies.', 'You may believe you can keep the war small even after armies start to gather.'),
      R('petersburg', 'Russian Foreign Minister', 'You weigh support for Serbia, Russia’s pride as protector of the Slavs, and fear of Austria-Hungary and Germany growing stronger.', 'Russia can call up a huge army, but its trains and officers are slow, and calling up the army alarms Germany.', 'Stop Austria-Hungary from controlling the Balkans.', 'Backing down again costs Russia respect; calling up the army may set off Germany’s war plan.', 'Pride and promises turn a quarrel in the Balkans into a test for the great powers.', 'Call up only part of the army and demand a meeting of the great powers.', 'You may assume rivals can tell a partial call-up from getting ready to attack.'),
      R('london', 'British Foreign Secretary', 'You can offer to help settle the quarrel and say what Britain would do if war came.', 'Britain’s money and navy matter, but the cabinet and the public are divided.', 'Scare off an attack without promising any ally support no matter what.', 'Saying nothing may encourage Germany; promising to fight may speed up the war.', 'What a government says, or does not say, changes what its rivals decide.', 'Say clearly that an attack on Belgium or on France will bring Britain in.', 'You may think one warning can stop war plans that are already moving.')
    ],
    evidence: [
      E('assassination', 'Sarajevo Assassination', 'A Bosnian Serb nationalist killed Franz Ferdinand and his wife on 28 June 1914.', 'The spark, not the whole cause.'),
      E('ultimatum', 'Austrian Ultimatum', 'Austria-Hungary made demands Serbia could hardly accept, with 48 hours to answer.', 'A choice to risk a wider war.'),
      E('blankcheck', 'German “Blank Check”', 'Germany assured Austria-Hungary of support before the ultimatum.', 'It made Vienna bolder.'),
      E('alliances', 'Alliance Commitments', 'The Triple Alliance and the Triple Entente led allies to expect support, but no decision was automatic: Italy stayed out.', 'The web of promises, which leaders still had to choose to keep.'),
      E('mobilization', 'War Plans', 'Generals argued that the side whose army gathered first would win, and a partial call-up was hard to tell apart from getting ready for war.', 'How one step pushed the next.'),
      E('land', 'Quarrels over Land', 'Austria-Hungary, which had run Bosnia since 1878, made it part of the empire in 1908, and Serbia nearly doubled in size in the Balkan Wars of 1912 and 1913. Each quarrel over land set Austria-Hungary and Serbia further against each other.', 'Quarrels over land.'),
      E('nationalism', 'Pride in the Nation', 'Young Bosnia wanted the South Slavs free of Austria-Hungary; Austria-Hungary feared its many peoples would break away; every great power feared looking weak.', 'Pride in the nation.'),
      E('imperial', 'Imperial Competition', 'Earlier crises over Morocco had deepened mistrust among the powers.', 'Competition for empire, the long-term tension.'),
      E('belgium', 'Belgian Neutrality', 'Germany’s war plan meant marching through neutral Belgium, which made it likely Britain would join the war.', 'How a war plan spread the war.')
    ],
    decisions: [
      D('serbia', 'Answer the Serbian reply', 'How should Austria-Hungary answer Serbia’s reply, which accepted some demands but not all?', [
        O('accept', 'Accept, with outside powers checking', 'Treat the reply as a starting point for talks, with outside powers helping.', 'The empire gets some of what it asked for without a war.', 'Nationalists and generals call it a humiliation.', 'Giving ground keeps the peace but costs pride.'),
        O('limited', 'Seize a few places over the border', 'Use a brief military action while leaving room for negotiation.', 'Vienna shows it means business and keeps the fighting small at first.', 'Russia may call up its army, and a “limited” war may not stay limited.', 'Once troops move, threats are hard to take back.'),
        O('war', 'Declare war on Serbia', 'Call the reply not good enough and start the planned attack.', 'Austria-Hungary tries to settle the Serbian problem for good.', 'Russia may come in, and its allies after it.', 'Pride and safety are chased by the riskiest step.')
      ]),
      D('mobilize', 'Decide whether to call up the army', 'Calling up an army is called mobilizing. What should Russia do about calling up its army, and how should Germany answer each choice?', [
        O('freeze', 'Mutual 48-hour freeze', 'Stop calling up soldiers while Britain hosts an emergency meeting.', 'Diplomats gain time, and no army takes a step it cannot undo.', 'Each side fears the other will secretly get ahead.', 'It needs trust just when trust is lowest.'),
        O('partial', 'Call up part of the army', 'Get forces ready only against Austria-Hungary, and tell Germany.', 'Russia signals support while trying to limit the threat.', 'Russia’s railway plans may not allow a clean partial call-up.', 'A move meant as a warning can look like getting ready to attack.'),
        O('general', 'Call up the whole army', 'Prepare for the worst before rivals complete their plans.', 'The army is ready, and allies see you mean it.', 'Rivals read it as war and start their own plans.', 'Getting ready to defend yourself sets off the very attack you feared.')
      ]),
      D('britain', 'Decide what Britain will say', 'What message should London send?', [
        O('neutral', 'Remain publicly uncommitted', 'Keep the chance to help settle the quarrel, and keep the cabinet united.', 'Britain can talk to all parties and avoid an automatic war.', 'Germany may assume Britain will stay out.', 'Keeping options open leaves rivals guessing what you will do.'),
        O('conditional', 'Issue a conditional warning', 'Say that an attack on Belgium or on France may bring Britain into the war.', 'The warning may stop Germany’s western war plan.', 'It ties policy to events Britain may not control.', 'A clear warning can scare rivals off, but it leaves you fewer choices later.'),
        O('entente', 'Promise France and Russia support', 'Make Germany believe Britain would really fight, before war begins.', 'Germany may think twice about fighting on two fronts.', 'The promise locks the two sides in place and gives allies less reason to compromise.', 'The same promise that might scare a rival off can also pull you into the war.')
      ])
    ],
    reflectionPrompt: 'Explain how the July Crisis escalated from one decision to the next. Name two decisions your group debated, and for each say which cause was at work: competition for empire, quarrels over land, the web of promises, or pride in the nation.',
    sources: [
      { label: 'International Encyclopedia of the First World War, July Crisis', url: 'https://encyclopedia.1914-1918-online.net/article/july_crisis_1914' },
      { label: 'Encyclopaedia Britannica, World War I', url: 'https://www.britannica.com/event/World-War-I' },
      { label: 'UK National Archives, The road to war', url: 'https://www.nationalarchives.gov.uk/education/resources/great-war-1914/' }
    ]
  },
  {
    id: '7.3', unit: '7', topicTitle: 'Conducting World War I', file: 'the-ministry-of-information.html',
    title: 'The *Ministry of Information*', location: 'London propaganda board', date: 'Spring 1918',
    lessonUrl: '../../unit-7/lesson-7-3-conducting-wwi.html',
    alignment: { theme: 'Technology and Innovation (TEC), with Governance (GOV)', objective: 'Explain how governments used a variety of methods to conduct war.', skill: 'Continuity and change, with claims and evidence in sources (3.B)', keyConcepts: ['KC-6.2.IV.A.i', 'KC-6.1.III.C.i'] },
    premise: [
      'Britain created a Ministry of Information in early 1918, after more than three years of trench warfare, as casualties and shortages wore down morale. Britain needs soldiers, loans, food conservation, industrial labor, and support across its empire. Newspapers and film can mobilize the public, but censorship and atrocity claims can damage trust when they are false or incomplete.',
      'The board receives front-line photographs, casualty figures, recruitment targets, and requests from colonial offices. It must decide what citizens and colonial subjects see and how openly propaganda acknowledges sacrifice.',
      'Your campaign will reveal how total war draws civilians, media, industry, and empire into military conduct.'
    ],
    centralQuestion: 'How should a wartime information ministry mobilize a diverse population without destroying public trust through censorship, manipulation, or unequal appeals to sacrifice?',
    roles: [
      R('director', 'Information Ministry Director', 'You coordinate posters, press guidance, film, and official statements.', 'You control access and messaging but cannot erase lived experience or soldiers’ letters.', 'Sustain recruitment, production, and public confidence.', 'Visible contradiction between propaganda and reality may collapse trust.', 'Total war depends on information management as much as battlefield command.', 'Use truthful selective messaging tied to specific public actions.', 'You may define public confidence as agreement rather than informed consent.'),
      R('correspondent', 'Accredited War Correspondent', 'You report the front under censorship rules and know what soldiers experience.', 'You can shape narratives, but access and publication depend on military approval.', 'Tell enough truth to make sacrifice meaningful and policy accountable.', 'Unrestricted detail may aid the enemy or deepen despair.', 'Sources must be evaluated for purpose, audience, and constraint.', 'Publish verified conditions with delayed operational details.', 'You may underestimate the cumulative effect of bad news during crisis.'),
      R('union', 'Munitions Worker and Union Delegate', 'You represent workers facing long hours, danger, inflation, and restrictions on strikes.', 'Industrial labor can slow production, but wartime law limits bargaining.', 'Connect patriotic service to wages, safety, and recognition.', 'Posters may glorify sacrifice while employers and government shift costs onto labor.', 'Home-front mobilization is a negotiated social relationship.', 'Support production appeals only with visible worker protections.', 'You may treat every labor compromise as propaganda rather than a real concession.'),
      R('colonial', 'Colonial Troops Liaison', 'You represent soldiers and laborers recruited from India, Africa, and the Caribbean.', 'Imperial manpower is essential, but colonial subjects lack equal political rights.', 'Demand recognition, fair treatment, and credible postwar commitments.', 'The empire may use loyalty imagery without changing colonial rule.', 'Wartime mobilization intensifies nationalism and exposes imperial contradictions.', 'Include colonial service and concrete commitments in the campaign.', 'You may expect wartime promises to overcome entrenched imperial interests.')
    ],
    evidence: [
      E('trench', 'Trench Warfare', 'Machine guns, artillery, barbed wire, and trenches produced prolonged stalemate and mass casualties.', 'Explains why morale and replacement became strategic resources.'),
      E('posters', 'Recruitment Posters', 'Recruiting posters, from governments and from private publishers, used personal appeals, gender expectations, and national symbols to encourage enlistment.', 'Shows media converting identity into action.'),
      E('censorship', 'Press Censorship', 'States restricted operational information and influenced reporting from the front.', 'Creates the trust-versus-security dilemma.'),
      E('film', 'Wartime Film', 'Official films brought selected battlefield images to mass audiences.', 'Shows new media expanding state reach.'),
      E('women', 'Women’s War Work', 'Women entered munitions, transport, agriculture, and nursing in large numbers.', 'Connects total war to changing gender roles.'),
      E('colonies', 'Colonial Mobilization', 'European empires recruited well over a million colonial soldiers and laborers, from about 1.4 million Indians to West African soldiers, Caribbean soldiers of the British West Indies Regiment and East African carriers, and Britain and France hired about 140,000 workers from China, which was not a colony.', 'Makes the war global and reveals unequal citizenship.'),
      E('rationing', 'Rationing and Bonds', 'Governments regulated consumption and borrowed from citizens to sustain the war economy.', 'Shows civilian households becoming part of strategy.'),
      E('letters', 'Soldiers’ Letters', 'Private correspondence carried front-line experience around official narratives despite censorship.', 'Limits the ministry’s ability to control information completely.')
    ],
    decisions: [
      D('truth', 'Set the truth standard', 'What should the ministry release about casualties and conditions?', [
        O('full', 'Publish verified totals and conditions', 'Release accurate national figures and contextualized front reports.', 'Citizens can judge sacrifice with credible information.', 'Morale may fall and enemies gain insight.', 'Trust is prioritized over short-term message control.'),
        O('delay', 'Delay operational detail', 'Publish verified information after a fixed security delay.', 'The public receives truth without immediate military exposure.', 'Delay can become indefinite and casualties feel concealed.', 'Security and accountability depend on enforceable limits.'),
        O('optimistic', 'Release only morale-supporting news', 'Suppress setbacks and emphasize heroism, progress, and enemy weakness.', 'Recruitment and production may improve briefly.', 'Contradictory experience can destroy long-term trust.', 'Mobilization gains speed by borrowing credibility from the future.')
      ]),
      D('campaign', 'Choose the central appeal', 'What should the public campaign emphasize?', [
        O('duty', 'National duty and defense', 'Use shared symbols, family protection, and national survival.', 'A broad message can unify different classes.', 'Dissent and minorities may be labeled disloyal.', 'Unity is created by narrowing acceptable identity.'),
        O('contract', 'A social contract of sacrifice', 'Tie service to fair wages, veterans’ care, ration equity, and postwar reform.', 'Mobilization gains material legitimacy.', 'Promises create obligations governments may not fulfill.', 'Consent is strengthened by expanding the state’s future duties.'),
        O('empire', 'Imperial unity', 'Feature colonial troops and resources as partners in a common cause.', 'The campaign reflects the war’s global manpower.', 'Partnership imagery masks unequal rule and may intensify anticolonial demands.', 'Recognition mobilizes empire while undermining imperial hierarchy.')
      ]),
      D('dissent', 'Handle dissent and strikes', 'How should the ministry treat critics?', [
        O('suppress', 'Suppress disruptive speech', 'Ban material and actions judged harmful to recruitment or production.', 'Officials gain short-term control over the home front.', 'Legitimate grievance moves underground and coercion expands.', 'Total war erodes civil liberty in the name of survival.'),
        O('debate', 'Protect debate within security rules', 'Permit criticism that does not reveal operations or organize violence.', 'Citizens retain voice and false rumors can be challenged publicly.', 'Officials cannot fully control morale or industrial conflict.', 'Open debate treats trust as a strategic resource.'),
        O('bargain', 'Negotiate with organized groups', 'Create labor and colonial advisory councils tied to production commitments.', 'Grievances become actionable and mobilization more inclusive.', 'Councils may slow policy and expose unequal power.', 'Participation increases capacity by sharing authority.')
      ])
    ],
    reflectionPrompt: 'Explain what changed in the way Britain fought World War I, and what kept going, using propaganda, censorship, colonial manpower and industrial labor. Then pick one piece of evidence your campaign relied on, and say what claim it was used to support.',
    sources: [
      { label: 'Imperial War Museums, How propaganda was used in World War I', url: 'https://www.iwm.org.uk/history/how-was-propaganda-used-in-world-war-one' },
      { label: 'British Library, World War One propaganda', url: 'https://www.bl.uk/world-war-one/articles/propaganda-as-a-weapon' },
      { label: 'Library of Congress, World War I posters', url: 'https://www.loc.gov/pictures/collection/wwipos/' }
    ]
  },
  {
    id: '7.4', unit: '7', topicTitle: 'Economy in the Interwar Period', file: 'the-oil-expropriation-order.html',
    title: 'The *Oil Expropriation Order*', location: 'The president’s offices, Mexico City', date: '18 March 1938',
    lessonUrl: '../../unit-7/lesson-7-4-interwar-economy.html',
    alignment: { theme: 'Economics Systems (ECN)', objective: 'Explain how different governments responded to economic crisis after 1900.', skill: 'Comparison, with sourcing and situation (2.C)', keyConcepts: ['KC-6.3.I.B'] },
    premise: [
      'Foreign companies produce almost all of Mexico’s oil. Last year their workers went on strike for better pay, and a government labor board ordered the companies to raise wages by about 26 million pesos a year. In early March 1938 Mexico’s Supreme Court agreed with the board. For months the companies said that they could not pay that much. In the past week they have offered the full raise, but only if they could keep control over how the work is run, and they say the union’s leaders turned that down. The companies have still not obeyed the Court.',
      'It is now the evening of 18 March. President Lázaro Cárdenas will speak to the country by radio tonight. The Constitution of 1917 says that what lies under the ground belongs to the nation. He could take over the companies’ property, which is called expropriation. But Mexico would have to pay for it, run it and find someone to buy the oil.',
      'You sit with his advisers. In a few hours the whole country will hear what you decide.'
    ],
    centralQuestion: 'The oil companies have refused to obey Mexico’s highest court. What should the government take charge of, who should pay, and who should be able to say no afterward?',
    roles: [
      R('adviser', 'Adviser to the President', 'You help Cárdenas plan what the government will do and say tonight.', 'The president has the constitution and large crowds of supporters behind him. He does not have much money.', 'Show that companies must obey Mexican law, and use the oil to build up the country.', 'If the oil stops flowing, people may blame the president, not the companies.', 'A government that cannot make a company obey a court is not really in charge.', 'Take over the property, promise to pay for it, and ask the whole nation for help.', 'You may believe that owning the oil is the same as knowing how to run it.'),
      R('union', 'Oil Workers’ Union Leader', 'You speak for the workers whose strike began this fight.', 'Your members run the wells and refineries every day. They can stop the oil, or keep it moving.', 'Win the higher wages the Court ordered, better housing, and a real say in how the work is done.', 'A government boss could turn out to be as hard as a company boss.', 'Taking charge of the oil only helps workers if workers gain from it.', 'Take over the property, and give the union seats among the managers.', 'You may not see how short of money the government will be.'),
      R('treasury', 'Treasury Official', 'You look after the government’s money.', 'You know what Mexico earns, what it owes, and how much of its income comes from selling oil and silver abroad.', 'Keep the country able to pay its bills and to buy what it needs from abroad.', 'Foreign buyers and banks may refuse to deal with Mexico.', 'A bold decision still has to be paid for.', 'Pay the companies slowly, out of what the oil earns.', 'You may worry so much about the cost that you never act.'),
      R('manager', 'Foreign Oil Company Manager', 'You were called in to speak for the companies one last time.', 'Your company owns the wells, the refineries and the ships, and it employs the engineers who know how they work.', 'Keep the property, or be paid what you say it is worth.', 'If Mexico does this, other countries may do the same.', 'We found the oil, we built the wells, and we came with permission.', 'Raise wages, but keep the companies in charge of who is hired and how the fields are run.', 'You may treat a permission given long ago as if it could never be changed by law.')
    ],
    evidence: [
      E('constitution', 'Constitution of 1917, Article 27', 'Mexico’s constitution, written during its revolution, says that oil and minerals under the ground belong to the nation.', 'Gives the president a legal reason to act.'),
      E('owners', 'Who Produces the Oil', 'One company, Mexican Eagle, part of a British and Dutch group, produces more than 60 percent of Mexico’s oil. American companies produce about 30 percent.', 'Shows how little of the oil business Mexicans control.'),
      E('strike', 'The Strike of 1937', 'Oil workers from many companies joined one union and went on strike in May 1937 for better pay and conditions.', 'Shows that the crisis began with workers, not with the president.'),
      E('court', 'The Supreme Court, early March 1938', 'The Court rejected the companies’ appeal and ordered them to pay the raise. They have not obeyed.', 'Turns a fight over wages into a question of who is in charge.'),
      E('camps', 'Two Kinds of Camp', 'The president plans to say tonight that the foreign staff live in comfort, and the Mexican workers in “misery, drabness, and insalubrity” (unhealthy conditions).', 'Explains the anger. It is also the words of one side, chosen to win support.'),
      E('companies', 'What the Companies Say', 'At first the companies said that the raise would ruin them. In the past week they have offered to pay the full 26 million pesos, but they still refuse the board’s rules about how the work is run and who controls hiring. They say the union’s leaders turned the offer down.', 'Shows that a deal might be possible, and what they will not give up.'),
      E('buyers', 'Tankers and Buyers', 'The companies own the tanker ships, and they and their partners buy and sell much of the world’s oil.', 'Warns that oil you own is worth nothing if no one will carry it or buy it.'),
      E('trade', 'Oil and Hard Times', 'Oil and silver are among the main things Mexico sells abroad, and the Depression has already hurt its trade.', 'Shows what the government could lose.')
    ],
    decisions: [
      D('control', 'Decide what to take charge of', 'What should the government do about the companies’ property tonight?', [
        O('take', 'Take over the property', 'Announce that the wells, refineries and offices now belong to the nation.', 'It shows that no company is above the Court, and Mexico can decide how its oil is used.', 'The foreign engineers may leave, and foreign buyers may refuse Mexican oil.', 'Mexico gains control and takes on all of the risk.'),
        O('manage', 'Run the fields for a time', 'Send officials to run the oil fields until the companies obey the Court, then give them back.', 'The wages get paid, and Mexico does not have to buy anything.', 'No one will know who is really in charge, and the companies may simply wait.', 'It is a smaller step, and it may settle nothing.'),
        O('bargain', 'Reopen talks on the companies’ offer', 'Ask the union and the companies to sit down again. The companies would pay the raise, but not accept the rules about hiring and how the work is run.', 'The oil may keep flowing, and the workers may get their raise, if both sides agree.', 'The companies say the union’s leaders have already turned down an offer like this, and the companies will have disobeyed the highest court and gotten away with it.', 'It may keep the country calm, but the government could look weak.')
      ]),
      D('payment', 'Decide who pays', 'If the nation takes the property, tonight or later, the constitution says the owners must be paid. Where should the money come from?', [
        O('oil', 'Pay over ten years, from the oil', 'Promise the owners a fair price, paid slowly out of what the oil earns.', 'Mexico keeps its money for schools and land now.', 'The owners may call it theft, and the plan fails if the oil does not sell.', 'Today’s decision is paid for by tomorrow’s oil.'),
        O('people', 'Ask the people to give', 'Ask Mexicans of every class to give what they can.', 'It would show the world that the country stands behind the president.', 'Gifts may bring in very little, and poor families would feel it most.', 'It may be worth more as support than as money.'),
        O('borrow', 'Borrow and pay at once', 'Borrow from banks abroad and settle the bill quickly.', 'Foreign governments would have less to complain about.', 'The banks may refuse, and the debt would take money from land and schools.', 'Mexico trades a debt to the companies for a debt to the banks.')
      ]),
      D('voice', 'Decide who can say no', 'If the nation runs the oil, tonight or later, who should be able to stop a bad decision?', [
        O('president', 'The president decides', 'Let the president choose the managers and set the plan.', 'Decisions are fast in a dangerous moment.', 'A later president could use the oil to reward friends.', 'Speed now, with no one to say no later.'),
        O('union', 'Give the workers a vote', 'Put union members on the board that runs the oil.', 'The people who do the work can stop decisions that hurt them.', 'They may choose higher pay over new machines, or over the needs of the rest of the country.', 'Workers get a voice, and other citizens may not.'),
        O('law', 'Make it answer to the law', 'Publish the accounts and let congress and the courts check them.', 'Any citizen can see where the money goes.', 'Every big decision will take longer.', 'It is slower, and harder to abuse.')
      ])
    ],
    reflectionPrompt: 'Compare your decision with how one other government in this topic took charge of its economy: the United States, Italy, Brazil or the Soviet Union. Name one similarity and one difference in what the government controlled or who could say no, and give a reason for the difference.',
    sources: [
      { label: 'U.S. Office of the Historian, Mexican Expropriation of Foreign Oil, 1938', url: 'https://history.state.gov/milestones/1937-1945/mexican-oil' },
      { label: 'U.S. Office of the Historian, Telegram from the American Ambassador in Mexico, 4 March 1938', url: 'https://history.state.gov/historicaldocuments/frus1938v05/d680' },
      { label: 'U.S. Office of the Historian, Telegram from the American Ambassador in Mexico, 16 March 1938', url: 'https://history.state.gov/historicaldocuments/frus1938v05/d682' },
      { label: 'Encyclopaedia Britannica, Lázaro Cárdenas', url: 'https://www.britannica.com/biography/Lazaro-Cardenas' }
    ]
  },
  {
    id: '7.5', unit: '7', topicTitle: 'Unresolved Tensions After World War I', file: 'the-mandate-map.html',
    title: 'The *Mandate Map*', location: 'Paris', date: '28 August 1919',
    lessonUrl: '../../unit-7/lesson-7-5-unresolved-tensions.html',
    alignment: { theme: 'Governance (GOV)', objective: 'Explain the continuities and changes in territorial holdings from 1900 to the present.', skill: 'Continuity and Change, with sourcing and situation (2.C)', keyConcepts: ['KC-6.2.I.B'] },
    premise: [
      'The war is over, and the Ottoman Empire has lost it. No one has yet decided who will rule its Arab lands. In Syria, British, French and Arab soldiers each hold a part of the country.',
      'This summer an American commission led by Henry King and Charles Crane traveled through Syria and asked people what they wanted. Today their report is finished in Paris. France wants Syria. A congress in Damascus has asked for independence.',
      'You sit with the people who care most about the answer. The report is on the table, and so far almost no one has read it.'
    ],
    centralQuestion: 'Who should rule Syria, and how much should it matter what the people of Syria asked for?',
    roles: [
      R('french', 'French Official', 'You speak for France, which believes that Syria should be its reward for the war.', 'France lost well over a million soldiers. It has a wartime agreement with Britain, and French soldiers already hold the coast.', 'Win the mandate for all of Syria.', 'If Syria can choose, the people in French colonies may ask to choose too.', 'France has had schools, churches and businesses in Syria for many years.', 'Give the mandate to France, and leave the report in a drawer.', 'You may believe that wanting to help a country gives you the right to rule it.'),
      R('british', 'British Official', 'You speak for Britain, whose army did most of the fighting that drove the Ottomans out of Syria.', 'Your general commands all of the soldiers in Syria. But keeping them there costs money that Britain does not want to spend.', 'Keep France as a friend, and keep Iraq and Palestine for Britain.', 'Britain signed one agreement with France and made promises to Arab leaders. They do not fit together.', 'Britain cannot please everyone, and France matters most.', 'Bring the British soldiers home and let France have its part.', 'You may talk about promises as if someone else had made them.'),
      R('syrian', 'Delegate of the Syrian Congress', 'You helped write the paper, dated 2 July, that the congress in Damascus gave to the Americans.', 'You have a written program, and most of the petitions support it. You have a small army and no vote at the peace conference.', 'Win independence for the whole of Syria.', 'If France sends an army, you may not be able to stop it.', 'The winners said that peoples should be governed by their own consent. We are asking them to mean it.', 'Recognize an independent Syria. Accept help from the United States or Britain for no more than twenty years.', 'You may speak as if every person in Syria agreed with the congress. Some do not.'),
      R('american', 'Member of the American Commission', 'You traveled through Syria for six weeks and read the petitions.', 'You know more than anyone else in the room about what people there said. You cannot make anyone act on it.', 'Get the conference to read the report before it decides.', 'Your own country may not want to take on work so far away.', 'We asked them. It would be wrong to ask and then not listen.', 'Give one country the mandate for a limited time, and do not make that country France.', 'You may forget that asking for “help” is not the same as asking to be ruled.')
    ],
    evidence: [
      E('program', 'The Damascus Program, 2 July 1919', '“We ask absolutely complete political independence for Syria ...” The Syria it meant took in Lebanon and Palestine. The congress would accept technical and economic help from the United States or Britain for no more than 20 years, if Syria stayed fully independent. It refused any help from France.', 'Shows what the congress wanted. Its members had been chosen by a small group of voters, not by the whole people.'),
      E('petitions', 'What the Petitions Said', 'The commission received more than 1,800 petitions. More than 60 percent of them protested against French rule. About 15 percent, most of them from Lebanon, made France their first choice.', 'Shows a strong majority, and also that people did not all agree.'),
      E('doubt', 'A Warning About the Petitions', 'The commission’s own report says that pressure was put on some people and that many petitions may not speak for the groups they claimed to.', 'Reminds you to ask how good the evidence is.'),
      E('article22', 'Article 22 of the League’s Covenant', 'For lands that were Ottoman, “the wishes of these communities must be a principal consideration” in choosing who will help rule them.', 'Gives the Syrians the winners’ own words to use.'),
      E('promise', 'A British and French Promise, November 1918', 'Britain and France told people in Syria that they wanted governments based on the “free choice of the native population.”', 'Shows what the two empires said in public.'),
      E('agreement', 'A Secret Agreement, 1916', 'During the war Britain and France secretly agreed how to divide the Ottomans’ Arab lands. France was to control the coast of Syria. Inland there was to be an Arab state, with France as the leading outside power. The agreement became public in 1917.', 'Shows what the two empires had planned in private.'),
      E('soldiers', 'Who Holds the Ground', 'A British general commands all of the soldiers in Syria. French officers run the coast. Arab officers run Damascus and the land to the east.', 'Shows who has power now, whatever the papers say.'),
      E('colonies', 'What Has Been Done Already', 'On 7 May four leaders chose who would rule most of Germany’s colonies.', 'Shows what the winners can do when no one stops them.')
    ],
    decisions: [
      D('rule', 'Decide who rules Syria', 'Who should rule Syria now?', [
        O('independent', 'Syria rules itself', 'Recognize Syria as an independent country now, and offer help only if it asks.', 'It keeps the winners’ public promise and follows the congress’s first point.', 'The new state would have little money and a small army, and France may not accept it.', 'A real change: land leaves an empire and does not go to another one.'),
        O('france', 'France takes the mandate', 'Give France the mandate for all of Syria, which is more than the agreement of 1916 gave it.', 'It keeps Britain and France together, and France is ready to go in.', 'Most of the petitions protested against it, and the Arab army may fight.', 'New rulers, but Syria is still ruled from outside.'),
        O('other', 'Another country takes a mandate', 'Ask the United States, or if it refuses Britain, to help rule Syria for a limited time.', 'The congress named these two countries, and nobody else, as ones it would take help from.', 'The congress offered to accept only technical and economic help. Letting another country rule goes further than that. The United States may refuse, and France would be furious.', 'Outside rule continues, with the ruler the people disliked least.')
      ]),
      D('report', 'Decide what to do with the report', 'The commission’s report says what people in Syria asked for. Who should see it?', [
        O('publish', 'Publish it', 'Print the report so that newspapers everywhere can read it.', 'No one can pretend that the people were not asked.', 'It will embarrass friends in the middle of the talks.', 'People who are ruled gain a voice, even if they do not gain power.'),
        O('conference', 'Give it only to the conference', 'Let the leaders in Paris read it before they decide, and keep it from the newspapers.', 'The leaders will know the facts, and the talks can go on quietly.', 'If the leaders ignore it, no one else will know.', 'The people are heard, but only by the people who already have the power.'),
        O('drawer', 'Put it away', 'Thank the commission and file the report.', 'It avoids a fight between allies.', 'Syrians who gave their answers will learn that they were not used.', 'The question was asked, but the answer changed nothing.')
      ]),
      D('limits', 'Decide the limits', 'Whoever has power in Syria, now or later, what should limit it?', [
        O('date', 'Set an end date', 'Write down the year when any outside country must leave.', 'Everyone will know if the promise is broken.', 'No one knows what Syria will need in twenty years.', 'Outside rule would have an end that the ruler cannot move alone.'),
        O('assembly', 'Give an elected assembly the vote', 'Let Syrians elect an assembly that must agree to laws and taxes.', 'The people who are ruled can say no every year, not just once.', 'An outside power, or a king, may try to close it.', 'Power would begin to move to the people who live there.'),
        O('league', 'Let the League watch', 'Article 22 already asks for a report each year. Go further: let Syrians write to the League of Nations themselves.', 'Someone outside will be asking questions.', 'The League has not started work yet. It will have no army, and its strongest members will be empires.', 'Rule would be watched, but not stopped.')
      ])
    ],
    reflectionPrompt: 'Look at your three decisions. Name one thing that would change for the people of Syria and one thing that would stay the same as under the Ottomans. Then compare Syria with India or West Africa: how was the way people there pushed back similar or different?',
    sources: [
      { label: 'U.S. Office of the Historian, Report of the American Section of the International Commission on Mandates in Turkey, 28 August 1919', url: 'https://history.state.gov/historicaldocuments/frus1919Parisv12/d380' },
      { label: 'Avalon Project, Yale Law School, The Covenant of the League of Nations, Article 22', url: 'https://avalon.law.yale.edu/20th_century/leagcov.asp' },
      { label: 'Avalon Project, Yale Law School, The Sykes-Picot Agreement, 1916', url: 'https://avalon.law.yale.edu/20th_century/sykes.asp' },
      { label: 'U.S. Office of the Historian, The mandates agreed on 7 May 1919', url: 'https://history.state.gov/historicaldocuments/frus1919Parisv13/ch10subch1' }
    ]
  },
  {
    id: '7.6', unit: '7', topicTitle: 'Causes of World War II', file: 'the-munich-table.html',
    title: 'The *Munich Table*', location: 'Munich Conference', date: '29 September 1938',
    lessonUrl: '../../unit-7/lesson-7-6-causes-wwii.html',
    alignment: { theme: 'Governance (GOV)', objective: 'Explain the causes and consequences of World War II.', skill: 'Causation and argumentation', keyConcepts: ['KC-6.2.IV.D', 'Fascism, appeasement, and imperial expansion', 'Failed collective security'] },
    premise: [
      'Hitler demands the Sudetenland, a fortified border region of Czechoslovakia with a large German-speaking population. Britain and France fear another total war; Czechoslovakia is allied to France and has not been given an equal seat at the negotiating table.',
      'The crisis follows the Versailles settlement, the Great Depression, fascist expansion, Japanese aggression, and the League’s failure to stop earlier conquests. Concession may buy time or teach aggressors that threats work.',
      'You must decide whether to accept territorial transfer, create a supervised settlement, or risk war in 1938.'
    ],
    centralQuestion: 'Should Britain and France concede the Sudetenland to avoid immediate war when doing so sacrifices Czechoslovak sovereignty and may strengthen further fascist expansion?',
    roles: [
      R('britain', 'British Prime Minister', 'You seek a settlement after memories of World War I and doubts about military readiness.', 'Britain has diplomatic weight and growing air power but limited public appetite for war.', 'Avoid catastrophic conflict while protecting the European balance.', 'A failed threat could start war before rearmament is complete.', 'Appeasement can be a strategy of time, fear, and miscalculation rather than simple cowardice.', 'Accept transfer only with international guarantees and supervision.', 'You may value British time more than Czech security.'),
      R('france', 'French Cabinet Minister', 'You weigh the Czech alliance against domestic division and dependence on British cooperation.', 'France has a large army and treaty obligations, but defensive strategy and political instability constrain action.', 'Preserve alliances without fighting Germany alone.', 'Abandoning Czechoslovakia destroys French credibility; war risks another national catastrophe.', 'Alliance systems fail when commitments are not politically credible.', 'Demand a joint British-French guarantee before any concession.', 'You may hide indecision behind the need for allied unity.'),
      R('czech', 'Czechoslovak Delegate', 'You defend a democratic state, fortified border, industry, and multiethnic population.', 'Your army and defenses are significant, but the major powers are bargaining without you.', 'Preserve sovereignty and prevent strategic dismemberment.', 'Territorial loss exposes the state and abandons citizens to Nazi rule.', 'Self-determination claims can be weaponized by expansionist states.', 'Reject transfer without a monitored vote and enforceable defense guarantee.', 'You may assume allies will fight despite their visible reluctance.'),
      R('german', 'German Foreign Policy Envoy', 'You present the demand as self-determination for Sudeten Germans while supporting Hitler’s expansion.', 'Germany can threaten force and exploit Western fear, but a coalition war remains risky.', 'Secure territory, defenses, and industrial advantage without immediate general war.', 'A compromise that stops expansion weakens the regime’s momentum.', 'Fascist regimes combined nationalist grievance with strategic conquest.', 'Demand immediate transfer and no outside military guarantee.', 'You conceal aims extending beyond ethnic self-determination.')
    ],
    evidence: [
      E('versailles', 'Versailles Grievances', 'Nazi propaganda exploited anger over the postwar settlement and territorial losses.', 'Provides background without excusing expansion.'),
      E('depression', 'Great Depression', 'Economic collapse weakened democracies and strengthened extremist parties and state intervention.', 'Shows a structural cause of fascist power.'),
      E('rhineland', 'Remilitarized Rhineland', 'Germany remilitarized the Rhineland in 1936 without effective military opposition.', 'Shows earlier risks rewarded.'),
      E('anschluss', 'Anschluss', 'Germany annexed Austria in March 1938, expanding power before Munich.', 'Places the demand in a pattern of expansion.'),
      E('forts', 'Czech Fortifications', 'The Sudeten border contained major defenses and industrial assets vital to Czechoslovakia.', 'Shows why the transfer was strategically decisive.'),
      E('excluded', 'Czechoslovakia Excluded', 'Czech representatives did not negotiate as equal decision-makers at Munich.', 'Reveals the sovereignty problem.'),
      E('readiness', 'Western Rearmament', 'British and French leaders questioned military readiness, especially air defense.', 'Explains why buying time seemed valuable.'),
      E('occupation', 'March 1939 Occupation', 'Germany later occupied the Czech lands beyond the Sudetenland.', 'Tests the assumption that the demand was limited.')
    ],
    decisions: [
      D('territory', 'Decide the Sudetenland', 'What settlement should the conference impose or reject?', [
        O('transfer', 'Accept rapid transfer', 'Cede the designated districts to Germany in exchange for a pledge of no further claims.', 'Immediate war may be avoided and Western rearmament continues.', 'Czechoslovakia loses defenses and the pledge may be unreliable.', 'Peace is purchased with another state’s security.'),
        O('plebiscite', 'Require supervised plebiscites', 'Use international observers, minority protections, and staged votes.', 'Self-determination receives a legal process rather than armed coercion.', 'Germany may reject delay or manipulate local intimidation.', 'Procedure creates legitimacy but cannot neutralize force alone.'),
        O('reject', 'Reject territorial coercion', 'Demand negotiation within Czech sovereignty and prepare collective defense.', 'Aggression meets a credible boundary and alliances retain meaning.', 'War may begin immediately under unfavorable conditions.', 'Deterrence requires accepting the risk it seeks to prevent.')
      ]),
      D('guarantee', 'Back the agreement', 'What enforcement should accompany any settlement?', [
        O('paper', 'Rely on mutual declarations', 'Use signed promises and continued diplomacy without automatic military terms.', 'Governments retain flexibility and avoid a new alliance trap.', 'The aggressor faces little material consequence for violation.', 'Diplomatic freedom weakens deterrence.'),
        O('military', 'Guarantee remaining Czechoslovakia', 'Promise joint British-French military action against further invasion.', 'The settlement draws an enforceable line.', 'The public and armed forces may not support the commitment.', 'Credibility requires resources and political will.'),
        O('league', 'Create international monitoring', 'Deploy neutral observers and automatic sanctions through a multilateral commission.', 'Violations become visible and coordinated response is easier.', 'Earlier League sanctions had failed against determined powers.', 'Institutions work only when states will enforce them.')
      ]),
      D('next', 'Prepare for the next crisis', 'What broader policy should follow Munich?', [
        O('rearm', 'Rearm while continuing diplomacy', 'Accelerate aircraft, radar, alliances, and civil defense while talking to Germany.', 'Britain and France gain time and bargaining capacity.', 'Further concessions may still strengthen Germany faster.', 'Time is useful only if relative readiness improves.'),
        O('collective', 'Build a broad anti-aggression coalition', 'Coordinate Britain, France, the Soviet Union, and smaller states.', 'Germany faces the risk of a multi-front response.', 'Ideological mistrust and incompatible aims may fracture the coalition.', 'Collective security requires cooperation among rivals.'),
        O('isolate', 'Limit continental commitments', 'Protect national and imperial defenses without guaranteeing Eastern Europe.', 'Governments reduce immediate exposure to distant conflicts.', 'Expansion continues until the balance becomes more dangerous.', 'Isolation delays costs while weakening potential partners.')
      ])
    ],
    reflectionPrompt: 'Explain how the failed peace settlement, Great Depression, fascist regimes, and imperial expansion combined to cause World War II. Evaluate appeasement as both a cause and a constrained policy choice.',
    sources: [
      { label: 'UK National Archives, The Munich Agreement', url: 'https://www.nationalarchives.gov.uk/education/resources/chamberlain-and-hitler/' },
      { label: 'United States Holocaust Memorial Museum, Munich Agreement', url: 'https://encyclopedia.ushmm.org/content/en/article/munich-agreement' },
      { label: 'Encyclopaedia Britannica, Munich Agreement', url: 'https://www.britannica.com/event/Munich-Agreement' }
    ]
  },
  {
    id: '7.7', unit: '7', topicTitle: 'Conducting World War II', file: 'the-war-production-board.html',
    title: 'The *War Production Board*', location: 'Washington, D.C.', date: '1942',
    lessonUrl: '../../unit-7/lesson-7-7-conducting-wwii.html',
    alignment: { theme: 'Governance (GOV), Economic Systems (ECN), and Technology and Innovation (TEC)', objective: 'Explain how governments mobilized populations and resources and how technology shaped the conduct of World War II.', skill: 'Causation and comparison', keyConcepts: ['KC-6.2.IV.E–F', 'Total war and state mobilization', 'Industrial production and civilian sacrifice'] },
    premise: [
      'After Pearl Harbor, the United States must convert civilian industry to aircraft, ships, vehicles, weapons, and supplies. The federal government can allocate materials and contracts, but production depends on private factories, organized labor, women and minority workers, rationing, and public consent.',
      'Mobilization creates jobs and expands state power while also preserving discrimination, enabling internment, limiting strikes, and redirecting household consumption. Democratic institutions are conducting total war with methods that can resemble command economies in scale even when ownership remains private.',
      'You must set quotas, labor rules, civilian rationing, and accountability for a mobilization measured in both output and rights.'
    ],
    centralQuestion: 'How should a democratic government mobilize industry and civilians for total war while controlling inflation, protecting labor, and preventing emergency power from erasing civil rights?',
    roles: [
      R('planner', 'Federal Production Planner', 'You allocate steel, rubber, fuel, machine tools, and contracts across military priorities.', 'You can set quotas and prohibit civilian products, but agencies, services, and firms compete for resources.', 'Reach decisive output rapidly without losing coordination or public trust.', 'Bottlenecks, inflation, or corruption could waste the industrial advantage.', 'Total war expands government direction even in market economies.', 'Use centralized priorities, transparent metrics, and flexible regional conversion.', 'You may reduce people and communities to production inputs.'),
      R('owner', 'Automobile Factory Executive', 'You must retool assembly lines from cars to tanks, engines, and aircraft components.', 'You control facilities and managers, but contracts, materials, and labor policy are federal.', 'Meet quotas while preserving the firm’s workforce and postwar future.', 'Cost-plus contracts may invite waste; rigid quotas may ignore technical reality.', 'Private ownership and public planning can become deeply interdependent.', 'Accept conversion with negotiated schedules and audited costs.', 'You may treat public risk as a reason to protect private profit.'),
      R('labor', 'Industrial Union Representative', 'You bargain for workers facing long hours, hazards, inflation, and no-strike pressure.', 'Labor is indispensable and organized, but wartime patriotism and law constrain strikes.', 'Win safety, fair wages, grievance procedures, and equal access to skilled jobs.', 'Workers may be asked to sacrifice rights while corporations receive guaranteed contracts.', 'Mobilization is a social bargain, not only an output target.', 'Support a no-strike pledge only with binding arbitration and wage review.', 'You may underestimate the operational cost of work stoppages during crisis.'),
      R('civilrights', 'Civil Rights and Community Advocate', 'You represent Black workers, women workers, Japanese Americans, and communities affected by emergency policy.', 'Public campaigns can expose contradiction, but security claims and discrimination limit access.', 'Make the fight against fascism credible through equal treatment at home.', 'Mobilization may widen employment while entrenching segregation and internment.', 'Total war can accelerate social change and state coercion at the same time.', 'Tie contracts to nondiscrimination and independent civil-rights review.', 'You may not fully resolve conflicts among groups with different immediate harms.')
    ],
    evidence: [
      E('conversion', 'Industrial Conversion', 'Automobile and consumer factories shifted toward aircraft, vehicles, ships, weapons, and military supplies.', 'Shows industrial capacity becoming strategic power.'),
      E('wpb', 'War Production Board', 'Federal agencies allocated materials, set priorities, and coordinated private production.', 'Demonstrates expanded state economic direction.'),
      E('ration', 'Rationing', 'Households faced controls on gasoline, rubber, sugar, meat, and other goods.', 'Connects civilians directly to total war.'),
      E('women', 'Women in War Work', 'Millions of women entered industrial and military-support roles during mobilization.', 'Shows changing gender roles under wartime demand.'),
      E('doublev', 'Double V Campaign', 'Black Americans linked victory against fascism abroad to victory against racism at home.', 'Exposes the democratic contradiction.'),
      E('internment', 'Japanese American Internment', 'The government incarcerated people of Japanese ancestry without individualized evidence of disloyalty.', 'Shows emergency power violating civil rights.'),
      E('labor', 'No-Strike Pledge', 'Major unions limited strikes while using boards and bargaining to address wages and conditions.', 'Shows labor participation and constraint.'),
      E('technology', 'Strategic Technology', 'Radar, codebreaking, aircraft, naval production, and ultimately atomic weapons changed military conduct.', 'Connects industrial mobilization to battlefield capability.')
    ],
    decisions: [
      D('production', 'Set production control', 'How should the board allocate contracts and materials?', [
        O('central', 'Central quotas and allocation', 'Set national priorities, prohibit low-priority civilian output, and direct scarce materials.', 'Resources move rapidly toward strategic needs.', 'Local knowledge and innovation may be ignored.', 'Coordination increases output through concentrated authority.'),
        O('competitive', 'Competitive contracts', 'Let firms bid on goals while the board audits cost, quality, and deadlines.', 'Competition may improve innovation and price discipline.', 'Emergency speed and unequal firm capacity limit real competition.', 'Market mechanisms survive inside heavy public direction.'),
        O('regional', 'Regional conversion boards', 'Give federal targets to mixed local boards of firms, labor, and government.', 'Local bottlenecks and workforce needs receive attention.', 'Standards vary and services compete across regions.', 'Participation improves adaptation but complicates command.')
      ]),
      D('labor', 'Write the labor compact', 'What should workers receive for wartime restraint?', [
        O('pledge', 'No-strike pledge with arbitration', 'Exchange labor peace for binding grievance procedures, safety rules, and wage review.', 'Production becomes predictable and workers retain an institutional channel.', 'Boards may favor government targets over workers.', 'Collective power is redirected into administration.'),
        O('rights', 'Preserve normal strike rights', 'Allow unions to act under existing labor law except at directly critical facilities.', 'Civil and labor rights remain meaningful during war.', 'Disruptions can delay essential production.', 'Democracy accepts operational risk to preserve freedom.'),
        O('command', 'Impose compulsory labor rules', 'Authorize wage controls, plant assignments, and penalties for disruption.', 'The state gains maximum control over labor supply.', 'Coercion undermines consent and falls unequally on vulnerable workers.', 'Total war output is purchased with reduced industrial citizenship.')
      ]),
      D('rights', 'Set the civil-rights standard', 'How should emergency policy address discrimination and security?', [
        O('contracts', 'Condition contracts on equal opportunity', 'Require nondiscrimination, transparent hiring, and enforcement for federal contractors.', 'Mobilization opens skilled jobs and aligns policy with democratic aims.', 'Firms and local officials resist implementation.', 'State purchasing power becomes an engine of social change.'),
        O('security', 'Prioritize broad security measures', 'Allow exclusion and detention policies where military authorities claim necessity.', 'Officials gain speed and reassurance after attack.', 'Collective punishment violates rights and wastes loyal citizens’ capacity.', 'Security is defined by group identity rather than evidence.'),
        O('review', 'Require individualized review', 'Use due process, evidence, and independent oversight for restrictions on liberty.', 'Security action becomes more accurate and rights remain enforceable.', 'Review takes time and officials may fear hidden risks.', 'Democratic restraint treats law as part of national defense.')
      ])
    ],
    reflectionPrompt: 'Explain how World War II mobilization expanded state power, changed labor and gender roles, and created civil-rights contradictions. Compare one democratic mobilization method with one totalitarian method.',
    sources: [
      { label: 'National Archives, Powers of Persuasion: World War II posters', url: 'https://www.archives.gov/exhibits/powers-of-persuasion' },
      { label: 'Library of Congress, World War II home front', url: 'https://www.loc.gov/classroom-materials/united-states-history-primary-source-timeline/great-depression-and-world-war-ii-1929-1945/world-war-ii/' },
      { label: 'National Park Service, World War II Home Front', url: 'https://www.nps.gov/subjects/worldwarii/homefront.htm' }
    ]
  }
];

// `--check` compares instead of writing, and exits 1 on any difference.
const out = require('./lib/generated-output').create();
for (const scenario of scenarios) {
  const destination = path.join(OUT, scenario.file);
  const changed = out.write(destination, renderRoomPage(scenario));
  if (!out.check) console.log(`${changed ? 'Wrote' : 'Unchanged'} ${path.relative(ROOT, destination)}`);
}
out.finish('Unit 7 BeInTheRoom pages');
