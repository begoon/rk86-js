"""Собирает тему для nedopc.org и zx-pk.ru из programs.txt и проверяет полноту."""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).parent
ROOT = HERE.parent.parent
OUT = HERE / "out"
SITE = "https://rk86.ru"
TITLE = "Энциклопедия системного софта для РК"
KINDS = {"run": "/?run=%s", "load": "/?load=%s", "mon": "/?monitor=%s", "okn": "/?monitor=mon_okoshki.bin&run=%s", "cat": "/catalog#%s"}

sections, errors = [], []
for line in (HERE / "programs.txt").read_text().splitlines():
    if not line or line.startswith("#"): continue
    if line.startswith("== "): sections.append(dict(name=line[3:], intro="", items=[]))
    elif line.startswith("> "): sections[-1]["intro"] = line[2:]
    elif line.startswith("* "):
        f = [x.strip() for x in line[2:].split(" | ")] if line.count(" | ") == 3 else [x.strip() for x in line[2:].split("|")]
        if len(f) != 4: errors.append(f"поля: {line}"); continue
        files = []
        for item in re.split(r", (?=(?:\w+:)?[\w-]+\.(?:\w+)(?:=|,|$))", f[3]) if f[3] else []:
            file, _, label = item.partition("=")
            kind, _, name = file.rpartition(":")
            if name in ("mon32.bin", "mon32-color.bin"): kind = "mon"
            files.append((kind or "run", name, label))
        sections[-1]["items"].append(dict(name=f[0], author=f[1], year=f[2], files=files, text="", articles=[]))
    elif line.startswith("@ "): sections[-1]["items"][-1]["articles"].append([x.strip() for x in line[2:].split(" | ")])
    else: sections[-1]["items"][-1]["text"] = line
for s in sections: s["items"].sort(key=lambda p: p["year"] or "9999")

used = [f[1] for s in sections for p in s["items"] for f in p["files"]]
catalog = json.loads((ROOT / "static/catalog.json").read_text())
entries = {e["name"]: e for e in (catalog if isinstance(catalog, list) else catalog.values())}
known = {n for n, e in entries.items() if e["category"] != "Игры"}
errors += [f"нет в посте: {n}" for n in sorted(known - set(used))]
errors += [f"нет в каталоге: {n}" for n in sorted(set(used) - known)]
errors += [f"повтор: {n}" for n in sorted(set(used)) if used.count(n) > 1]
errors += [f"нет описания: {p['name']}" for s in sections for p in s["items"] if not p["text"]]

T = {
  "nedopc": dict(h=lambda s: f"[size=150][b]{s}[/b][/size]", b=lambda s: f"[b]{s}[/b]", a=lambda u, s: f"[url={u}]{s}[/url]"),
  "zxpk": dict(h=lambda s: f"[SIZE=4][B]{s}[/B][/SIZE]", b=lambda s: f"[B]{s}[/B]", a=lambda u, s: f'[URL="{u}"]{s}[/URL]'),
  "html": dict(h=lambda s: f"<h2>{s}</h2>", b=lambda s: f"<b>{s}</b>", a=lambda u, s: f'<a href="{u}">{s}</a>'),
}
def rich(t, s): return re.sub(r"\[\[([^|\]]+)\|([^\]]+)\]\]", lambda m: t["a"](m[1], m[2]), s)
VERBS = {"run": "Запустить", "okn": "Запустить", "mon": "Запустить", "load": "Загрузить", "cat": "В каталоге"}
def entry(t, p):
    about = ", ".join(x for x in (p["author"], p["year"]) if x)
    lines = [t["b"](p["name"]) + (f" ({about})" if about else ""), rich(t, p["text"])]
    groups = {}
    for kind, name, label in p["files"]:
        groups.setdefault(VERBS[kind], []).append(t["a"](SITE + KINDS[kind] % name, name) + (f" ({label})" if label else ""))
    if p["articles"]:
        lines.append("Статья: " + "; ".join(t["a"](f"https://articles.rk86.ru/a/{slug}/", f"«{name}»" if "«" not in name else name) + f", «Радио» № {issue}" for slug, name, issue in p["articles"]))
    return "\n".join(lines + [f"{verb}: " + " · ".join(links) for verb, links in groups.items()])

def post(t):
    intro = [f"""Продолжение {t['a']('http://www.nedopc.org/forum/viewtopic.php?t=25291' if t is not T['zxpk'] else 'https://zx-pk.ru/threads/36940-entsiklopediya-igr-dlya-rk.html', 'энциклопедии игр')}. Здесь всё остальное, что есть в {t['a'](SITE + '/catalog', 'каталоге эмулятора rk86.ru')}: {len(used)} файла. Сначала языки программирования, затем редакторы памяти и отладчики, дальше всё прочее. Внутри разделов программы идут по годам, а совсем новые собраны в самом конце.""",
      "Название файла — ссылка: она сразу запускает программу в браузере. Некоторые программы сами по себе не работают, им нужен загруженный раньше Бейсик или лента. Для них дана ссылка на страницу каталога, где написано, что делать.",
      "Год и автор указаны там, где они известны из самой программы или из журнала «Радио». Если о программе была статья, рядом есть ссылка на неё."]
    out = intro[:]
    for s in sections:
        out.append(t["h"](s["name"]))
        if s["intro"]: out.append(rich(t, s["intro"]))
        out += [entry(t, p) for p in s["items"]]
    out += [
      t["h"]("Нужна помощь"),
      "Не хватает урока 1 по Бейсику и дисков 4 и 5 для RAMDOS. Неизвестны авторы REDASSM, «Виртуоза», HED и трёх программаторов ПЗУ. Если вы что-то о них знаете или у вас сохранились другие программы для РК, напишите здесь: добавим в каталог."]
    return out

OUT.mkdir(exist_ok=True)
for forum in ("nedopc", "zxpk"):
    text = "\n\n".join(post(T[forum])) + "\n"
    (OUT / f"{forum}.bbcode").write_text(text); print(f"{forum}: {len(text)} знаков")
html = "".join(x if x.startswith("<h2") else "<p>" + x.replace("&run=", "&amp;run=").replace("\n", "<br>") + "</p>" for x in post(T["html"]))
(OUT / "preview.html").write_text(f'<!doctype html><html lang="ru"><meta charset="utf-8"><title>{TITLE}</title><style>body{{max-width:760px;margin:2em auto;padding:0 1em;font:16px/1.5 sans-serif}}</style><h1>{TITLE}</h1>{html}</html>')
print(f"ссылок на статьи {sum(len(p["articles"]) for s in sections for p in s["items"])}, записей {sum(len(s['items']) for s in sections)}, файлов {len(used)}, в каталоге {len(known)}")
print("\n".join(errors) or "ошибок нет"); sys.exit(bool(errors))
