#!/usr/bin/env python3
"""Step 2 of the wrapped data: aggregate raw data into the PUBLIC src/data/git-history.json.
Only counts and percentages leave the raw folder: no private repo names, paths or messages.
Usage: python3 scripts/wrapped-build.py [YYYY-MM-DD]  then  node scripts/wrapped-media.mjs"""
import json, collections, datetime as D, subprocess, sys

TODAY = D.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else D.date.today()
RAW = 'runs/experiments/arpagon.co/git-wrapped/raw'
OUT = 'src/data/git-history.json'
local = [c for c in json.load(open(f'{RAW}/local-commits.json'))['commits'] if '/runs/' not in c['repo']]
NONCODE = {'Markdown', 'YAML', 'TOML'}
WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

def streak(days):
    best = (0, None, None); run = 0; start = None
    for d, n in days:
        if n > 0:
            if run == 0: start = d
            run += 1
            if run > best[0]: best = (run, start, d)
        else: run = 0
    return {'days': best[0], 'start': best[1], 'end': best[2]}

years = {}
for y in (2024, 2025, 2026):
    cc = json.load(open(f'{RAW}/gh-{y}.json'))['data']['user']['contributionsCollection']
    days = [(d['date'], d['contributionCount']) for w in cc['contributionCalendar']['weeks'] for d in w['contributionDays']
            if d['date'].startswith(str(y)) and D.date.fromisoformat(d['date']) <= TODAY]
    months = collections.Counter(); wds = collections.Counter()
    for d, n in days:
        dt = D.date.fromisoformat(d); months[dt.month] += n; wds[dt.weekday()] += n
    mine = [c for c in local if c['date'].startswith(str(y))]
    langs = collections.Counter(); hours = [0] * 24; repos = set()
    for c in mine:
        langs.update({k: v for k, v in c['langs'].items() if k not in NONCODE})
        hours[D.datetime.fromisoformat(c['date']).hour] += 1; repos.add(c['repo'])
    tot = sum(langs.values()) or 1
    top = [{'name': k, 'pct': round(100 * v / tot)} for k, v in langs.most_common(6) if round(100 * v / tot) >= 1]
    peak = max(days, key=lambda x: x[1])
    public = [{'repo': r['repository']['nameWithOwner'], 'commits': r['contributions']['totalCount'],
               'lang': (r['repository']['primaryLanguage'] or {}).get('name'), 'stars': r['repository']['stargazerCount']}
              for r in cc['commitContributionsByRepository'] if not r['repository']['isPrivate']][:6]
    years[y] = {
        'contributions': sum(n for _, n in days),
        'private': cc['restrictedContributionsCount'],
        'publicCommits': cc['totalCommitContributions'],
        'pullRequests': cc['totalPullRequestContributions'],
        'reviews': cc['totalPullRequestReviewContributions'],
        'issues': cc['totalIssueContributions'],
        'localCommits': len(mine),
        'repos': len(repos),
        'activeDays': sum(1 for _, n in days if n),
        'streak': streak(days),
        'peakDay': {'date': peak[0], 'count': peak[1]},
        'bestMonth': max(months, key=months.get), 'months': [months[m] for m in range(1, 13)],
        'bestWeekday': WD[max(wds, key=wds.get)], 'weekdays': [wds[i] for i in range(7)],
        'hours': hours,
        'languages': top,
        'publicRepos': public,
        'calendar': [n for _, n in days],
        'start': days[0][0],
    }

stars = int(subprocess.run(['gh', 'api', '--paginate', 'users/arpagon/repos?per_page=100', '--jq', '[.[] | select(.fork|not) | .stargazers_count] | add'],
                           capture_output=True, text=True).stdout.split()[0] or 0)
allc = sum(v['contributions'] for v in years.values())
data = {
    'updated': TODAY.isoformat(), 'handle': 'arpagon', 'stars': stars,
    'total': {'contributions': allc, 'localCommits': sum(v['localCommits'] for v in years.values()),
              'activeDays': sum(v['activeDays'] for v in years.values()),
              'growth': round(years[2026]['contributions'] / years[2024]['contributions'], 1)},
    'years': years,
}
json.dump(data, open(OUT, 'w'), separators=(',', ':'))
for y, v in years.items():
    print(y, {k: v[k] for k in ('contributions', 'private', 'localCommits', 'repos', 'activeDays', 'streak', 'peakDay', 'bestMonth', 'bestWeekday', 'languages')})
print(data['total'], 'stars', stars)
