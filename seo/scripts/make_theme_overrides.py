#!/usr/bin/env python3
"""Turn the theme map into per-cluster scoring overrides.

The generic scorer has two blind spots on this site, both of which cost real
money if left alone:

1. Winnability. With no SERP entry the scorer falls back to specificity, so a
   seven word question scores 6 whether the SERP is three agency blogs or the
   Clutch directory. The SERP shape is a property of the theme far more than of
   the individual phrasing: every "my ads are spending and nothing is happening"
   query returns small agency blogs, and every "<role> consultant" query returns
   marketplaces. So winnability is set per theme from the SERPs actually read
   for that theme, and the reason records that it is a theme level read rather
   than a check of that exact term. Terms in serp.json were checked directly and
   are recorded as such by the scorer.

2. Value and fit. This site sells one consultant's time, and its growth engine
   is editorial rather than a service page funnel, so informational intent is
   worth more here than the default model assumes and anything the consultant
   cannot personally deliver is worth less.

Usage:
  python3 make_theme_overrides.py --clusters seo/us/work/clusters.json \
      --themes seo/us/corpus/themes.json --profile seo/us/corpus/profile.json \
      --out seo/us/work/overrides.json
"""
import argparse
import json


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--clusters", required=True)
    ap.add_argument("--themes", required=True)
    ap.add_argument("--profile", required=True,
                    help="theme -> {winnability, fit, serp_gap, note}")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()

    clusters = json.load(open(a.clusters, encoding="utf-8"))["clusters"]
    term_theme = json.load(open(a.themes, encoding="utf-8"))["term_theme"]
    profile = json.load(open(a.profile, encoding="utf-8"))
    themes = profile["themes"]
    overrides_by_term = profile.get("cluster_overrides", {})

    VALUE_BY_INTENT = {"transactional": 8, "informational_bofu": 8,
                       "commercial": 7, "informational": 7, "navigational": 4}

    out, unthemed, counts = {}, [], {}
    for c in clusters:
        # A cluster's theme is the theme of its primary keyword; where the
        # primary is a seed with no theme, take the most common theme among the
        # terms that merged into it.
        theme = term_theme.get(c["primary_keyword"])
        if theme is None:
            votes = {}
            for k in c["keywords"]:
                t = term_theme.get(k["term"])
                if t:
                    votes[t] = votes.get(t, 0) + 1
            theme = max(votes, key=votes.get) if votes else None
        if theme is None:
            unthemed.append(c["primary_keyword"])
            continue
        spec = themes[theme]
        counts[theme] = counts.get(theme, 0) + 1
        ov = {
            "value": VALUE_BY_INTENT.get(c.get("intent"), 6),
            "fit": spec["fit"],
            "winnability": spec["winnability"],
            "reason": spec["reason"],
        }
        ov.update(overrides_by_term.get(c["primary_keyword"], {}))
        out[c["id"]] = ov

    json.dump(out, open(a.out, "w", encoding="utf-8"), indent=2)
    print(f"{len(out)} overrides -> {a.out}")
    for t in sorted(counts, key=lambda x: -counts[x]):
        print(f"  {t:<26} {counts[t]:>4}  win={themes[t]['winnability']} fit={themes[t]['fit']}")
    if unthemed:
        print(f"  {len(unthemed)} clusters with no theme (scored on defaults): "
              + ", ".join(unthemed[:8]))


if __name__ == "__main__":
    main()
