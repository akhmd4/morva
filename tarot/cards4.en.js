
var CARDS_VERSION = 'tarot-rws-fa-1';

var MAJOR = [
  ['', 'The Fool', 'a fresh start, trust, lightness', 'carelessness, hesitation at the start, a leap without a plan'],
  ['', 'The Magician', 'will, skill, tools at hand', 'scattered energy, misuse of ability'],
  ['', 'The High Priestess', 'intuition, silence, inner knowing', 'ignoring the inner voice, a hidden secret'],
  ['', 'The Empress', 'birth, love, abundance', 'dependence, creative standstill'],
  ['', 'The Emperor', 'structure, order, responsibility', 'harshness, too much control'],
  ['', 'The Hierophant', 'tradition, teaching, a guide', 'breaking rules, questioning habits'],
  ['', 'The Lovers', 'bond, a choice of the heart, harmony', 'disharmony, a divided choice'],
  ['', 'The Chariot', 'progress, will, control', 'lack of direction, inner struggle'],
  ['', 'Strength', 'gentle courage, patience, kind restraint', 'self-doubt, tiredness'],
  ['', 'The Hermit', 'solitude, reflection, inner lamp', 'isolation, too much distance'],
  ['', 'Wheel of Fortune', 'a turn, an opportunity, change', 'resisting change, a repeating cycle'],
  ['', 'Justice', 'fairness, clarity, consequence', 'imbalance, hasty judgement'],
  ['', 'The Hanged Man', 'a pause, another angle, letting go', 'stagnation, fruitless sacrifice'],
  ['', 'Death', 'the end of a phase, transformation, making room', 'clinging to the past, delayed change'],
  ['', 'Temperance', 'moderation, blending, patience', 'excess, disharmony'],
  ['', 'The Devil', 'attachment, temptation, a repeating pattern', 'breaking free, awareness of a habit'],
  ['', 'The Tower', 'sudden shake, the old collapses, awakening', 'avoiding a crisis, inner change'],
  ['', 'The Star', 'hope, healing, inspiration', 'discouragement, forgotten hope'],
  ['', 'The Moon', 'uncertainty, dream, the unconscious', 'things clear up, freedom from fear'],
  ['', 'The Sun', 'joy, clarity, vitality', 'joy that comes late, too much optimism'],
  ['', 'Judgement', 'awakening, a calling, review', 'harsh self-judgement, doubting the call'],
  ['', 'The World', 'completion, wholeness, arrival', 'unfinished work, a cycle to close']
];

var SUITS = [
  ['', 'Wands', 'Fire: drive, work, passion'],
  ['', 'Cups', 'Water: feeling, relationship, heart'],
  ['', 'Swords', 'Air: thought, speech, decision'],
  ['', 'Pentacles', 'Earth: work, money, body, matter']
];
var RANKS = 'Ace Two Three Four Five Six Seven Eight Nine Ten Page Knight Queen King'.split(' ').map(function (x) { return ['', x]; });


