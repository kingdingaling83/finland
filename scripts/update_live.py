# Refreshes the Lapland trip page's live files: cam stills, snow depth, aurora & cloud outlook.
import subprocess, io, json, re, datetime, zoneinfo, sys
from PIL import Image
OUT = sys.argv[1] if len(sys.argv) > 1 else 'live'
HEL, LON = zoneinfo.ZoneInfo('Europe/Helsinki'), zoneinfo.ZoneInfo('Europe/London')
now = datetime.datetime.now(datetime.timezone.utc)
def get(url):
    r = subprocess.run(['curl', '-s', '-f', '-m', '25', url], capture_output=True)
    return r.stdout if r.returncode == 0 else None
data = {'updated': now.astimezone(LON).strftime('%a %-d %b, %H:%M') + ' UK time'}
# 1. cam stills (Levi Ski Resort YouTube live streams)
IDS = ['X7tdyNFpp1g','LwihxyJ4V20','eXDCi75TjM8','gehi4YiVYdY','89vRm9bb9_c','jQrqWYe5Cn4','hWN0iCg8pDY','ucfAqkh8c50','Wr9b5aYA4mI']
ok = 0
for i, v in enumerate(IDS, 1):
    b = get('https://i.ytimg.com/vi/%s/hqdefault_live.jpg' % v)
    if not b or len(b) < 2500: continue
    im = Image.open(io.BytesIO(b)).convert('RGB')
    if im.size != (480, 360): im = im.resize((480, 360))
    im.crop((0, 45, 480, 315)).save('%s/cam%d.jpg' % (OUT, i), 'JPEG', quality=66, optimize=True, progressive=True); ok += 1
data['cams'] = ok
# 2. snow depth, Finnish Meteorological Institute, Kittila Pakatti station (fmisid 101990)
start = (now - datetime.timedelta(days=9)).strftime('%Y-%m-%dT00:00:00Z')
x = get('https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=fmi::observations::weather::daily::simple&fmisid=101990&parameters=snow&starttime=' + start)
if x:
    rows = [(t[:10], float(v)) for t, v in re.findall(r'<BsWfs:Time>([^<]+)</BsWfs:Time>\s*<BsWfs:ParameterName>snow</BsWfs:ParameterName>\s*<BsWfs:ParameterValue>([^<]+)', x.decode()) if v != 'NaN']
    if rows:
        d, cm = rows[-1]
        week = [v for t, v in rows if t <= (datetime.date.fromisoformat(d) - datetime.timedelta(days=7)).isoformat()]
        data['snow'] = {'cm': round(cm), 'prev': round(week[-1]) if week else None, 'date': datetime.date.fromisoformat(d).strftime('%-d %b')}
# 3. aurora outlook, NOAA 3-day Kp forecast, evening & night in Levi (15:00 to 24:00 UTC = 17:00 to 02:00 Levi time)
x = get('https://services.swpc.noaa.gov/text/3-day-forecast.txt')
if x:
    t = x.decode()
    m = re.search(r'NOAA Kp index breakdown (\w{3}) (\d\d)-\w{3} \d\d (\d{4})\s*\n\s*(\w{3} \d\d)\s+(\w{3} \d\d)\s+(\w{3} \d\d)', t)
    if m:
        days = [m.group(4), m.group(5), m.group(6)]; yr = int(m.group(3))
        mx = [0.0, 0.0, 0.0]; g = ['', '', '']
        for row in re.findall(r'^(\d\d)-(\d\d)UT\s+(.*)$', t, re.M):
            if int(row[0]) < 15: continue
            vals = re.findall(r'([\d.]+)\s*(\(G\d\))?', row[2])[:3]
            for k, (val, gl) in enumerate(vals):
                if float(val) > mx[k]: mx[k] = float(val)
                if gl: g[k] = gl.strip('()')
        nights = []
        for k, dd in enumerate(days):
            dt = datetime.datetime.strptime('%s %d' % (dd, yr), '%b %d %Y')
            if dt.date() > (now + datetime.timedelta(days=10)).date(): dt = dt.replace(year=yr - 1)
            nights.append({'d': dt.strftime('%a %-d %b'), 'kp': round(mx[k], 1), 'g': g[k]})
        data['aurora'] = {'nights': nights}
