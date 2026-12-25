"""
Makes the characters' voices with VoxCPM2, on this computer. Nothing is sent anywhere.

  python tools/voices.py cast [who...]   audition several voices per character and keep the one that fits
                                         (skips characters already cast, unless named)
  python tools/voices.py lines [ids...]  speak every new or changed line, in Tagalog and in English
                                         (a full id is spoken again; the start of one, like a1e4, means new or changed lines there)
  python tools/voices.py check           list lines with no voice, and leftover files

A character keeps one voice in both languages: the winning audition is the reference
for all of its lines, and each line's vaDirection tells the model how to act it.
Every take is measured. One that drifts away from its character, or comes out
garbled or cut short, is spoken again.
"""
import hashlib, json, math, os, re, shutil, subprocess, sys, time
from pathlib import Path
from moods import MOODS, feel

ROOT = Path(__file__).resolve().parent.parent
HOME = Path(os.environ.get('CROWN_VOICES', Path.home() / 'crown-voices'))
os.environ.setdefault('HF_HOME', str(HOME / 'models'))
os.environ.setdefault('HF_HUB_OFFLINE', '1')
CAST_DIR, OUT = HOME / 'cast', ROOT / 'public' / 'audio'
MANIFEST = ROOT / 'tools' / 'voices.json'
CHOSEN = CAST_DIR / 'cast.json'