var MINOR_KW = [
  [ 
    ['a new spark, inspiration, starting work', 'delay, low drive'],
    ['planning, a wide view, choosing a route', 'fear of the unknown, a vague plan'],
    ['expansion, outlook, awaiting results', 'blocked growth, impatience'],
    ['celebration, home, happy stability', 'unrest at home, transition'],
    ['competition, struggle, friction', 'avoiding conflict, making peace'],
    ['victory, being seen, confidence', 'pride, doubting one’s worth'],
    ['standing firm, defending one’s place', 'tiredness, giving in'],
    ['speed, a message, quick movement', 'haste, delayed news'],
    ['perseverance, boundary, last effort', 'exhaustion, mistrust'],
    ['a heavy load, much responsibility', 'lightening the load, handing over'],
    ['curiosity, discovery, fresh news', 'restlessness, a half-finished idea'],
    ['adventure, passion, action', 'recklessness, instability'],
    ['self-confidence, warmth, charm', 'jealousy, low self-worth'],
    ['leadership, vision, enterprise', 'bossiness, expecting too much']
  ],
  [ 
    ['a feeling begins, open heart, kindness', 'suppressed feeling, emptiness'],
    ['a mutual bond, empathy', 'disharmony, distance'],
    ['friendship, celebration, togetherness', 'excess, keeping away from others'],
    ['boredom, looking inward, an unseen chance', 'ready again, new attention'],
    ['sorrow, loss, eyes on what is gone', 'acceptance, seeing what remains'],
    ['memory, childhood, simple affection', 'stuck in the past, moving on'],
    ['imagination, many options, dream', 'a clearer choice, realism'],
    ['leaving behind, seeking deeper meaning', 'fear of leaving, staying without reason'],
    ['contentment, a wish fulfilled', 'shallow contentment, dissatisfaction'],
    ['family peace, lasting harmony', 'clashing values, tension at home'],
    ['a message of feeling, intuition, daydreaming', 'emotional immaturity, touchiness'],
    ['a proposal, romance, following the heart', 'empty dreams, changing moods'],
    ['empathy, care, intuition', 'drowning in others’ feelings'],
    ['emotional balance, calm, wisdom', 'hiding feelings, cold control']
  ],
  [ 
    ['clear mind, truth, a new idea', 'confused mind, misunderstanding'],
    ['deadlock, a hard decision, truce', 'out of the deadlock, truth revealed'],
    ['heartbreak, sorrow, hurtful words', 'healing, forgiving'],
    ['rest, recovery, pause', 'restlessness, back to work'],
    ['conflict, a costly win', 'reconciliation, regret'],
    ['transition, leaving turbulence', 'unfinished transition, heavy baggage'],
    ['cunning, strategy, secrecy', 'honesty, coming to light'],
    ['feeling restricted, a trapped mind', 'release, seeing the way out'],
    ['worry, sleeplessness, fear in the mind', 'worry eases, asking for help'],
    ['a bitter ending, rock bottom', 'rising again, slow recovery'],
    ['a curious mind, questions, alertness', 'too much talk, quick judgement'],
    ['swift action, bluntness, haste', 'recklessness, sharpness'],
    ['clear sight, healthy boundary, independence', 'coldness, a bitter tongue'],
    ['clear judgement, wisdom, truth', 'harshness, misuse of power']
  ],
  [ 
    ['a material chance, safe start, sowing seeds', 'a missed chance, a weak plan'],
    ['juggling tasks, flexibility, priorities', 'overload, disorder'],
    ['cooperation, skill, teamwork', 'a team out of step, poor work'],
    ['holding on, security, caution', 'stinginess, clinging too tightly'],
    ['lack, hardship, alone in difficulty', 'recovery, finding help'],
    ['giving and receiving, generosity, balance', 'debt, inequality'],
    ['patience, long-term investment, review', 'impatience, effort without return'],
    ['careful work, learning a skill, diligence', 'perfectionism, monotony'],
    ['independence, comfort, enjoying one’s work', 'dependence, overwork'],
    ['legacy, family stability, lasting wealth', 'unstable finances, family dispute'],
    ['learning, a new plan, a chance to train', 'delay, lack of planning'],
    ['perseverance, routine, reliability', 'slowness, monotony'],
    ['practical care, comfort, home', 'neglecting oneself, money worries'],
    ['security, abundance, management', 'materialism, tightness with money']
  ]
];