# 4. cloud cover over Levi, FMI Harmonie forecast, evening 18:00 to 24:00 Levi time
x = get('https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=fmi::forecast::harmonie::surface::point::simple&latlon=67.8050,24.8090&parameters=TotalCloudCover&timestep=60')
if x:
    rows = re.findall(r'<BsWfs:Time>([^<]+)</BsWfs:Time>\s*<BsWfs:ParameterName>TotalCloudCover</BsWfs:ParameterName>\s*<BsWfs:ParameterValue>([^<]+)', x.decode())
    byday = {}
    for ts, v in rows:
        lt = datetime.datetime.fromisoformat(ts.replace('Z', '+00:00')).astimezone(HEL)
        if 18 <= lt.hour <= 23 and v != 'NaN': byday.setdefault(lt.date(), []).append(float(v))
    data['cloud'] = [{'d': d.strftime('%a %-d %b'), 'pct': round(sum(v) / len(v))} for d, v in sorted(byday.items()) if len(v) >= 3][:2]
# 5. hourly weather over Levi for the banner: temperature & FMI weather symbol, next 48 hours
x = get('https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=fmi::forecast::harmonie::surface::point::simple&latlon=67.8050,24.8090&parameters=Temperature,WeatherSymbol3,WindSpeedMS&timestep=60')
if x:
    hrs = {}
    for ts, k, v in re.findall(r'<BsWfs:Time>([^<]+)</BsWfs:Time>\s*<BsWfs:ParameterName>([^<]+)</BsWfs:ParameterName>\s*<BsWfs:ParameterValue>([^<]+)', x.decode()):
        if v != 'NaN': hrs.setdefault(ts[:13], {})[k] = float(v)
    data['wx'] = [[h, round(v['Temperature']), int(v['WeatherSymbol3'])] + ([round(v['WindSpeedMS'], 1)] if 'WindSpeedMS' in v else []) for h, v in sorted(hrs.items()) if 'Temperature' in v and 'WeatherSymbol3' in v][:66]
# 6. longer outlook, up to 16 days ahead, for the trip days further out (Open-Meteo), daytime 08:00 to 20:00 Levi time
x = get('https://api.open-meteo.com/v1/forecast?latitude=67.805&longitude=24.809&hourly=temperature_2m,apparent_temperature,weather_code,snowfall&timezone=Europe%2FHelsinki&forecast_days=16')
if x:
    try:
        h = json.loads(x)['hourly']; byday = {}
        for i, ts in enumerate(h['time']):
            hr = int(ts[11:13])
            if 8 <= hr <= 20 and h['temperature_2m'][i] is not None:
                byday.setdefault(ts[:10], []).append((h['temperature_2m'][i], h['apparent_temperature'][i], h['weather_code'][i] or 0, h['snowfall'][i] or 0))
        def word(r):
            codes = [c for _, _, c, _ in r]; snow = sum(s for *_, s in r)
            if snow >= 2: return 'snow'
            if any(c in (71, 73, 75, 77, 85, 86) for c in codes): return 'snow showers'
            if any(51 <= c <= 67 or 80 <= c <= 82 for c in codes): return 'sleet or rain'
            if sum(c in (45, 48) for c in codes) > len(codes) / 2: return 'fog'
            if sum(c == 3 for c in codes) > len(codes) / 2: return 'cloudy'
            return 'some clear spells' if any(c in (0, 1) for c in codes) else 'mixed cloud'
        data['od'] = [[d, round(min(t for t, *_ in r)), round(max(t for t, *_ in r)), round(min(a for _, a, *_ in r if a is not None)), word(r)] for d, r in sorted(byday.items()) if len(r) >= 6]
    except Exception as e:
        print('outlook skipped', e)
json.dump(data, open(OUT + '/data.json', 'w'))
print(json.dumps(data))