# who: (voice description, sample sentence, the pitch such a person speaks at in Hz)
CAST = {
    'narrator': ('A mature Filipino man with a deep, resonant, warm voice, an epic storyteller, slow and solemn', 'Makinig kayo sa kuwento ng langit na nabasag, at ng batang isinilang sa gitna ng abo.', (95, 122)),
    'kaelen': ('A seventeen year old Filipino boy, the young hero of an anime, warm and slightly husky teenage male voice, calm on the surface, sincere, quietly burning inside, natural acting', 'Hindi ko kailangan ng apoy. Bakal lang, at katahimikan. Pero kapag kapatid ko na ang pinag-uusapan, ibang usapan na iyon.', (128, 162)),
    'daki': ('A sixty two year old Filipino blacksmith and father, big broad chest, deep gravelly low voice, tired, warm and steady, natural acting', 'Matagal na akong panday, anak. Ang bakal, parang tao rin. May hangganan ang lahat.', (82, 108)),
    'lira': ('A fourteen year old Filipino girl, a real teenage girl, warm, clear and lively natural speaking voice, medium pitch, playful sister, natural acting, not a cartoon', 'Kuya, kumain ka na ba? Kanina pa kita hinihintay sa labas ng pandayan. Lumamig na tuloy ang kanin!', (238, 285)),
    'tala': ('A seventeen year old Filipino girl, a warrior princess, cool, confident, slightly low and velvety female voice, sharp and elegant, natural acting', 'Hindi ako naglakbay nang ganito kalayo para lang umatras sa harap ninyo.', (188, 225)),
    'alab': ('A grown Filipino man, a military officer, deep chesty baritone voice, arrogant, slow and smug, low pitch, sneering with quiet contempt', 'Ako ang batas sa bayang ito. Naiintindihan ninyo ba kung sino ang kausap ninyo?', (112, 145)),
    'soren': ('A nineteen year old Filipino young man, extremely attractive smooth low velvet voice, cool, quiet, controlled, with hidden sadness, natural acting', 'Wala akong galit sa iyo. Ginagawa ko lamang ang tungkulin ko, at tapos na ang usapan.', (105, 138)),
    'vane': ('A Filipino man near forty, extremely low, slow, menacing, dark bass voice, almost whispering', 'Ang takot ay isang uri ng panalangin. At ngayong gabi, marami akong naririnig na nagdarasal.', (72, 98)),
    'miner': ('A Filipino working man in his thirties, rough low male voice, joking and teasing, casual conversation', 'Tingnan mo siya, pare. Buong araw nagpupukpok, wala namang apoy.', (105, 140)),
    'minerB': ('A fat middle-aged Filipino man, deep coarse male voice, relaxed, amused, chuckling', 'Hayaan mo na iyan, pare. Baka umiyak pa sa harap natin.', (85, 115)),
    'hound': ('A Filipino soldier, stern, flat, formal male voice', 'Handa na ang mga tauhan, Tenyente. Hinihintay na lamang ang inyong utos.', (105, 142)),
    'kaelenKid': ('A real seven year old Filipino little boy, small soft innocent child voice, out of breath and scared, natural, not a cartoon', 'Kuya Soren, nasaan ka? Hindi kita makita sa usok. Hintayin mo ako, natatakot ako.', (268, 335)),
    'sorenKid': ('A real ten year old Filipino boy, clear young boy voice, brave and caring older child, natural, not a cartoon', 'Dito ako! Hawakan mo ang kamay ko. Huwag kang matakot, hindi kita iiwan.', (225, 285)),
    'zephyr': ('A playful Filipino man in his twenties, lazy, charming, relaxed, amused male voice with a smile', 'Relaks ka lang, kaibigan. Kahit saan tayo dalhin ng hangin, darating din tayo.', (115, 152)),
    'arkitekto': ('An ancient Filipino man, very old, hushed, refined, eerily calm, deep and dry voice, very slow', 'Limang daang taon akong naghintay sa dilim. Ano ba naman ang isang gabi pa?', (75, 108)),
    'mayari': ('An eighteen year old Filipino princess, serene, cool, soft clear female voice, formal and measured', 'Hindi kumukupas ang alaala ng tubig. Tayo lamang ang nakalilimot sa ating mga ninuno.', (205, 240)),
    'dayaw': ('A young Filipino nobleman, rich smooth baritone male voice, low pitch, proud, unhurried, cruelly amused, mocking softly', 'Tingnan ninyo siya! Isang hamak na panday, nakatayo sa harap ng aking trono.', (128, 172)),
    'champion': ('A huge Filipino warrior, extremely deep, heavy, slow bass voice, stern and tired', 'Marami na akong nakaharap sa buhanging ito. Wala ni isa sa kanila ang nakauwi.', (68, 98)),
    'envoyEarth': ('A Filipino merchant envoy near sixty, dry gravelly male voice, careful, speaking low across a dinner table', 'Tatlong nayon na ang naabo sa hangganan, at wala ni isang korona ang nagsalita.', (92, 128)),
    'envoyNature': ('A Filipino woman of forty five, a forest noblewoman, low smoky female voice, shrewd and calm', 'Kapag tahimik ang gubat, kaibigan, ibig sabihin ay may nangangaso.', (165, 205)),
    'bato': ('A twenty year old Filipino noblewoman and master smith, warm, confident, bright medium female voice, natural acting', 'Napakaganda ng pagkakagawa ng bakal na ito. Sino ang panday na gumawa nito?', (175, 235)),
    'alonzo': ('An old Filipino high chancellor of seventy, formal, clear, dignified, measured elderly male voice, natural acting', 'Mga maharlika at mandirigma, lumapit kayo sa harap ng Konseho at ipahayag ang inyong pangalan.', (100, 145)),
    'lawin': ('An old Filipino chieftain of seventy, weathered, warm, rough and strong elderly male voice, natural acting', 'Matagal na naming hinihintay ang araw na ito, Kamahalan. Handa ang aming mga mandirigma.', (95, 140)),
    'malakor': ('A Filipino warlord of forty, thunderous, harsh, deep powerful male voice, cruel and sure of himself, natural acting', 'Walang nakakatakas sa aking bagyo. Lumuhod ka, o durugin kita.', (78, 115)),
    'bagwis': ('A Filipino usurper lord of fifty five, thin, cold, silky, bitter male voice, natural acting', 'Akin ang tronong ito. Hindi ko ito ibibigay sa anak ng aking kapatid.', (105, 150)),
    'reyna': ('A Filipino queen of forty two, regal, icy, low elegant female voice, commanding and controlled, natural acting', 'Ang dagat ay hindi humihingi ng pahintulot, anak. Kinukuha nito ang nararapat dito.', (155, 210)),
    'gubat': ('A Filipino druid of forty, sly, dry, slithering tenor male voice, amused and dangerous, natural acting', 'Hindi ninyo naririnig ang mga ugat sa ilalim ng inyong mga paa. Ngunit naririnig nila kayo.', (115, 160)),
    'kapitan': ('A Filipino sea captain of forty five, gruff, loud, humorous rough male voice, natural acting', 'Ginto muna bago tayo maglayag, kaibigan! Walang libre sa barko ko!', (90, 130)),
    'lakan': ('A twenty year old Filipino warrior prince, big and broad, very deep, warm, resonant bass voice, steady and kind, slow and heavy, natural acting', 'Matibay ang bundok, kaibigan. Habang nakatayo ako rito, walang makadadaan sa likod ko.', (88, 120)),
    'hiraya': ('A nineteen year old Filipino huntress of the forest, low clear alert young female voice, serious, few words, natural acting', 'Dahan-dahan sa bawat hakbang. Nakikinig ang mga ugat sa ilalim ng inyong mga paa.', (185, 228)),
    'amihan': ('A very old Filipino priestess in her eighties, dry, thin, wise elderly female voice, slow and dignified, natural acting', 'Matanda na ako, apo. Nakita ko nang umusbong at mamatay ang isang libong puno.', (150, 200)),
    'magiting': ('A Filipino emperor of sixty, grand, noble, deep commanding male voice, dignified, weary, natural acting', 'Mabigat ang korona, at mas mabigat ang mga pangalang nakaukit sa loob nito.', (92, 125)),
    'karimlan': ('A noble Filipino king of forty, deep, sincere, sorrowful dark baritone voice, calm and brave, natural acting', 'Hindi kaaway ang dilim, kaibigan. Doon nagpapahinga ang lahat ng liwanag.', (90, 122)),
    'bathala': ('A gentle ancient Filipino sky god, vast, warm, very deep and calm fatherly male voice, slow, solemn', 'Mga anak ko, sa bawat patak ng ulan ay naroon ang aking pagmamahal.', (78, 108)),
    'guard': ('A Filipino soldier of thirty, plain, tired, obedient rough male voice, natural acting', 'Opo, Kapitan. Nakasara na ang lahat ng daan palabas ng bayan.', (110, 150)),
    'assassin': ('A Filipino assassin, dry, cold, low and toneless male voice behind a mask, unhurried, natural acting', 'Walang personalan. Trabaho lang ito. Isa lang ang kailangan naming iuwi.', (95, 135)),
    'harpy': ('A Filipino woman warrior of thirty, fierce, sharp, proud strong female voice, natural acting', 'Sa amin ang himpapawid na ito. Bumaba kayo, o ibababa namin kayo.', (190, 250)),
    'warden': ('A huge armored Filipino jailer, hollow, heavy, slow deep male voice, natural acting', 'Walang nakakalabas sa kuta na ito. Bumalik ka sa selda mo.', (75, 108)),
    'executioner': ('A Filipino executioner, very deep, slow, weary heavy male voice, natural acting', 'Yumuko ka na. Mas madali kapag hindi ka lumalaban.', (72, 105)),
    'dalaya': ('A Filipino princess of twenty eight, warm, brave, low clear female voice full of longing, natural acting', 'Babalik ako, Kuya. Tatawid ako ng dagat, pero babalik ako.', (175, 220)),
    'ina': ('A Filipino mother of thirty five, warm, tender, loving, soft low female voice, speaking to her sleeping child', 'Matulog ka na, anak ko. Nandito lang ako sa tabi mo hanggang umaga.', (175, 215)),
    'haligi': ('An ageless androgynous voice, hushed, hollow, solemn, very close to the ear', 'Narinig ko ang iyong dugo. Matagal na kitang hinihintay sa ilalim ng bato.', (145, 215)),
}
SEEDS = [7, 101, 307, 523, 911, 1301, 1777]
# Parts that must be heard in a full voice, whatever the scene: this goes in front of every direction, and any call for a whisper is left out.
FULL = {'kaelen': 'Clear, full, firm voice, well projected, crisp diction, never whispering'}
HUSH = re.compile(r'whisper|hush|breath|barely|quiet|\blow\b|flat|thins|gives out|volume|sleepy|winded', re.I)
# Least tone over breath, in dB, before a take is spoken again. Some parts are meant to be all breath.
CLEAR = {'kaelen': 8.0, 'vane': 0, 'haligi': 0, 'arkitekto': 0}
# Louder or softer than the rest, in dB, after everyone is brought to the same level.
LEVEL = {'thought': -1.5}


