#!/usr/bin/env python3
"""Step 1 of the wrapped data: collect raw GitHub + local git data into an ignored folder.
Writes RAW (private: repo paths) to runs/experiments/arpagon.co/git-wrapped/raw/. Never commit raw/.
Usage: python3 scripts/wrapped-collect.py   (needs `gh` logged in as arpagon)"""
import json, os, subprocess, collections, sys

ROOT = os.path.expanduser('~/Workspace')
EMAILS = {'arpagon@gmail.com', 'arpagon@artisanlabs.io'}
SKIP = ('/.cache/', '/node_modules/')
EXT = {
    'rs': 'Rust', 'ts': 'TypeScript', 'tsx': 'TypeScript', 'mts': 'TypeScript', 'py': 'Python', 'ipynb': 'Python',
    'js': 'JavaScript', 'mjs': 'JavaScript', 'cjs': 'JavaScript', 'jsx': 'JavaScript', 'go': 'Go', 'astro': 'Astro',
    'html': 'HTML', 'css': 'CSS', 'scss': 'CSS', 'sh': 'Shell', 'bash': 'Shell', 'c': 'C', 'h': 'C', 'cpp': 'C++',
    'vue': 'Vue', 'svelte': 'Svelte', 'sql': 'SQL', 'swift': 'Swift', 'kt': 'Kotlin', 'nix': 'Nix', 'tf': 'HCL',
    'md': 'Markdown', 'mdx': 'Markdown', 'yaml': 'YAML', 'yml': 'YAML', 'toml': 'TOML',
}
SKIPFILE = ('lock', '.min.', 'package-lock', 'pnpm-lock', 'yarn.lock', 'Cargo.lock', 'uv.lock', 'poetry.lock')

RAW = 'runs/experiments/arpagon.co/git-wrapped/raw'
os.makedirs(RAW, exist_ok=True)
Q = """query($f:DateTime!,$t:DateTime!){user(login:"arpagon"){contributionsCollection(from:$f,to:$t){totalCommitContributions restrictedContributionsCount totalPullRequestContributions totalPullRequestReviewContributions totalIssueContributions contributionCalendar{weeks{contributionDays{date contributionCount}}} commitContributionsByRepository(maxRepositories:25){repository{nameWithOwner isPrivate primaryLanguage{name} stargazerCount} contributions{totalCount}}}}}"""
for y in (2024, 2025, 2026):
    out = subprocess.run(['gh', 'api', 'graphql', '-f', f'query={Q}', '-f', f'f={y}-01-01T00:00:00Z', '-f', f't={y}-12-31T23:59:59Z'], capture_output=True, text=True, check=True).stdout
    open(f'{RAW}/gh-{y}.json', 'w').write(out)

repos = []
for dp, dns, fns in os.walk(ROOT):
    if any(s in dp + '/' for s in SKIP) or dp.count('/') - ROOT.count('/') > 6:
        dns[:] = []; continue
    if '.git' in dns:
        repos.append(dp)
    dns[:] = [d for d in dns if d not in ('.git', 'node_modules', 'target', '.venv', 'dist')]

seen = {}
for r in repos:
    try:
        out = subprocess.run(['git', '-C', r, 'log', '--branches', '--remotes', '--tags', '--since=2024-01-01',
                              '--no-merges', '--author=arpagon@gmail.com', '--author=arpagon@artisanlabs.io', '--numstat', '--format=@@%H|%ae|%aI'],
                             capture_output=True, text=True, timeout=120).stdout
    except Exception as e:
        print('skip', r, e, file=sys.stderr); continue
    cur = None
    for line in out.splitlines():
        if line.startswith('@@'):
            h, ae, ad = line[2:].split('|')
            cur = None
            if ae.lower() in EMAILS and h not in seen:
                cur = seen[h] = {'date': ad, 'repo': r, 'langs': collections.Counter()}
        elif cur is not None and line.strip():
            a, d, f = line.split('\t', 2)
            if a == '-' or any(s in f for s in SKIPFILE): continue
            n = int(a) + int(d)
            if n > 5000: continue  # vendored/generated dumps
            ext = f.rsplit('.', 1)[-1].lower() if '.' in f.rsplit('/', 1)[-1] else ''
            if ext in EXT: cur['langs'][EXT[ext]] += n
json.dump({'repos': len(repos), 'commits': [{**v, 'hash': k} for k, v in seen.items()]}, open(f'{RAW}/local-commits.json', 'w'))
print(len(repos), 'repos', len(seen), 'commits')
