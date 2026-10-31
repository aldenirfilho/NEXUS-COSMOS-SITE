"""Verify deployed bytes, source commit, routes and nested custom 404 over HTTPS."""
import argparse
import hashlib
import json
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse, quote
from urllib.request import Request, urlopen


def fetch(url):
    request = Request(url, headers={'User-Agent': 'Nexus-publication-verifier', 'Cache-Control': 'no-cache'})
    try:
        with urlopen(request, timeout=30) as response:
            return response.status, response.read()
    except HTTPError as error:
        return error.code, error.read()


def verify(base_url, expected):
    base = base_url.rstrip('/') + '/'
    parsed = urlparse(base)
    if parsed.scheme != 'https' or not parsed.hostname or parsed.username or parsed.password or parsed.query or parsed.fragment:
        raise ValueError('Expected a public HTTPS URL without credentials or query')
    if not expected.get('sourceCommit'):
        raise ValueError('Expected source commit is required')
    status, body = fetch(base + 'build.json')
    if status != 200 or json.loads(body) != expected:
        raise ValueError('The published build is not the exact expected build')
    checked = 0
    for name, digest in expected['fileHashes'].items():
        if name.startswith('/') or '..' in Path(name).parts or '\\' in name:
            raise ValueError('Unsafe public file path')
        # Pages does not expose this empty build-control marker as a public URL.
        # Keep checking it in the offline artifact and the exact build manifest.
        if name == '.nojekyll':
            if digest != hashlib.sha256(b'').hexdigest():
                raise ValueError('The .nojekyll build-control marker must be empty')
            continue
        status, body = fetch(base + quote(name))
        if status != 200 or hashlib.sha256(body).hexdigest() != digest:
            raise ValueError('Published bytes differ: ' + name)
        checked += 1
    status, body = fetch(base)
    if status != 200 or hashlib.sha256(body).hexdigest() != expected['fileHashes']['index.html']:
        raise ValueError('Homepage differs from expected index')
    status, body = fetch(base + 'verification-missing/nested/page.html')
    if status != 404 or hashlib.sha256(body).hexdigest() != expected['fileHashes']['404.html']:
        raise ValueError('Nested missing URL must serve the custom 404 with HTTP 404')
    if ('<base href="' + base + '">').encode() not in body:
        raise ValueError('404 recovery links must use the project base URL')
    return {'publicUrl': base, 'sourceCommit': expected['sourceCommit'], 'version': expected['version'],
            'httpVerified': True, 'verifiedFileHashes': checked, 'htmlPages': sum(name.endswith('.html') for name in expected['fileHashes']),
            'custom404Verified': True, 'buildControlFilesNotServed': ['.nojekyll'],
            'verifiedAt': datetime.now(timezone.utc).isoformat()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', required=True)
    parser.add_argument('--build', type=Path, required=True)
    parser.add_argument('--receipt', type=Path, required=True)
    parser.add_argument('--attempts', type=int, default=6)
    args = parser.parse_args()
    expected = json.loads(args.build.read_text())
    for attempt in range(args.attempts):
        try:
            receipt = verify(args.url, expected)
            args.receipt.write_text(json.dumps(receipt, indent=2) + '\n')
            print(json.dumps(receipt, indent=2))
            return
        except (ValueError, URLError, TimeoutError) as error:
            if attempt + 1 == args.attempts:
                raise
            print(f'Waiting for the exact deployment ({attempt + 1}/{args.attempts}): {error}', flush=True)
            time.sleep(5)


if __name__ == '__main__':
    main()