def load_lines():
    r = subprocess.run(['node', str(ROOT / 'tools' / 'lines.mjs')], cwd=ROOT, capture_output=True, check=True)
    return json.loads(r.stdout.decode('utf-8'))


def spoken(text):
    """What the actor reads: plain quotes, and no words in capitals (they would be spelled out)."""
    text = text.replace('\u2019', "'").replace('"', '')
    return ' '.join(w.capitalize() if len(w) > 2 and w.isupper() else w for w in text.split())


def acted(line):
    """The direction the actor is given."""
    said = line['direction'].rstrip('.')
    mood = feel(line)
    if mood: return ', '.join([MOODS[mood[0]][0], *([mood[1]] if mood[1] else []), *(['clear full voice, never whispering'] if line['who'] in FULL else [])])
    if line['who'] not in FULL: return said
    kept = [s for s in re.split(r'(?<=[.!?])\s+', said) if not HUSH.search(s)]
    return '. '.join([FULL[line['who']], *kept]).rstrip('.')


def chosen():
    return json.loads(CHOSEN.read_text()) if CHOSEN.exists() else {}


def stamp(line, voices):
    voice = voices.get(line['who'])
    if voice and feel(line): return hashlib.sha1('|'.join([voice['id'], repr(MOODS[feel(line)[0]]), acted(line), spoken(line['text'])]).encode()).hexdigest()[:12]
    return voice and hashlib.sha1('|'.join([voice['id'], acted(line) if line['who'] in FULL else line['direction'], spoken(line['text'])]).encode()).hexdigest()[:12]


