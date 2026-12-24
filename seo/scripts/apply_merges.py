#!/usr/bin/env python3
"""Apply the hand authored cluster merges to a clustering run.

cluster_keywords.py merges on lexical overlap, which is the only thing a script
can do honestly. It cannot know that "lots of clicks no calls" and "google ads
spending but no leads" are the same article, or that "machine shop lead
generation" and "moving company lead generation" are not. So the run is done at
a high merge threshold, where almost nothing auto-merges, and the real merging
happens here where it can be read and argued with.

merges.json is a list of lists. The first term in each list becomes the
cluster's primary keyword; the rest join it as secondary terms. Terms that do
not appear in the clustering run are reported, not silently dropped — a typo in
the merge map would otherwise quietly cost a page.

Usage:
  python3 apply_merges.py --clusters seo/us/work/clusters.json \
      --merges seo/us/corpus/merges.json --out seo/us/work/clusters.json
"""
import argparse
import json


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--clusters", required=True)
    ap.add_argument("--merges", required=True)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()

    data = json.load(open(a.clusters, encoding="utf-8"))
    groups = json.load(open(a.merges, encoding="utf-8"))

    by_term = {}
    for c in data["clusters"]:
        for k in c["keywords"]:
            by_term.setdefault(k["term"], c)

    missing, merged_in, applied = [], set(), 0
    for group in groups:
        primary = group[0]
        target = by_term.get(primary)
        if target is None:
            missing.append(primary)
            continue
        for term in group[1:]:
            src = by_term.get(term)
            if src is None:
                missing.append(term)
                continue
            if src is target:
                continue
            kws = [k for k in src["keywords"] if k["term"] == term]
            src["keywords"] = [k for k in src["keywords"] if k["term"] != term]
            target["keywords"] += kws
            by_term[term] = target
            merged_in.add(id(src))
            applied += 1
        # The merge map states the primary explicitly; respect it over the
        # script's "plainest phrasing" heuristic.
        target["primary_keyword"] = primary
        target["name"] = primary.title()
        prim = [k for k in target["keywords"] if k["term"] == primary]
        rest = [k for k in target["keywords"] if k["term"] != primary]
        target["keywords"] = prim + rest
        target["intent"] = prim[0]["intent"] if prim else target.get("intent")

    data["clusters"] = [c for c in data["clusters"] if c["keywords"]]
    for i, c in enumerate(data["clusters"], 1):
        c["id"] = f"c-{i:03d}"
    data.setdefault("meta", {})["clusters_out"] = len(data["clusters"])
    data["meta"]["hand_merges_applied"] = applied

    json.dump(data, open(a.out, "w", encoding="utf-8"), indent=2)
    print(f"{applied} terms merged by hand -> {len(data['clusters'])} clusters")
    multi = sum(1 for c in data["clusters"] if len(c["keywords"]) > 1)
    print(f"  {multi} multi-keyword clusters, "
          f"{len(data['clusters']) - multi} single-keyword")
    if missing:
        print(f"  {len(missing)} terms in the merge map were not in the corpus:")
        for m in missing:
            print(f"     ! {m}")


if __name__ == "__main__":
    main()
