/* نام ۷۸ کارت؛ ترتیب همان cards4.js */
module.exports = {
  en: { M: 'The Fool|The Magician|The High Priestess|The Empress|The Emperor|The Hierophant|The Lovers|The Chariot|Strength|The Hermit|Wheel of Fortune|Justice|The Hanged Man|Death|Temperance|The Devil|The Tower|The Star|The Moon|The Sun|Judgement|The World',
    S: 'Wands|Cups|Swords|Pentacles', R: 'Ace|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Page|Knight|Queen|King', n: function (r, s) { return r + ' of ' + s; } },
  de: { M: 'Der Narr|Der Magier|Die Hohepriesterin|Die Herrscherin|Der Herrscher|Der Hierophant|Die Liebenden|Der Wagen|Die Kraft|Der Eremit|Das Rad des Schicksals|Die Gerechtigkeit|Der Gehängte|Der Tod|Die Mässigkeit|Der Teufel|Der Turm|Der Stern|Der Mond|Die Sonne|Das Gericht|Die Welt',
    S: 'Stäbe|Kelche|Schwerter|Münzen', R: 'Ass|Zwei|Drei|Vier|Fünf|Sechs|Sieben|Acht|Neun|Zehn|Bube|Ritter|Königin|König', n: function (r, s) { return r + ' der ' + s; } },
  fr: { M: 'Le Mat|Le Bateleur|La Papesse|L’Impératrice|L’Empereur|Le Pape|Les Amoureux|Le Chariot|La Force|L’Ermite|La Roue de Fortune|La Justice|Le Pendu|La Mort|La Tempérance|Le Diable|La Tour|L’Étoile|La Lune|Le Soleil|Le Jugement|Le Monde',
    S: 'Bâtons|Coupes|Épées|Deniers', R: 'As|Deux|Trois|Quatre|Cinq|Six|Sept|Huit|Neuf|Dix|Valet|Cavalier|Reine|Roi', n: function (r, s) { return r + ' ' + (/^[ÉA]/.test(s) ? 'd’' : 'de ') + s; } }
};
