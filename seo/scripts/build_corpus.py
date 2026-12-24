#!/usr/bin/env python3
"""Assemble a market corpus from the hand written theme modules.

Writes harvest.txt (one term per line, no comments — cluster_keywords.py reads
every line as a keyword) and themes.json, which maps each term to the theme it
was written under. The theme map is what later stages use to set winnability
from the SERP shape observed for that theme, and to carry the "what the ranking
pages miss" note through to the editorial brief.

Terms already published or already sitting in the editorial queue are dropped
here rather than later, so the cluster count in the plan is a real runway
figure instead of an upper bound.

Usage:
  python3 build_corpus.py --market us --outdir seo/us/corpus
"""
import argparse
import importlib.util
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def load_themes(corpus_dir):
    themes = {}
    for fn in sorted(os.listdir(corpus_dir)):
        if not re.match(r"^themes_[a-z]\.py$", fn):
            continue
        spec = importlib.util.spec_from_file_location(fn[:-3],
                                                      os.path.join(corpus_dir, fn))
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        for name in dir(mod):
            if name.startswith("THEMES"):
                for theme, terms in getattr(mod, name).items():
                    themes.setdefault(theme, [])
                    themes[theme] += terms
    return themes


def used_terms(extra_plans=()):
    used = set()
    q = json.load(open(os.path.join(ROOT, "content-ops/queue.json"), encoding="utf-8"))
    used |= {b["primary_keyword"].lower().strip() for b in q["briefs"]}
    p = json.load(open(os.path.join(ROOT, "content-ops/published.json"), encoding="utf-8"))
    used |= {x.get("primary_keyword", "").lower().strip() for x in p["posts"]}
    for rel in extra_plans:
        fp = os.path.join(ROOT, rel)
        if not os.path.exists(fp):
            continue
        plan = json.load(open(fp, encoding="utf-8"))
        for c in plan.get("clusters", []):
            used.add(c.get("primary_keyword", "").lower().strip())
            for k in c.get("keywords", []):
                used.add((k.get("term") if isinstance(k, dict) else k).lower().strip())
    used.discard("")
    return used


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--corpus-dir", required=True)
    ap.add_argument("--plans", nargs="*", default=[],
                    help="Existing plan files whose keywords count as already covered")
    a = ap.parse_args()

    corpus_dir = os.path.join(ROOT, a.corpus_dir)
    themes = load_themes(corpus_dir)
    used = used_terms(a.plans)

    out_terms, term_theme, dropped = [], {}, []
    seen = set()
    for theme, terms in themes.items():
        for t in terms:
            t = re.sub(r"\s+", " ", t.lower().strip())
            if not t or t in seen:
                continue
            seen.add(t)
            if t in used:
                dropped.append((theme, t))
                continue
            out_terms.append(t)
            term_theme[t] = theme

    with open(os.path.join(corpus_dir, "harvest.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(out_terms) + "\n")
    with open(os.path.join(corpus_dir, "themes.json"), "w", encoding="utf-8") as f:
        json.dump({"term_theme": term_theme,
                   "theme_counts": {k: sum(1 for v in term_theme.values() if v == k)
                                    for k in themes}},
                  f, indent=2)

    print(f"{len(out_terms)} terms -> {corpus_dir}/harvest.txt")
    print(f"{len(dropped)} dropped as already published or queued")
    for theme, t in dropped[:20]:
        print(f"   - [{theme}] {t}")
    if len(dropped) > 20:
        print(f"   ... and {len(dropped) - 20} more")


if __name__ == "__main__":
    main()
