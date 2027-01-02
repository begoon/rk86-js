"""Собирает посты темы для nedopc.org и zx-pk.ru из games.txt и проверяет полноту."""
import json, re, sys
from collections import defaultdict
from html import escape
from pathlib import Path
HERE = Path(__file__).parent
ROOT = HERE.parent.parent
OUT = HERE / "out"
SITE = "https://rk86.ru"
WIDTH = 400
TITLE = "Энциклопедия игр для РК"

sections, errors = [], []
for line in (HERE / "games.txt").read_text().splitlines():
    if not line or (line.startswith("#")): continue
    if line.startswith("== "):
        post, name = line[3:].split(" | "); sections.append((int(post), name, []))
    elif line.startswith("* "):
        f = [x.strip() for x in line[2:].split("|")]
        if len(f) != 6: errors.append(f"поля: {line}"); continue
        files = []
        for item in re.split(r", (?=!?[\w-]+\.\w+)", f[5]):
            file, _, label = item.partition("=")
            files.append((file.lstrip("!"), label, file.startswith("!")))
        sections[-1][2].append(dict(name=f[0], author=f[1], year=f[2], stars=int(f[3]), shot=f[4], files=files, text=""))
    else: sections[-1][2][-1]["text"] = line

is_demo = lambda section: section[1].endswith("демо")
games = [g for s in sections if not is_demo(s) for g in s[2]]
demos = [g for s in sections if is_demo(s) for g in s[2]]
image = lambda g: f"{g['files'][0][0]}/{g['files'][0][0]}-{g['shot']}.png"
catalog = json.loads((ROOT / "static/catalog.json").read_text())
entries = catalog if isinstance(catalog, list) else list(catalog.values())
known = {e.get("name") or e.get("file") for e in entries if e.get("category") == "Игры"}
used = [f[0] for g in games for f in g["files"]]
known_demos = {e.get("name") or e.get("file") for e in entries if e.get("category") == "Демо"}
errors += [f"нет среди демо каталога: {f[0]}" for g in demos for f in g["files"] if f[0] not in known_demos]
errors += [f"нет в посте: {n}" for n in sorted(known - set(used))]
errors += [f"нет среди игр каталога: {n}" for n in sorted(set(used) - known)]
errors += [f"повтор: {n}" for n in set(used) if used.count(n) > 1]
errors += [f"нет файла: {n}" for n in used + [f[0] for g in demos for f in g["files"]] if not (ROOT / "docs/files" / n).exists()]
errors += [f"нет снимка: {image(g)}" for g in games + demos if not (ROOT / "docs/catalog" / image(g)).exists()]
for post, name, items in sections:
    if post == 6: continue  # новая волна и демо — в порядке файла
    items.sort(key=lambda g: int(g["year"] or 9999))  # без года — в конец

T = {
  "nedopc": dict(h=lambda s: f"[size=150][b]{s}[/b][/size]", b=lambda s: f"[b]{s}[/b]",
    a=lambda u, s: f"[url={u}]{s}[/url]", img=lambda u: f"[imgw={WIDTH}]{u}[/imgw]"),
  "zxpk": dict(h=lambda s: f"[SIZE=4][B]{s}[/B][/SIZE]", b=lambda s: f"[B]{s}[/B]",
    a=lambda u, s: f'[URL="{u}"]{s}[/URL]', img=lambda u: f'[URL="{u}"][resize={WIDTH}][IMG]{u}[/IMG][/resize][/URL]'),
  "html": dict(h=lambda s: f"<h2>{s}</h2>", b=lambda s: f"<b>{s}</b>",
    a=lambda u, s: f'<a href="{u}">{s}</a>', img=lambda u: f'<img loading="lazy" width="{WIDTH}" src="{u}">'),
}
def link(t, f):
    file, label, load = f
    return t["a"](f"{SITE}/?{'load' if load else 'run'}={file}", file) + (f" ({label})" if label else "")