def polish(wav, rate, style, louder=0):
    """Trim silence, level by loudness, keep peaks clean, and soften the edges."""
    import numpy as np
    wav = np.asarray(wav, dtype=np.float32).squeeze()
    n = int(rate * 0.02)
    env = np.sqrt(np.convolve(wav ** 2, np.ones(n) / n, 'same') + 1e-12)
    loud = np.where(env > max(env.max() * 0.02, 1e-3))[0]
    if len(loud):
        wav = wav[max(0, loud[0] - int(rate * 0.04)):loud[-1] + int(rate * 0.14)]
        env = np.sqrt(np.convolve(wav ** 2, np.ones(n) / n, 'same') + 1e-12)
    rms = np.sqrt(np.mean(wav[env > env.max() * 0.1] ** 2))
    wav = wav * (10 ** ((-19 + LEVEL.get(style, 0) + louder) / 20) / rms)
    wav = np.where(np.abs(wav) > 0.7, np.sign(wav) * (0.7 + 0.27 * np.tanh((np.abs(wav) - 0.7) / 0.27)), wav)
    f = int(rate * 0.012)
    wav[:f] *= np.linspace(0, 1, f)
    wav[-f:] *= np.linspace(1, 0, f)
    return wav.astype(np.float32)


def model():
    from tts_model import load
    return load()


def speak(m, text, seed, cfg=2.0, **kw):
    import torch
    torch.manual_seed(seed)
    return m.generate(text=text, cfg_value=cfg, inference_timesteps=10, max_len=400, **kw)


