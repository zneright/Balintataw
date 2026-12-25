"""
What each line feels like. A line with a mood is not spoken from the character's calm
audition but from a sample of the same character already in that mood, made once per
character and mood, and its takes are chosen for how much of the feeling can be measured.

mood: (what the actor is told,
       what they say to get into it,
       semitones above or below their calm voice, least movement of pitch in semitones,
       letters a second, loudness in dB against an ordinary line)
"""
MOODS = {
    'grave':    ('solemn, slow and heavy, full of old sorrow, long pauses', 'Lahat ng minahal namin, kinuha ng apoy. At wala kaming nagawa kundi ang tumingin.', -1, 3.0, 11, -1),
    'wonder':   ('full of awe and wonder, voice warm and rising, moved', 'Tingnan ninyo ang langit! Hindi ko akalaing makikita ko pa ito sa buong buhay ko.', 1.5, 4.0, 12, 0),
    'weary':    ('exhausted, worried and heavy-hearted, sighing', 'Hindi ko na alam kung saan kukuha. Pagod na pagod na ako.', -1, 3.0, 12, -2),
    'grieving': ('grieving, voice trembling and close to tears, broken', 'Wala na siya. Wala na siya, at hindi man lang ako nakapagpaalam.', 1, 3.5, 11, -2),
    'tender':   ('tender, loving and gentle, with a soft warm smile in the voice', 'Nandito lang ako. Hindi kita iiwan, pangako ko iyan sa iyo.', 0, 3.0, 12, -2.5),
    'mocking':  ('mocking loudly, laughing at someone, cruel and very amused', 'Ha! Tingnan mo nga naman! Akala mo talaga kaya mo? Nakakatawa ka!', 3, 5.0, 16, 2),
    'ashamed':  ('ashamed and regretful, hesitant, voice sinking', 'Patawad. Hindi ko dapat sinabi iyon. Ako ang may kasalanan.', 0, 3.0, 12, -2),
    'defiant':  ('controlled anger, firm and intense, defiant, every word pressed hard', 'Hindi ako aalis dito. Kahit ano pa ang gawin ninyo sa akin.', 1, 3.5, 13, 1),
    'terrified': ('terrified, panicking, voice shaking and cracking, gasping', 'Ano iyan?! Hindi, hindi, lumayo ka! Tulungan ninyo ako!', 5, 5.0, 16, 2),
    'stern':    ('stern, commanding and severe, a dangerous warning', 'Makinig ka sa akin. Hindi ko ito uulitin. Itigil mo iyan ngayon din.', 0, 3.0, 12, 0.5),
    'playful':  ('playful, teasing and cheerful, almost laughing, bright and lively', 'Uy, nakita ko iyon! Huwag ka nang magsinungaling, tumatawa ka na nga, e!', 2.5, 5.0, 15, 0.5),
    'afraid':   ('worried and frightened, small shaky voice, holding back tears', 'Ano ang nangyayari sa inyo? Natatakot ako. Sagutin ninyo ako.', 2, 4.0, 12, -1.5),
    'haughty':  ('arrogant, theatrical and loud, sneering, enjoying his own power', 'Lumuhod kayong lahat! Nakatayo sa harap ninyo ang kinatawan ng Imperyo!', 3, 5.0, 13, 2),
    'greedy':   ('greedy and sly, slow, savouring every word, smiling cruelly', 'Akin na iyan. Ang ganda naman niyan. Akin na.', 0, 4.0, 11, -0.5),
    'furious':  ('furious, shouting at the top of his voice in rage, screaming', 'Papatayin kita! Naririnig mo ba ako?! Magbabayad kayong lahat!', 7, 5.0, 15, 3.5),
    'dread':    ('tense, full of dread, listening for danger, unsteady breath', 'May paparating. Huwag kang gagalaw. Nararamdaman mo ba iyon?', 0, 3.0, 11, -1),
    'anguished': ('anguished, raising his voice, hurt and desperate, nearly crying', 'Bakit ninyo ginawa iyon?! Akala ko ba pamilya tayo! Akala ko ba mahal ninyo ako!', 5, 5.0, 14, 2.5),
    'startled': ('startled and disbelieving, voice jumping up in shock', 'Ano?! Ikaw?! Paano nangyari iyon?! Hindi maaari!', 3.5, 5.0, 15, 1.5),
    'hurt':     ('in pain, strained through clenched teeth, short of breath', 'Ah... kaya ko pa. Huwag kang... huwag kang lalapit.', 1, 3.5, 11, -1),
    'icy':      ('cold, controlled and quietly threatening, every word measured', 'Hindi mo alam kung ano ang binuksan mo. At ngayon, huli na ang lahat.', -0.5, 2.5, 12, 0),
    'plain':    ('natural and conversational, sincere, speaking to someone standing close', 'Sandali lang, may gusto sana akong itanong sa iyo bago tayo umalis.', 0, 3.0, 13, 0),
    'silken':   ('amused and dangerous, slow, smiling while he threatens', 'O, narito ka pala. Sayang naman, akala ko mas matalino ka kaysa riyan.', 1, 4.5, 12, 0),
    'focused':  ('intensely focused, sharp and alert, breathing hard, certain', 'Ayun. Nakikita ko na. Isang pagkakataon lang, at hindi ako magkakamali.', 0.5, 3.0, 13, 0),
}

