"""Keyword matrix of all BASICs: python3 keywords.py 8k32.tap"""
import sys

from lib import BASICS, keyword_table, keywords, load, load_tape

tables = {"Altair 8K 3.2": keywords(load_tape(sys.argv[1]), 0x88)}
for name in BASICS:
    tables[name] = keywords(load(name), keyword_table(name))

groups = {}
for name, words in tables.items():
    groups.setdefault(tuple(words), []).append(name)
for i, (words, names) in enumerate(groups.items(), 1):
    print(f"{i}: {len(words)} words: {' '.join(names)}")

every = list(dict.fromkeys(w for words in groups for w in words))
common = [w for w in every if all(w in words for words in groups)]
print(f"\nin all ({len(common)}): {' '.join(common)}\n")
for word in every:
    if word not in common:
        print(f"{word:10}", " ".join("+" if word in words else "." for words in groups))
