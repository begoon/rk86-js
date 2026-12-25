"""Shared helpers: loading catalog files and Altair tapes, code matching."""
import os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
FILES = os.path.join(ROOT, "static", "files")

BASICS = """BASIC80.RKR BASIC_RK.RKR BS_SVVI.RKR BASICSERVICE.RKR BASICSER.RKR
BASMIC.RKR BASICPSF.RK BS_PSF.RKR BS_M_OLD.RKR BASIC_BF.RK BASIC_OK.PKI
BASICPC.RKR BAS_MICR.PKI MICR_PRT.PKI""".split()
OTHERS = ["PASCAL.PKI", "C.PKI", "EDMASM.PKI", "FORTH.PKI"]


def load(name):
    """Program bytes; every file used here loads at 0000 (FORTH at 0100)."""
    with open(os.path.join(FILES, name), "rb") as f:
        data = f.read()
    if data[0] == 0xE6:
        data = data[1:]
    start, end = data[0] << 8 | data[1], data[2] << 8 | data[3]
    return data[4 : 4 + end - start + 1]


def load_tape(path):
    """MITS paper tape: records 3C, length, address (lo, hi), data, checksum."""
    with open(path, "rb") as f:
        tape = f.read()
    memory, top, i = bytearray(65536), 0, 0
    while i < len(tape) - 4:
        if tape[i] == 0x3C and tape[i + 1]:
            length, lo, hi = tape[i + 1], tape[i + 2], tape[i + 3]
            body = tape[i + 4 : i + 4 + length]
            tail = i + 4 + length
            if tail < len(tape) and (sum(body) + lo + hi) & 255 == tape[tail]:
                address = lo | hi << 8
                memory[address : address + length] = body
                top = max(top, address + length)
                i = tail + 1
                continue
        i += 1
    return bytes(memory[:top])


def _length(op):
    if op in (0x01, 0x11, 0x21, 0x31, 0x22, 0x2A, 0x32, 0x3A, 0xC3, 0xCD):
        return 3
    if op & 0xC7 in (0xC2, 0xC4):
        return 3
    if op & 0xC7 in (0x06, 0xC6) or op in (0xD3, 0xDB):
        return 2
    return 1


LENGTH = [_length(op) for op in range(256)]


def sequences(data, count=8):
    """From every offset: `count` instructions, 16-bit operands dropped."""
    out = {}
    for start in range(len(data)):
        p, key = start, []
        for _ in range(count):
            if p >= len(data):
                break
            op = data[p]
            key.append(op)
            if LENGTH[op] == 2 and p + 1 < len(data):
                key.append(data[p + 1])
            p += LENGTH[op]
        else:
            if len(set(key)) > 4:  # skip runs of zeros and the like
                out.setdefault(bytes(key), []).append((start, min(p, len(data))))
    return out


def shared(data, reference):
    """Mask of the bytes of data inside sequences also found in reference."""
    known, mask = sequences(reference), bytearray(len(data))
    for key, places in sequences(data).items():
        if key in known:
            for start, end in places:
                mask[start:end] = b"\1" * (end - start)
    return mask


def keywords(data, address):
    """Keyword table with bit 7 set on the last letter of each word."""
    words, word = [], ""
    while data[address]:
        word += chr(data[address] & 127)
        if data[address] & 128:
            words.append(word)
            word = ""
        address += 1
    return words


def keyword_table(name):
    return 0x1E07 if name in ("BAS_MICR.PKI", "MICR_PRT.PKI") else 0x88
