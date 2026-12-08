#!/usr/bin/env python3
"""Stem separation worker: wraps the Demucs CLI and reports progress on stdout.

Usage: worker.py --in INPUT --out OUTDIR [--model htdemucs]
Prints:  PROGRESS <0-100>   (repeatedly)
         STEMS <json list of absolute stem file paths>   (once, on success)
Exit code is non-zero on failure and the reason is written to stderr.

Demucs (https://github.com/facebookresearch/demucs) must be installed in the same
environment together with PyTorch; model weights are downloaded by Demucs on first use.
"""
import argparse
import glob
import json
import os
import re
import subprocess
import sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--in', dest='src', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--model', default='htdemucs')
    args = ap.parse_args()

    os.makedirs(args.out, exist_ok=True)
    cmd = [sys.executable, '-m', 'demucs.separate', '-n', args.model, '--flac', '--int24', '-o', args.out, args.src]
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1)
    tail = []
    last = -1
    pct = re.compile(r'(\d{1,3})%\|')
    for line in proc.stdout:
        for chunk in line.replace('\r', '\n').split('\n'):
            if not chunk:
                continue
            tail.append(chunk)
            tail = tail[-15:]
            m = pct.search(chunk)
            if m:
                p = min(99, int(m.group(1)))
                if p != last:
                    last = p
                    print('PROGRESS', p, flush=True)
    code = proc.wait()
    if code != 0:
        sys.stderr.write('\n'.join(tail))
        return code

    # Demucs writes OUT/<model>/<track name>/<stem>.flac
    stems = sorted(glob.glob(os.path.join(args.out, args.model, '*', '*.flac')))
    if not stems:
        sys.stderr.write('Demucs finished but produced no stems')
        return 2
    print('PROGRESS 100', flush=True)
    print('STEMS', json.dumps(stems), flush=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