def entry(t, g):
    about = ", ".join(x for x in (g["author"], g["year"]) if x)
    head = t["b"](g["name"]) + (f" ({about})" if about else "") + (" " + "★" * g["stars"] if g["stars"] else "")
    verb = "Загрузить" if g["files"][0][2] else "Запустить"
    return "\n".join([head, g["text"], f"{verb}: " + " · ".join(link(t, f) for f in g["files"]), t["img"](f"{SITE}/catalog/{image(g)}")])
def body(t, post): return [x for p, n, items in sections if p == post for x in [t["h"](n)] + [entry(t, g) for g in items]]

def plural(n, one, few, many):
    if n % 10 == 1 and n % 100 != 11: return one
    return few if n % 10 in (2, 3, 4) and n % 100 not in (12, 13, 14) else many

def posts(t):
    intro = f"""Здесь собраны все игры для Радио-86РК, которые сейчас есть в {t['a'](SITE + '/catalog', 'каталоге эмулятора rk86.ru')}: {len(used)} {plural(len(used), "файл", "файла", "файлов")}, от змеек 1986 года до игр, написанных в 2027 году. Подробные описания, управление и остальные снимки есть в каталоге, а тут краткий обзор: что вообще существует, кто и когда это сделал и с чего начать.

Название файла под каждой игрой — ссылка: она сразу запускает игру в браузере. Если у игры несколько версий, даны ссылки на все.

Звёзды показывают не то, насколько трудно выиграть, а насколько игра развита: ★ простая, ★★ с уровнями, настройками или хорошей графикой, ★★★ большая или технически сложная. Оценка субъективная, можно спорить.

Годы и авторы взяты из самих программ и из каталога. Где их нет, там они неизвестны.

Начинаем с классики, по жанрам и от старых игр к новым: лабиринты и платформы; стрелялки и полёты; змейки, тетрисы и Xonix; спорт, настольные и прочие; сборники и хронология. Игры, написанные после 2000 года, — в самом конце, а после них несколько демо."""
    years = defaultdict(list)
    for g in games:
        if g["year"]: years[g["year"]].append(g["name"])
    chrono = "\n".join(f"{t['b'](y)}: " + ", ".join(dict.fromkeys(years[y])) for y in sorted(years))
    undated = sum(not g["year"] for g in games)
    ask = f"""У {undated} {plural(undated, "записи", "записей", "записей")} из {len(games)} год неизвестен, у многих нет и автора. Если вы помните, откуда взялась игра, кто её написал или когда она к вам попала, напишите здесь. Особенно интересны Strangers, Space, Звёздный тир, Сириус и Охота на скалоеда.

И, конечно, если у вас есть игра для РК, которой нет в списке, присылайте файл: добавим в каталог."""
    result = [[intro] + body(t, 1)] + [body(t, n) for n in (2, 3, 4)]
    return result + [body(t, 5) + [t["h"]("Хронология"), "Только игры с известным годом.", chrono, t["h"]("Нужна помощь"), ask], body(t, 6)]

OUT.mkdir(exist_ok=True)
for forum in ("nedopc", "zxpk"):
    for i, p in enumerate(posts(T[forum]), 1):
        text = "\n\n".join(p) + "\n"
        (OUT / f"{forum}-{i}.bbcode").write_text(text)
        print(f"{forum}-{i}: {len(text)} знаков, {text.lower().count('.png[/im')} снимков")
html = "".join(f"<section><p><i>Пост {i}</i></p>" + "".join(x if x.startswith("<h2") else "<p>" + x.replace("\n", "<br>") + "</p>" for x in p) + "</section><hr>" for i, p in enumerate(posts(T["html"]), 1))
(OUT / "preview.html").write_text(f'<!doctype html><html lang="ru"><meta charset="utf-8"><title>{TITLE}</title><style>body{{max-width:760px;margin:2em auto;padding:0 1em;font:16px/1.5 sans-serif}}img{{margin-top:.4em}}</style><h1>{TITLE}</h1>{html}</html>')
print(f"записей {len(games)}, файлов {len(used)}, игр в каталоге {len(known)}")
print("\n".join(errors) or "ошибок нет"); sys.exit(bool(errors))
