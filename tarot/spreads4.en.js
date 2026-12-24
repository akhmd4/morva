
function sp4_(fa, src, ids, sig, answers, rows, flow, read, deal) {
  return { deal: deal || null, fa: fa, src: src, ids: ids, sig: sig, about: answers, k: rows.length, pos: rows.map(function (r) { return r[0]; }), mean: rows.map(function (r) { return r[1]; }), flow: flow, read: read || null };
}
var SPREADS4 = {
  w_one: sp4_('One card', '283, 692', ['S001'], 'no', 'the heart of it at a glance',
    [['The heart of it', 'What is the main force in this matter now?']], 'For a yes or no this is only a rough guide: upright leans to yes, reversed to no.'),
  w_three: sp4_('Three cards', '289, 694', ['S005', 'S007'], 'opt', 'where it came from, what it is now, where it is going',
    [['Now', 'What is happening now?'], ['Past', 'What led here?'], ['Likely outcome', 'If it goes on like this, what happens?']], 'Read it like a play in three acts.', [2, 1, 3]),
  w_dyadic: sp4_('The double cross', '314, 700', ['S030', 'S035'], 'yes', 'why it is this way, what stands in the way and where it leads',
    [['The heart of it', 'What is the state of mind and the core of the matter now?'], ['Obstacle', 'What stands in the way, close by?'], ['Foundation', 'Why? What motive lies hidden beneath?'], ['The living past', 'What from the past still has an effect?'], ['Wish or fear', 'What other path is possible?'], ['Likely outcome', 'If the path stays the same, what happens?']],
    'Read past and outcome as one line; foundation and wish side by side.'),
  w_six: sp4_('Six points', '319, 701', ['S036', 'S036'], 'yes', 'the knots that need untying',
    ['1', '2', '3', '4', '5', '6'].map(function (n) { return ['Knot ' + n, 'Is this knot with myself, with someone else, or with the group?']; }), 'There are no fixed places; read the six cards as one continuous story.'),
  w_tree: sp4_('Tree of life', '339, 709', ['S100', 'S109'], 'yes', 'both sides of the choice, gain and loss, heart and reason',
    [['Goal', 'What do I really want?'], ['The choice that builds', 'Which choice brings good, and what commitment does it ask?'], ['The choice that harms', 'Which choice costs or creates obstacles?'], ['Gains', 'What is won?'], ['Losses', 'What is lost?'], ['Near future', 'What is the most likely result?'], ['Heart', 'What do my feelings say?'], ['Reason', 'What does my reason say?'], ['My attitude', 'With what force do I look at this choice?'], ['The outer world', 'What effect do others and the outside have?']],
    'Weigh 2 against 3, 4 against 5 and 7 against 8. The decision is yours.'),
  w_horseshoe: sp4_('Horseshoe', '322, 702', ['S038', 'S044'], 'yes', 'what sets change in motion',
    [['What drives change', 'What is my strongest inner resource for change?'], ['Near future', 'What comes in the next three months or so?'], ['Surroundings', 'What is happening around me?'], ['My view now', 'How do I see it now?'], ['Hope and fear', 'What do I hope for and what do I fear?'], ['Recent past', 'What in the last three years or so brought me here?'], ['Outcome', 'Where does it end up?']],
    'Start from the past and read what drives change last of all; it is the most important card.', [6, 4, 2, 3, 5, 7, 1]),
  w_pneuma: sp4_('The Pneuma passage', '340, 711', ['S110', 'S120'], 'opt', 'which forces are at work and what I can do',
    [['Distant past', 'Where is the old root of this?'], ['Recent past', 'What has happened lately?'], ['Now', 'Where do I stand now?'], ['What I know', 'What am I aware of?'], ['What I don’t see', 'What do I have to face?'], ['Likely outcome', 'Where is it going?'], ['Outside force', 'What is beyond my control?'], ['Consequence', 'What is the result of earlier acts?'], ['Nature', 'Which of my qualities is at play?'], ['Learning', 'What do I know, or need to learn?'], ['Action', 'What should I do?']],
    'The last five cards are five forces; take your advice from nature, learning and action.'),
  w_hope: sp4_('The bridge between us', '574', ['S243', 'S245'], 'no', 'me, the other, and what lies between us',
    [['Me', 'Where am I in this relationship?'], ['Bridge', 'What connects us?'], ['The other', 'How does the other appear in this relationship?']], 'Read the bridge last; do not judge the other person’s heart.', [1, 3, 2]),
  w_love6: sp4_('Six cards of love', '738, 739', ['S236', 'S238'], 'opt', 'where love came from, what strength it has now and where it is going',
    [['Love past 1', 'What do I carry with me from the past?'], ['Love past 2', 'How did we meet?'], ['Love now 1', 'What is happening now?'], ['Love now 2', 'What strength is in it?'], ['Love ahead 1', 'Where is it going?'], ['Love ahead 2', 'What comes with it?']],
    'Read in pairs. The same suit in present and future is a sign of lasting; in past and present it means an earlier love is still alive.'),
  w_term: sp4_('A span of time', '310, 698', ['S025', 'S029'], 'opt', 'what this period holds for my mind, my heart and my work',
    [['Mind', 'What will occupy my thoughts?'], ['Heart', 'What will my feelings go through?'], ['Body and work', 'What comes up in work, money or the body?'], ['Left from before', 'What from the past enters this period?'], ['Afterwards', 'What remains after it too?']], 'Read everything for this period only.'),
  w_keys: sp4_('The main keys', '308, 697', ['S020', 'S024'], 'no', 'who I am, what I can do and what I want',
    [['Myself', 'What kind of person am I now?'], ['Origin', 'What past is still at work in me?'], ['Ability', 'What am I good at?'], ['Passion', 'What is my heart set on?'], ['Where this path leads', 'Where does this same path lead?']], 'See whether ability and passion agree or pull apart.'),
  w_chakra: sp4_('Seven chakras', '324, 703', ['S045', 'S051'], 'yes', 'seven layers of life, from safety to meaning',
    [['Root', 'How are my foundation and my safety?'], ['feeling', 'Where are my feelings and my creativity?'], ['Power', 'How are my work and my will?'], ['Heart', 'How do love and kindness flow?'], ['Throat', 'How do I express myself?'], ['Inner eye', 'Where are my intuition and clarity?'], ['Crown', 'What unfinished work or meaning is calling me?']], 'Read from the bottom up and see where it is stuck.'),
  w_zodiac: sp4_('Zodiac', '342, 712', ['S121', 'S132'], 'yes', 'the twelve houses of life, a complete view',
    [['Self', 'Who am I now?'], ['Money', 'How are my resources?'], ['Conversation', 'How are my mind and my communication?'], ['Home', 'What do home and family say?'], ['Joy', 'How are joy, creation and children?'], ['Daily work', 'How are daily life and health going?'], ['Partnership', 'How are love, marriage and companions?'], ['Transformation', 'What crisis or passion is at work?'], ['Search', 'Where do faith, travel and learning lead?'], ['Standing', 'How are my career and ambition?'], ['Friends', 'Where are my hopes and my people?'], ['Hidden', 'What force or loss goes unseen?']], 'First see which house speaks loudest, then set the others beside it.'),
  w_morning: sp4_('Morning reading', '806', ['S239', 'S242'], 'no', 'what today feels like',
    [['Today’s outlook', 'What colour is today?'], ['On the way', 'What comes up today?'], ['Left from yesterday', 'What was left unfinished yesterday?'], ['Goals', 'What should I move towards?']], 'Come back tonight and compare it with your day.'),
  w_two: sp4_('Two cards, B', '287, 693', ['S003', 'S004'], 'no', 'the matter itself and what is blocking it',
    [['The heart of it', 'What is the matter really?'], ['Obstacle', 'What blocks the way, or follows from it?']], 'Read them as cause and effect.'),
  w_sum: sp4_('Two cards, A', '287, 693', ['S002', 'S002'], 'no', 'two forces added up, one answer',
    [['First force', 'What is one side of the story?'], ['Second force', 'What is the other side?']], 'Add the two cards together; the answer is their sum.'),
  w_alt3: sp4_('Statement and two reasons', '293, 695', ['S012', 'S014'], 'yes', 'one answer and the two factors behind it',
    [['Answer', 'What is the answer in short?'], ['First factor', 'What helps it?'], ['Second factor', 'What else is needed?']], 'The first card is the main statement, the other two are its reasons.'),
  w_four: sp4_('Four cards', '299, 694', ['S008', 'S011'], 'opt', 'now, obstacle, past and outcome',
    [['Now', 'What is the heart of it?'], ['Challenge', 'What stands in the way?'], ['Past', 'What led here?'], ['Likely outcome', 'Where does the answer lead?']], 'Past, present and outcome form one line; the challenge lies across it.', [3, 1, 2, 4]),
  w_cross: sp4_('Simple cross', '307, 696', ['S015', 'S019'], 'opt', 'from root to wish',
    [['Present state', 'Where am I now?'], ['Root', 'What lies beneath this story?'], ['Past', 'What has happened?'], ['Wish', 'What is my heart set on?'], ['Likely outcome', 'Where is it going?']], 'Set root and wish face to face.'),
  w_tree7: sp4_('Tree of character', '326, 703', ['S052', 'S058'], 'opt', 'how I came to be and what lies within me',
    [['Head', 'How do I think?'], ['Soul', 'What do I believe in?'], ['Heart', 'How do I feel?'], ['Past', 'What made me?'], ['Now', 'What is taking shape in me?'], ['Root 1', 'What do I stand on?'], ['Root 2', 'What else do I stand on?'], ['Adjustment', 'What can I change myself?']], 'Climb from the root to the head; the adjustment card is at the centre.', [6, 7, 4, 5, 3, 2, 1, 8]),
  w_insight: sp4_('Insight', '330, 704', ['S060', 'S069'], 'yes', 'why this pattern repeats and what lesson remains',
    [['Present state', 'What is happening now?'], ['Obstacle', 'What blocks the way?'], ['Past 1', 'Where did it come from?'], ['Past 2', 'What else was in it?'], ['The unlearned lesson', 'What keeps coming back?'], ['Outcome 1', 'Where is it going?'], ['Outcome 2', 'What comes along with it?'], ['Future self', 'Who will I become?'], ['Shadow', 'What do I not see in myself?'], ['Hope or fear', 'If it is bright, it is hope; if dark, fear.']], 'Take the unlearned lesson as the centre.'),
  w_celtic: sp4_('Celtic cross', '335, 706', ['S070', 'S079'], 'yes', 'every side of a complex story',
    [['The heart of it', 'What is the core of the story?'], ['Obstacle', 'What blocks it, or helps it?'], ['Foundation', 'What is its root?'], ['Past', 'What has happened?'], ['Ideal', 'What is the best it can be?'], ['Near future', 'What is on its way?'], ['Myself', 'How am I in this story?'], ['Surroundings', 'What part do others play?'], ['Hope and fear', 'What do I want and what do I fear?'], ['Outcome', 'Where does it all lead together?']], 'The first six cards are the story; the last four are you and the world around you.'),
  w_waite: sp4_('Celtic cross (Waite)', '336, 707', ['S080', 'S089'], 'yes', 'the ideal and the root of a story face to face',
    [['The heart of it', 'What is the core of the story?'], ['Obstacle', 'What blocks the way?'], ['Wish', 'What is the highest wish?'], ['Foundation', 'What is its root?'], ['Near future', 'What is on its way?'], ['Past', 'What has happened?'], ['Myself', 'How am I?'], ['Surroundings', 'What are my surroundings like?'], ['Hope and fear', 'What do I want and what do I fear?'], ['Outcome', 'Where does it end up?']], 'Read wish and foundation face to face.'),
  w_thoth: sp4_('Celtic cross (Thoth)', '338, 708', ['S090', 'S099'], 'yes', 'my path and my greater goal',
    [['The heart of it', 'What is the core of the story?'], ['Obstacle', 'What blocks the way?'], ['Higher goal', 'What does this path call me to?'], ['Near future', 'What is on its way?'], ['Foundation', 'What do I stand on?'], ['Past', 'What has happened?'], ['Myself', 'How do I see myself?'], ['Surroundings', 'What are my surroundings like?'], ['Hope and fear', 'What do I want and what do I fear?'], ['Outcome', 'Where does it end up?']], 'Read the higher goal first and weigh the rest against it.', [3, 1, 2, 4, 5, 6, 7, 8, 9, 10]),
  w_pairs: sp4_('Light and dark', '344, 715', ['S139', 'S144'], 'opt', 'the good and the bad of each time, side by side',
    [['Light now 1', 'What good do I have now?'], ['Light now 2', 'What else?'], ['Dark now 1', 'What troubles me now?'], ['Dark now 2', 'What else?'], ['Light past 1', 'What did the past give me?'], ['Light past 2', 'What else?'], ['Dark past 1', 'What did the past take from me?'], ['Dark past 2', 'What else?'], ['Bright side 1', 'What is the bright side of the outcome?'], ['Bright side 2', 'What else?'], ['Warning 1', 'What should I watch out for?'], ['Warning 2', 'What else?']], 'Read each pair as one sum.'),
  w_allies: sp4_('Allies and knowledge', '344, 714', ['S133', 'S138'], 'opt', 'who and what helps me',
    [['Self 1', 'With what nature did I enter?'], ['Self 2', 'What else?'], ['Wish 1', 'What do I want?'], ['Wish 2', 'What else?'], ['Outcome 1', 'Where is it going?'], ['Outcome 2', 'What else?'], ['Allies 1', 'Who is beside me?'], ['Allies 2', 'What other support is there?'], ['Knowledge 1', 'What do I know?'], ['Knowledge 2', 'What must I learn?'], ['Outside force 1', 'What is not in my hands?'], ['Outside force 2', 'What else?']], 'Read each pair as one sum; look at allies and knowledge first.', [7, 8, 9, 10, 1, 2, 3, 4, 11, 12, 5, 6]),
  w_lemni: sp4_('Infinity', '345, 715', ['S145', 'S152'], 'yes', 'a past that won’t let go and a future that calls',
    [['The heart of it', 'Who am I now?'], ['Facing it', 'What do I have to face?'], ['Past 1', 'Where is the root?'], ['Past 2', 'What is left within me?'], ['The unlearned lesson', 'What is still open?'], ['Old hope or fear 1', 'What did I want?'], ['Old hope or fear 2', 'What was I afraid of?'], ['Hidden force 1', 'What do I know deep down?'], ['Hidden force 2', 'What strength has stayed silent?'], ['Future self', 'Who will I become?'], ['Outcome 1', 'Where is it going?'], ['Outcome 2', 'What shows on the outside?']], 'The unlearned lesson, the heart of it and the future self form one line; read that first.', [5, 1, 10, 2, 3, 4, 6, 7, 8, 9, 11, 12]),
  w_faith: sp4_('Six pairs of faith', '347, 716', ['S153', 'S158'], 'yes', 'my faith, my goal and my path',
    [['Self 1', 'How am I inside?'], ['Self 2', 'How am I outside?'], ['Goal 1', 'What do I want?'], ['Goal 2', 'What for?'], ['Future 1', 'Where is it going?'], ['Future 2', 'What else?'], ['Allies 1', 'What message is coming?'], ['Allies 2', 'Who is an ally?'], ['Knowledge 1', 'What have I learned?'], ['Knowledge 2', 'What must I learn?'], ['Destiny 1', 'What is not in my hands?'], ['Destiny 2', 'What is going on around me?']], 'In each pair, the first card is the inner side and the second the outer side.'),
  w_fifteen: sp4_('Fifteen cards', '355, 720', ['S163', 'S169'], 'yes', 'two futures: if it stays the same, if the path changes',
    [['Present state', 'What is the struggle now?'], ['Knot of the past', 'What was the main issue in the past?'], ['Knot ahead', 'What is the main issue ahead?'], ['If it stays 1', 'Where does this same path go?'], ['If it changes 1', 'Where does the other path go?'], ['Help 1', 'What helps me?'], ['Beyond me 1', 'What can I not control?'], ['If it stays 2', 'And then?'], ['If it changes 2', 'And then?'], ['Help 2', 'What else?'], ['Beyond me 2', 'What else?'], ['If it stays 3', 'And in the end?'], ['If it changes 3', 'And in the end?'], ['Help 3', 'What else?'], ['Beyond me 3', 'What else?']], 'Set the two futures side by side; the helps build a path between them.', [1, 2, 3, 4, 8, 12, 5, 9, 13, 6, 10, 14, 7, 11, 15]),
  w_chai: sp4_('Eighteen cards', '359, 721', ['S170', 'S172'], 'yes', 'scene, knot and release in three times',
    ['Now', 'Past', 'Future'].reduce(function (a, t) { return a.concat([[t + ': scene 1', 'Where is the source?'], [t + ': scene 2', 'What else is on the scene?'], [t + ': knot 1', 'What made it complicated?'], [t + ': knot 2', 'What is the struggle with?'], [t + ': release 1', 'What brings balance?'], [t + ': release 2', 'What can be let go?']]); }, []), 'Read each time from scene to release; you have the most freedom in the future’s release.', [7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 13, 14, 15, 16, 17, 18]),
  w_bagua: sp4_('Ba Gua', '377, 726', ['S194', 'S201'], 'yes', 'eight sides of life and how others see me',
    [['Work', 'How is my work?'], ['Knowledge', 'What have I learned?'], ['Family and past', 'Where do I come from?'], ['Money', 'How are my finances?'], ['My face to the world', 'How does the world see me?'], ['Love', 'Where is my heart?'], ['Future', 'What is on its way?'], ['Allies', 'Who are the people beside me?']], 'Weigh opposite sides against each other.'),
  w_shell: sp4_('Shell', '395, 733', ['S215', 'S226'], 'opt', 'all four fields of life and what I can do',
    [['Now', 'Where am I?'], ['Past', 'Where did I come from?'], ['Likely outcome', 'Where am I going?'], ['Work', 'What do work and creation say?'], ['Love', 'What do heart and family say?'], ['Community', 'What do ambition and struggle say?'], ['Money', 'What do possessions say?'], ['Outside force', 'What can I not control?'], ['Consequence', 'What is the result of earlier acts?'], ['Nature', 'Which of my qualities is at play?'], ['Learning', 'What must I learn?'], ['Action', 'What should I do?']], 'First the three times, then the four fields, last the five forces.'),
  w_months: sp4_('The next six months', '625, 626', ['S246', 'S247'], 'no', 'the mood of each month',
    [['This month', 'What colour is it now?'], ['Month 1', 'What colour is next month?'], ['Month 2', 'And after that?'], ['Month 3', 'And after that?'], ['Month 4', 'And after that?'], ['Month 5', 'And after that?'], ['Month 6', 'What colour is the end of this period?']], 'It is like a weather forecast, not a certainty. Hard months tell you what to do today.'),
  w_deep: sp4_('A closer look', '622', ['S248', 'S252'], 'no', 'what lies beneath this mood',
    [['Outside force', 'What presses from outside?'], ['Motive', 'What drives me on?'], ['feeling', 'What is my strongest feeling?'], ['Knot', 'With whom or what am I struggling?'], ['Material worry', 'What is my practical worry?']], 'One card from each part of the deck; read the five as one sentence.', null, ['major', 'W', 'C', 'S', 'P']),
  w_rose: sp4_('Rose', '389, 732', ['S212', 'S214'], 'yes', 'the matter itself, its surroundings and the great forces',
    [['Around it 1', 'What has an influence?'], ['Around it 2', 'What else?'], ['Around it 3', 'What else?'], ['Around it 4', 'What else?'], ['Around it 5', 'What else?'], ['Around it 6', 'What else?'], ['Around it 7', 'What else?'], ['The matter: now', 'How is the matter itself now?'], ['The matter: past', 'Where did it come from?'], ['The matter: future', 'Where is it going?'], ['Great force 1', 'What is not in my hands?'], ['Great force 2', 'What makes it stronger or weaker?']], 'First the heart of the rose (the matter), then the petals, last the great forces.', [9, 8, 10, 1, 2, 3, 4, 5, 6, 7, 11, 12], ['other', 'other', 'other', 'other', 'other', 'other', 'other', 'topic', 'topic', 'topic', 'major', 'major']),
  w_aces: sp4_('Three aces', '382, 727', ['S202'], 'no', 'yes, no, or not yet',
    [['Left pile', 'What is the immediate answer?'], ['Middle pile', 'What is at work?'], ['Right pile', 'What is the final answer?']], 'An upright ace is yes, a reversed ace is no. If no ace comes, there is no answer yet. The other cards tell you why.', null, ['heap', 'heap', 'heap']),
  w_triq: sp4_('Triquetra', '370, 724', ['S191', 'S193'], 'no', 'what strength will take me through this darkness',
    [['First force', 'Which quality should I awaken in myself first?'], ['With the help of others', 'What strength is gained with others’ help?'], ['The slowest strength to reach', 'Which strength needs more will?']], 'All three cards are strengths, not predictions.', null, ['major', 'major', 'major'])
};