# line: mood, or (mood, what is particular to this line, in plain words)
FEEL = {
    'a1e1_s01_narrator_01': 'grave', 'a1e1_s01_narrator_02': ('grave', 'cold and bitter'), 'a1e1_s01_narrator_05': ('grave', 'bitter awe'),
    'a1e1_s01_narrator_03': ('grave', 'like a verdict, a long pause in the middle'), 'a1e1_s01_narrator_04': 'wonder',
    'a1e1_s01_miner_01': 'weary', 'a1e1_s01_minerB_01': 'ashamed', 'a1e1_s01_miner_02': ('grieving', 'bitter'), 'a1e1_s01_minerB_02': 'tender', 'a1e1_s01_miner_03': 'grieving',
    'a1e1_s02_kaelen_04': ('weary', 'honest and lonely'), 'a1e1_s02_kaelen_05': ('tender', 'a tired half smile'),
    'a1e1_s02_miner_01': 'mocking', 'a1e1_s02_minerB_01': ('mocking', 'wheezing with laughter'),
    'a1e1_s02_kaelen_07': ('tender', 'polite, then truly concerned'), 'a1e1_s02_miner_03': 'ashamed',
    'a1e1_s02_kaelen_01': 'defiant', 'a1e1_s02_kaelen_02': ('defiant', 'short and final'), 'a1e1_s02_kaelen_03': 'tender',
    'a1e1_s02_miner_02': 'terrified', 'a1e1_s02_kaelen_06': ('tender', 'moved and certain'),
    'a1e1_s03_daki_01': 'stern', 'a1e1_s03_daki_02': ('stern', 'afraid underneath'), 'a1e1_s03_kaelen_01': ('playful', 'gently teasing his father'),
    'a1e1_s03_daki_03': ('stern', 'gruff, then choking'), 'a1e1_s03_lira_01': ('playful', 'calling out, bossy'), 'a1e1_s03_lira_03': ('playful', 'bossy, trying not to giggle'),
    'a1e1_s03_kaelen_02': ('playful', 'mock dignity'), 'a1e1_s03_lira_04': ('playful', 'warm and brisk'), 'a1e1_s03_kaelen_03': ('playful', 'too casual'),
    'a1e1_s03_lira_05': ('playful', 'mock anger, then grinning'), 'a1e1_s03_daki_06': ('tender', 'chuckling'), 'a1e1_s03_daki_05': ('wonder', 'telling a bedtime story'),
    'a1e1_s03_kaelen_04': ('dread', 'vulnerable'), 'a1e1_s03_daki_07': 'tender', 'a1e1_s03_lira_02': 'afraid', 'a1e1_s03_daki_04': ('tender', 'hoarse, hiding pain'), 'a1e1_s03_narrator_01': ('grave', 'a secret'),
    'a1e1_s04_alab_08': 'dread', 'a1e1_s04_kaelen_01': 'dread', 'a1e1_s04_daki_04': 'dread',
    'a1e1_s04_alab_01': 'haughty', 'a1e1_s04_alab_02': 'greedy', 'a1e1_s04_kaelen_02': 'defiant', 'a1e1_s04_alab_03': ('furious', 'delighted by it'),
    'a1e1_s04_alab_06': ('haughty', 'shouting with cruel laughter'), 'a1e1_s04_kaelen_05': 'focused', 'a1e1_s04_kaelen_03': 'focused', 'a1e1_s04_alab_07': 'furious',
    'a1e1_s04_kaelen_04': ('defiant', 'cold'), 'a1e1_s04_alab_04': ('furious', 'shocked, humiliated, shrill'), 'a1e1_s04_daki_01': ('stern', 'ice cold'),
    'a1e1_s04_daki_02': 'stern', 'a1e1_s04_daki_03': ('stern', 'almost kind, threatening'), 'a1e1_s04_alab_05': ('defiant', 'hateful, through clenched teeth'),
    'a1e1_s04_lira_01': 'afraid', 'a1e1_s04_kaelen_06': ('ashamed', 'trying to reassure her'), 'a1e1_s04_daki_05': 'dread', 'a1e1_s04_kaelen_07': 'anguished',
    'a1e1_s04_daki_06': 'anguished', 'a1e1_s04_kaelen_08': 'grieving', 'a1e1_s04_daki_07': ('grave', 'final'),
    'a1e1_s04_daki_08': ('stern', 'polite on the surface'), 'a1e1_s04_alab_09': ('haughty', 'pleasant, then cold'), 'a1e1_s04_daki_09': 'weary', 'a1e1_s04_alab_10': ('greedy', 'slowing down, menacing'),
    'a1e1_s04_kaelen_09': ('defiant', 'protective, quiet danger'), 'a1e1_s04_alab_11': ('dread', 'unsettled, suspicious'), 'a1e1_s04_daki_10': ('stern', 'mild, weary, frightening'),
    'a1e1_s04_daki_11': ('dread', 'urgent'), 'a1e1_s04_kaelen_10': ('ashamed', 'dismissing it'), 'a1e1_s04_daki_12': 'anguished', 'a1e1_s04_kaelen_11': ('grieving', 'gentle, searching'), 'a1e1_s04_daki_13': ('tender', 'sorry'),
    'a1e1_s05_lira_01': 'afraid', 'a1e1_s05_kaelen_01': ('tender', 'forcing a light tone'), 'a1e1_s05_narrator_02': ('dread', 'slow'), 'a1e1_s05_lira_02': ('afraid', 'trying to sound happy'),
    'a1e1_s05_narrator_03': ('dread', 'plain and chilling'), 'a1e1_s05_kaelen_02': ('stern', 'afraid for her, controlled'),
}