def cast(only):
    """Several people read for each part. The nearest to the right age and build gets it."""
    import soundfile as sf
    from pitch import clarity, measure
    tryouts = CAST_DIR / 'auditions'
    tryouts.mkdir(parents=True, exist_ok=True)
    voices = chosen()
    todo = [w for w in CAST if (w in only if only else w not in voices)]
    if not todo: return print('Every character already has a voice.')
    m = model()
    rate = m.tts_model.sample_rate
    for who in todo:
        desc, sample, (lo, hi) = CAST[who]
        mid = math.sqrt(lo * hi)
        takes = []
        for seed in SEEDS:
            wav = polish(speak(m, f'({desc}){sample}', seed), rate, 'dialogue')
            sf.write(tryouts / f'{who}-{seed}.wav', wav, rate)
            hz, spread, bright = measure(wav, rate)
            pace = len(sample) / (len(wav) / rate)
            # Semitones from the part, then a flat or wild reading, then a rushed or dragging one.
            miss = 99 if hz == 0 else abs(12 * math.log2(hz / mid)) + max(0, 3 - spread) + max(0, spread - 11) * 0.7 + max(0, pace - 19) + max(0, 9 - pace)
            if who in FULL: miss += max(0, 12.5 - clarity(wav, rate)[0]) * 0.8
            takes.append((miss, seed, hz))
            print(f'  {who} {seed}: {hz:.0f} Hz, moves {spread:.1f} semitones, {pace:.0f} letters/s, off by {miss:.1f}', flush=True)
            if len([t for t in takes if t[0] < 2.2]) >= 2: break
        miss, seed, hz = min(takes)
        shutil.copyfile(tryouts / f'{who}-{seed}.wav', CAST_DIR / f'{who}.wav')
        voices[who] = {'id': hashlib.sha1(f'{desc}|{sample}|{seed}'.encode()).hexdigest()[:10], 'seed': seed, 'hz': round(hz, 1)}
        CHOSEN.write_text(json.dumps(voices, indent=1))
        print(f'{who}: seed {seed}, {hz:.0f} Hz (part asks for {lo}-{hi})', flush=True)


def lacking(wav, rate, text, voice, mood, clear):
    """How far a take is from the feeling asked for. Being unlike the character, unclear or cut short counts most."""
    from pitch import clarity, measure
    _, _, shift, least, speed, _ = MOODS[mood]
    secs = len(wav) / rate
    hz, spread, _ = measure(wav, rate)
    pace = len(text) / secs
    drift = 12 * math.log2(hz / voice['hz']) if hz else 0
    tone = clarity(wav, rate)[0]
    miss = 0 if hz else 20
    miss += 2 * (max(0, drift - max(6, shift + 4)) + max(0, min(-4, shift - 4) - drift))
    miss += (max(0, pace - 23) * 2 + max(0, 5.5 - pace) * 2) if len(text) > 12 else max(0, secs - 4) * 2
    miss += max(0, min(clear, 5.0) - tone) * 0.8
    miss += abs(drift - shift) * 0.35 + max(0, least - spread) * 0.9 + max(0, spread - 13) * 0.4 + abs(pace - speed) * 0.12
    return miss, secs, hz, drift, pace, tone, spread


def in_mood(m, who, mood, voice):
    """The character already feeling it: a sample made once, and followed by every line in that mood."""
    import soundfile as sf
    told, sample, *_ = MOODS[mood]
    path = CAST_DIR / 'moods' / f"{who}-{mood}-{hashlib.sha1((voice['id'] + told + sample).encode()).hexdigest()[:8]}.wav"
    if path.exists(): return path
    path.parent.mkdir(parents=True, exist_ok=True)
    rate, best = m.tts_model.sample_rate, None
    for go in range(4):
        wav = polish(speak(m, f'({told}){sample}', voice['seed'] + go * 733, cfg=2.6, reference_wav_path=str(CAST_DIR / f'{who}.wav')), rate, 'dialogue')
        got = lacking(wav, rate, sample, voice, mood, CLEAR.get(who, 5.0))
        if best is None or got[0] < best[0][0]: best = (got, wav)
        if best[0][0] < 1: break
    sf.write(path, best[1], rate)
    print(f'  {who} {mood}: {best[0][3]:+.1f} from calm, moves {best[0][6]:.1f}, off by {best[0][0]:.1f}', flush=True)
    return path