function cards_() { var o = cards0_(), N = ["The Fool","The Magician","The High Priestess","The Empress","The Emperor","The Hierophant","The Lovers","The Chariot","Strength","The Hermit","Wheel of Fortune","Justice","The Hanged Man","Death","Temperance","The Devil","The Tower","The Star","The Moon","The Sun","Judgement","The World","Ace of Wands","Two of Wands","Three of Wands","Four of Wands","Five of Wands","Six of Wands","Seven of Wands","Eight of Wands","Nine of Wands","Ten of Wands","Page of Wands","Knight of Wands","Queen of Wands","King of Wands","Ace of Cups","Two of Cups","Three of Cups","Four of Cups","Five of Cups","Six of Cups","Seven of Cups","Eight of Cups","Nine of Cups","Ten of Cups","Page of Cups","Knight of Cups","Queen of Cups","King of Cups","Ace of Swords","Two of Swords","Three of Swords","Four of Swords","Five of Swords","Six of Swords","Seven of Swords","Eight of Swords","Nine of Swords","Ten of Swords","Page of Swords","Knight of Swords","Queen of Swords","King of Swords","Ace of Pentacles","Two of Pentacles","Three of Pentacles","Four of Pentacles","Five of Pentacles","Six of Pentacles","Seven of Pentacles","Eight of Pentacles","Nine of Pentacles","Ten of Pentacles","Page of Pentacles","Knight of Pentacles","Queen of Pentacles","King of Pentacles"], S = ["Wands","Cups","Swords","Pentacles"]; o.forEach(function (c, i) { c.fa = N[i]; if (c.suit) c.suit = S[Math.floor((i - 22) / 14)]; }); return o; }
function cards0_() {
  var out = [];
  MAJOR.forEach(function (m, i) { out.push({ id: i, fa: m[0], en: m[1], arcana: 'major', up: m[2], rev: m[3] }); });
  SUITS.forEach(function (s, si) {
    RANKS.forEach(function (r, ri) {
      var kw = MINOR_KW[si][ri];
      out.push({ id: 22 + si * 14 + ri, fa: r[0] + ' ' + s[0], en: r[1] + ' of ' + s[1], arcana: 'minor', suit: s[0], suitTheme: s[2], up: kw[0], rev: kw[1] });
    });
  });
  return out;
}


var DECKS = {
  tarot: { fa: 'Full tarot', n: 78, ids: function () { var a = []; for (var i = 0; i < 78; i++) a.push(i); return a; } },
  major: { fa: 'Major Arcana', n: 22, ids: function () { var a = []; for (var i = 0; i < 22; i++) a.push(i); return a; } },
  minor: { fa: 'Minor Arcana', n: 56, ids: function () { var a = []; for (var i = 22; i < 78; i++) a.push(i); return a; } }
};

var SPREADS = {
  one: { fa: 'One card', k: 1, pos: ['Today’s message'] },
  three: { fa: 'Three cards', k: 3, pos: ['Background', 'Now', 'Next step'] },
  cross: { fa: 'Cross', k: 4, about: 'How is my work, relationship or plan doing, and what should I do?',
    pos: ['The matter', 'Don’t', 'Do', 'Where it leads'],
    mean: ['the matter itself', 'what is not wise now (not necessarily bad)', 'what needs to be done (not necessarily easy)', 'where things are heading for now'],
    flow: 'The main advice lies in the difference between cards 2 and 3.' },
  love: { fa: 'Love oracle', k: 4, about: 'How is the other towards me, and what can I do for the relationship?',
    pos: ['The relationship', 'Within me', 'The other towards me', 'Advice'],
    mean: ['what is at stake in the relationship now', 'the inner force of the person asking, perhaps unaware', 'the other’s relation to the person asking, not their whole attitude', 'the next step; the advice is only for the person asking'],
    flow: 'Read in order from 1 to 4; do not underestimate card 2.' },
  decision: { fa: 'The decision game', k: 7, about: 'What happens if I take path A, and what if path B? Before you draw, name the two paths in your heart.',
    pos: ['Path A: then', 'Path B: then', 'Path A: start', 'Path B: start', 'Path A: end', 'Path B: end', 'Background of the decision'],
    mean: ['middle step of path A', 'middle step of path B', 'first step of path A', 'first step of path B', 'where path A ends (most important)', 'where path B ends (most important)', 'the background of the question and how hard the decision is'],
    flow: 'Start with card 7; then path A 3, 1, 5 and path B 4, 2, 6 in order of time. Do not decide for the person; make both paths and their consequences clear.' },
  step: { fa: 'The next step', k: 4, about: 'What is my next step? Only the near one, not the whole way.',
    pos: ['Where I am', 'Not important now', 'Only this matters', 'Where the step leads'],
    mean: ['the starting point', 'neither to fear nor to hope for; energy is wasted in this direction', 'the most important card; what to keep in mind throughout this time', 'the next station, not the final result'],
    flow: 'Name only the next step; it usually holds for 14 days at most.' }
};
