"""
Listens to the recorded voices and checks that the words were really said.
Runs on the processor, on this computer, so it can work beside a recording.

  python tools/listen.py [ids...] [--limit N]   listen to every take not heard yet (or to those starting with an id)
  python tools/listen.py report                 list the takes that did not match their line
  python tools/listen.py again                  ask voices.py to speak those lines again

Letters are compared, not words: the listener spells Tagalog loosely.
"""
import difflib, json, os, re, subprocess, sys, time, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOME = Path(os.environ.get('CROWN_VOICES', Path.home() / 'crown-voices'))
os.environ.setdefault('HF_HOME', str(HOME / 'models'))
os.environ.setdefault('HF_HUB_OFFLINE', '1')
OUT, HEARD = ROOT / 'public' / 'audio', HOME / 'heard.json'
GOOD = 0.6


def letters(text):
    text = unicodedata.normalize('NFD', text.lower())
    text = re.sub(r'[^a-z]', '', text)
    for a, b in (('mga', 'manga'), ('c', 'k'), ('ph', 'f'), ('f', 'p'), ('v', 'b'), ('z', 's'), ('j', 'dy'), ('e', 'i'), ('o', 'u')):
        text = text.replace(a, b)
    return re.sub(r'(.)\1+', r'\1', text)


def match(want, got):
    """0..1: how much of the line was heard, and how little else."""
    a, b = letters(want), letters(got)
    return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio() if a and b else 0.0


def load_lines():
    r = subprocess.run(['node', str(ROOT / 'tools' / 'lines.mjs')], cwd=ROOT, capture_output=True, check=True)
    return {l['id']: l for l in json.loads(r.stdout.decode('utf-8'))}


def heard():
    return json.loads(HEARD.read_text(encoding='utf-8')) if HEARD.exists() else {}


def bad(lines, notes):
    done = json.loads((ROOT / 'tools' / 'voices.json').read_text())
    return [i for i, n in notes.items() if i in lines and n['stamp'] == done.get(i) and n['match'] < GOOD and len(letters(lines[i]['text'])) > 6]


def listen(only, limit):
    import librosa, torch
    from transformers import WhisperForConditionalGeneration, WhisperProcessor
    torch.set_num_threads(4)
    lines, notes = load_lines(), heard()
    done = json.loads((ROOT / 'tools' / 'voices.json').read_text())
    todo = [i for i in lines if i in done and (OUT / f'{i}.mp3').exists() and notes.get(i, {}).get('stamp') != done[i] and (not only or any(i.split('/')[-1].startswith(o) for o in only))][:limit]
    print(len(todo), 'takes to hear', flush=True)
    if not todo: return
    ears, m = WhisperProcessor.from_pretrained('openai/whisper-small'), WhisperForConditionalGeneration.from_pretrained('openai/whisper-small').eval()
    for i in todo:
        t = time.time()
        wav, _ = librosa.load(OUT / f'{i}.mp3', sr=16000)
        x = ears(wav, sampling_rate=16000, return_tensors='pt', return_attention_mask=True)
        with torch.inference_mode():
            ids = m.generate(x.input_features, attention_mask=x.attention_mask, language='en' if i.startswith('en/') else 'tl', task='transcribe', max_new_tokens=200)
        got = ears.batch_decode(ids, skip_special_tokens=True)[0].strip()
        n = notes[i] = {'stamp': done[i], 'match': round(match(lines[i]['text'], got), 2), 'got': got}
        HEARD.write_text(json.dumps(notes, ensure_ascii=False, indent=0), encoding='utf-8')
        print(f"{n['match']:.2f} {i} ({time.time() - t:.0f} s)\n     line:  {lines[i]['text']}\n     heard: {got}", flush=True)


if __name__ == '__main__':
    args = sys.argv[1:]
    if args[:1] in (['report'], ['again']):
        lines, notes = load_lines(), heard()
        late = bad(lines, notes)
        print(f'{len(notes)} heard, {len(late)} to speak again')
        for i in late: print(f"{notes[i]['match']:.2f} {i}\n     line:  {lines[i]['text']}\n     heard: {notes[i]['got']}")
        if args[0] == 'again' and late: subprocess.run([sys.executable, '-u', str(ROOT / 'tools' / 'voices.py'), 'lines', *late], check=True)
    else:
        limit = int(args[args.index('--limit') + 1]) if '--limit' in args else None
        if limit: del args[args.index('--limit'):args.index('--limit') + 2]
        listen(args, limit)