def lines(only):
    import soundfile as sf
    from pitch import clarity, measure
    voices = chosen()
    done = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    stale = lambda l: done.get(l['id']) != stamp(l, voices) or not (OUT / f"{l['id']}.mp3").exists()
    near = lambda l: not only or any(l['id'].split('/')[-1].startswith(o) for o in only)
    todo = [l for l in load_lines() if l['who'] in voices and (l['id'] in only or near(l) and stale(l))]
    todo.sort(key=lambda l: l['id'].startswith('en/'))  # all of the Tagalog first
    print(len(todo), 'lines to speak', flush=True)
    if not todo: return
    (OUT / 'en').mkdir(parents=True, exist_ok=True)
    m = model()
    rate = m.tts_model.sample_rate
    for i, l in enumerate(todo):
        t = time.time()
        text, voice = spoken(l['text']), voices[l['who']]
        best = None
        mood = feel(l)
        if mood:
            ref = in_mood(m, l['who'], mood[0], voice)
            for go in range(3, 9) if l['id'] in only else range(3):
                wav = polish(speak(m, f"({acted(l)}){text}", voice['seed'] + go * 1009, cfg=2.4, reference_wav_path=str(ref)), rate, l['style'], MOODS[mood[0]][5])
                got = lacking(wav, rate, text, voice, mood[0], CLEAR.get(l['who'], 5.0))
                if best is None or got[0] < best[0][0]: best = (got, wav)
                if l['id'] not in only and (best[0][0] < 2.6 or go and best[0][0] < 5): break  # a third try only for a take that is truly off
            (miss, secs, hz, drift, pace, tone, spread), wav = best
            sf.write(OUT / f"{l['id']}.mp3", wav, rate, format='MP3')
            done[l['id']] = stamp(l, voices)
            MANIFEST.write_text(json.dumps(done, indent=0, sort_keys=True))
            print(f"{i + 1}/{len(todo)} {l['id']} {mood[0]}: {secs:.1f} s, {drift:+.1f}, moves {spread:.1f}, {pace:.0f} letters/s, tone {tone:.1f}, off {miss:.1f}{' LISTEN' if miss > 5 else ''}, made in {time.time() - t:.0f} s", flush=True)
            continue
        # A line asked for by name gets six takes nobody has heard yet.
        for go in range(3, 9) if l['id'] in only else range(3):
            wav = speak(m, f"({acted(l)}){text}", voice['seed'] + go * 1009, reference_wav_path=str(CAST_DIR / f"{l['who']}.wav"))
            wav = polish(wav, rate, l['style'])
            secs = len(wav) / rate
            hz = measure(wav, rate)[0]
            pace = len(text) / secs
            drift = 12 * math.log2(hz / voice['hz']) if hz else 0
            # A raised voice climbs; a drop, or a leap of an octave, is somebody else speaking.
            miss = max(0, drift - 6) + max(0, -4 - drift) + (max(0, pace - 23) + max(0, 6 - pace) if len(text) > 12 else max(0, secs - 4))
            tone = clarity(wav, rate)[0]
            miss += max(0, CLEAR.get(l['who'], 5.0) - tone) * 0.8
            if best is None or miss < best[0]: best = (miss, wav, secs, hz, drift, pace, tone)
            if miss == 0: break
        miss, wav, secs, hz, drift, pace, tone = best
        sf.write(OUT / f"{l['id']}.mp3", wav, rate, format='MP3')
        done[l['id']] = stamp(l, voices)
        MANIFEST.write_text(json.dumps(done, indent=0, sort_keys=True))
        print(f"{i + 1}/{len(todo)} {l['id']}: {secs:.1f} s, {hz:.0f} Hz ({drift:+.1f}), {pace:.0f} letters/s, tone {tone:.1f} dB, take {go + 1}{' LISTEN' if miss else ''}, made in {time.time() - t:.0f} s", flush=True)


def check():
    want = {l['id']: l for l in load_lines()}
    have = {p.relative_to(OUT).with_suffix('').as_posix() for p in OUT.rglob('*.mp3')}
    done, voices = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}, chosen()
    late = sorted(i for i in have & set(want) if done.get(i) != stamp(want[i], voices))
    print(f'{len(want)} lines, {len(want) - len(set(want) - have) - len(late)} ready')
    print('missing:', sorted(set(want) - have))
    print('out of date:', late)
    print('not used by any line:', sorted(have - set(want)))


if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) > 1 else 'check'
    rest = set(sys.argv[2:])
    {'cast': lambda: cast(rest), 'lines': lambda: lines(rest), 'check': check}[what]()
