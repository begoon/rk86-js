"""Shared code with Altair 8K BASIC: python3 compare.py 8k32.tap 8k40.tap"""
import re
import sys

from lib import BASICS, OTHERS, load, load_tape, shared

v32, v40 = load_tape(sys.argv[1]), load_tape(sys.argv[2])


def percent(mask):
    return 100 * sum(mask) / len(mask)


print("file              8K 3.2  8K 4.0  LXI H,n/DAD SP")
for name in BASICS + OTHERS:
    data = load(name)
    frames = len(re.findall(rb"\x21.\x00\x39", data, re.S))
    print(f"{name:17}{percent(shared(data, v32)):6.1f}%{percent(shared(data, v40)):7.1f}%{frames:8}")

basic80 = load("BASIC80.RKR")
for label, reference in (("3.2", v32), ("4.0", v40)):
    core = shared(basic80, reference)[0x279:0x1722]
    print(f"BASIC80 core 0279-1721 found in {label}: {percent(core):.1f}%")
print(f"8K 3.2 found in BASIC80: {percent(shared(v32, basic80)):.1f}%")

micron = load("BAS_MICR.PKI")
old = [a | b for a, b in zip(shared(micron, basic80), shared(micron, v32))]
print(f"BAS_MICR bytes in neither BASIC80 nor 8K 3.2: {len(old) - sum(old)} of {len(old)}")

print("\nstatement  8K 3.2  BASIC80   (dispatch table at 0170, by token)")
for i in range(29):
    word = [d[0x170 + 2 * i] | d[0x171 + 2 * i] << 8 for d in (v32, basic80)]
    print(f"{0x80 + i:02X}         {word[0]:04X}    {word[1]:04X}")
