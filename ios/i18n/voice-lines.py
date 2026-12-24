#!/usr/bin/env python3
"""گفته‌های راهنما برای سه زبان: ترجمه نیست؛ هر زبان با لحن آرامش‌بخشِ خودش نوشته شده.
en: روشن و ساده، بی‌ادا (سبک ذهن‌آگاهی). de: زمینی و آرام، بی‌عرفان‌بازی، جمله‌های کوتاه. fr: نرم و شاعرانه، با تصویر.
خروجی: voice-lines.json (زیرنویس‌ها) و jobs/voice-job-NNN.json برای آزمایشگاه صدا."""
import json, re, pathlib
P = '<short pause>'
L = {
'hello': ('Warm full voice, close and grounded, unhurried, gently falling endings.',
  f"Hello. I'm Morva. {P} I'll be with you from here to the end.", f"Hallo. Ich bin Morva. {P} Ich begleite dich, von hier bis zum Schluss.", f"Bonjour. Je suis Morva. {P} Je reste avec toi, du début à la fin."),
'back': ('Warm full voice, recognition, a small smile.', "Good to have you back.", "Schön, dass du wieder da bist.", "Quel plaisir de te retrouver."),
'sit': ('Soothing full voice, slow and physical, settling downward.',
  f"Find a comfortable seat, {P} and hold your phone in both hands.", f"Setz dich so hin, dass es bequem ist. {P} Nimm das Handy in beide Hände.", f"Installe-toi, là où tu es bien. {P} Prends ton téléphone au creux de tes mains."),
'trust': ('Deep sincere reassurance, full chest voice, spacious.',
  f"There's no rush, and nothing to get right. {P} Just be here.", f"Wir haben Zeit. Du musst nichts leisten und nichts erklären. {P} Sei einfach da.", f"Rien ne presse, et personne ne te juge ici. {P} Sois là, simplement."),
'cup': ('Warm, close, fully voiced, a small knowing smile, unhurried, inviting; clear calm ending.',
  f"A cup that's already full has no room for an answer. {P} Let's take five minutes to empty it.", f"In ein volles Glas passt nichts mehr hinein, auch keine Antwort. {P} Nehmen wir uns fünf Minuten und leeren es.", f"Une tasse pleine ne peut plus rien recevoir. {P} Prenons cinq minutes, pour faire un peu de place."),
'how': ('Clear, slow, physical, breath-like, simple guidance, voiced.',
  f"As the light and the pulse rise, breathe in. {P} As they fade, let it go. {P} You can close your eyes if you like.", f"Wird das Licht heller und das Vibrieren stärker, atme ein. {P} Wird es schwächer, atme aus. {P} Du kannst die Augen auch schliessen.", f"Quand la lumière grandit et que la vibration monte, inspire. {P} Quand elles s'éloignent, laisse aller. {P} Tu peux fermer les yeux."),
'drift': ('Light, kind, unbothered, close, voiced, slow.',
  f"A thought came by? That's fine. {P} Let it pass, and come back to your breath.", f"Kommt ein Gedanke? Das ist ganz normal. {P} Lass ihn weiterziehen, und komm zurück zum Atem.", f"Une pensée passe ? Laisse-la passer, comme un nuage. {P} Et reviens à ton souffle."),
'earth': ('Low, rooted, very slow, releasing downward, secure final phrase.',
  f"With every breath out, let a little weight go. {P} From your jaw, from your shoulders, down through your feet. {P} The ground can hold it.", f"Gib mit jedem Ausatmen etwas Gewicht ab. {P} Im Kiefer, in den Schultern, bis in die Füsse. {P} Der Boden trägt dich.", f"À chaque expiration, dépose un peu de ce que tu portes. {P} Le visage se détend, les épaules descendent, les pieds se posent. {P} La terre te porte."),
'light': ('Tender, luminous, quiet but voiced, slow descent, clear final word.',
  f"Imagine a warm light, just between your eyebrows. {P} Let it sink slowly, all the way to your heart. {P} That's where your question is.", f"Stell dir ein warmes Licht vor, mitten auf der Stirn. {P} Lass es langsam sinken, bis zum Herzen. {P} Dort liegt deine Frage.", f"Imagine une lumière douce, au milieu du front. {P} Elle descend lentement, jusqu'au cœur. {P} C'est là que vit ta question."),
'open': ('Neutral, clear full voice, inner balance.',
  f"Don't hope for one answer. {P} Don't fear another.", f"Wünsch dir keine bestimmte Antwort, {P} und fürchte auch keine.", f"N'attends pas une réponse. {P} N'en redoute aucune."),
'ask': ('Sincere curiosity, warm full voice, patient, inviting.',
  f"So, what's on your mind? {P} Say it in one sentence, the way you'd tell a good friend. Or write it down.", f"Was beschäftigt dich? {P} Sag es in einem Satz, so wie du es einer guten Freundin erzählen würdest. Oder schreib es auf.", f"Alors, qu'as-tu sur le cœur ? {P} Dis-le en une phrase, comme à quelqu'un de proche. Ou bien écris-le."),
'heard': ('Warm acknowledgment, full voice, protective, falling endings.',
  f"I hear you. {P} Keep your question close to your heart.", f"Ich habe verstanden. {P} Behalt deine Frage bei dir, ganz nah.", f"J'ai entendu. {P} Garde ta question tout près de toi."),
'silent': ('Accepting, relaxed full voice, no pressure.',
  f"You don't have to say it. {P} The cards will show us.", f"Du musst es nicht aussprechen. {P} Die Karten zeigen es uns.", f"Tu n'as rien à dire. {P} Les cartes nous le montreront."),
'who': ('Gentle curious question, warm full voice.', "Which of these feels like you?", "In welcher erkennst du dich wieder?", "Laquelle te ressemble ?"),
'mine': ('Assured, measured full voice, calm craftsmanship.', "First, I'll shuffle the cards.", "Zuerst mische ich die Karten.", "D'abord, c'est moi qui mélange."),
'yours': ('Awake, inviting full voice, steady energy.',
  f"Now it's your turn. {P} Rest both thumbs on the screen. The harder you press, the faster they go.", f"Jetzt bist du dran. {P} Leg beide Daumen auf. Je fester du drückst, desto schneller geht es.", f"À toi maintenant. {P} Pose tes deux pouces. Plus tu appuies, plus les cartes filent."),
'cut': ('Solemn, resonant full voice, slow and deliberate.',
  f"With your left thumb, cut the deck three times. {P} From what you know… to what you don't.", f"Heb mit dem linken Daumen dreimal ab. {P} Vom Bekannten… ins Unbekannte.", f"Du pouce gauche, coupe trois fois. {P} De ce que tu sais… vers ce que tu ignores."),
'find': ('Shared suspense, warm full voice, slight smile.', "Let's see where your card is hiding.", "Schauen wir, wo deine Karte steckt.", "Voyons où se cache ta carte."),
'again': ('Going deeper, resonant full voice, unhurried.', "Once more… this time without your own card.", "Noch einmal… diesmal ohne deine eigene Karte.", "Encore une fois… sans ta carte, à présent."),
'gather': ('Trusting, open full voice, relaxed flow.', "Pick up the piles, in whatever order feels right.", "Nimm die Stapel wieder auf, in der Reihenfolge, die sich richtig anfühlt.", "Rassemble les tas, dans l'ordre qui te vient."),
'fan': ('Attentive, resonant full voice, slow, inviting.',
  f"Slide your finger along the cards. {P} When one calls you, draw it.", f"Fahr mit dem Finger langsam über die Karten. {P} Wenn dich eine anspricht, zieh sie.", f"Fais glisser ton doigt sur les cartes. {P} Quand l'une t'appelle, tire-la."),
'top': ('Simple, grounded full voice.', "Touch the deck.", "Berühr das Deck.", "Touche le jeu."),
'see': ('Quiet awe in a resonant full voice, peaceful, slow.', f"This is your reading. {P} Take all the time you need.", f"Das sind deine Karten. {P} Lass dir Zeit mit ihnen.", f"Voici ton tirage. {P} Prends le temps de le regarder."),
}
ACC = {'en': 'Native British English speaker, natural and modern, like a trusted meditation guide; no theatrics.', 'de': 'Native German speaker, standard German, calm and matter-of-fact warmth, no esoteric tone.', 'fr': 'Native speaker from France, intimate and melodic, soft consonants, natural liaisons.'}
VO = {'f': 'Sulafat', 'm': 'Algieba'}
here = pathlib.Path(__file__).resolve().parent; cap = {}
for k, (st, *t) in L.items(): cap[k] = {l: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', x)).strip() for l, x in zip(('en', 'de', 'fr'), t)}
(here / 'voice-lines.json').write_text(json.dumps(cap, ensure_ascii=False, indent=1), 'utf8')
if __name__ == '__main__':
    import sys
    out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
    if out:
        out.mkdir(parents=True, exist_ok=True); n = 14
        # آمادگی اول، بعد بقیهٔ آیین؛ هر کار کمتر از ۵ دقیقه
        PRE = 'hello back sit trust cup how drift earth light open ask heard silent'.split(); REST = [k for k in L if k not in PRE]
        for ks in (PRE, REST):
            for i, l in enumerate(('en', 'de', 'fr')):
                J = []
                for v, name in VO.items():
                    for k in ks:
                        x = L[k][1 + i]; x = re.sub('ss(?=en\\.)', 'ß', x) if l == 'de' and k == 'how' else x.replace('Füsse', 'Füße')
                        J.append({'id': f'{l}_{v}_{k}', 'path': 'interactions', 'body': {'model': 'gemini-3.8-flash-tts', 'input': [{'type': 'user_input', 'content': [{'type': 'text', 'text': x, 'annotations': [{'type': 'speech_metadata', 'style': ACC[l] + ' ' + L[k][0]}]}]}], 'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': name}]}}})
                (out / f'voice-job-{n:03d}.json').write_text(json.dumps(J, ensure_ascii=False), 'utf8'); print(n, l, len(J)); n += 1
