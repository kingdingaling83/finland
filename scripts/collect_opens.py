# Copies the page's "opened" notes from the ntfy.sh mailbox into opens/log.jsonl.
# The notes are scrambled on each phone before sending, so this file only ever holds scrambled text.
# The mailbox name is kept in the repo's NTFY_TOPIC secret, not here.
# ntfy.sh keeps notes for 12 hours, so this needs to run at least that often.
import json, os, re, subprocess
TOPIC = os.environ.get('NTFY_TOPIC', '').strip()
if not TOPIC:
    print('opens: no NTFY_TOPIC secret set, skipping'); raise SystemExit(0)
P = 'opens/log.jsonl'
os.makedirs('opens', exist_ok=True)
seen = set()
if os.path.exists(P):
    for line in open(P):
        try: seen.add(json.loads(line)['id'])
        except Exception: pass
r = subprocess.run(['curl', '-s', '-f', '-m', '25', 'https://ntfy.sh/%s/json?poll=1&since=all' % TOPIC], capture_output=True)
new = []
for line in r.stdout.decode('utf-8', 'ignore').splitlines():
    try: m = json.loads(line)
    except Exception: continue
    msg = m.get('message', '')
    if m.get('event') != 'message' or m.get('id') in seen: continue
    if not (40 < len(msg) < 4100 and re.fullmatch(r'[A-Za-z0-9+/=]+', msg)): continue
    new.append({'id': m['id'], 't': m.get('time'), 'm': msg}); seen.add(m['id'])
if new:
    with open(P, 'a') as f: f.write(''.join(json.dumps(x) + '\n' for x in new[:500]))
print('opens: %d new' % len(new), '' if r.returncode == 0 else '(mailbox not reachable)')