# Those who smile because somebody else is about to be hurt.
CRUEL = {'alab', 'vane', 'arkitekto', 'malakor', 'bagwis', 'gubat', 'assassin', 'warden', 'executioner', 'harpy', 'dayaw', 'champion', 'envoyEarth', 'envoyNature'}
BRIGHT = {'lira', 'zephyr', 'kaelenKid', 'sorenKid', 'kapitan'}


def by_face(line):
    """A mood from the face the character says it with, for every line not listed above."""
    face, who, text = line.get('face') or 'neutral', line['who'], line['text']
    loud, inner = '!' in text, line['style'] == 'thought'
    if who == 'narrator': return 'wonder' if loud else 'grave'
    if face == 'shout': return 'furious' if who in CRUEL else 'anguished' if '?' in text else 'furious'
    if face == 'angry': return 'defiant' if inner or not loud else 'anguished' if '?!' in text or '!?' in text else 'defiant'
    if face == 'shock': return 'dread' if inner and not loud else 'startled' if loud else 'afraid'
    if face == 'sad': return 'grieving' if loud or '...' in text else 'weary'
    if face == 'warm': return 'playful' if loud and who in BRIGHT else 'wonder' if loud else 'tender'
    if face == 'smirk': return ('haughty' if loud else 'silken') if who in CRUEL else 'playful'
    if face == 'cold': return 'stern' if loud else 'icy'
    return {'pain': 'hurt', 'closed': 'tender'}.get(face, 'focused' if loud else 'plain')


def feel(line):
    """(mood name, note) of a line in either language."""
    f = FEEL.get(line['id'].split('/')[-1]) or by_face(line)
    return (f, '') if isinstance(f, str) else f