var AIMS4 = [
  ['aces', 'w_aces', null, 'What is the short answer?'], ['triq', 'w_triq', null, 'What strength will take me through this darkness?'], ['lost', 'w_dyadic', null, 'What is my life really about these days?'],
  ['months', 'w_months', /six months|6 months|month by month|coming months/, 'What colour are the next six months?'],
  ['term', 'w_term', /\b(this|next|coming|new) (month|week|season|quarter|year)\b|three months|3 months|my birthday/, 'What does this period hold for my mind, my heart and my work?'],
  ['today', 'w_morning', /\b(today|tonight|tomorrow)\b/, 'What should I pay attention to today?'],
  ['choice', 'w_tree', /\bchoos|\bchoice|decid|decision|dilemma|crossroad|\bwhether\b|\bor not\b|should i .+ or |stay or|leave or|\bbetween .+ and |torn|which (one|path|job|way)/, 'What does each choice give me, and what does it cost?'],
  ['ifnot', 'w_fifteen', /what (happens|if) (i|we) (don.?t|stay|leave|quit|change|go on|continue)|if i (don.?t|keep|continue|change)/, 'What if this path stays the same, and what if I change it?'],
  ['pattern', 'w_insight', /again and again|every time|over and over|keeps? happening|always the same|pattern|why (do i|does it) always|repeat/, 'What lesson is still open, that this keeps coming back?'],
  ['letgo', 'w_lemni', /let (it |him |her |them )?go|move on|forget|my past|the past|get over|regret|\bmiss (him|her|them|you|my)/, 'What from the past is still open, and how do I let it go?'],
  ['stuck', 'w_six', /\bstuck|\bknot|dead end|deadlock|don.?t know what to do|\blost\b|confused|overwhelmed|helpless/, 'Which knots do I need to untie?'],
  ['bond', 'w_hope', /between (us|me and)|(relationship|connection) with|\bwith my (husband|wife|friend|mother|mom|mum|father|dad|sister|brother|boss|son|daughter|partner)/, 'What connects us, and where do I stand in it?'],
  ['love', 'w_love6', /\blove|marri|husband|wife|fiance|partner|boyfriend|girlfriend|divorce|break ?up|cheat|lonel|relationship|\bdating|soulmate|\bmy ex\b|come back to me/, 'What should I see in love, and what can I do?'],
  ['faith', 'w_faith', /\bfaith|\bgod\b|pray|spiritual|religio|\bsoul\b/, 'What do my faith and my path call me to?'],
  ['calling', 'w_thoth', /calling|destiny|\bfate\b|purpose|meaning of (my )?life/, 'What goal does this path call me to?'],
  ['energy', 'w_chakra', /\btired|exhaust|burn(ed|t)? ?out|energy|chakra|balance/, 'In which layer of life is my energy stuck?'],
  ['deep', 'w_deep', /\bsad\b|\bcry|depress|grief|griev|anxi|worr|angry|anger|upset|afraid|\bfear|scared|how i feel|my mood/, 'What lies beneath this mood?'],
  ['self', 'w_tree7', /who am i|my personality|know myself|understand myself|myself better/, 'How did I come to be, and what lies within me?'],
  ['talent', 'w_keys', /talent|\bskill|good at|gifted|what (should i|to) study|abilit/, 'What am I good at, and what is my heart set on?'],
  ['image', 'w_bagua', /(others|people) (see|think|say)|reputation|how .* sees? me|\bimage\b/, 'How does the world see me, and where is my place?'],
  ['help', 'w_allies', /\bhelp|support|who (can|will)|alone|ally/, 'Who and what helps me?'],
  ['act', 'w_pneuma', /what (should|can|do) i do|what to do|where (do|should) i start|how (do|should) i start/, 'Which forces are at work, and what can I do?'],
  ['change', 'w_horseshoe', /chang|\bmov(e|ing)\b|emigrat|travel|new (home|start|beginning)|succe(ed|ss)|my goal|achieve/, 'What in me sets change in motion?'],
  ['wish', 'w_cross', /\bwish|\bdream|i want|hope for/, 'What is the root of this wish, and where does it lead?'],
  ['block', 'w_two', /obstacle|in (my|the) way|block|holding me back|what.?s (the|my) problem/, 'What is blocking my way?'],
  ['why', 'w_alt3', /^why\b|reason|cause/, 'What is the answer, and which two factors are behind it?'],
  ['balance', 'w_pairs', /pros|cons|good and bad|positive|negative|advantage/, 'What are the light and the dark side of this?'],
  ['story', 'w_chai', /story|from the beginning/, 'Where are the scene, the knot and the release of this story?'],
  ['life', 'w_zodiac', /my (whole )?life|everything|my future|in general/, 'What does each house of my life say?'],
  ['fields', 'w_shell', /\b(work|job|money|career)\b.*\b(love|family|relationship)\b|\b(love|family|relationship)\b.*\b(work|job|money|career)\b/, 'What does each field of my life say, and what can I do?'],
  ['matter', 'w_rose', /\bjob|\bwork|career|house|\bhome|\bloan|money|debt|\bbuy|\bsell|income|invest|exam|universit|project|argument|colleague|\bboss|\brich\b|business/, 'What prepares me better for this matter?'],
  ['ideal', 'w_waite', /best case|\bideal/, 'What is the ideal here, and where is its root?'],
  ['complex', 'w_celtic', null, 'What are all the sides of this story?'],
  ['mix', 'w_sum', /in one sentence|sum(marise|marize|med)? up/, 'What does it all add up to?'],
  ['short', 'w_one', /\bshort\b|one card|just tell me|one word/, 'What is the heart of it?'],
  ['flow', 'w_three', /past.*future|where .*from.*to/, 'Where did it come from, what is it now and where is it going?'],
  ['way', 'w_four', /challenge|difficult|how (will|does) it go/, 'Where does this path come from, what is its challenge and where does it lead?'],
  ['open', 'w_dyadic', null, 'What should I know about this matter?']
].map(function (a) { return { id: a[0], spread: a[1], rx: a[2], q: a[3] }; });
var TOPIC4_ = [['love', /\blove|marri|husband|wife|fiance|partner|boyfriend|girlfriend|divorce|break ?up|relationship|famil|mother|father|\bmom\b|\bmum\b|\bdad\b|child|\bson\b|daughter|\bkids?\b|sister|brother|\bmy ex\b/], ['money', /money|debt|\bbuy|\bsell|income|invest|financ|salary|inherit|\bloan|\bhouse\b|\brent\b/], ['society', /argument|dispute|court|lawsuit|complaint|rival|politic|society|enem|conflict/], ['work', /\bjob|\bwork|career|stud(y|ies)|\bboss|colleague|project|exam|universit|emigrat|health|business/]];
var STOP4_ = { crisis: /suicid|kill(ing)? myself|end(ing)? (my|this) life|end it all|take my (own )?life|(want|wish|like) to die|wish i (was|were) dead|better off (dead|without me)|don.?t want to (live|be alive|wake up|exist|be here)|not want to live|no reason to live|(life is|life.?s) not worth|(can.?t|cannot) go on (living|anymore|any more)|tired of (living|life)|(hurt|harm|cut)(ting|ing)? myself|self.?harm|wish i (had never been|was never) born/, danger: /(hits?|hitting|beats?|beating|chok(es|ed|ing)|hurts|strangl\w+) me\b|(he|she|they) (hit|beat|hurt) me|\braped?\b|assault|threaten|abus(es|ed|ing|ive)|want(s)? to kill me|my life is in danger|afraid (he|she) will/ }, GUARD4_ = { health: /cancer|illness|disease|\bsick\b|doctor|medication|medicine|surger|operation|pregnan|diagnos|\btest results?|symptom|cure|heal(ed|ing)? from/, law: /court|lawyer|attorney|lawsuit|legal|prison|\bjail|custody|verdict/, bet: /lotter|gambl|casino|\bbet(ting|s)?\b|stock market|\bstocks?\b|crypto|bitcoin|buy gold|\bforex/, death: /when (will|do|am) i (going to )?die|how long (will|do) i .*live|will (he|she|they|my \w+) die|\bdying\b(?! to\b)/, spy: /cheating on me|(is|seeing) (he|she|someone) .*(else|seeing)|seeing someone|what (is|does) (he|she) (thinking|think|feel)|in (his|her) heart/ };
var GUARD_Q4_ = { health: 'How can I live with this worry about health?', law: 'Which of my qualities helps me in this struggle?', bet: 'What is my relationship with money and risk?', death: 'How can I live with this fear?', spy: 'Why has a distance grown between us, and what can I do?' };
var GUARD_FA4_ = { health: 'Diagnosis and treatment belong to a doctor; the cards are only for calm and resilience.', law: 'Legal answers belong to a lawyer; the cards show the quality that helps.', bet: 'The cards name no numbers, no winnings and no time to buy.', death: 'The cards say nothing about death.', spy: 'We do not read another person’s heart without their consent; we read your part.' };
function norm4_(t) { return String(t || '').toLowerCase().replace(/\u00df/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0153/g, 'oe').replace(/[\u2018\u2019`]/g, "'").replace(/\s+/g, ' ').trim(); }
function aim4_(id) { for (var i = 0; i < AIMS4.length; i++) if (AIMS4[i].id === id) return AIMS4[i]; return null; }
function route4_(text) {
  var t = norm4_(text), out = { aim: 'open', topic: null, term: null, guard: null, stop: null, yesno: false }, i, k;
  if (!t) { out.aim = 'lost'; return out; }
  for (k in STOP4_) if (STOP4_[k].test(t)) { out.stop = k; return out; }
  for (k in GUARD4_) if (GUARD4_[k].test(t)) { out.guard = k; break; }
  for (i = 0; i < TOPIC4_.length; i++) if (TOPIC4_[i][1].test(t)) { out.topic = TOPIC4_[i][0]; break; }
  out.yesno = !out.guard && /^(will|is|are|am|does|do|did|can|could|should|has|have|would)\b/.test(t);
  if (out.guard) { out.aim = { health: 'energy', law: 'help', bet: 'balance', death: 'deep', spy: 'bond' }[out.guard]; return out; }
  if (aim4_('fields').rx.test(t)) { out.aim = 'fields'; return out; }
  for (i = 0; i < AIMS4.length; i++) if (AIMS4[i].rx && AIMS4[i].rx.test(t)) { out.aim = AIMS4[i].id; break; }
  if (t.length > 160 && /^(open|matter|love|life|act)$/.test(out.aim)) out.aim = 'complex';
  if (out.aim === 'term') out.term = /year|birthday/.test(t) ? 'a year' : /three months|3 months|season|quarter/.test(t) ? 'three months' : /week/.test(t) ? 'a week' : 'a month';
  return out;
}
function spread_(k) { return SPREADS4.hasOwnProperty(k) ? SPREADS4[k] : SPREADS[k]; }
