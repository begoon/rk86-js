#!/usr/bin/env bun
// @bun
// node_modules/asm8080/dist/asm8.js
class AsmError extends Error {
  line;
  column;
  source;
  file;
  constructor(message, line, source, column = 1, file) {
    super(message);
    this.name = "AsmError";
    this.line = line;
    this.source = source;
    this.column = column;
    this.file = file;
  }
}
function firstNonSpaceCol(s) {
  const m = s.match(/\S/);
  return m ? (m.index ?? 0) + 1 : 1;
}
var REG8 = {
  B: 0,
  C: 1,
  D: 2,
  E: 3,
  H: 4,
  L: 5,
  M: 6,
  A: 7
};
var REG_PAIR = {
  B: 0,
  D: 1,
  H: 2,
  SP: 3
};
var REG_PAIR_PUSH = {
  B: 0,
  D: 1,
  H: 2,
  PSW: 3
};
var IMPLIED = {
  NOP: 0,
  HLT: 118,
  RET: 201,
  XCHG: 235,
  EI: 251,
  DI: 243,
  CMA: 47,
  STC: 55,
  CMC: 63,
  DAA: 39,
  RLC: 7,
  RRC: 15,
  RAL: 23,
  RAR: 31,
  PCHL: 233,
  SPHL: 249,
  XTHL: 227,
  RNZ: 192,
  RZ: 200,
  RNC: 208,
  RC: 216,
  RPO: 224,
  RPE: 232,
  RP: 240,
  RM: 248
};
var ALU_REG = {
  ADD: 128,
  ADC: 136,
  SUB: 144,
  SBB: 152,
  ANA: 160,
  XRA: 168,
  ORA: 176,
  CMP: 184
};
var ALU_IMM = {
  ADI: 198,
  ACI: 206,
  SUI: 214,
  SBI: 222,
  ANI: 230,
  XRI: 238,
  ORI: 246,
  CPI: 254
};
var ADDR16 = {
  JMP: 195,
  JNZ: 194,
  JZ: 202,
  JNC: 210,
  JC: 218,
  JPO: 226,
  JPE: 234,
  JP: 242,
  JM: 250,
  CALL: 205,
  CNZ: 196,
  CZ: 204,
  CNC: 212,
  CC: 220,
  CPO: 228,
  CPE: 236,
  CP: 244,
  CM: 252,
  LDA: 58,
  STA: 50,
  LHLD: 42,
  SHLD: 34
};
var ALL_MNEMONICS = new Set([
  ...Object.keys(IMPLIED),
  ...Object.keys(ALU_REG),
  ...Object.keys(ALU_IMM),
  ...Object.keys(ADDR16),
  "MOV",
  "MVI",
  "INR",
  "DCR",
  "LXI",
  "DAD",
  "INX",
  "DCX",
  "PUSH",
  "POP",
  "LDAX",
  "STAX",
  "IN",
  "OUT",
  "RST",
  "DB",
  "DW",
  "DS",
  "ALIGN",
  "ORG",
  "SECTION",
  "END",
  "EQU"
]);
var INVERT_JUMP = {
  Z: "JNZ",
  NZ: "JZ",
  C: "JNC",
  NC: "JC",
  PO: "JPE",
  PE: "JPO",
  P: "JM",
  M: "JP",
  "==": "JNZ",
  "<>": "JZ"
};
var VALID_PROC_REGS = new Set(["PSW", "B", "D", "H"]);
function popsAndRet(regs, orig, file) {
  const out = [];
  for (let k = regs.length - 1;k >= 0; k--) {
    out.push({ text: `	POP ${regs[k]}`, orig, file });
  }
  out.push({ text: `	RET`, orig, file });
  return out;
}
function preprocess(source, opts) {
  const ctx = {
    counter: { n: 0 },
    procCounter: { n: 0 },
    includeStack: opts?.file ? [opts.file] : [],
    macros: new Map,
    readInclude: opts?.readInclude
  };
  return preprocessImpl(source, opts?.file, ctx);
}
function skipQuoted(s, i) {
  const quote = s[i];
  let j = i + 1;
  while (j < s.length && s[j] !== quote)
    j += s[j] === "\\" ? 2 : 1;
  return Math.min(j + 1, s.length);
}
var MAX_EXPANSION_LENGTH = 65536;
function replaceWords(s, replace) {
  let out = "";
  let i = 0;
  while (i < s.length) {
    let end = i + 1;
    if (s[i] === '"' || s[i] === "'") {
      end = skipQuoted(s, i);
    } else if (/\w/.test(s[i])) {
      while (end < s.length && /\w/.test(s[end]))
        end++;
      const prefixed = i > 0 && (s[i - 1] === "@" || s[i - 1] === ".");
      if (!prefixed && !/[0-9]/.test(s[i])) {
        const r = replace(s.slice(i, end), end);
        if (r) {
          out += r.text;
          if (out.length > MAX_EXPANSION_LENGTH) {
            throw new Error("macro expansion is too long");
          }
          i = r.end;
          continue;
        }
      }
    }
    out += s.slice(i, end);
    i = end;
  }
  return out;
}
function macroArgs(s, open, name) {
  const args = [];
  let depth = 0;
  let start = open + 1;
  let i = open;
  while (i < s.length) {
    const c = s[i];
    if (c === '"' || c === "'") {
      i = skipQuoted(s, i);
      continue;
    }
    if (c === "(")
      depth++;
    if (c === ")")
      depth--;
    if (depth === 0 || depth === 1 && c === ",") {
      args.push(s.slice(start, i).trim());
      start = i + 1;
    }
    i++;
    if (depth === 0)
      return { args, end: i };
  }
  throw new Error(`missing ")" in call of macro ${name}`);
}
function expandMacros(s, macros, active = []) {
  return replaceWords(s, (name, end) => {
    const macro = macros.get(name);
    if (!macro || active.includes(name))
      return;
    let body = macro.body;
    const params = macro.params;
    if (params) {
      let open = end;
      while (open < s.length && /\s/.test(s[open]))
        open++;
      if (s[open] !== "(")
        return;
      const call = macroArgs(s, open, name);
      end = call.end;
      const args = params.length === 0 && call.args.length === 1 && call.args[0] === "" ? [] : call.args;
      if (args.length !== params.length) {
        throw new Error(`macro ${name} expects ${params.length} argument(s), got ${args.length}`);
      }
      const expanded = args.map((a) => expandMacros(a, macros, active));
      body = replaceWords(body, (word, wordEnd) => {
        const k = params.indexOf(word);
        return k < 0 ? undefined : { text: expanded[k], end: wordEnd };
      });
    }
    return { text: expandMacros(body, macros, [...active, name]), end };
  });
}
function dropEmptyStatements(s) {
  const parts = [];
  let start = 0;
  let i = 0;
  while (i < s.length) {
    if (s[i] === '"' || s[i] === "'") {
      i = skipQuoted(s, i);
      continue;
    }
    if (s[i] === "\\" && /\s/.test(s[i - 1] ?? " ") && /\s/.test(s[i + 1] ?? " ")) {
      parts.push(s.slice(start, i));
      start = i + 1;
    }
    i++;
  }
  parts.push(s.slice(start));
  const kept = parts.filter((p) => p.trim());
  return kept.length === parts.length ? s : kept.map((p) => p.trim()).join(" \\ ");
}
function defineMacro(text, macros) {
  const m = text.match(/^([A-Za-z_]\w*)(?:\(([^)]*)\)(.*)|\s+(.*))?$/);
  if (!m)
    throw new Error("invalid #define, expected NAME or NAME(args)");
  const name = m[1];
  const body = (m[3] ?? m[4] ?? "").trim();
  if (/(^|\s)\\$/.test(body)) {
    throw new Error("#define must fit on one line");
  }
  let params;
  if (m[2] !== undefined) {
    params = m[2].trim() ? m[2].split(",").map((p) => p.trim()) : [];
    for (const p of params) {
      if (!/^[A-Za-z_]\w*$/.test(p)) {
        throw new Error(`invalid parameter of macro ${name}: "${p}"`);
      }
    }
    if (new Set(params).size !== params.length) {
      throw new Error(`duplicate parameter of macro ${name}`);
    }
  }
  const old = macros.get(name);
  if (old && (old.body !== body || old.params?.join() !== params?.join())) {
    throw new Error(`macro ${name} is already defined (use #undef first)`);
  }
  macros.set(name, { params, body });
}
function macroDirective(bare, orig, line, stack, macros) {
  const m = bare.match(/^#\s*(define|undef|ifdef|ifndef|else|endif|if|elif)\b\s*(.*)$/i);
  if (!m)
    return false;
  const directive = m[1].toLowerCase();
  const rest = m[2];
  const top = stack[stack.length - 1];
  const active = top?.active ?? true;
  if (directive === "if" || directive === "elif") {
    throw new Error(`#${directive} is not supported, use #ifdef or #ifndef`);
  }
  if (directive === "else" || directive === "endif") {
    if (!top)
      throw new Error(`#${directive} without #ifdef`);
    if (rest)
      throw new Error(`unexpected text after #${directive}`);
    if (directive === "endif") {
      stack.pop();
    } else {
      if (top.sawElse)
        throw new Error("duplicate #else");
      top.sawElse = true;
      top.active = top.outer && !top.active;
    }
    return true;
  }
  if (directive === "define") {
    if (active)
      defineMacro(rest, macros);
    return true;
  }
  if (!/^[A-Za-z_]\w*$/.test(rest)) {
    throw new Error(`#${directive} requires a single name`);
  }
  if (directive === "undef") {
    if (active)
      macros.delete(rest);
    return true;
  }
  stack.push({
    outer: active,
    active: active && macros.has(rest) === (directive === "ifdef"),
    sawElse: false,
    line: orig,
    source: line
  });
  return true;
}
function preprocessImpl(source, file, ctx) {
  const lines = source.split(`
`);
  const out = [];
  const stack = [];
  const ifdefs = [];
  let proc = null;
  for (let i = 0;i < lines.length; i++) {
    const line = lines[i];
    const orig = i + 1;
    const code = stripComment(line).trim();
    let bare = code;
    try {
      const isDirective = macroDirective(code, orig, line, ifdefs, ctx.macros);
      if (isDirective || ifdefs[ifdefs.length - 1]?.active === false) {
        out.push({ text: "", orig, file, src: line });
        continue;
      }
      const expanded = expandMacros(code, ctx.macros);
      if (expanded !== code)
        bare = dropEmptyStatements(expanded).trim();
    } catch (e) {
      throw new AsmError(e.message, orig, line, firstNonSpaceCol(line), file);
    }
    const incMatch = bare.match(/^\.?include\s+(.+)$/i);
    if (incMatch) {
      const arg = incMatch[1].trim();
      const m1 = arg.match(/^"([^"]*)"$/);
      const m2 = arg.match(/^'([^']*)'$/);
      const m3 = arg.match(/^[^\s"']+$/);
      const path = m1?.[1] ?? m2?.[1] ?? m3?.[0];
      if (path === undefined) {
        throw new AsmError('invalid include filename, expected include "foo.inc" or include foo.inc', orig, line, firstNonSpaceCol(line), file);
      }
      if (!ctx.readInclude) {
        throw new AsmError("include is not supported in this environment", orig, line, firstNonSpaceCol(line), file);
      }
      let result;
      try {
        result = ctx.readInclude(path, file);
      } catch (e) {
        throw new AsmError(`cannot read include "${path}": ${e.message}`, orig, line, firstNonSpaceCol(line), file);
      }
      if (ctx.includeStack.includes(result.resolvedFile)) {
        const chain = [...ctx.includeStack, result.resolvedFile].join(" -> ");
        throw new AsmError(`circular include: ${chain}`, orig, line, firstNonSpaceCol(line), file);
      }
      ctx.includeStack.push(result.resolvedFile);
      const nested = preprocessImpl(result.source, result.resolvedFile, ctx);
      ctx.includeStack.pop();
      out.push(...nested);
      continue;
    }
    const ifMatch = bare.match(/^\.?if\s+(\S+)\s*$/i);
    if (ifMatch) {
      const cond = ifMatch[1].toUpperCase();
      const jmp = INVERT_JUMP[cond];
      if (!jmp) {
        throw new AsmError(`unknown .if condition: ${ifMatch[1]}`, orig, line, firstNonSpaceCol(line), file);
      }
      const id = ctx.counter.n++;
      stack.push({ id, sawElse: false, line: orig, source: line });
      out.push({ text: `	${jmp} @_if_${id}_else`, orig, file });
      continue;
    }
    if (/^\.?else\s*$/i.test(bare)) {
      const top = stack[stack.length - 1];
      if (!top) {
        throw new AsmError(".else without .if", orig, line, firstNonSpaceCol(line), file);
      }
      if (top.sawElse) {
        throw new AsmError("duplicate .else", orig, line, firstNonSpaceCol(line), file);
      }
      top.sawElse = true;
      out.push({ text: `	JMP @_if_${top.id}_exit`, orig, file });
      out.push({ text: `@_if_${top.id}_else:`, orig, file });
      continue;
    }
    if (/^\.?endif\s*$/i.test(bare)) {
      const top = stack.pop();
      if (!top) {
        throw new AsmError(".endif without .if", orig, line, firstNonSpaceCol(line), file);
      }
      const suffix = top.sawElse ? "exit" : "else";
      out.push({ text: `@_if_${top.id}_${suffix}:`, orig, file });
      continue;
    }
    const procMatch = bare.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);
    if (procMatch && !ALL_MNEMONICS.has(procMatch[1].toUpperCase())) {
      if (proc) {
        throw new AsmError("nested .proc not allowed", orig, line, firstNonSpaceCol(line), file);
      }
      const name = procMatch[1];
      const regsRaw = procMatch[2].trim();
      const regs = [];
      if (regsRaw) {
        for (const r of regsRaw.split(/[,\s]+/)) {
          if (!r)
            continue;
          const up = r.toUpperCase();
          if (!VALID_PROC_REGS.has(up)) {
            throw new AsmError(`invalid .proc register: ${r} (expected PSW, B, D, or H)`, orig, line, firstNonSpaceCol(line), file);
          }
          regs.push(up);
        }
      }
      const id = ctx.procCounter.n++;
      proc = {
        regs,
        line: orig,
        source: line,
        exitLabel: `__proc_${id}_exit`,
        returnUsed: false
      };
      out.push({ text: `${name}:`, orig, file });
      for (const r of regs) {
        out.push({ text: `	PUSH ${r}`, orig, file });
      }
      continue;
    }
    if (/^\.proc(\s|$)/i.test(bare) || /^proc\s+\S/i.test(bare)) {
      throw new AsmError(".proc requires a label", orig, line, firstNonSpaceCol(line), file);
    }
    if (/^\.?endp\s*$/i.test(bare)) {
      if (!proc) {
        throw new AsmError(".endp without .proc", orig, line, firstNonSpaceCol(line), file);
      }
      if (proc.returnUsed) {
        out.push({ text: `${proc.exitLabel}:`, orig, file });
      }
      out.push(...popsAndRet(proc.regs, orig, file));
      proc = null;
      continue;
    }
    if (/^\.?return\s*$/i.test(bare)) {
      if (!proc) {
        throw new AsmError(".return outside .proc", orig, line, firstNonSpaceCol(line), file);
      }
      if (proc.regs.length === 0) {
        out.push({ text: `	RET`, orig, file });
      } else {
        proc.returnUsed = true;
        out.push({ text: `	JMP ${proc.exitLabel}`, orig, file });
      }
      continue;
    }
    if (bare === code)
      out.push({ text: line, orig, file });
    else
      out.push({ text: bare, orig, file, src: line });
  }
  if (ifdefs.length) {
    const top = ifdefs[ifdefs.length - 1];
    throw new AsmError("#ifdef without #endif", top.line, top.source, firstNonSpaceCol(top.source), file);
  }
  if (stack.length) {
    const top = stack[stack.length - 1];
    throw new AsmError(".if without .endif", top.line, top.source, firstNonSpaceCol(top.source), file);
  }
  if (proc) {
    throw new AsmError(".proc without .endp", proc.line, proc.source, firstNonSpaceCol(proc.source), file);
  }
  return out;
}
var MAX_STATEMENTS_PER_LINE = 10;
function splitStatements(line, max = MAX_STATEMENTS_PER_LINE) {
  const src = stripComment(line);
  const out = [];
  let start = 0;
  let inQ = false;
  let qc = "";
  for (let i = 0;i + 2 < src.length; i++) {
    const c = src[i];
    if (inQ) {
      if (c === "\\" && i + 1 < src.length) {
        i++;
        continue;
      }
      if (c === qc)
        inQ = false;
      continue;
    }
    if (c === '"' || c === "'") {
      inQ = true;
      qc = c;
      continue;
    }
    if (c !== " " || src[i + 1] !== "/" && src[i + 1] !== "\\" || src[i + 2] !== " ")
      continue;
    let j = i + 3;
    while (j < src.length && src[j] === " ")
      j++;
    let tokStart = j;
    if (src[j] === ".")
      j++;
    let tokEnd = j;
    while (tokEnd < src.length && /\w/.test(src[tokEnd]))
      tokEnd++;
    if (tokEnd === j)
      continue;
    let tok = src.slice(tokStart, tokEnd).toUpperCase();
    if (tok.startsWith("."))
      tok = tok.slice(1);
    if (!ALL_MNEMONICS.has(tok))
      continue;
    out.push(src.slice(start, i));
    start = i + 2;
    i += 2;
  }
  out.push(src.slice(start));
  if (out.length > max) {
    throw new Error(`too many statements on one line (max ${max})`);
  }
  return out;
}
function instrSize(m) {
  if (m in IMPLIED)
    return 1;
  if (m in ALU_REG)
    return 1;
  if (m === "MOV" || m === "INR" || m === "DCR")
    return 1;
  if (m === "PUSH" || m === "POP")
    return 1;
  if (m === "DAD" || m === "INX" || m === "DCX")
    return 1;
  if (m === "LDAX" || m === "STAX")
    return 1;
  if (m === "RST")
    return 1;
  if (m === "MVI")
    return 2;
  if (m in ALU_IMM)
    return 2;
  if (m === "IN" || m === "OUT")
    return 2;
  if (m === "LXI")
    return 3;
  if (m in ADDR16)
    return 3;
  throw new Error(`unknown mnemonic: ${m}`);
}
var STRING_ESCAPES = {
  "\\": 92,
  '"': 34,
  "'": 39,
  n: 10,
  r: 13,
  t: 9,
  "0": 0
};
function decodeString(text) {
  const body = text.slice(1, -1);
  const out = [];
  for (let i = 0;i < body.length; i++) {
    const c = body[i];
    if (c === "\\") {
      if (i + 1 >= body.length)
        throw new Error("dangling '\\' in string");
      const nxt = body[i + 1];
      if (!(nxt in STRING_ESCAPES)) {
        throw new Error(`unknown escape sequence '\\${nxt}'`);
      }
      out.push(STRING_ESCAPES[nxt]);
      i++;
    } else {
      out.push(c.charCodeAt(0));
    }
  }
  return out;
}
function stripComment(line) {
  let inQ = false;
  let qc = "";
  for (let i = 0;i < line.length; i++) {
    const c = line[i];
    if (inQ) {
      if (c === "\\" && i + 1 < line.length) {
        i++;
        continue;
      }
      if (c === qc)
        inQ = false;
    } else if (c === '"' || c === "'") {
      inQ = true;
      qc = c;
    } else if (c === ";")
      return line.slice(0, i);
  }
  return line;
}
function splitOperands(s) {
  const r = [];
  let current = "";
  let inQ = false;
  let qc = "";
  for (let i = 0;i < s.length; i++) {
    const c = s[i];
    if (inQ) {
      current += c;
      if (c === "\\" && i + 1 < s.length) {
        current += s[i + 1];
        i++;
        continue;
      }
      if (c === qc)
        inQ = false;
    } else if (c === '"' || c === "'") {
      inQ = true;
      qc = c;
      current += c;
    } else if (c === ",") {
      r.push(current.trim());
      current = "";
    } else
      current += c;
  }
  if (current.trim())
    r.push(current.trim());
  return r;
}
var DIRECTIVES = new Set([
  "ORG",
  "SECTION",
  "END",
  "DB",
  "DW",
  "DS",
  "ALIGN",
  "EQU"
]);
function stripDirectiveDot(s) {
  if (s.startsWith(".") && DIRECTIVES.has(s.slice(1).toUpperCase())) {
    return s.slice(1);
  }
  return s;
}
var LABEL_RE = /^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;
function isMnemonic(tok) {
  return ALL_MNEMONICS.has(stripDirectiveDot(tok).toUpperCase());
}
function parseLine(line) {
  let s = stripComment(line).trim();
  if (!s)
    return { operands: [] };
  let label;
  const ci = s.indexOf(":");
  if (ci > 0 && LABEL_RE.test(s.slice(0, ci).trim())) {
    label = s.slice(0, ci).trim();
    s = s.slice(ci + 1).trim();
  }
  if (!s)
    return { label, operands: [] };
  let si = s.search(/\s/);
  let first = si < 0 ? s : s.slice(0, si);
  let rest = si < 0 ? "" : s.slice(si).trim();
  if (!label && rest && LABEL_RE.test(first) && !isMnemonic(first)) {
    const nextTok = rest.match(/^\S+/)?.[0] ?? "";
    if (isMnemonic(nextTok)) {
      label = first;
      si = rest.search(/\s/);
      first = si < 0 ? rest : rest.slice(0, si);
      rest = si < 0 ? "" : rest.slice(si).trim();
    }
  }
  const mnemonic = stripDirectiveDot(first);
  if (label && mnemonic.toUpperCase() === "EQU") {
    return {
      label,
      mnemonic: "EQU",
      operands: [rest],
      isEqu: true
    };
  }
  return {
    label,
    mnemonic,
    operands: rest ? splitOperands(rest) : []
  };
}
function tokenizeExpr(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    let c = expr[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === "'" && i + 3 < expr.length && expr[i + 1] === "\\" && expr[i + 3] === "'") {
      const esc = expr[i + 2];
      if (!(esc in STRING_ESCAPES)) {
        throw new Error(`unknown escape sequence '\\${esc}'`);
      }
      tokens.push({ kind: "num", val: STRING_ESCAPES[esc] });
      i += 4;
      continue;
    }
    if (c === "'" && i + 2 < expr.length && expr[i + 2] === "'") {
      tokens.push({ kind: "num", val: expr.charCodeAt(i + 1) });
      i += 3;
      continue;
    }
    if (c === "$") {
      tokens.push({ kind: "id", val: "$" });
      i++;
      continue;
    }
    if (c === "@") {
      let j = i + 1;
      while (j < expr.length && /\w/.test(expr[j]))
        j++;
      if (j === i + 1)
        throw new Error("expected identifier after '@'");
      tokens.push({ kind: "id", val: expr.slice(i, j) });
      i = j;
      continue;
    }
    if (c === ".") {
      let j = i + 1;
      while (j < expr.length && /\w/.test(expr[j]))
        j++;
      const val = j === i + 1 ? "$" : expr.slice(i, j);
      tokens.push({ kind: "id", val });
      i = j;
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < expr.length && /[0-9A-Za-z_]/.test(expr[j]))
        j++;
      const text = expr.slice(i, j);
      if (/^[0-9A-Fa-f]+[hH]$/.test(text)) {
        tokens.push({ kind: "num", val: parseInt(text.slice(0, -1), 16) });
      } else if (/^[01]+[bB]$/.test(text)) {
        tokens.push({ kind: "num", val: parseInt(text.slice(0, -1), 2) });
      } else if (/^[0-9]+$/.test(text)) {
        tokens.push({ kind: "num", val: parseInt(text, 10) });
      } else if (/^[0-9A-Fa-f]+$/.test(text)) {
        throw new Error(`invalid number: ${text} (missing 'h' suffix?)`);
      } else {
        throw new Error(`invalid number: ${text}`);
      }
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < expr.length && /\w/.test(expr[j]))
        j++;
      tokens.push({ kind: "id", val: expr.slice(i, j) });
      i = j;
      continue;
    }
    if (c === "<" && expr[i + 1] === "<") {
      tokens.push({ kind: "op", val: "<<" });
      i += 2;
      continue;
    }
    if (c === ">" && expr[i + 1] === ">") {
      tokens.push({ kind: "op", val: ">>" });
      i += 2;
      continue;
    }
    if ("+-*/%&|^~()".includes(c)) {
      tokens.push({ kind: "op", val: c });
      i++;
      continue;
    }
    throw new Error(`unexpected character in expression: '${c}'`);
  }
  return tokens;
}
function evalExpr(expr, symbols, pc = 0, lastLabel = "") {
  const tokens = tokenizeExpr(expr);
  let pos = 0;
  function peek() {
    return tokens[pos];
  }
  function next() {
    return tokens[pos++];
  }
  function isOp(val) {
    const t = peek();
    return t !== undefined && t.kind === "op" && t.val === val;
  }
  function atom() {
    const t = peek();
    if (!t)
      throw new Error("unexpected end of expression");
    if (t.kind === "num") {
      next();
      return t.val;
    }
    if (t.kind === "id") {
      next();
      const raw = t.val;
      if (raw === "$")
        return pc;
      const upper = raw.toUpperCase();
      if (upper === "LOW" || upper === "HIGH") {
        if (!isOp("("))
          throw new Error(`${upper} requires parentheses`);
        next();
        const v = parseOr();
        if (!isOp(")"))
          throw new Error("expected ')'");
        next();
        return upper === "LOW" ? v & 255 : v >> 8 & 255;
      }
      let name = raw;
      if (name.startsWith("@") || name.startsWith(".")) {
        if (!lastLabel)
          throw new Error(`local label without scope: ${raw}`);
        name = lastLabel + name;
      }
      const k = name.toUpperCase();
      if (symbols.has(k))
        return symbols.get(k);
      throw new Error(`unknown symbol: ${raw}`);
    }
    if (t.kind === "op" && t.val === "(") {
      next();
      const v = parseOr();
      if (!isOp(")"))
        throw new Error("expected ')'");
      next();
      return v;
    }
    throw new Error(`unexpected token: ${t.val}`);
  }
  function unary() {
    if (isOp("-")) {
      next();
      return -unary() & 65535;
    }
    if (isOp("+")) {
      next();
      return unary();
    }
    if (isOp("~")) {
      next();
      return ~unary() & 65535;
    }
    return atom();
  }
  function multiplicative() {
    let v = unary();
    while (isOp("*") || isOp("/") || isOp("%")) {
      const op = next().val;
      let r = unary();
      if (op === "*")
        v = v * r & 65535;
      else if (op === "/")
        v = Math.trunc(v / r) & 65535;
      else
        v = v % r & 65535;
    }
    return v;
  }
  function additive() {
    let v = multiplicative();
    while (isOp("+") || isOp("-")) {
      const op = next().val;
      let r = multiplicative();
      v = op === "+" ? v + r & 65535 : v - r & 65535;
    }
    return v;
  }
  function shift() {
    let v = additive();
    while (isOp("<<") || isOp(">>")) {
      const op = next().val;
      let r = additive();
      v = op === "<<" ? v << r & 65535 : v >>> r & 65535;
    }
    return v;
  }
  function parseAnd() {
    let v = shift();
    while (isOp("&")) {
      next();
      v = v & shift();
    }
    return v;
  }
  function parseXor() {
    let v = parseAnd();
    while (isOp("^")) {
      next();
      v = (v ^ parseAnd()) & 65535;
    }
    return v;
  }
  function parseOr() {
    let v = parseXor();
    while (isOp("|")) {
      next();
      v = (v | parseXor()) & 65535;
    }
    return v;
  }
  const result = parseOr();
  if (pos < tokens.length)
    throw new Error(`unexpected token: ${tokens[pos].val}`);
  return result;
}
function expectOps(m, ops, n) {
  if (ops.length !== n) {
    throw new Error(`${m} takes ${n} operand${n === 1 ? "" : "s"}, got ${ops.length}`);
  }
}
function reg8(m, op) {
  const r = REG8[op.toUpperCase()];
  if (r === undefined) {
    throw new Error(`${m}: invalid register '${op}' (expected B C D E H L M A)`);
  }
  return r;
}
function regPair(m, op, allowed) {
  const names = Object.keys(allowed).join(" ");
  const r = allowed[op.toUpperCase()];
  if (r === undefined) {
    throw new Error(`${m}: invalid register pair '${op}' (expected ${names})`);
  }
  return r;
}
function imm8(m, v) {
  const neg = v >= 65280 && v <= 65535;
  if (v < -128 || v > 255 && !neg) {
    throw new Error(`${m}: 8-bit value out of range: ${v}`);
  }
  return v & 255;
}
function imm16(m, v) {
  if (v < -32768 || v > 65535) {
    throw new Error(`${m}: 16-bit value out of range: ${v}`);
  }
  return [v & 255, v >> 8 & 255];
}
var LDAX_STAX_PAIRS = { B: 0, D: 1 };
function encode(m, ops, symbols, pc = 0, lastLabel = "") {
  if (m in IMPLIED) {
    expectOps(m, ops, 0);
    return [IMPLIED[m]];
  }
  if (m in ALU_REG) {
    expectOps(m, ops, 1);
    return [ALU_REG[m] | reg8(m, ops[0])];
  }
  if (m in ALU_IMM) {
    expectOps(m, ops, 1);
    return [ALU_IMM[m], imm8(m, evalExpr(ops[0], symbols, pc, lastLabel))];
  }
  if (m in ADDR16) {
    expectOps(m, ops, 1);
    const [lo, hi] = imm16(m, evalExpr(ops[0], symbols, pc, lastLabel));
    return [ADDR16[m], lo, hi];
  }
  if (m === "MOV") {
    expectOps(m, ops, 2);
    const dst = reg8(m, ops[0]);
    const src = reg8(m, ops[1]);
    if (dst === 6 && src === 6) {
      throw new Error("MOV M,M is not a valid instruction (encodes to HLT)");
    }
    return [64 | dst << 3 | src];
  }
  if (m === "MVI") {
    expectOps(m, ops, 2);
    return [
      6 | reg8(m, ops[0]) << 3,
      imm8(m, evalExpr(ops[1], symbols, pc, lastLabel))
    ];
  }
  if (m === "INR") {
    expectOps(m, ops, 1);
    return [4 | reg8(m, ops[0]) << 3];
  }
  if (m === "DCR") {
    expectOps(m, ops, 1);
    return [5 | reg8(m, ops[0]) << 3];
  }
  if (m === "LXI") {
    expectOps(m, ops, 2);
    const [lo, hi] = imm16(m, evalExpr(ops[1], symbols, pc, lastLabel));
    return [1 | regPair(m, ops[0], REG_PAIR) << 4, lo, hi];
  }
  if (m === "DAD") {
    expectOps(m, ops, 1);
    return [9 | regPair(m, ops[0], REG_PAIR) << 4];
  }
  if (m === "INX") {
    expectOps(m, ops, 1);
    return [3 | regPair(m, ops[0], REG_PAIR) << 4];
  }
  if (m === "DCX") {
    expectOps(m, ops, 1);
    return [11 | regPair(m, ops[0], REG_PAIR) << 4];
  }
  if (m === "PUSH") {
    expectOps(m, ops, 1);
    return [197 | regPair(m, ops[0], REG_PAIR_PUSH) << 4];
  }
  if (m === "POP") {
    expectOps(m, ops, 1);
    return [193 | regPair(m, ops[0], REG_PAIR_PUSH) << 4];
  }
  if (m === "LDAX") {
    expectOps(m, ops, 1);
    return [10 | regPair(m, ops[0], LDAX_STAX_PAIRS) << 4];
  }
  if (m === "STAX") {
    expectOps(m, ops, 1);
    return [2 | regPair(m, ops[0], LDAX_STAX_PAIRS) << 4];
  }
  if (m === "IN") {
    expectOps(m, ops, 1);
    return [219, imm8(m, evalExpr(ops[0], symbols, pc, lastLabel))];
  }
  if (m === "OUT") {
    expectOps(m, ops, 1);
    return [211, imm8(m, evalExpr(ops[0], symbols, pc, lastLabel))];
  }
  if (m === "RST") {
    expectOps(m, ops, 1);
    const n = evalExpr(ops[0], symbols, pc, lastLabel);
    if (n < 0 || n > 7)
      throw new Error(`RST: vector out of range 0..7: ${n}`);
    return [199 | n << 3];
  }
  throw new Error(`cannot encode: ${m} ${ops.join(", ")}`);
}
function dbBytes(operands, symbols, pc = 0, lastLabel = "") {
  const out = [];
  for (const op of operands) {
    const addr = pc + out.length;
    if (op.startsWith('"') && op.endsWith('"') && op.length >= 2 || op.startsWith("'") && op.endsWith("'") && op.length >= 2) {
      for (const b of decodeString(op))
        out.push(b);
    } else {
      out.push(evalExpr(op, symbols, addr, lastLabel) & 255);
    }
  }
  return out;
}
function dwBytes(operands, symbols, pc = 0, lastLabel = "") {
  const out = [];
  for (const op of operands) {
    const v = evalExpr(op, symbols, pc + out.length, lastLabel) & 65535;
    out.push(v & 255, v >> 8 & 255);
  }
  return out;
}
function parseDs(m, operands) {
  if (operands.length !== 1)
    throw new Error(`${m} takes one operand: count [(fill)]`);
  const parts = operands[0].match(/^(.+?)\s+\((.+)\)\s*$/);
  if (parts)
    return { count: parts[1], fill: parts[2] };
  return { count: operands[0] };
}
function dsBytes(m, operands, symbols, pc = 0, lastLabel = "") {
  const { fill = "0" } = parseDs(m, operands);
  const n = countDs(m, operands, symbols, pc, lastLabel);
  const f = evalExpr(fill, symbols, pc, lastLabel) & 255;
  return new Array(n).fill(f);
}
function countDs(m, operands, symbols, pc = 0, lastLabel = "") {
  const n = evalExpr(parseDs(m, operands).count, symbols, pc, lastLabel);
  if (m !== "ALIGN")
    return n;
  if (n < 1 || n > 32768) {
    throw new Error("ALIGN boundary must be between 1 and 8000h");
  }
  return (n - pc % n) % n;
}
function countDb(operands) {
  let n = 0;
  for (const op of operands) {
    if (op.startsWith('"') && op.endsWith('"') && op.length >= 2 || op.startsWith("'") && op.endsWith("'") && op.length >= 2)
      n += decodeString(op).length;
    else
      n++;
  }
  return n;
}
function asm(source, opts) {
  const pp = preprocess(source, opts);
  const symbols = new Map;
  const pending = [];
  let pc = 0;
  let lastLabel = "";
  let ended = false;
  for (let idx = 0;idx < pp.length && !ended; idx++) {
    const { text: line, orig, file, src = line } = pp[idx];
    try {
      for (const stmt of splitStatements(line, src === line ? undefined : Infinity)) {
        const parts = parseLine(stmt);
        if (parts.label) {
          let labelName = parts.label;
          if (labelName.startsWith("@") || labelName.startsWith(".")) {
            if (!lastLabel)
              throw new Error(`local label without preceding normal label: ${labelName}`);
            labelName = lastLabel + labelName;
          } else if (!parts.isEqu) {
            lastLabel = parts.label;
          }
          if (parts.isEqu) {
            tryDefineEqu(symbols, pending, labelName, parts.operands[0], pc, lastLabel, orig, src, file);
            continue;
          }
          ensureSymbolFree(symbols, pending, labelName, orig, src, file);
          symbols.set(labelName.toUpperCase(), pc);
        }
        if (!parts.mnemonic)
          continue;
        const m = parts.mnemonic.toUpperCase();
        if (m === "EQU")
          continue;
        if (m === "ORG") {
          pc = evalExpr(parts.operands[0], symbols, pc, lastLabel);
          continue;
        }
        if (m === "SECTION")
          continue;
        if (m === "END") {
          ended = true;
          break;
        }
        if (m === "DB") {
          pc += countDb(parts.operands);
          continue;
        }
        if (m === "DW") {
          pc += parts.operands.length * 2;
          continue;
        }
        if (m === "DS" || m === "ALIGN") {
          pc += countDs(m, parts.operands, symbols, pc, lastLabel);
          continue;
        }
        pc += instrSize(m);
      }
    } catch (e) {
      if (e instanceof AsmError)
        throw e;
      throw new AsmError(e.message, orig, src, firstNonSpaceCol(src), file);
    }
  }
  resolvePendingEqus(symbols, pending);
  const sections = [];
  let current = null;
  const sectionNames = new Set;
  let lastLabel2 = "";
  let endedPass2 = false;
  for (let idx = 0;idx < pp.length && !endedPass2; idx++) {
    const { text: line, orig, file, src = line } = pp[idx];
    try {
      for (const stmt of splitStatements(line, src === line ? undefined : Infinity)) {
        const parts = parseLine(stmt);
        if (parts.label && !parts.label.startsWith("@") && !parts.label.startsWith(".") && !parts.isEqu) {
          lastLabel2 = parts.label;
        }
        if (parts.isEqu || !parts.mnemonic)
          continue;
        const m = parts.mnemonic.toUpperCase();
        if (m === "EQU")
          continue;
        const curPc = current ? current.start + current.data.length : 0;
        if (m === "ORG") {
          if (current && current.data.length) {
            current.end = current.start + current.data.length - 1;
            sections.push(current);
          }
          const addr = evalExpr(parts.operands[0], symbols, curPc, lastLabel2);
          current = { start: addr, end: addr, data: [] };
          continue;
        }
        if (m === "SECTION") {
          if (!current)
            throw new Error("SECTION before ORG");
          const name = parts.operands[0];
          if (!name)
            throw new Error("SECTION requires a name");
          if (sectionNames.has(name.toUpperCase()))
            throw new Error(`duplicate section name: ${name}`);
          sectionNames.add(name.toUpperCase());
          current.name = name;
          continue;
        }
        if (m === "END") {
          endedPass2 = true;
          break;
        }
        if (!current)
          throw new Error("code before ORG");
        const bytes = m === "DB" ? dbBytes(parts.operands, symbols, curPc, lastLabel2) : m === "DW" ? dwBytes(parts.operands, symbols, curPc, lastLabel2) : m === "DS" || m === "ALIGN" ? dsBytes(m, parts.operands, symbols, curPc, lastLabel2) : encode(m, parts.operands, symbols, curPc, lastLabel2);
        current.data.push(...bytes);
      }
    } catch (e) {
      if (e instanceof AsmError)
        throw e;
      throw new AsmError(e.message, orig, src, firstNonSpaceCol(src), file);
    }
  }
  if (current && current.data.length) {
    current.end = current.start + current.data.length - 1;
    sections.push(current);
  }
  return sections;
}
function hex4(n) {
  return n.toString(16).toUpperCase().padStart(4, "0");
}
function hex2(n) {
  return n.toString(16).toUpperCase().padStart(2, "0");
}
function isUnknownSymbolErr(e) {
  return e instanceof Error && /^unknown symbol:/.test(e.message);
}
function ensureSymbolFree(symbols, pending, name, orig, line, file) {
  const upper = name.toUpperCase();
  if (symbols.has(upper) || pending.some((p) => p.name.toUpperCase() === upper)) {
    throw new AsmError(`duplicate symbol: ${name}`, orig, line, firstNonSpaceCol(line), file);
  }
}
function tryDefineEqu(symbols, pending, name, expr, pc, lastLabel, orig, line, file) {
  ensureSymbolFree(symbols, pending, name, orig, line, file);
  try {
    symbols.set(name.toUpperCase(), evalExpr(expr, symbols, pc, lastLabel));
  } catch (e) {
    if (isUnknownSymbolErr(e)) {
      pending.push({ name, expr, pc, lastLabel, orig, line, file });
    } else {
      throw e;
    }
  }
}
function resolvePendingEqus(symbols, pending) {
  while (pending.length > 0) {
    let progress = false;
    const next = [];
    for (const p of pending) {
      try {
        symbols.set(p.name.toUpperCase(), evalExpr(p.expr, symbols, p.pc, p.lastLabel));
        progress = true;
      } catch (e) {
        if (isUnknownSymbolErr(e)) {
          next.push(p);
        } else {
          throw new AsmError(e.message, p.orig, p.line, firstNonSpaceCol(p.line), p.file);
        }
      }
    }
    if (!progress) {
      const p = next[0];
      try {
        evalExpr(p.expr, symbols, p.pc, p.lastLabel);
      } catch (e) {
        throw new AsmError(e.message, p.orig, p.line, firstNonSpaceCol(p.line), p.file);
      }
      return;
    }
    pending.length = 0;
    pending.push(...next);
  }
}
function collectSymbols(pp) {
  let symbols = new Map;
  const pending = [];
  let pc = 0;
  let lastLabel = "";
  let ended = false;
  for (let idx = 0;idx < pp.length && !ended; idx++) {
    let { text: line, orig, file, src = line } = pp[idx];
    try {
      for (const stmt of splitStatements(line, src === line ? undefined : Infinity)) {
        let parts = parseLine(stmt);
        if (parts.label) {
          let labelName = parts.label;
          if (labelName.startsWith("@") || labelName.startsWith(".")) {
            if (!lastLabel)
              throw new Error(`local label without preceding normal label: ${labelName}`);
            labelName = lastLabel + labelName;
          } else if (!parts.isEqu) {
            lastLabel = parts.label;
          }
          if (parts.isEqu) {
            tryDefineEqu(symbols, pending, labelName, parts.operands[0], pc, lastLabel, orig, src, file);
            continue;
          }
          ensureSymbolFree(symbols, pending, labelName, orig, src, file);
          symbols.set(labelName.toUpperCase(), pc);
        }
        if (!parts.mnemonic)
          continue;
        let m = parts.mnemonic.toUpperCase();
        if (m === "EQU")
          continue;
        if (m === "ORG") {
          pc = evalExpr(parts.operands[0], symbols, pc, lastLabel);
          continue;
        }
        if (m === "SECTION")
          continue;
        if (m === "END") {
          ended = true;
          break;
        }
        if (m === "DB") {
          pc += countDb(parts.operands);
          continue;
        }
        if (m === "DW") {
          pc += parts.operands.length * 2;
          continue;
        }
        if (m === "DS" || m === "ALIGN") {
          pc += countDs(m, parts.operands, symbols, pc, lastLabel);
          continue;
        }
        pc += instrSize(m);
      }
    } catch (e) {
      if (e instanceof AsmError)
        throw e;
      throw new AsmError(e.message, orig, src, firstNonSpaceCol(src), file);
    }
  }
  resolvePendingEqus(symbols, pending);
  return symbols;
}
function symbolTable(source, opts) {
  let symbols = collectSymbols(preprocess(source, opts));
  let out = [];
  let sorted = [...symbols.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  for (let [name, val] of sorted) {
    out.push(`${name.padEnd(24)} ${hex4(val)}`);
  }
  return out.join(`
`);
}
function lineInfo(source, opts) {
  let pp = preprocess(source, opts);
  let symbols = collectSymbols(pp);
  let out = [];
  let pc = 0;
  let lastLabel = "";
  let done = false;
  for (let idx = 0;idx < pp.length; idx++) {
    let { text: line, orig, file, src = line } = pp[idx];
    if (done) {
      out.push({ orig, file, prefix: "", display: src, bytes: [] });
      continue;
    }
    try {
      const statements = splitStatements(line, src === line ? undefined : Infinity);
      for (let si = 0;si < statements.length; si++) {
        const stmt = statements[si];
        const display = si === 0 ? src : "";
        let parts = parseLine(stmt);
        if (parts.label && !parts.label.startsWith("@") && !parts.label.startsWith(".") && !parts.isEqu) {
          lastLabel = parts.label;
        }
        if (parts.isEqu) {
          let val = evalExpr(parts.operands[0], symbols, pc, lastLabel);
          out.push({ orig, file, prefix: "=" + hex4(val), display, bytes: [] });
          continue;
        }
        if (!parts.mnemonic) {
          if (parts.label) {
            out.push({
              orig,
              file,
              prefix: hex4(pc) + ":",
              display,
              addr: pc,
              bytes: []
            });
          } else if (si === 0) {
            out.push({ orig, file, prefix: "", display, bytes: [] });
          }
          continue;
        }
        let m = parts.mnemonic.toUpperCase();
        if (m === "ORG") {
          pc = evalExpr(parts.operands[0], symbols, pc, lastLabel);
          out.push({
            orig,
            file,
            prefix: hex4(pc) + ":",
            display,
            addr: pc,
            bytes: []
          });
          continue;
        }
        if (m === "SECTION") {
          out.push({ orig, file, prefix: "", display, bytes: [] });
          continue;
        }
        if (m === "END") {
          out.push({ orig, file, prefix: "", display, bytes: [] });
          done = true;
          break;
        }
        if (m === "DS" || m === "ALIGN") {
          const n = countDs(m, parts.operands, symbols, pc, lastLabel);
          out.push({
            orig,
            file,
            prefix: hex4(pc) + ":",
            display,
            addr: pc,
            bytes: []
          });
          pc += n;
          continue;
        }
        let bytes = m === "DB" ? dbBytes(parts.operands, symbols, pc, lastLabel) : m === "DW" ? dwBytes(parts.operands, symbols, pc, lastLabel) : encode(m, parts.operands, symbols, pc, lastLabel);
        for (let i = 0;i < bytes.length; i += 4) {
          let chunk = bytes.slice(i, i + 4);
          let prefix = hex4(pc + i) + ": " + chunk.map(hex2).join(" ");
          out.push({
            orig,
            file,
            prefix,
            display: i === 0 ? display : "",
            addr: pc + i,
            bytes: chunk
          });
        }
        if (bytes.length === 0) {
          out.push({
            orig,
            file,
            prefix: hex4(pc) + ":",
            display,
            addr: pc,
            bytes: []
          });
        }
        pc += bytes.length;
      }
    } catch (e) {
      if (e instanceof AsmError)
        throw e;
      throw new AsmError(e.message, orig, src, firstNonSpaceCol(src), file);
    }
  }
  return out;
}
function charOf(b) {
  return b >= 32 && b < 127 ? String.fromCharCode(b) : ".";
}
function charsOf(bytes) {
  return bytes.map(charOf);
}
function argType(m, idx) {
  if (m === "MOV")
    return "reg";
  if (m === "MVI")
    return idx === 0 ? "reg" : "imm8";
  if (m === "INR" || m === "DCR")
    return "reg";
  if (m in ALU_REG)
    return "reg";
  if (m in ALU_IMM)
    return "imm8";
  if (m in ADDR16)
    return "addr16";
  if (m === "LXI")
    return idx === 0 ? "regpair" : "imm16";
  if (m === "DAD" || m === "INX" || m === "DCX")
    return "regpair";
  if (m === "PUSH" || m === "POP")
    return "regpair";
  if (m === "LDAX" || m === "STAX")
    return "regpair";
  if (m === "IN" || m === "OUT")
    return "port8";
  if (m === "RST")
    return "rst";
  if (m === "ORG" || m === "EQU")
    return "imm16";
  if (m === "SECTION")
    return "name";
  return "imm16";
}
function buildArg(m, idx, text, symbols, pc, lastLabel) {
  const type = argType(m, idx);
  const arg = { text, type };
  if (type === "reg") {
    arg.value = REG8[text.toUpperCase()];
  } else if (type === "regpair") {
    const up = text.toUpperCase();
    arg.value = up === "PSW" ? 3 : REG_PAIR[up] ?? REG_PAIR_PUSH[up];
  } else if (type !== "name") {
    const v = evalExpr(text, symbols, pc, lastLabel);
    const mask = type === "imm16" || type === "addr16" ? 65535 : 255;
    arg.value = v & mask;
  }
  return arg;
}
function dbPart(text, symbols, pc, lastLabel) {
  const quoted = text.startsWith('"') && text.endsWith('"') && text.length >= 2 || text.startsWith("'") && text.endsWith("'") && text.length >= 2;
  const bytes = [];
  if (quoted) {
    for (const b of decodeString(text))
      bytes.push(b);
  } else {
    bytes.push(evalExpr(text, symbols, pc, lastLabel) & 255);
  }
  return {
    text,
    bytes: bytes.map(hex2),
    values: bytes.slice(),
    chars: bytes.map(charOf)
  };
}
function dwPart(text, symbols, pc, lastLabel) {
  const v = evalExpr(text, symbols, pc, lastLabel) & 65535;
  const lo = v & 255;
  const hi = v >> 8 & 255;
  return {
    text,
    bytes: [hex2(lo), hex2(hi)],
    values: [v],
    chars: [charOf(lo), charOf(hi)]
  };
}
function dsData(m, operands, symbols, pc, lastLabel) {
  const { fill } = parseDs(m, operands);
  const out = {
    kind: "ds",
    size: countDs(m, operands, symbols, pc, lastLabel)
  };
  if (fill !== undefined) {
    out.fill = evalExpr(fill, symbols, pc, lastLabel) & 255;
  }
  return out;
}
function extractComment(line) {
  let inQ = false;
  let qc = "";
  for (let i = 0;i < line.length; i++) {
    const c = line[i];
    if (inQ) {
      if (c === qc)
        inQ = false;
    } else if (c === '"' || c === "'") {
      inQ = true;
      qc = c;
    } else if (c === ";")
      return line.slice(i).trimEnd();
  }
  return;
}
var DATA_DIRECTIVES = new Set(["DB", "DW", "DS"]);
function lineJson(source, opts) {
  const pp = preprocess(source, opts);
  const symbols = collectSymbols(pp);
  const out = [];
  let pc = 0;
  let lastLabel = "";
  let done = false;
  for (let idx = 0;idx < pp.length && !done; idx++) {
    const { text: line, orig, file, src = line } = pp[idx];
    try {
      const statements = splitStatements(line, src === line ? undefined : Infinity);
      for (let si = 0;si < statements.length; si++) {
        const stmt = statements[si];
        const parts = parseLine(stmt);
        const comment = si === statements.length - 1 ? extractComment(src) : undefined;
        if (parts.label && !parts.label.startsWith("@") && !parts.label.startsWith(".") && !parts.isEqu) {
          lastLabel = parts.label;
        }
        const entry = { line: orig };
        if (parts.label)
          entry.label = parts.label;
        if (parts.isEqu) {
          const val = evalExpr(parts.operands[0], symbols, pc, lastLabel);
          entry.op = "equ";
          entry.arg1 = {
            text: parts.operands[0],
            type: "imm16",
            value: val & 65535
          };
          entry.addr = hex4(val);
          if (comment)
            entry.comment = comment;
          out.push(entry);
          continue;
        }
        if (!parts.mnemonic) {
          if (parts.label)
            entry.addr = hex4(pc);
          if (comment)
            entry.comment = comment;
          if (parts.label || comment)
            out.push(entry);
          continue;
        }
        const m = parts.mnemonic.toUpperCase();
        entry.op = parts.mnemonic.toLowerCase();
        if (m === "ORG") {
          pc = evalExpr(parts.operands[0], symbols, pc, lastLabel);
          entry.addr = hex4(pc);
          if (parts.operands[0]) {
            entry.arg1 = buildArg(m, 0, parts.operands[0], symbols, pc, lastLabel);
          }
          if (comment)
            entry.comment = comment;
          out.push(entry);
          continue;
        }
        if (m === "SECTION") {
          if (parts.operands[0]) {
            entry.arg1 = buildArg(m, 0, parts.operands[0], symbols, pc, lastLabel);
          }
          if (comment)
            entry.comment = comment;
          out.push(entry);
          continue;
        }
        if (m === "END") {
          if (comment)
            entry.comment = comment;
          out.push(entry);
          done = true;
          break;
        }
        entry.addr = hex4(pc);
        if (m === "DS" || m === "ALIGN") {
          const data = dsData(m, parts.operands, symbols, pc, lastLabel);
          entry.length = data.size;
          entry.data = data;
          if (comment)
            entry.comment = comment;
          out.push(entry);
          pc += data.size;
          continue;
        }
        const bytes = m === "DB" ? dbBytes(parts.operands, symbols, pc, lastLabel) : m === "DW" ? dwBytes(parts.operands, symbols, pc, lastLabel) : encode(m, parts.operands, symbols, pc, lastLabel);
        if (bytes.length) {
          entry.length = bytes.length;
          entry.bytes = bytes.map(hex2);
          entry.chars = charsOf(bytes);
        }
        if (m === "DB") {
          const dbParts = [];
          let addr = pc;
          for (const t of parts.operands) {
            const part = dbPart(t, symbols, addr, lastLabel);
            dbParts.push(part);
            addr += part.values.length;
          }
          entry.data = { kind: "db", parts: dbParts };
        } else if (m === "DW") {
          entry.data = {
            kind: "dw",
            parts: parts.operands.map((t, i) => dwPart(t, symbols, pc + i * 2, lastLabel))
          };
        } else {
          if (parts.operands[0]) {
            entry.arg1 = buildArg(m, 0, parts.operands[0], symbols, pc, lastLabel);
          }
          if (parts.operands[1]) {
            entry.arg2 = buildArg(m, 1, parts.operands[1], symbols, pc, lastLabel);
          }
        }
        if (comment)
          entry.comment = comment;
        out.push(entry);
        pc += bytes.length;
      }
    } catch (e) {
      if (e instanceof AsmError)
        throw e;
      throw new AsmError(e.message, orig, src, firstNonSpaceCol(src), file);
    }
  }
  return out;
}
function rk86CheckSum(v) {
  let sum = 0;
  let j = 0;
  while (j < v.length - 1) {
    const c = v[j];
    sum = sum + c + (c << 8) & 65535;
    j += 1;
  }
  const sumH = sum & 65280;
  const sumL = sum & 255;
  return sumH | sumL + v[j] & 255;
}
function wrapRk86File(payload, start, end, format, trailerPadding = 0) {
  if (format === "bin")
    return payload;
  const hasSync = format === "pki" || format === "gam";
  const out = new Uint8Array((hasSync ? 5 : 4) + payload.length + trailerPadding + 3);
  let o = 0;
  if (hasSync)
    out[o++] = 230;
  out[o++] = start >> 8 & 255;
  out[o++] = start & 255;
  out[o++] = end >> 8 & 255;
  out[o++] = end & 255;
  out.set(payload, o);
  o += payload.length + trailerPadding;
  const checksum = rk86CheckSum(payload);
  out[o++] = 230;
  out[o++] = checksum >> 8 & 255;
  out[o++] = checksum & 255;
  return out;
}
if (false) {}

// src/lib/terminal/rk86_terminal.ts
import { spawn } from "child_process";
import { existsSync, writeFileSync } from "fs";
import { readFile, writeFile } from "fs/promises";
import { basename } from "path";
// packages/rk86/package.json
var package_default = {
  name: "rk86",
  version: "2.0.42",
  description: "\u042D\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0420\u0430\u0434\u0438\u043E-86\u0420\u041A (Intel 8080) \u0434\u043B\u044F \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430",
  bin: {
    rk86: "rk86.js"
  },
  type: "module",
  keywords: [
    "rk86",
    "radio-86rk",
    "emulator",
    "intel-8080",
    "i8080",
    "retro"
  ],
  author: "Alexander Demin",
  license: "MIT",
  repository: {
    type: "git",
    url: "git+https://github.com/begoon/rk86-js.git",
    directory: "packages/rk86"
  }
};

// src/lib/core/rk86_colors.ts
var COLOR_MODES = ["mono", "color1", "color2", "color3"];
var DEFAULT_COLOR_MODE = "color1";
function attrToRgb(mode, attrs) {
  const hglt = (attrs & 1) !== 0;
  const gpa0 = (attrs & 4) !== 0;
  const gpa1 = (attrs & 8) !== 0;
  switch (mode) {
    case "color1": {
      const rgb = (gpa1 ? 255 : 0) | (gpa0 ? 65280 : 0) | (hglt ? 16711680 : 0);
      return rgb === 0 ? 12632256 : rgb;
    }
    case "color2":
      return (gpa0 ? 0 : 16711680) | (gpa1 ? 0 : 65280) | (hglt ? 0 : 255);
    case "color3":
      return (gpa0 ? 0 : 255) | (gpa1 ? 0 : 65280) | (hglt ? 0 : 16711680);
    case "mono":
    default:
      return 12632256;
  }
}
function hasCellOffset(mode) {
  return mode !== "color3";
}
function rgbToAnsiBaseFg(rgb) {
  const r = rgb >> 16 & 255;
  const g = rgb >> 8 & 255;
  const b = rgb & 255;
  const palette = [
    [30, 0, 0, 0],
    [31, 255, 0, 0],
    [32, 0, 255, 0],
    [33, 255, 255, 0],
    [34, 0, 0, 255],
    [35, 255, 0, 255],
    [36, 0, 255, 255],
    [37, 255, 255, 255]
  ];
  let best = 37;
  let bestDist = Infinity;
  for (const [code, pr, pg, pb] of palette) {
    const dr = r - pr;
    const dg = g - pg;
    const db = b - pb;
    const dist = dr * dr + dg * dg + db * db;
    if (dist < bestDist) {
      bestDist = dist;
      best = code;
    }
  }
  return best;
}

// src/lib/core/hex.ts
function hex(v, prefix) {
  return v.toString(16).toUpperCase();
}
function hex8(v, prefix) {
  return (prefix ? prefix : "") + hex(v & 255, prefix).padStart(2, "0");
}
function hex16(v, prefix) {
  return (prefix ? prefix : "") + hex(v & 65535, prefix).padStart(4, "0");
}
function hexArray(array) {
  return array.map((c) => hex8(c)).join(" ");
}
function fromHex(v) {
  if (typeof v === "string") {
    return v.startsWith("0x") ? parseInt(v, 16) : parseInt(v);
  }
  return v;
}

// src/lib/core/i8080.ts
class I8080 {
  memory;
  io;
  sp = 0;
  pc = 0;
  iff = 0;
  pf = 0;
  hf = 0;
  sf = 0;
  zf = 0;
  cf = 0;
  regs = [0, 0, 0, 0, 0, 0, 0, 0];
  static F_CARRY = 1;
  static F_UN1 = 2;
  static F_PARITY = 4;
  static F_UN3 = 8;
  static F_HCARRY = 16;
  static F_UN5 = 32;
  static F_ZERO = 64;
  static F_NEG = 128;
  parity_table = [
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1]
  ].flat();
  half_carry_table = [0, 0, 1, 0, 1, 0, 1, 1];
  sub_half_carry_table = [0, 1, 1, 1, 0, 0, 0, 1];
  constructor(machine) {
    this.memory = machine.memory;
    this.io = machine.io;
  }
  export() {
    const h8 = (n) => "0x" + hex8(n);
    const h16 = (n) => "0x" + hex16(n);
    return {
      a: h8(this.a()),
      sf: this.sf ? 1 : 0,
      zf: this.zf ? 1 : 0,
      hf: this.hf ? 1 : 0,
      pf: this.pf ? 1 : 0,
      cf: this.cf ? 1 : 0,
      bc: h16(this.bc()),
      de: h16(this.de()),
      hl: h16(this.hl()),
      sp: h16(this.sp),
      pc: h16(this.pc),
      iff: this.iff ? 1 : 0
    };
  }
  import(snapshot) {
    const h = fromHex;
    this.set_a(h(snapshot.a));
    this.sf = snapshot.sf;
    this.zf = snapshot.zf;
    this.hf = snapshot.hf;
    this.pf = snapshot.pf;
    this.cf = snapshot.cf;
    this.set_rp(0, h(snapshot.bc));
    this.set_rp(2, h(snapshot.de));
    this.set_rp(4, h(snapshot.hl));
    this.set_rp(6, h(snapshot.sp));
    this.pc = h(snapshot.pc);
    this.iff = h(snapshot.iff);
  }
  memory_read_byte(addr) {
    return this.memory.read(addr & 65535) & 255;
  }
  memory_write_byte(addr, w8) {
    this.memory.write(addr & 65535, w8 & 255);
  }
  memory_read_word(addr) {
    return this.memory_read_byte(addr + 1) << 8 | this.memory_read_byte(addr);
  }
  memory_write_word(addr, w16) {
    this.memory_write_byte(addr + 1, w16 >> 8);
    this.memory_write_byte(addr, w16 & 255);
  }
  reg(r) {
    return r != 6 ? this.regs[r] : this.memory_read_byte(this.hl());
  }
  set_reg(r, value) {
    const v8 = value & 255;
    if (r != 6)
      this.regs[r] = v8;
    else
      this.memory_write_byte(this.hl(), v8);
  }
  rp(r) {
    return r != 6 ? this.regs[r] << 8 | this.regs[r + 1] : this.sp;
  }
  set_rp(r, w16) {
    if (r != 6) {
      this.set_reg(r, w16 >> 8);
      this.set_reg(r + 1, w16 & 255);
    } else
      this.sp = w16;
  }
  store_flags() {
    let f = 0;
    if (this.sf)
      f |= I8080.F_NEG;
    else
      f &= ~I8080.F_NEG;
    if (this.zf)
      f |= I8080.F_ZERO;
    else
      f &= ~I8080.F_ZERO;
    if (this.hf)
      f |= I8080.F_HCARRY;
    else
      f &= ~I8080.F_HCARRY;
    if (this.pf)
      f |= I8080.F_PARITY;
    else
      f &= ~I8080.F_PARITY;
    if (this.cf)
      f |= I8080.F_CARRY;
    else
      f &= ~I8080.F_CARRY;
    f |= I8080.F_UN1;
    f &= ~I8080.F_UN3;
    f &= ~I8080.F_UN5;
    return f;
  }
  retrieve_flags(f) {
    this.sf = f & I8080.F_NEG ? 1 : 0;
    this.zf = f & I8080.F_ZERO ? 1 : 0;
    this.hf = f & I8080.F_HCARRY ? 1 : 0;
    this.pf = f & I8080.F_PARITY ? 1 : 0;
    this.cf = f & I8080.F_CARRY ? 1 : 0;
  }
  bc() {
    return this.rp(0);
  }
  de() {
    return this.rp(2);
  }
  hl() {
    return this.rp(4);
  }
  b() {
    return this.reg(0);
  }
  c() {
    return this.reg(1);
  }
  d() {
    return this.reg(2);
  }
  e() {
    return this.reg(3);
  }
  h() {
    return this.reg(4);
  }
  l() {
    return this.reg(5);
  }
  a() {
    return this.reg(7);
  }
  set_b(v) {
    this.set_reg(0, v);
  }
  set_c(v) {
    this.set_reg(1, v);
  }
  set_d(v) {
    this.set_reg(2, v);
  }
  set_e(v) {
    this.set_reg(3, v);
  }
  set_h(v) {
    this.set_reg(4, v);
  }
  set_l(v) {
    this.set_reg(5, v);
  }
  set_a(v) {
    this.set_reg(7, v);
  }
  next_pc_byte() {
    const v = this.memory_read_byte(this.pc);
    this.pc = this.pc + 1 & 65535;
    return v;
  }
  next_pc_word() {
    return this.next_pc_byte() | this.next_pc_byte() << 8;
  }
  inr(r) {
    let v = this.reg(r);
    v = v + 1 & 255;
    this.set_reg(r, v);
    this.sf = (v & 128) != 0 ? 1 : 0;
    this.zf = v == 0 ? 1 : 0;
    this.hf = (v & 15) == 0 ? 1 : 0;
    this.pf = this.parity_table[v];
  }
  dcr(r) {
    let v = this.reg(r);
    v = v - 1 & 255;
    this.set_reg(r, v);
    this.sf = (v & 128) != 0 ? 1 : 0;
    this.zf = v == 0 ? 1 : 0;
    this.hf = !((v & 15) == 15) ? 1 : 0;
    this.pf = this.parity_table[v];
  }
  add_im8(v, carry) {
    let a = this.a();
    const w16 = a + v + carry;
    const index = (a & 136) >> 1 | (v & 136) >> 2 | (w16 & 136) >> 3;
    a = w16 & 255;
    this.sf = (a & 128) != 0 ? 1 : 0;
    this.zf = a == 0 ? 1 : 0;
    this.hf = this.half_carry_table[index & 7] ? 1 : 0;
    this.pf = this.parity_table[a] ? 1 : 0;
    this.cf = (w16 & 256) != 0 ? 1 : 0;
    this.set_a(a);
  }
  add(r, carry) {
    this.add_im8(this.reg(r), carry);
  }
  sub_im8(v, carry) {
    let a = this.a();
    const w16 = a - v - carry & 65535;
    const index = (a & 136) >> 1 | (v & 136) >> 2 | (w16 & 136) >> 3;
    a = w16 & 255;
    this.sf = (a & 128) != 0 ? 1 : 0;
    this.zf = a == 0 ? 1 : 0;
    this.hf = !this.sub_half_carry_table[index & 7] ? 1 : 0;
    this.pf = this.parity_table[a] ? 1 : 0;
    this.cf = (w16 & 256) != 0 ? 1 : 0;
    this.set_a(a);
  }
  sub(r, carry) {
    this.sub_im8(this.reg(r), carry);
  }
  cmp_im8(v) {
    const a = this.a();
    this.sub_im8(v, 0);
    this.set_a(a);
  }
  cmp(r) {
    this.cmp_im8(this.reg(r));
  }
  ana_im8(v) {
    let a = this.a();
    this.hf = ((a | v) & 8) != 0 ? 1 : 0;
    a &= v;
    this.sf = (a & 128) != 0 ? 1 : 0;
    this.zf = a == 0 ? 1 : 0;
    this.pf = this.parity_table[a] ? 1 : 0;
    this.cf = 0;
    this.set_a(a);
  }
  ana(r) {
    this.ana_im8(this.reg(r));
  }
  xra_im8(v) {
    let a = this.a();
    a ^= v;
    this.sf = (a & 128) != 0 ? 1 : 0;
    this.zf = a == 0 ? 1 : 0;
    this.hf = 0;
    this.pf = this.parity_table[a];
    this.cf = 0;
    this.set_a(a);
  }
  xra(r) {
    this.xra_im8(this.reg(r));
  }
  ora_im8(v) {
    let a = this.a();
    a |= v;
    this.sf = (a & 128) != 0 ? 1 : 0;
    this.zf = a == 0 ? 1 : 0;
    this.hf = 0;
    this.pf = this.parity_table[a];
    this.cf = 0;
    this.set_a(a);
  }
  ora(r) {
    this.ora_im8(this.reg(r));
  }
  dad(r) {
    const hl = this.hl() + this.rp(r);
    this.cf = (hl & 65536) != 0 ? 1 : 0;
    this.set_h(hl >> 8);
    this.set_l(hl & 255);
  }
  call(w16) {
    this.push(this.pc);
    this.pc = w16;
  }
  ret() {
    return this.pc = this.pop();
  }
  pop() {
    const v = this.memory_read_word(this.sp);
    this.sp = this.sp + 2 & 65535;
    return v;
  }
  push(v) {
    this.sp = this.sp - 2 & 65535;
    this.memory_write_word(this.sp, v);
  }
  rst(addr) {
    this.push(this.pc);
    this.pc = addr;
  }
  execute(opcode) {
    let cpu_cycles = -1;
    switch (opcode) {
      default:
        alert("Oops! Unhandled opcode " + opcode.toString(16));
        break;
      case 0:
      case 8:
      case 16:
      case 24:
      case 32:
      case 40:
      case 48:
      case 56:
        cpu_cycles = 4;
        break;
      case 1:
      case 17:
      case 33:
      case 49:
        cpu_cycles = 10;
        this.set_rp(opcode >> 3, this.next_pc_word());
        break;
      case 2:
      case 18:
        cpu_cycles = 7;
        this.memory_write_byte(this.rp(opcode >> 3), this.a());
        break;
      case 3:
      case 19:
      case 35:
      case 51: {
        cpu_cycles = 5;
        const r = opcode >> 3;
        this.set_rp(r, this.rp(r) + 1 & 65535);
        break;
      }
      case 4:
      case 12:
      case 20:
      case 28:
      case 36:
      case 44:
      case 52:
      case 60:
        cpu_cycles = opcode != 52 ? 5 : 10;
        this.inr(opcode >> 3);
        break;
      case 5:
      case 13:
      case 21:
      case 29:
      case 37:
      case 45:
      case 53:
      case 61:
        cpu_cycles = opcode != 53 ? 5 : 10;
        this.dcr(opcode >> 3);
        break;
      case 6:
      case 14:
      case 22:
      case 30:
      case 38:
      case 46:
      case 54:
      case 62:
        cpu_cycles = opcode != 54 ? 7 : 10;
        this.set_reg(opcode >> 3, this.next_pc_byte());
        break;
      case 7: {
        cpu_cycles = 4;
        const a = this.a();
        this.cf = (a & 128) != 0 ? 1 : 0;
        this.set_a(a << 1 & 255 | this.cf);
        break;
      }
      case 9:
      case 25:
      case 41:
      case 57:
        cpu_cycles = 10;
        this.dad((opcode & 48) >> 3);
        break;
      case 10:
      case 26: {
        cpu_cycles = 7;
        const r = (opcode & 16) >> 3;
        this.set_a(this.memory_read_byte(this.rp(r)));
        break;
      }
      case 11:
      case 27:
      case 43:
      case 59: {
        cpu_cycles = 5;
        const r = (opcode & 48) >> 3;
        this.set_rp(r, this.rp(r) - 1 & 65535);
        break;
      }
      case 15:
        cpu_cycles = 4;
        this.cf = this.a() & 1;
        this.set_a(this.a() >> 1 | this.cf << 7);
        break;
      case 23: {
        cpu_cycles = 4;
        const w8 = this.cf;
        this.cf = (this.a() & 128) != 0 ? 1 : 0;
        this.set_a(this.a() << 1 | w8);
        break;
      }
      case 31: {
        cpu_cycles = 4;
        const w8 = this.cf;
        this.cf = this.a() & 1;
        this.set_a(this.a() >> 1 | w8 << 7);
        break;
      }
      case 34: {
        cpu_cycles = 16;
        const w16 = this.next_pc_word();
        this.memory_write_byte(w16, this.l());
        this.memory_write_byte(w16 + 1, this.h());
        break;
      }
      case 39: {
        cpu_cycles = 4;
        let carry = this.cf;
        let add = 0;
        const a = this.a();
        if (this.hf || (a & 15) > 9)
          add = 6;
        if (this.cf || a >> 4 > 9 || a >> 4 >= 9 && (a & 15) > 9) {
          add |= 96;
          carry = 1;
        }
        this.add_im8(add, 0);
        this.pf = this.parity_table[this.a()];
        this.cf = carry;
        break;
      }
      case 42: {
        cpu_cycles = 16;
        const w16 = this.next_pc_word();
        this.regs[5] = this.memory_read_byte(w16);
        this.regs[4] = this.memory_read_byte(w16 + 1);
        break;
      }
      case 47:
        cpu_cycles = 4;
        this.set_a(this.a() ^ 255);
        break;
      case 50:
        cpu_cycles = 13;
        this.memory_write_byte(this.next_pc_word(), this.a());
        break;
      case 55:
        cpu_cycles = 4;
        this.cf = 1;
        break;
      case 58:
        cpu_cycles = 13;
        this.set_a(this.memory_read_byte(this.next_pc_word()));
        break;
      case 63:
        cpu_cycles = 4;
        this.cf = this.cf ? 0 : 1;
        break;
      case 64:
      case 65:
      case 66:
      case 67:
      case 68:
      case 69:
      case 70:
      case 71:
      case 72:
      case 73:
      case 74:
      case 75:
      case 76:
      case 77:
      case 78:
      case 79:
      case 80:
      case 81:
      case 82:
      case 83:
      case 84:
      case 85:
      case 86:
      case 87:
      case 88:
      case 89:
      case 90:
      case 91:
      case 92:
      case 93:
      case 94:
      case 95:
      case 96:
      case 97:
      case 98:
      case 99:
      case 100:
      case 101:
      case 102:
      case 103:
      case 104:
      case 105:
      case 106:
      case 107:
      case 108:
      case 109:
      case 110:
      case 111:
      case 112:
      case 113:
      case 114:
      case 115:
      case 116:
      case 117:
      case 119:
      case 120:
      case 121:
      case 122:
      case 123:
      case 124:
      case 125:
      case 126:
      case 127: {
        const src = opcode & 7;
        const dst = opcode >> 3 & 7;
        cpu_cycles = src == 6 || dst == 6 ? 7 : 5;
        this.set_reg(dst, this.reg(src));
        break;
      }
      case 118:
        cpu_cycles = 7;
        this.pc = this.pc - 1 & 65535;
        break;
      case 128:
      case 129:
      case 130:
      case 131:
      case 132:
      case 133:
      case 134:
      case 135:
      case 136:
      case 137:
      case 138:
      case 139:
      case 140:
      case 141:
      case 142:
      case 143: {
        const r = opcode & 7;
        cpu_cycles = r != 6 ? 4 : 7;
        this.add(r, opcode & 8 ? this.cf : 0);
        break;
      }
      case 144:
      case 145:
      case 146:
      case 147:
      case 148:
      case 149:
      case 150:
      case 151:
      case 152:
      case 153:
      case 154:
      case 155:
      case 156:
      case 157:
      case 158:
      case 159: {
        const r = opcode & 7;
        cpu_cycles = r != 6 ? 4 : 7;
        this.sub(r, opcode & 8 ? this.cf : 0);
        break;
      }
      case 160:
      case 161:
      case 162:
      case 163:
      case 164:
      case 165:
      case 166:
      case 167: {
        const r = opcode & 7;
        cpu_cycles = r != 6 ? 4 : 7;
        this.ana(r);
        break;
      }
      case 168:
      case 169:
      case 170:
      case 171:
      case 172:
      case 173:
      case 174:
      case 175: {
        const r = opcode & 7;
        cpu_cycles = r != 6 ? 4 : 7;
        this.xra(r);
        break;
      }
      case 176:
      case 177:
      case 178:
      case 179:
      case 180:
      case 181:
      case 182:
      case 183: {
        const r = opcode & 7;
        cpu_cycles = r != 6 ? 4 : 7;
        this.ora(r);
        break;
      }
      case 184:
      case 185:
      case 186:
      case 187:
      case 188:
      case 189:
      case 190:
      case 191: {
        const r = opcode & 7;
        cpu_cycles = r != 6 ? 4 : 7;
        this.cmp(r);
        break;
      }
      case 192:
      case 200:
      case 208:
      case 216:
      case 224:
      case 232:
      case 240:
      case 248: {
        const flags = [this.zf, this.cf, this.pf, this.sf];
        const r = opcode >> 4 & 3;
        const direction = (opcode & 8) != 0 ? 1 : 0;
        cpu_cycles = 5;
        if (flags[r] == direction) {
          cpu_cycles = 11;
          this.ret();
        }
        break;
      }
      case 193:
      case 209:
      case 225:
      case 241: {
        cpu_cycles = 10;
        const r = (opcode & 48) >> 3;
        const w16 = this.pop();
        if (r != 6) {
          this.set_rp(r, w16);
        } else {
          this.set_a(w16 >> 8);
          this.retrieve_flags(w16 & 255);
        }
        break;
      }
      case 194:
      case 202:
      case 210:
      case 218:
      case 226:
      case 234:
      case 242:
      case 250: {
        cpu_cycles = 10;
        const flags = [this.zf, this.cf, this.pf, this.sf];
        const r = opcode >> 4 & 3;
        const direction = (opcode & 8) != 0 ? 1 : 0;
        const w16 = this.next_pc_word();
        this.pc = flags[r] == direction ? w16 : this.pc;
        break;
      }
      case 195:
      case 203:
        cpu_cycles = 10;
        this.pc = this.next_pc_word();
        break;
      case 196:
      case 204:
      case 212:
      case 220:
      case 228:
      case 236:
      case 244:
      case 252: {
        const flags = [this.zf, this.cf, this.pf, this.sf];
        const r = opcode >> 4 & 3;
        const direction = (opcode & 8) != 0 ? 1 : 0;
        const w16 = this.next_pc_word();
        cpu_cycles = 11;
        if (flags[r] == direction) {
          cpu_cycles = 17;
          this.call(w16);
        }
        break;
      }
      case 197:
      case 213:
      case 229:
      case 245: {
        cpu_cycles = 11;
        const r = (opcode & 48) >> 3;
        const w16 = r != 6 ? this.rp(r) : this.a() << 8 | this.store_flags();
        this.push(w16);
        break;
      }
      case 198:
        cpu_cycles = 7;
        this.add_im8(this.next_pc_byte(), 0);
        break;
      case 199:
      case 207:
      case 215:
      case 223:
      case 231:
      case 239:
      case 247:
      case 255:
        this.rst(opcode & 56);
        cpu_cycles = 11;
        break;
      case 201:
      case 217:
        cpu_cycles = 10;
        this.ret();
        break;
      case 205:
      case 221:
      case 237:
      case 253:
        cpu_cycles = 17;
        this.call(this.next_pc_word());
        break;
      case 206:
        cpu_cycles = 7;
        this.add_im8(this.next_pc_byte(), this.cf);
        break;
      case 211:
        cpu_cycles = 10;
        this.io.output(this.next_pc_byte(), this.a());
        break;
      case 214:
        cpu_cycles = 7;
        this.sub_im8(this.next_pc_byte(), 0);
        break;
      case 219:
        cpu_cycles = 10;
        this.set_a(this.io.input(this.next_pc_byte()));
        break;
      case 222:
        cpu_cycles = 7;
        this.sub_im8(this.next_pc_byte(), this.cf);
        break;
      case 227: {
        cpu_cycles = 18;
        const w16 = this.memory_read_word(this.sp);
        this.memory_write_word(this.sp, this.hl());
        this.set_l(w16 & 255);
        this.set_h(w16 >> 8);
        break;
      }
      case 230:
        cpu_cycles = 7;
        this.ana_im8(this.next_pc_byte());
        break;
      case 233:
        cpu_cycles = 5;
        this.pc = this.hl();
        break;
      case 235: {
        cpu_cycles = 4;
        const l = this.l();
        this.set_l(this.e());
        this.set_e(l);
        const h = this.h();
        this.set_h(this.d());
        this.set_d(h);
        break;
      }
      case 238:
        cpu_cycles = 7;
        this.xra_im8(this.next_pc_byte());
        break;
      case 243:
      case 251:
        cpu_cycles = 4;
        this.iff = (opcode & 8) != 0 ? 1 : 0;
        this.io.interrupt(this.iff);
        break;
      case 246:
        cpu_cycles = 7;
        this.ora_im8(this.next_pc_byte());
        break;
      case 249:
        cpu_cycles = 5;
        this.sp = this.hl();
        break;
      case 254:
        cpu_cycles = 7;
        this.cmp_im8(this.next_pc_byte());
        break;
    }
    return cpu_cycles;
  }
  instruction() {
    return this.execute(this.next_pc_byte());
  }
  jump(addr) {
    this.pc = addr & 65535;
  }
}

// src/lib/core/rk86_file_parser.ts
var extract_rk86_word = function(v, i) {
  return (v[i] & 255) << 8 | v[i + 1] & 255;
};
var to_text = (binary) => binary.reduce((a, x) => a + String.fromCharCode(x), "");
var is_hex_file = (image) => to_text(image.slice(0, 6)) === "#!rk86";
var parse = (binary) => {
  try {
    if (!binary)
      return { ok: false };
    if (binary instanceof Uint8Array)
      binary = Array.from(binary);
    const text = to_text(binary);
    return { ok: true, json: JSON.parse(text) };
  } catch {
    return { ok: false };
  }
};
var convert_hex_to_binary = function(text) {
  const lines = text.split(`
`).filter((line) => line.trim().length).filter((line) => {
    const c = line.trim()[0];
    return c !== ";" && c !== "#" && c !== "!";
  });
  const image = [];
  for (const line of lines) {
    const hex_line = line.slice(5).trim();
    const binary_line = hex_line.split(" ").map((v) => parseInt(v, 16));
    image.push(...binary_line);
  }
  return image;
};
var file_ext = (filename) => {
  const groups = filename.match(".*\\.(.*)$");
  return groups ? groups[1] : "";
};
var parse_rk86_binary = (name, input) => {
  let file = {};
  file.name = name.split("/").slice(-1)[0];
  let image = input;
  if (is_hex_file(image)) {
    const text = to_text(image);
    image = convert_hex_to_binary(text);
    file = { ...file, ...extact_metadata(text) };
    if (file.start != null)
      file.start = parseInt(file.start, 16);
    if (file.entry != null)
      file.entry = parseInt(file.entry, 16);
  }
  if (image.length > 65536) {
    throw new Error(`\u043E\u0448\u0438\u0431\u043A\u0430: \u0434\u043B\u0438\u043D\u0430 \u0444\u0430\u0439\u043B\u0430 [${file.name}] ${image.length} \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 65556`);
  }
  const ext = file_ext(file.name);
  if (ext === "bin" || ext === "") {
    file.size = image.length;
    if (file.start == null) {
      file.start = file.name.match(/^mon/) ? 65536 - file.size : 0;
    }
    file.end = file.start + file.size - 1;
    file.image = image;
    if (file.entry == null) {
      file.entry = file.start;
    }
  } else {
    let i = 0;
    if ((image[i] & 255) == 230)
      ++i;
    file.start = extract_rk86_word(image, i);
    file.end = extract_rk86_word(image, i + 2);
    i += 4;
    file.size = file.end - file.start + 1;
    file.image = image.slice(i, i + file.size);
    file.entry = file.entry != null ? file.entry : file.start;
    if (file.name == "PVO.GAM")
      file.entry = 13312;
    if (file.name == "DSSM-CPM.RKR")
      file.entry = 256;
    if (file.name == "football.rka")
      file.entry = 256;
  }
  return file;
};
function extact_metadata(text) {
  const initial = {};
  return [...text.matchAll(/!([^ =\t\n\r]+?)=([^ \t\r\n]+)/g)].map((group) => group.slice(1)).reduce((a, [key, value]) => (a[key] = value, a), initial);
}

// src/lib/core/rk86_charmap.ts
var charMap = {
  0: " ",
  1: "\u2598",
  2: "\u259D",
  3: "\u2580",
  4: "\u2597",
  5: "\u259A",
  6: "\u2590",
  7: "\u259C",
  8: " ",
  9: "\u273F",
  10: " ",
  11: "\u2191",
  12: " ",
  13: " ",
  14: "\u25B6",
  15: "\u25BC",
  16: "\u2596",
  17: "\u258C",
  18: "\u259E",
  19: "\u259B",
  20: "\u2584",
  21: "\u2599",
  22: "\u259F",
  23: "\u2588",
  24: " ",
  25: " ",
  26: " ",
  27: "\u2502",
  28: "\u2500",
  29: "\u25C0",
  30: "\u2310",
  31: " ",
  32: " ",
  33: "!",
  34: '"',
  35: "#",
  36: "$",
  37: "%",
  38: "&",
  39: "'",
  40: "(",
  41: ")",
  42: "*",
  43: "+",
  44: ",",
  45: "-",
  46: ".",
  47: "/",
  48: "0",
  49: "1",
  50: "2",
  51: "3",
  52: "4",
  53: "5",
  54: "6",
  55: "7",
  56: "8",
  57: "9",
  58: ":",
  59: ";",
  60: "<",
  61: "=",
  62: ">",
  63: "?",
  64: "@",
  65: "A",
  66: "B",
  67: "C",
  68: "D",
  69: "E",
  70: "F",
  71: "G",
  72: "H",
  73: "I",
  74: "J",
  75: "K",
  76: "L",
  77: "M",
  78: "N",
  79: "O",
  80: "P",
  81: "Q",
  82: "R",
  83: "S",
  84: "T",
  85: "U",
  86: "V",
  87: "W",
  88: "X",
  89: "Y",
  90: "Z",
  91: "[",
  92: "\\",
  93: "]",
  94: "^",
  95: "_",
  96: "\u042E",
  97: "\u0410",
  98: "\u0411",
  99: "\u0426",
  100: "\u0414",
  101: "\u0415",
  102: "\u0424",
  103: "\u0413",
  104: "\u0425",
  105: "\u0418",
  106: "\u0419",
  107: "\u041A",
  108: "\u041B",
  109: "\u041C",
  110: "\u041D",
  111: "\u041E",
  112: "\u041F",
  113: "\u042F",
  114: "\u0420",
  115: "\u0421",
  116: "\u0422",
  117: "\u0423",
  118: "\u0416",
  119: "\u0412",
  120: "\u042C",
  121: "\u042B",
  122: "\u0417",
  123: "\u0428",
  124: "\u042D",
  125: "\u0429",
  126: "\u0427",
  127: "\u2588"
};
for (let i = 0;i < 128; i++)
  charMap[128 + i] = charMap[i];
var SECOND_SET = [
  " \u251B\u250F\u2513\u2523\u252B\u2533\u253B\u2503\u2501 \u254B\u2517 \u2193\u2191\u2192\u2190\u2665\u2660\u2663\u2666\u2605\u2690\xB7\xB7\u2609\xB7\xB7\u273F\xB7\xB7",
  ` !"#$%&'()*+,-./0123456789:;<=>?`,
  "\u044E\u0430\u0431\u0446\u0434\u0435\u0444\u0433\u0445\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u043F\u044F\u0440\u0441\u0442\u0443\u0436\u0432\u044C\u044B\u0437\u0448\u044D\u0449\u0447\u2588",
  "\u042E\u0410\u0411\u0426\u0414\u0415\u0424\u0413\u0425\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u042F\u0420\u0421\u0422\u0423\u0416\u0412\u042C\u042B\u0417\u0428\u042D\u0429\u0427\u2588"
].join("");
function second_set_char(byte) {
  return SECOND_SET[byte & 127];
}
var APOGEY_SECOND_SET = [
  " \u2598\u2580\u2580\u259D\u2580\u2580\u2580\u2596\u258C\u259B\u259B\u259E\u259B\u259B\u259B\u2584\u2599\u2588\u2588\u259F\u2588\u2588\u2588\u2584\u2599\u2588\u2588\u259F\u2588\u2588\u2588",
  "\u2597\u259A\u259C\u259C\u2590\u259C\u259C\u259C\u2584\u2599\u2588\u2588\u259F\u2588\u2588\u2588\u2584\u2599\u2588\u2588\u259F\u2588\u2588\u2588\u2584\u2599\u2588\u2588\u259F\u2588\u2588\u2588",
  "\u2598\u2598\u258C\u259B\u259E\u259F\u2590\u2597\u2597\u2596\u2596\u258C\u2599\u259A\u259C\u2590\u259D\u259D\u258C\u258C\u258C\u2590\u2590\u2590\u2500\u2500\u2500\u2500\u259A\u259E\u259B\u2599",
  "\u259C\u259F\u2588\u2599\u259F\u259B\u259C\u2588\u2588\u258C\u2590\u258C\u2590\u2588\u2588\u2598\u2596\u259D\u2597\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2592\u2592"
].join("");
function apogey_second_set_char(byte) {
  return APOGEY_SECOND_SET[byte & 127];
}
function screen_char({ memory, screen }) {
  if (!screen.charset)
    return rk86char;
  return memory.computer.charset_inte ? apogey_second_set_char : second_set_char;
}
function rk86char(byte) {
  return charMap[byte & 255] ?? "\xB7";
}

// src/lib/core/rk86_keyboard.ts
var RK86_KEYBOARD = {
  keys: {
    F8: [0, 1],
    F9: [0, 2],
    F5: [0, 4],
    F1: [0, 8],
    F2: [0, 16],
    F3: [0, 32],
    F4: [0, 64],
    Tab: [1, 1],
    Backquote: [1, 2],
    Enter: [1, 4],
    Backspace: [1, 8],
    ArrowLeft: [1, 16],
    ArrowUp: [1, 32],
    ArrowRight: [1, 64],
    ArrowDown: [1, 128],
    Digit0: [2, 1],
    Digit1: [2, 2],
    Digit2: [2, 4],
    Digit3: [2, 8],
    Digit4: [2, 16],
    Digit5: [2, 32],
    Digit6: [2, 64],
    Digit7: [2, 128],
    Digit8: [3, 1],
    Digit9: [3, 2],
    F6: [3, 4],
    Semicolon: [3, 8],
    Comma: [3, 16],
    Minus: [3, 32],
    Period: [3, 64],
    Slash: [3, 128],
    F7: [4, 1],
    KeyA: [4, 2],
    KeyB: [4, 4],
    KeyC: [4, 8],
    KeyD: [4, 16],
    KeyE: [4, 32],
    KeyF: [4, 64],
    KeyG: [4, 128],
    KeyH: [5, 1],
    KeyI: [5, 2],
    KeyJ: [5, 4],
    KeyK: [5, 8],
    KeyL: [5, 16],
    KeyM: [5, 32],
    KeyN: [5, 64],
    KeyO: [5, 128],
    KeyP: [6, 1],
    KeyQ: [6, 2],
    KeyR: [6, 4],
    KeyS: [6, 8],
    KeyT: [6, 16],
    KeyU: [6, 32],
    KeyV: [6, 64],
    KeyW: [6, 128],
    KeyX: [7, 1],
    KeyY: [7, 2],
    KeyZ: [7, 4],
    BracketLeft: [7, 8],
    Backslash: [7, 16],
    BracketRight: [7, 32],
    Quote: [7, 64],
    Space: [7, 128]
  },
  shift: 32,
  ctrl: 64,
  ruslat: 128
};
var MIKROSHA_MATRIX = [
  "Space F5 Tab Backquote Enter F9 ArrowLeft ArrowRight",
  "ArrowUp ArrowDown F8 F1 F2 F3 F4 Insert",
  "Digit0 Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7",
  "Digit8 Digit9 F6 Semicolon Comma Minus Period Slash",
  "F7 KeyA KeyB KeyC KeyD KeyE KeyF KeyG",
  "KeyH KeyI KeyJ KeyK KeyL KeyM KeyN KeyO",
  "KeyP KeyQ KeyR KeyS KeyT KeyU KeyV KeyW",
  "KeyX KeyY KeyZ BracketLeft Backslash BracketRight Quote Backspace"
];
var MIKROSHA_KEYBOARD = {
  keys: Object.fromEntries(MIKROSHA_MATRIX.flatMap((row, bit) => row.split(" ").map((code, line) => [code, [line, 1 << bit]]))),
  shift: 128,
  ctrl: 64,
  ruslat: 32
};

class Keyboard {
  layout = RK86_KEYBOARD;
  state;
  modifiers;
  modifier(code) {
    if (code === "ShiftLeft" || code === "ShiftRight")
      return this.layout.shift;
    if (code === "ControlLeft")
      return this.layout.ctrl;
    if (code === "F10")
      return this.layout.ruslat;
    return 0;
  }
  keydown = (code) => {
    this.modifiers &= ~this.modifier(code);
    const key = this.layout.keys[code];
    if (key)
      this.state[key[0]] &= ~key[1];
  };
  keyup = (code) => {
    this.modifiers |= this.modifier(code);
    const key = this.layout.keys[code];
    if (key)
      this.state[key[0]] |= key[1];
  };
  onkeydown = (code) => this.keydown(code);
  onkeyup = (code) => this.keyup(code);
  constructor() {
    this.reset();
  }
  reset() {
    this.state = [255, 255, 255, 255, 255, 255, 255, 255];
    this.modifiers = 255;
  }
  export() {
    const h8 = (n) => "0x" + hex8(n);
    return {
      state: this.state.map(h8),
      modifiers: h8(this.modifiers)
    };
  }
  import(snapshot) {
    this.state = snapshot.state.map(fromHex);
    this.modifiers = fromHex(snapshot.modifiers);
  }
}

// src/lib/core/rk86_profile.ts
var CLASSIC_PROFILE_NAME = "RK86_CLASSIC";
var PERIPHERAL_WINDOW = 8192;
var PERIPHERAL_WINDOWS = [8192, 4096, 2048, 1024, 512, 256];
var PERIPHERAL_WINDOW_LABEL = "\u041E\u043A\u043D\u043E \u043F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u0438";
function peripheralWindowLabel(window) {
  return window >= 1024 ? `${window / 1024} \u041A\u0411` : `${window} \u0431\u0430\u0439\u0442`;
}
function peripheralWindowMask(window) {
  return 65536 - window & 65535;
}
var RK86_CLASSIC = Object.freeze({
  name: CLASSIC_PROFILE_NAME,
  ram_end: 32767,
  rom_start: 57344,
  boot_address: 63488,
  keyboard_ppi_base: 32768,
  crtc_base: 49152,
  dma_base: 57344,
  peripheral_window: PERIPHERAL_WINDOW
});
var PROFILE_ADDRESS_FIELDS = ["ram_end", "rom_start", "boot_address", "keyboard_ppi_base", "crtc_base", "dma_base"];
var PROFILE_FIELD_LABELS = {
  ram_end: "\u041E\u0417\u0423 \u0434\u043E",
  rom_start: "\u041F\u0417\u0423 \u043E\u0442",
  boot_address: "\u0410\u0434\u0440\u0435\u0441 \u0437\u0430\u043F\u0443\u0441\u043A\u0430",
  keyboard_ppi_base: "\u041F\u041F\u0418 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B (\u0412\u041255)",
  crtc_base: "\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440 \u044D\u043A\u0440\u0430\u043D\u0430 (\u0412\u041375)",
  dma_base: "\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440 \u041F\u0414\u041F (\u0412\u042257)"
};
function exportProfile(profile) {
  const h16 = (n) => "0x" + n.toString(16).toUpperCase().padStart(4, "0");
  const result = { name: profile.name };
  for (const field of PROFILE_ADDRESS_FIELDS)
    result[field] = h16(profile[field]);
  result.peripheral_window = h16(profile.peripheral_window);
  return result;
}
function profilesEqual(a, b) {
  return a.name === b.name && a.peripheral_window === b.peripheral_window && PROFILE_ADDRESS_FIELDS.every((field) => a[field] === b[field]);
}
var is16bit = (v) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 65535;
function validateProfile(profile) {
  const errors = [];
  const name = typeof profile.name === "string" ? profile.name.trim() : "";
  if (!name)
    errors.push("\u0438\u043C\u044F \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u044B\u043C");
  else if (name.length > 32)
    errors.push("\u0438\u043C\u044F \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u0434\u043B\u0438\u043D\u043D\u0435\u0435 32 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432");
  for (const field of PROFILE_ADDRESS_FIELDS) {
    if (!is16bit(profile[field]))
      errors.push(`${PROFILE_FIELD_LABELS[field]}: \u0430\u0434\u0440\u0435\u0441 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0432 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0435 0000-FFFF`);
  }
  if (!PERIPHERAL_WINDOWS.includes(profile.peripheral_window)) {
    errors.push(`${PERIPHERAL_WINDOW_LABEL}: \u0440\u0430\u0437\u043C\u0435\u0440 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0434\u043D\u0438\u043C \u0438\u0437 ${PERIPHERAL_WINDOWS.map(peripheralWindowLabel).join(", ")}`);
  }
  if (errors.length)
    return errors;
  const window = profile.peripheral_window;
  const windowHex = window.toString(16).toUpperCase();
  if (profile.ram_end >= profile.rom_start)
    errors.push("\u041E\u0417\u0423 \u0434\u043E\u043B\u0436\u043D\u043E \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0442\u044C\u0441\u044F \u0440\u0430\u043D\u044C\u0448\u0435 \u043D\u0430\u0447\u0430\u043B\u0430 \u041F\u0417\u0423");
  if (profile.boot_address < profile.rom_start)
    errors.push("\u0430\u0434\u0440\u0435\u0441 \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u043B\u0435\u0436\u0430\u0442\u044C \u0432 \u041F\u0417\u0423");
  const bases = ["keyboard_ppi_base", "crtc_base", "dma_base"];
  for (const field of bases) {
    const base = profile[field];
    const label = PROFILE_FIELD_LABELS[field];
    if (base % window !== 0)
      errors.push(`${label}: \u0431\u0430\u0437\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u043A\u0440\u0430\u0442\u043D\u0430 ${windowHex}`);
    if (base <= profile.ram_end)
      errors.push(`${label}: \u043E\u043A\u043D\u043E \u043F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u0438 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442\u0441\u044F \u0441 \u041E\u0417\u0423`);
  }
  for (let i = 0;i < bases.length; i++) {
    for (let j = i + 1;j < bases.length; j++) {
      if (profile[bases[i]] === profile[bases[j]]) {
        errors.push(`${PROFILE_FIELD_LABELS[bases[i]]} \u0438 ${PROFILE_FIELD_LABELS[bases[j]]}: \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u0430\u044F \u0431\u0430\u0437\u0430`);
      }
    }
  }
  return errors;
}
function normalizeProfile(raw) {
  if (!raw || typeof raw !== "object")
    return null;
  const source = raw;
  if (typeof source.name !== "string")
    return null;
  const profile = { name: source.name.trim() };
  for (const field of PROFILE_ADDRESS_FIELDS) {
    const value = source[field];
    let number;
    if (typeof value === "number")
      number = value;
    else if (typeof value === "string" && /^(0x)?[0-9a-f]{1,4}$/i.test(value.trim())) {
      number = parseInt(value.trim().replace(/^0x/i, ""), 16);
    } else if (field === "boot_address" && value === undefined) {
      number = RK86_CLASSIC.boot_address;
    } else
      return null;
    if (!is16bit(number))
      return null;
    profile[field] = number;
  }
  const window = source.peripheral_window;
  if (window === undefined)
    profile.peripheral_window = PERIPHERAL_WINDOW;
  else if (typeof window === "number")
    profile.peripheral_window = window;
  else if (typeof window === "string" && /^(0x)?[0-9a-f]{1,5}$/i.test(window.trim())) {
    profile.peripheral_window = parseInt(window.trim().replace(/^0x/i, ""), 16);
  } else
    return null;
  if (!Number.isInteger(profile.peripheral_window) || profile.peripheral_window <= 0)
    return null;
  return profile;
}

// src/lib/core/rk86_computers.ts
var RK86 = Object.freeze({
  id: "rk86",
  name: "\u0420\u0430\u0434\u0438\u043E-86\u0420\u041A",
  profile: RK86_CLASSIC,
  keyboard: RK86_KEYBOARD,
  color_mode: DEFAULT_COLOR_MODE,
  keyboard_select_port: 0,
  keyboard_data_port: 1
});
var MIKROSHA = Object.freeze({
  id: "mikrosha",
  name: "\u041C\u0438\u043A\u0440\u043E\u0448\u0430",
  profile: Object.freeze({
    name: "MIKROSHA",
    ram_end: 32767,
    rom_start: 63488,
    boot_address: 63488,
    keyboard_ppi_base: 49152,
    crtc_base: 53248,
    dma_base: 63488,
    peripheral_window: 2048
  }),
  keyboard: MIKROSHA_KEYBOARD,
  color_mode: "mono",
  keyboard_select_port: 1,
  keyboard_data_port: 0,
  timer_base: 55296,
  timer_speaker: "switched",
  charset_ppi_base: 51200,
  tape_half_bit_ticks: 1264
});
var APOGEY = Object.freeze({
  id: "apogey",
  name: "\u0410\u043F\u043E\u0433\u0435\u0439 \u0411\u041A-01",
  profile: Object.freeze({
    name: "APOGEY",
    ram_end: 60415,
    rom_start: 61440,
    boot_address: 63488,
    keyboard_ppi_base: 60672,
    crtc_base: 61184,
    dma_base: 61440,
    peripheral_window: 256
  }),
  keyboard: RK86_KEYBOARD,
  color_mode: "color3",
  keyboard_select_port: 0,
  keyboard_data_port: 1,
  timer_base: 60416,
  timer_speaker: "mixed",
  charset_inte: true,
  dma_window: 4096
});
var COMPUTERS = [RK86, MIKROSHA, APOGEY];
function computerOfFile(name) {
  if (/\.rkm$/i.test(name))
    return MIKROSHA;
  if (/\.rka$/i.test(name))
    return APOGEY;
  return;
}
function computerById(id) {
  return COMPUTERS.find((computer) => computer.id === id);
}

// src/lib/core/rk86_font.ts
function font_image_from_rom(rom) {
  const HEADER = 62;
  const bmp = new Uint8Array(HEADER + rom.length * 4);
  const view = new DataView(bmp.buffer);
  bmp.set([66, 77]);
  view.setUint32(2, bmp.length, true);
  view.setUint32(10, HEADER, true);
  view.setUint32(14, 40, true);
  view.setInt32(18, 8, true);
  view.setInt32(22, rom.length, true);
  view.setUint16(26, 1, true);
  view.setUint16(28, 1, true);
  view.setUint32(34, rom.length * 4, true);
  bmp.set([255, 255, 255], 58);
  for (let i = 0;i < rom.length; i++)
    bmp[HEADER + (rom.length - 1 - i) * 4] = ~rom[i] & 63;
  return "data:image/bmp;base64," + btoa(String.fromCharCode(...bmp));
}
function rk86_font_image() {
  return "data:image/bmp;base64," + "Qk0+IAAAAAAAAD4AAAAoAAAACAAAAAAIAAABAAEAAAAAAAAgAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAP///wAAAAAAGAAAABgAAAB+AAAAfgAAABgAAAAYAAAA" + "AAAAAAAAAAABAAAAAQAAAA8AAAAJAAAACQAAAAAAAAAAAAAAAQAAAD8AAAAq" + "AAAAKgAAACoAAAAqAAAAAAAAAAAAAAAAAAAADgAAAAEAAAAHAAAAAQAAAA4A" + "AAAAAAAAAAAAAAAAAAAfAAAAFQAAABUAAAAVAAAAFQAAAAAAAAAAAAAAAAAA" + "AA4AAAABAAAAAgAAAAkAAAAGAAAAAAAAAAAAAAAAAAAAGQAAABUAAAAZAAAA" + "EQAAABEAAAAAAAAAAAAAAAAAAAAOAAAACQAAAA4AAAAIAAAACAAAAAAAAAAA" + "AAAAAAAAAA4AAAAJAAAADgAAAAkAAAAOAAAAAAAAAAAAAAAAAAAAFQAAABUA" + "AAAOAAAAFQAAABUAAAAAAAAAAAAAAAAAAAAOAAAAAQAAAAcAAAAJAAAACQAA" + "AAAAAAAAAAAAAAAAAAQAAAAEAAAABAAAAAQAAAAfAAAAAAAAAAAAAAAAAAAA" + "BwAAAAgAAAAIAAAACAAAAAcAAAAAAAAAAAAAAAgAAAAIAAAACAAAAA4AAAAJ" + "AAAADgAAAAAAAAAAAAAAAAAAAAkAAAAFAAAABwAAAAkAAAAHAAAAAAAAAAAA" + "AAAAAAAACQAAAAkAAAAJAAAACQAAAA8AAAAAAAAAAAAAAAAAAAAGAAAACQAA" + "AAkAAAAJAAAABgAAAAAAAAAAAAAAAAAAAAkAAAAJAAAADwAAAAkAAAAJAAAA" + "AAAAAAAAAAAAAAAAEQAAABUAAAAVAAAAGwAAABEAAAAAAAAAAAAAAAAAAAAJ" + "AAAACQAAAAkAAAAFAAAAAwAAAAAAAAAAAAAAAAAAAAkAAAAKAAAADAAAAAoA" + "AAAJAAAAAAAAAAAAAAAAAAAACQAAAA0AAAALAAAACQAAAAkAAAAAAAAABgAA" + "AAAAAAAJAAAADQAAAAsAAAAJAAAACQAAAAAAAAAAAAAAAAAAAAkAAAAJAAAA" + "BgAAAAYAAAAJAAAAAAAAAAAAAAAAAAAACAAAAAgAAAAIAAAACAAAAA8AAAAA" + "AAAAAAAAAAQAAAAEAAAADgAAABUAAAAOAAAABAAAAAAAAAAAAAAAAAAAAAcA" + "AAAIAAAADgAAAAkAAAAGAAAAAAAAAAAAAAAAAAAADwAAAAEAAAAHAAAACQAA" + "AAYAAAAAAAAAAAAAAAEAAAAfAAAAEgAAABIAAAASAAAAEgAAAAAAAAAAAAAA" + "AAAAAA4AAAAJAAAADgAAAAgAAAAHAAAAAAAAAAAAAAAAAAAABgAAAAkAAAAH" + "AAAAAQAAAA4AAAAAAAAAAAAAAAAAAAASAAAAFQAAAB0AAAAVAAAAEgAAAAAA" + "AAAAAAAAAAAAAAQAAAAMAAAAHgAAAD8AAAAeAAAADAAAAAgAAAAAAAAAAQAA" + "AAMAAAAPAAAADAAAAAgAAAAAAAAAAAAAAAAAAAARAAAACAAAAAgAAAAEAAAA" + "CAAAAAgAAAAQAAAAAAAAAAgAAAAIAAAACAAAAAAAAAAIAAAACAAAAAgAAAAA" + "AAAAAQAAAAIAAAACAAAABAAAAAIAAAACAAAAAQAAAAAAAAAPAAAACAAAAAYA" + "AAABAAAADwAAAAAAAAAAAAAAAAAAAA4AAAABAAAABwAAAAkAAAAJAAAAAAAA" + "AAAAAAAAAAAAEQAAAAoAAAACAAAACgAAABEAAAAAAAAAAAAAAAAAAAAKAAAA" + "FQAAABUAAAARAAAAEQAAAAAAAAAAAAAAAAAAAAQAAAAKAAAAEQAAABEAAAAR" + "AAAAAAAAAAAAAAAAAAAADgAAABEAAAARAAAAEQAAABEAAAAAAAAAAAAAAAAA" + "AAAGAAAACQAAAAgAAAAIAAAAHAAAAAgAAAAIAAAAAAAAAA4AAAABAAAABgAA" + "AAgAAAAHAAAAAAAAAAAAAAAAAAAACAAAAAgAAAAIAAAACQAAAA4AAAAAAAAA" + "AAAAAAAAAAABAAAABwAAAAkAAAAJAAAABwAAAAAAAAAAAAAAAAAAAAgAAAAO" + "AAAACQAAAAkAAAAOAAAAAAAAAAAAAAAAAAAABgAAAAkAAAAJAAAACQAAAAYA" + "AAAAAAAAAAAAAAAAAAAJAAAACQAAAAkAAAAJAAAADgAAAAAAAAAAAAAAAAAA" + "ABUAAAAVAAAAFQAAABUAAAAaAAAAAAAAAAAAAAAAAAAABwAAAAIAAAACAAAA" + "AgAAAAIAAAACAAAABgAAAAAAAAAJAAAACgAAAAwAAAAKAAAACQAAAAgAAAAI" + "AAAAAAAAAAYAAAAJAAAAAQAAAAEAAAABAAAAAAAAAAEAAAAAAAAABwAAAAIA" + "AAACAAAAAgAAAAYAAAAAAAAAAgAAAAAAAAAJAAAACQAAAAkAAAAJAAAADgAA" + "AAgAAAAIAAAAAAAAAA4AAAABAAAABwAAAAkAAAAHAAAAAAAAAAAAAAAAAAAA" + "CAAAAAgAAAAIAAAAHAAAAAgAAAAJAAAABgAAAAAAAAAHAAAACAAAAA4AAAAJ" + "AAAABgAAAAAAAAAAAAAAAAAAAAcAAAAJAAAACQAAAAkAAAAHAAAAAQAAAAEA" + "AAAAAAAABwAAAAgAAAAIAAAACAAAAAcAAAAAAAAAAAAAAAAAAAAOAAAACQAA" + "AAkAAAAJAAAADgAAAAgAAAAIAAAAAAAAAA0AAAASAAAAEgAAABIAAAAOAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAIAAAAEAAAAAAAAAAE" + "AAAAAAAAAAQAAAACAAAAAQAAABEAAAAOAAAAAAAAAAgAAAAEAAAAAgAAAAEA" + "AAACAAAABAAAAAgAAAAAAAAAAAAAAAAAAAAfAAAAAAAAAB8AAAAAAAAAAAAA" + "AAAAAAACAAAABAAAAAgAAAAQAAAACAAAAAQAAAACAAAAAAAAAAgAAAAEAAAA" + "DAAAAAwAAAAAAAAADAAAAAwAAAAAAAAADAAAAAwAAAAAAAAAAAAAAAwAAAAM" + "AAAAAAAAAAAAAAAcAAAAAgAAAAEAAAAPAAAAEQAAABEAAAAOAAAAAAAAAA4A" + "AAARAAAAEQAAAA4AAAARAAAAEQAAAA4AAAAAAAAACAAAAAgAAAAIAAAABAAA" + "AAIAAAABAAAAHwAAAAAAAAAOAAAAEQAAABEAAAAeAAAAEAAAAAgAAAAHAAAA" + "AAAAAA4AAAARAAAAAQAAAAEAAAAeAAAAEAAAAB8AAAAAAAAAAgAAAAIAAAAf" + "AAAAEgAAAAoAAAAGAAAAAgAAAAAAAAAOAAAAEQAAAAEAAAAGAAAAAgAAAAEA" + "AAAfAAAAAAAAAB8AAAAQAAAACAAAAAYAAAABAAAAEQAAAA4AAAAAAAAADgAA" + "AAQAAAAEAAAABAAAAAQAAAAMAAAABAAAAAAAAAAOAAAAEQAAABkAAAAVAAAA" + "EwAAABEAAAAOAAAAAAAAAAAAAAAQAAAACAAAAAQAAAACAAAAAQAAAAAAAAAA" + "AAAADAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAfAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAEAAAADAAAAAwAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAQAAAAEAAAAHwAAAAQAAAAEAAAAAAAAAAAAAAAAAAAA" + "BAAAABUAAAAOAAAAFQAAAAQAAAAAAAAAAAAAAAgAAAAEAAAAAgAAAAIAAAAC" + "AAAABAAAAAgAAAAAAAAAAgAAAAQAAAAIAAAACAAAAAgAAAAEAAAAAgAAAAAA" + "AAAAAAAAAAAAAAAAAAAEAAAAAgAAAAYAAAAGAAAAAAAAAA0AAAASAAAAFQAA" + "AAwAAAAKAAAACgAAAAQAAAAAAAAAAwAAABMAAAAIAAAABAAAAAIAAAAZAAAA" + "GAAAAAAAAAAEAAAAHgAAAAUAAAAOAAAAFAAAAA8AAAAEAAAAAAAAAAoAAAAK" + "AAAAHwAAAAoAAAAfAAAACgAAAAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoA" + "AAAKAAAACgAAAAAAAAAEAAAAAAAAAAQAAAAEAAAABAAAAAQAAAAEAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAUAAAAFAAAABQAAAD0AAAAnAAAAIAAAACAAAAA4" + "AAAABAAAAAwAAAAdAAAAPwAAAD8AAAAdAAAADAAAAAQAAAAAAAAAAAAAAAAA" + "AAA/AAAAPwAAAAAAAAAAAAAAAAAAAAwAAAAMAAAADAAAAAwAAAAMAAAADAAA" + "AAwAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAPwAAAD8AAAA/AAAAPwAAAD8AAAA/AAAAPwAAAD8A" + "AAA/AAAAPwAAAD8AAAA/AAAABwAAAAcAAAAHAAAABwAAAD8AAAA/AAAAPwAA" + "AD8AAAA4AAAAOAAAADgAAAA4AAAAPwAAAD8AAAA/AAAAPwAAAAAAAAAAAAAA" + "AAAAAAAAAAA4AAAAOAAAADgAAAA4AAAAPwAAAD8AAAA/AAAAPwAAADgAAAA4" + "AAAAOAAAADgAAAAHAAAABwAAAAcAAAAHAAAAOAAAADgAAAA4AAAAOAAAADgA" + "AAA4AAAAOAAAADgAAAA4AAAAOAAAADgAAAA4AAAAAAAAAAAAAAAAAAAAAAAA" + "AAwAAAAeAAAAPwAAAAwAAAAMAAAADAAAAAwAAAAMAAAACAAAAAwAAAAuAAAA" + "PwAAAD8AAAAuAAAADAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAwA" + "AAAMAAAADAAAAAwAAAA/AAAAHgAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAACEAAAASAAAADAAAAAwAAAAtAAAAPwAAAAwAAAAMAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAABwAAAAcAAAAH" + "AAAAPwAAAD8AAAA/AAAAPwAAAAcAAAAHAAAABwAAAAcAAAAHAAAABwAAAAcA" + "AAAHAAAABwAAAAcAAAAHAAAABwAAADgAAAA4AAAAOAAAADgAAAAHAAAABwAA" + "AAcAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAA" + "PwAAAD8AAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAHAAAABwAAAAcAAAAA" + "AAAAAAAAAAAAAAAAAAAAOAAAADgAAAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8AAAA/AAAAPwAAAD8AAAA/AAAAPwAA" + "AD8AAAAAAAAAAQAAAAEAAAABAAAAHwAAABEAAAARAAAAEQAAAAAAAAABAAAA" + "HwAAABUAAAAVAAAAFQAAABUAAAAVAAAAAAAAAA4AAAARAAAAAQAAAAcAAAAB" + "AAAAEQAAAA4AAAAAAAAAHwAAABUAAAAVAAAAFQAAABUAAAAVAAAAEQAAAAAA" + "AAAOAAAAEQAAAAEAAAAGAAAAEQAAABEAAAAOAAAAAAAAABkAAAAVAAAAFQAA" + "ABkAAAARAAAAEQAAABEAAAAAAAAAHgAAABEAAAARAAAAHgAAABAAAAAQAAAA" + "EAAAAAAAAAAeAAAAEQAAABEAAAAeAAAAEQAAABEAAAAeAAAAAAAAABEAAAAV" + "AAAAFQAAAA4AAAAVAAAAFQAAABEAAAAAAAAAEAAAAAgAAAAEAAAACgAAABEA" + "AAARAAAAEQAAAAAAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAfAAAAAAAA" + "AA4AAAARAAAAEAAAABAAAAAQAAAAEQAAAA4AAAAAAAAAEAAAABAAAAAQAAAA" + "HgAAABEAAAARAAAAHgAAAAAAAAARAAAACQAAAAUAAAAPAAAAEQAAABEAAAAP" + "AAAAAAAAABEAAAARAAAAEQAAABEAAAARAAAAEQAAAB8AAAAAAAAADgAAABEA" + "AAARAAAAEQAAABEAAAARAAAADgAAAAAAAAARAAAAEQAAABEAAAAfAAAAEQAA" + "ABEAAAARAAAAAAAAABEAAAARAAAAEQAAABUAAAAVAAAAGwAAABEAAAAAAAAA" + "CQAAAAkAAAAJAAAACQAAAAkAAAAJAAAABwAAAAAAAAARAAAAEgAAABQAAAAY" + "AAAAFAAAABIAAAARAAAAAAAAABEAAAARAAAAGQAAABUAAAATAAAAEQAAABUA" + "AAAAAAAAEQAAABEAAAAZAAAAFQAAABMAAAARAAAAEQAAAAAAAAARAAAAEQAA" + "AAoAAAAEAAAACgAAABEAAAARAAAAAAAAABAAAAAQAAAAEAAAABAAAAAQAAAA" + "EQAAAB8AAAAAAAAABAAAAAQAAAAfAAAAFQAAABUAAAAfAAAABAAAAAAAAAAf" + "AAAAEAAAABAAAAAeAAAAEAAAABAAAAAfAAAAAAAAABEAAAAfAAAACgAAAAoA" + "AAAKAAAACgAAAAYAAAAAAAAAAQAAAB8AAAASAAAAEgAAABIAAAASAAAAEgAA" + "AAAAAAAeAAAAEQAAABEAAAAeAAAAEAAAABAAAAAfAAAAAAAAABEAAAARAAAA" + "HwAAABEAAAARAAAACgAAAAQAAAAAAAAAEgAAABUAAAAVAAAAHQAAABUAAAAV" + "AAAAEgAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAEQAAAA4AAAAAAAAADgAAAAIAAAACAAAAAgAA" + "AAIAAAACAAAADgAAAAAAAAAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAAAAAA" + "AAAAAA4AAAAIAAAACAAAAAgAAAAIAAAACAAAAA4AAAAAAAAAHwAAABAAAAAI" + "AAAADgAAAAIAAAABAAAAHwAAAAAAAAAEAAAABAAAAAQAAAAEAAAACgAAABEA" + "AAARAAAAAAAAABEAAAARAAAACgAAAAQAAAAKAAAAEQAAABEAAAAAAAAACgAA" + "ABUAAAAVAAAAFQAAABEAAAARAAAAEQAAAAAAAAAEAAAABAAAAAoAAAAKAAAA" + "EQAAABEAAAARAAAAAAAAAA4AAAARAAAAEQAAABEAAAARAAAAEQAAABEAAAAA" + "AAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAAHwAAAAAAAAAOAAAAEQAAAAEA" + "AAAOAAAAEAAAABEAAAAOAAAAAAAAABEAAAASAAAAFAAAAB4AAAARAAAAEQAA" + "AB4AAAAAAAAADQAAABIAAAAVAAAAEQAAABEAAAARAAAADgAAAAAAAAAQAAAA" + "EAAAABAAAAAeAAAAEQAAABEAAAAeAAAAAAAAAA4AAAARAAAAEQAAABEAAAAR" + "AAAAEQAAAA4AAAAAAAAAEQAAABEAAAATAAAAFQAAABkAAAARAAAAEQAAAAAA" + "AAARAAAAEQAAABEAAAAVAAAAFQAAABsAAAARAAAAAAAAAB8AAAARAAAAEAAA" + "ABAAAAAQAAAAEAAAABAAAAAAAAAAEQAAABIAAAAUAAAAGAAAABQAAAASAAAA" + "EQAAAAAAAAAOAAAAEQAAABEAAAABAAAAAQAAAAEAAAABAAAAAAAAAA4AAAAE" + "AAAABAAAAAQAAAAEAAAABAAAAA4AAAAAAAAAEQAAABEAAAARAAAAHwAAABEA" + "AAARAAAAEQAAAAAAAAAPAAAAEQAAABMAAAAQAAAAEAAAABEAAAAOAAAAAAAA" + "ABAAAAAQAAAAEAAAAB4AAAAQAAAAEAAAAB8AAAAAAAAAHwAAABAAAAAQAAAA" + "HgAAABAAAAAQAAAAHwAAAAAAAAAeAAAACQAAAAkAAAAJAAAACQAAAAkAAAAe" + "AAAAAAAAAA4AAAARAAAAEAAAABAAAAAQAAAAEQAAAA4AAAAAAAAAHgAAABEA" + "AAARAAAAHgAAABEAAAARAAAAHgAAAAAAAAARAAAAEQAAAB8AAAARAAAAEQAA" + "AAoAAAAEAAAAAAAAAA4AAAAQAAAAFwAAABUAAAATAAAAEQAAAA4AAAAAAAAA" + "BAAAAAAAAAAEAAAAAgAAAAEAAAARAAAADgAAAAAAAAAIAAAABAAAAAIAAAAB" + "AAAAAgAAAAQAAAAIAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAfAAAAAAAAAAAA" + "AAAAAAAAAgAAAAQAAAAIAAAAEAAAAAgAAAAEAAAAAgAAAAAAAAAIAAAABAAA" + "AAwAAAAMAAAAAAAAAAwAAAAMAAAAAAAAAAwAAAAMAAAAAAAAAAAAAAAMAAAA" + "DAAAAAAAAAAAAAAAHAAAAAIAAAABAAAADwAAABEAAAARAAAADgAAAAAAAAAO" + "AAAAEQAAABEAAAAOAAAAEQAAABEAAAAOAAAAAAAAAAgAAAAIAAAACAAAAAQA" + "AAACAAAAAQAAAB8AAAAAAAAADgAAABEAAAARAAAAHgAAABAAAAAIAAAABwAA" + "AAAAAAAOAAAAEQAAAAEAAAABAAAAHgAAABAAAAAfAAAAAAAAAAIAAAACAAAA" + "HwAAABIAAAAKAAAABgAAAAIAAAAAAAAADgAAABEAAAABAAAABgAAAAIAAAAB" + "AAAAHwAAAAAAAAAfAAAAEAAAAAgAAAAGAAAAAQAAABEAAAAOAAAAAAAAAA4A" + "AAAEAAAABAAAAAQAAAAEAAAADAAAAAQAAAAAAAAADgAAABEAAAAZAAAAFQAA" + "ABMAAAARAAAADgAAAAAAAAAAAAAAEAAAAAgAAAAEAAAAAgAAAAEAAAAAAAAA" + "AAAAAAwAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAIAAAABAAAAAwAAAAMAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAEAAAABAAAAB8AAAAEAAAABAAAAAAAAAAAAAAAAAAA" + "AAQAAAAVAAAADgAAABUAAAAEAAAAAAAAAAAAAAAIAAAABAAAAAIAAAACAAAA" + "AgAAAAQAAAAIAAAAAAAAAAIAAAAEAAAACAAAAAgAAAAIAAAABAAAAAIAAAAA" + "AAAAAAAAAAAAAAAAAAAABAAAAAIAAAAGAAAABgAAAAAAAAANAAAAEgAAABUA" + "AAAMAAAACgAAAAoAAAAEAAAAAAAAAAMAAAATAAAACAAAAAQAAAACAAAAGQAA" + "ABgAAAAAAAAABAAAAB4AAAAFAAAADgAAABQAAAAPAAAABAAAAAAAAAAKAAAA" + "CgAAAB8AAAAKAAAAHwAAAAoAAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK" + "AAAACgAAAAoAAAAAAAAABAAAAAAAAAAEAAAABAAAAAQAAAAEAAAABAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAFAAAABQAAAAUAAAA9AAAAJwAAACAAAAAgAAAA" + "OAAAAAQAAAAMAAAAHQAAAD8AAAA/AAAAHQAAAAwAAAAEAAAAAAAAAAAAAAAA" + "AAAAPwAAAD8AAAAAAAAAAAAAAAAAAAAMAAAADAAAAAwAAAAMAAAADAAAAAwA" + "AAAMAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAD8AAAA/AAAAPwAAAD8AAAA/AAAAPwAAAD8AAAA/" + "AAAAPwAAAD8AAAA/AAAAPwAAAAcAAAAHAAAABwAAAAcAAAA/AAAAPwAAAD8A" + "AAA/AAAAOAAAADgAAAA4AAAAOAAAAD8AAAA/AAAAPwAAAD8AAAAAAAAAAAAA" + "AAAAAAAAAAAAOAAAADgAAAA4AAAAOAAAAD8AAAA/AAAAPwAAAD8AAAA4AAAA" + "OAAAADgAAAA4AAAABwAAAAcAAAAHAAAABwAAADgAAAA4AAAAOAAAADgAAAA4" + "AAAAOAAAADgAAAA4AAAAOAAAADgAAAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAA" + "AAAMAAAAHgAAAD8AAAAMAAAADAAAAAwAAAAMAAAADAAAAAgAAAAMAAAALgAA" + "AD8AAAA/AAAALgAAAAwAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAM" + "AAAADAAAAAwAAAAMAAAAPwAAAB4AAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAhAAAAEgAAAAwAAAAMAAAALQAAAD8AAAAMAAAADAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAcAAAAHAAAA" + "BwAAAD8AAAA/AAAAPwAAAD8AAAAHAAAABwAAAAcAAAAHAAAABwAAAAcAAAAH" + "AAAABwAAAAcAAAAHAAAABwAAAAcAAAA4AAAAOAAAADgAAAA4AAAABwAAAAcA" + "AAAHAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAA" + "AD8AAAA/AAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAHAAAABwAAAAcAAAAHAAAA" + "AAAAAAAAAAAAAAAAAAAAADgAAAA4AAAAOAAAADgAAAAAAAAAAAAAAAAAAAAA" + "AAAAAAAAAAAAAAAAAAAAAAAAAA==";
}

// src/lib/core/hex_map.ts
function create(array, width = 16) {
  const v = {};
  for (let i = 0;i < array.length; i += width) {
    v[":" + hex16(i).toString()] = hexArray(array.slice(i, i + width));
  }
  return v;
}
function parse2(hex) {
  const array = [];
  for (let [label, line] of Object.entries(hex)) {
    const address = parseInt(label.slice(1), 16);
    const line_values = line.split(" ").map((value) => parseInt(value, 16));
    for (let j = 0;j < line_values.length; j++) {
      array[address + j] = line_values[j];
    }
  }
  return array;
}

// src/lib/core/rk86_timer.ts
var NEVER = Number.POSITIVE_INFINITY;
var SHORTEST_PERIOD = 89;
var LOW_BYTE = 1;
var HIGH_BYTE = 2;
var LOW_THEN_HIGH = 3;

class Counter {
  mode = -1;
  access = LOW_THEN_HIGH;
  count = 0;
  pending = 0;
  low = 0;
  high_next = false;
  latch = -1;
  gate = true;
  out = false;
  next = NEVER;
  zero = 0;
  get periodic() {
    return this.mode === 2 || this.mode === 3;
  }
  get running() {
    return this.next !== NEVER;
  }
  stretch() {
    if (this.mode === 3)
      return this.out ? this.count + 1 >> 1 : this.count >> 1;
    return this.out ? this.count - 1 : 1;
  }
  start(time) {
    this.out = true;
    this.next = this.count > 1 ? time + 1 + this.stretch() : NEVER;
  }
  change() {
    if (!this.periodic) {
      this.out = this.mode === 0 || !this.out;
      this.next = this.mode === 4 && !this.out ? this.next + 1 : NEVER;
      return;
    }
    this.out = !this.out;
    if (this.pending && (this.out || this.mode === 3)) {
      this.count = this.pending;
      this.pending = 0;
      if (this.count === 1) {
        this.out = true;
        this.next = NEVER;
        return;
      }
    }
    this.next += this.stretch();
  }
  advance(time, changed) {
    if (this.next > time)
      return;
    while (this.next <= time) {
      if (this.periodic && !this.pending && (!changed || this.count < SHORTEST_PERIOD)) {
        this.next += Math.floor((time - this.next) / this.count) * this.count;
        do
          this.change();
        while (this.next <= time);
        return;
      }
      const at = this.next;
      this.change();
      changed?.(at);
    }
  }
  get level() {
    if (this.periodic && this.running && this.count < SHORTEST_PERIOD) {
      return this.mode === 3 ? (this.count + 1 >> 1) / this.count : (this.count - 1) / this.count;
    }
    return this.out ? 1 : 0;
  }
  value(time) {
    let value = 0;
    if (this.mode < 0)
      value = -time;
    else if (this.mode === 3)
      value = this.running ? 2 * (this.next - time) : this.count;
    else if (this.mode === 2)
      value = this.running ? this.next - time + (this.out ? 1 : 0) : this.count;
    else if (this.count)
      value = this.gate ? this.zero - time : this.zero;
    return value & 65535;
  }
  read(time) {
    const value = this.latch >= 0 ? this.latch : this.value(time);
    const byte = this.high_next ? value >> 8 : value & 255;
    if (this.access !== LOW_THEN_HIGH || this.high_next)
      this.latch = -1;
    if (this.access === LOW_THEN_HIGH)
      this.high_next = !this.high_next;
    return byte;
  }
  control(byte, time) {
    const access = byte >> 4 & 3;
    if (access === 0) {
      if (this.latch < 0)
        this.latch = this.value(time);
      this.high_next = this.access === HIGH_BYTE;
      return;
    }
    const mode = byte >> 1 & 7;
    this.mode = mode > 5 ? mode & 3 : mode;
    this.access = access;
    this.high_next = access === HIGH_BYTE;
    this.latch = -1;
    this.count = this.pending = this.low = 0;
    this.out = this.mode !== 0;
    this.next = NEVER;
  }
  write(byte, time) {
    if (this.access === LOW_THEN_HIGH) {
      this.high_next = !this.high_next;
      if (this.high_next) {
        this.low = byte;
        if (this.mode === 0) {
          this.out = false;
          this.next = NEVER;
        }
        return;
      }
      this.load(byte << 8 | this.low, time);
    } else
      this.load(this.access === LOW_BYTE ? byte : byte << 8, time);
  }
  load(value, time) {
    if (this.mode < 0)
      return;
    const count = value || 65536;
    if (this.periodic) {
      if (this.running)
        this.pending = count;
      else {
        this.count = count;
        if (this.gate)
          this.start(time);
      }
      return;
    }
    this.count = count;
    this.out = this.mode !== 0;
    this.zero = this.gate ? time + 1 + count : count;
    this.next = this.gate && (this.mode === 0 || this.mode === 4) ? this.zero : NEVER;
  }
  set_gate(open, time) {
    if (open === this.gate)
      return;
    this.gate = open;
    if (this.periodic) {
      if (this.pending) {
        this.count = this.pending;
        this.pending = 0;
      }
      if (open && this.count)
        this.start(time);
      else {
        this.out = true;
        this.next = NEVER;
      }
    } else if (this.count && (this.mode === 0 || this.mode === 4)) {
      const waiting = this.mode === 0 ? !this.out : this.running || open;
      this.zero = open ? time + this.zero : this.zero - time;
      this.next = open && waiting && this.zero > time ? this.zero : NEVER;
    }
  }
  export(now) {
    return {
      mode: this.mode,
      access: this.access,
      count: this.count,
      pending: this.pending,
      low: this.low,
      high_next: this.high_next ? 1 : 0,
      latch: this.latch,
      gate: this.gate ? 1 : 0,
      out: this.out ? 1 : 0,
      next: this.running ? this.next - now : -1,
      zero: this.gate ? this.zero - now : this.zero
    };
  }
  import(from, now) {
    this.mode = from.mode;
    this.access = from.access;
    this.count = from.count;
    this.pending = from.pending;
    this.low = from.low;
    this.high_next = from.high_next !== 0;
    this.latch = from.latch;
    this.gate = from.gate !== 0;
    this.out = from.out !== 0;
    this.next = from.next < 0 ? NEVER : now + from.next;
    this.zero = this.gate ? now + from.zero : from.zero;
  }
}

class Timer {
  counters = [new Counter, new Counter, new Counter];
  write(register, byte, time) {
    if (register === 3) {
      const number = byte >> 6;
      if (number === 3)
        return;
      this.counters[number].advance(time);
      this.counters[number].control(byte, time);
      return;
    }
    this.counters[register].advance(time);
    this.counters[register].write(byte, time);
  }
  read(register, time) {
    if (register === 3)
      return 255;
    this.counters[register].advance(time);
    return this.counters[register].read(time);
  }
  set_gate(number, open, time) {
    this.counters[number].advance(time);
    this.counters[number].set_gate(open, time);
  }
  advance(number, time, changed) {
    this.counters[number].advance(time, changed);
  }
  level(number) {
    return this.counters[number].level;
  }
  state(number, time) {
    const counter = this.counters[number];
    counter.advance(time);
    return { mode: counter.mode, count: counter.count, out: counter.out, gate: counter.gate };
  }
  export(now) {
    return this.counters.map((counter) => {
      counter.advance(now);
      return counter.export(now);
    });
  }
  import(snapshot, now) {
    this.counters.forEach((counter, i) => counter.import(snapshot[i], now));
  }
}

// src/lib/core/rk86_timer_sound.ts
var COUNTER = 2;
var SPEAKER = 2;
var GATE = 4;

class TimerSound {
  timer;
  out = null;
  speaker = false;
  last = 0;
  constructor(timer) {
    this.timer = timer;
  }
  emit = (time) => {
    const level = this.speaker ? this.timer.level(COUNTER) : 0;
    if (level === this.last)
      return;
    this.last = level;
    this.out?.(level, time);
  };
  sync(time) {
    this.timer.advance(COUNTER, time, this.speaker && this.out ? this.emit : undefined);
  }
  port_c(byte, time) {
    this.sync(time);
    this.timer.set_gate(COUNTER, (byte & GATE) !== 0, time);
    this.speaker = (byte & SPEAKER) !== 0;
    this.emit(time);
  }
  restore(byte) {
    this.speaker = (byte & SPEAKER) !== 0;
  }
  changed(time) {
    this.emit(time);
  }
}

class TimerMix {
  timer;
  out = null;
  levels = [0, 0, 0];
  last = 0;
  constructor(timer) {
    this.timer = timer;
  }
  emit(time) {
    const level = (this.levels[0] + this.levels[1] + this.levels[2]) / 2;
    if (level === this.last)
      return;
    this.last = level;
    this.out?.(level, time);
  }
  sync(time) {
    const edges = [];
    for (let counter = 0;counter < 3; counter++) {
      const heard = (at) => edges.push({ at, counter, level: this.timer.level(counter) });
      this.timer.advance(counter, time, this.out ? heard : undefined);
    }
    edges.sort((a, b) => a.at - b.at);
    for (const { at, counter, level } of edges) {
      this.levels[counter] = level;
      this.emit(at);
    }
    this.changed(time);
  }
  changed(time) {
    for (let counter = 0;counter < 3; counter++)
      this.levels[counter] = this.timer.level(counter);
    this.emit(time);
  }
  port_c() {}
  restore() {}
}

// src/lib/core/rk86_memory.ts
var PLAIN = 0;
var PPI = 1;
var VG75 = 2;
var VT57 = 3;
var VI53 = 4;
var CHARSET_PPI = 5;
var EMPTY = 6;
var PPI_PORT_B = 1;
var PPI_PORT_C = 2;
var PPI_CONTROL = 3;
var VT57_CH2_ADDRESS = 4;
var VT57_CH2_COUNT = 5;
var VT57_CH3_ADDRESS = 6;
var VT57_CH3_COUNT = 7;
var VT57_MODE = 8;

class Memory {
  buf = [];
  update_ruslat = () => {};
  machine;
  vg75_c001_00_cmd = 0;
  video_screen_size_x_buf = 0;
  video_screen_size_y_buf = 0;
  ik57_e008_80_cmd = 0;
  ik57_ff = 0;
  vg75_c001_80_cmd = 0;
  cursor_x_buf = 0;
  cursor_y_buf = 0;
  vg75_c001_60_cmd = 0;
  tape_8002_as_output = 0;
  video_memory_base_buf = 0;
  video_memory_size_buf = 0;
  video_memory_base = 0;
  video_memory_size = 0;
  video_screen_size_x = 0;
  video_screen_size_y = 0;
  video_screen_cursor_x = 0;
  video_screen_cursor_y = 0;
  last_access_address = 0;
  last_access_operation = undefined;
  tracer = null;
  computer = RK86;
  timer = null;
  timer_sound = null;
  port_c = 0;
  on_computer_changed = null;
  profile = RK86_CLASSIC;
  peripheral_window_mask = 57344;
  ppi_mask = 57347;
  crtc_mask = 57345;
  dma_mask = 57359;
  read_pages = new Uint8Array(256);
  write_pages = new Uint8Array(256);
  on_profile_changed = null;
  ppi_port_a = 0;
  ppi_port_b = 0;
  ppi_port_c = 0;
  ppi_control = 0;
  crtc_parameter = 0;
  crtc_command = 0;
  dma_ch0_address = 0;
  dma_ch0_count = 0;
  dma_mode = 0;
  dma_ch3_address = 0;
  dma_ch3_count = 0;
  dma_mode_value = 164;
  dma_reload_base = 0;
  dma_reload_size = 0;
  dma_reload_size_buf = 0;
  constructor(machine, profile = RK86_CLASSIC) {
    this.machine = machine;
    this.set_profile(profile);
    this.init();
    this.invalidate_access_variables();
  }
  set_computer(computer) {
    this.computer = computer;
    this.timer = computer.timer_base === undefined ? null : new Timer;
    const Speaker = computer.timer_speaker === "mixed" ? TimerMix : TimerSound;
    this.timer_sound = this.timer && new Speaker(this.timer);
    this.port_c = 0;
    if (this.machine.screen) {
      this.machine.screen.charset = this.machine.screen.inte = 0;
      this.machine.screen.charset_inte = computer.charset_inte ?? false;
      this.machine.screen.color_mode = computer.color_mode;
    }
    if (this.machine.keyboard) {
      this.machine.keyboard.layout = computer.keyboard;
      this.machine.keyboard.reset();
    }
    this.set_profile(computer.profile);
    this.on_computer_changed?.(computer);
  }
  get time() {
    return this.machine.runner?.total_ticks ?? 0;
  }
  set_profile(profile) {
    this.profile = profile;
    const window_mask = peripheralWindowMask(profile.peripheral_window);
    this.peripheral_window_mask = window_mask;
    this.ppi_mask = window_mask | 3;
    this.crtc_mask = window_mask | 1;
    this.dma_mask = window_mask | 15;
    this.ppi_port_a = profile.keyboard_ppi_base | 0;
    this.ppi_port_b = profile.keyboard_ppi_base | 1;
    this.ppi_port_c = profile.keyboard_ppi_base | 2;
    this.ppi_control = profile.keyboard_ppi_base | 3;
    this.crtc_parameter = profile.crtc_base | 0;
    this.crtc_command = profile.crtc_base | 1;
    this.dma_ch0_address = profile.dma_base | 4;
    this.dma_ch0_count = profile.dma_base | 5;
    this.dma_mode = profile.dma_base | 8;
    this.dma_ch3_address = profile.dma_base | 6;
    this.dma_ch3_count = profile.dma_base | 7;
    this.map_pages();
    this.on_profile_changed?.(profile);
  }
  map_pages() {
    const { keyboard_ppi_base, crtc_base, dma_base, peripheral_window } = this.profile;
    this.read_pages.fill(PLAIN);
    this.write_pages.fill(PLAIN);
    const map = (pages, base, chip, window = peripheral_window) => pages.fill(chip, base >> 8, base + window >> 8);
    const { timer_base, charset_ppi_base, dma_window } = this.computer;
    if (this.computer !== RK86) {
      this.read_pages.fill(EMPTY, this.profile.ram_end + 1 >> 8, this.profile.rom_start >> 8);
    }
    if (charset_ppi_base !== undefined)
      map(this.write_pages, charset_ppi_base, CHARSET_PPI);
    if (timer_base !== undefined) {
      map(this.read_pages, timer_base, VI53);
      map(this.write_pages, timer_base, VI53);
    }
    map(this.write_pages, dma_base, VT57, dma_window);
    for (const pages of [this.read_pages, this.write_pages]) {
      map(pages, crtc_base, VG75);
      map(pages, keyboard_ppi_base, PPI);
    }
  }
  init() {
    this.buf = new Array(65536).fill(0);
    this.vg75_c001_00_cmd = 0;
    this.video_screen_size_x_buf = 0;
    this.video_screen_size_y_buf = 0;
    this.ik57_e008_80_cmd = 0;
    this.ik57_ff = 0;
    this.vg75_c001_80_cmd = 0;
    this.cursor_x_buf = 0;
    this.cursor_y_buf = 0;
    this.vg75_c001_60_cmd = 0;
    this.tape_8002_as_output = 0;
    this.video_memory_base_buf = 0;
    this.video_memory_size_buf = 0;
    this.video_memory_base = 0;
    this.video_memory_size = 0;
    this.dma_mode_value = 164;
    this.dma_reload_base = 0;
    this.dma_reload_size = 0;
    this.video_screen_size_x = 0;
    this.video_screen_size_y = 0;
    this.video_screen_cursor_x = 0;
    this.video_screen_cursor_y = 0;
  }
  zero_ram() {
    for (let i = 0;i <= this.profile.ram_end; ++i)
      this.buf[i] = 0;
  }
  snapshot(from, sz) {
    return this.buf.slice(from, from + sz);
  }
  export() {
    const h16 = (n) => "0x" + hex16(n);
    const next_frame = this.machine.screen.next_frame_dma();
    return {
      vg75_c001_00_cmd: this.vg75_c001_00_cmd,
      video_screen_size_x_buf: this.video_screen_size_x_buf,
      video_screen_size_y_buf: this.video_screen_size_y_buf,
      vg75_c001_80_cmd: this.vg75_c001_80_cmd,
      cursor_x_buf: this.cursor_x_buf,
      cursor_y_buf: this.cursor_y_buf,
      vg75_c001_60_cmd: this.vg75_c001_60_cmd,
      ik57_e008_80_cmd: this.ik57_e008_80_cmd,
      ik57_ff: this.ik57_ff,
      tape_8002_as_output: this.tape_8002_as_output,
      video_memory_base_buf: h16(this.video_memory_base_buf),
      video_memory_size_buf: h16(this.video_memory_size_buf),
      video_memory_base: h16(next_frame?.base ?? this.video_memory_base),
      video_memory_size: h16(next_frame?.size ?? this.video_memory_size),
      dma_reload_base: h16(this.dma_reload_base),
      dma_reload_size: h16(this.dma_reload_size),
      dma_mode: this.dma_mode_value,
      video_screen_size_x: this.video_screen_size_x,
      video_screen_size_y: this.video_screen_size_y,
      video_screen_cursor_x: this.video_screen_cursor_x,
      video_screen_cursor_y: this.video_screen_cursor_y,
      last_access_address: h16(this.last_access_address),
      last_access_operation: this.last_access_operation,
      memory: create(this.buf),
      ...this.timer && {
        timer: this.timer.export(this.time),
        port_c: this.port_c,
        charset: this.machine.screen.charset
      }
    };
  }
  import = (snapshot) => {
    const h = fromHex;
    this.vg75_c001_00_cmd = snapshot.vg75_c001_00_cmd;
    this.video_screen_size_x_buf = snapshot.video_screen_size_x_buf;
    this.video_screen_size_y_buf = snapshot.video_screen_size_y_buf;
    this.vg75_c001_80_cmd = snapshot.vg75_c001_80_cmd;
    this.cursor_x_buf = snapshot.cursor_x_buf;
    this.cursor_y_buf = snapshot.cursor_y_buf;
    this.vg75_c001_60_cmd = snapshot.vg75_c001_60_cmd;
    this.ik57_e008_80_cmd = snapshot.ik57_e008_80_cmd;
    this.ik57_ff = snapshot.ik57_ff ?? 0;
    this.tape_8002_as_output = snapshot.tape_8002_as_output;
    this.video_memory_base_buf = h(snapshot.video_memory_base_buf);
    this.video_memory_size_buf = h(snapshot.video_memory_size_buf);
    this.video_memory_base = h(snapshot.video_memory_base);
    this.video_memory_size = h(snapshot.video_memory_size);
    this.dma_reload_base = h(snapshot.dma_reload_base ?? snapshot.video_memory_base);
    this.dma_reload_size = h(snapshot.dma_reload_size ?? snapshot.video_memory_size);
    this.dma_mode_value = snapshot.dma_mode ?? 164;
    this.video_screen_size_x = snapshot.video_screen_size_x;
    this.video_screen_size_y = snapshot.video_screen_size_y;
    this.video_screen_cursor_x = snapshot.video_screen_cursor_x;
    this.video_screen_cursor_y = snapshot.video_screen_cursor_y;
    this.last_access_address = h(snapshot.last_access_address);
    this.last_access_operation = snapshot.last_access_operation;
    this.buf = parse2(snapshot.memory);
    if (this.timer) {
      if (snapshot.timer)
        this.timer.import(snapshot.timer, this.time);
      this.port_c = snapshot.port_c ?? 0;
      this.timer_sound?.restore(this.port_c);
      this.machine.screen.charset = snapshot.charset ?? 0;
      this.machine.screen.inte = this.machine.cpu.iff;
    }
  };
  invalidate_access_variables() {
    this.last_access_address = 0;
    this.last_access_operation = undefined;
  }
  length() {
    return 65536;
  }
  read_raw(address) {
    const addr = address & 65535;
    return this.buf[addr] & 255;
  }
  read(address) {
    const addr = address & 65535;
    this.last_access_address = addr;
    this.last_access_operation = "read";
    this.tracer?.("read", addr);
    const chip = this.read_pages[addr >> 8];
    if (chip === PPI)
      return this.ppi_read(addr);
    if (chip === VG75)
      return this.vg75_read(addr);
    if (chip === VI53)
      return this.timer.read(addr & 3, this.time);
    if (chip === EMPTY)
      return 255;
    return this.buf[addr];
  }
  get keyboard_select_address() {
    return this.ppi_port_a + this.computer.keyboard_select_port;
  }
  get keyboard_data_address() {
    return this.ppi_port_a + this.computer.keyboard_data_port;
  }
  ppi_read(addr) {
    const register = addr & 3;
    if (register === this.computer.keyboard_data_port) {
      const keyboard_state = this.machine.keyboard.state;
      let ch = 255;
      const kbd_scanline = ~this.buf[this.keyboard_select_address];
      for (let i = 0;i < 8; i++)
        if (1 << i & kbd_scanline)
          ch &= keyboard_state[i];
      return ch;
    }
    if (register === PPI_PORT_C) {
      const modifiers = this.machine.keyboard.modifiers;
      const level = this.machine.tape?.read_bit?.();
      const inputs = level === undefined ? modifiers : modifiers & ~16 | level << 4;
      return this.timer_sound ? inputs & 240 | this.port_c & 15 : inputs;
    }
    return this.buf[addr];
  }
  vg75_read(addr) {
    if (addr & 1) {
      const ir = this.machine.screen.read_ir() ? 32 : 0;
      return ir | (this.machine.screen.light_pen_active ? 16 : 0);
    }
    if (this.vg75_c001_60_cmd === 1) {
      this.vg75_c001_60_cmd = 2;
      return this.machine.screen.light_pen_x;
    }
    if (this.vg75_c001_60_cmd === 2) {
      this.vg75_c001_60_cmd = 0;
      return this.machine.screen.light_pen_y;
    }
    return 0;
  }
  write_raw(address, value8) {
    const addr = address & 65535;
    const byte = value8 & 255;
    this.buf[addr] = byte;
  }
  vg75_command(byte) {
    const { screen } = this.machine;
    this.vg75_c001_00_cmd = 0;
    this.vg75_c001_80_cmd = 0;
    this.vg75_c001_60_cmd = 0;
    if (byte >> 5 !== 7)
      screen.start_counters();
    switch (byte >> 5) {
      case 0:
        screen.display_off = true;
        screen.dma_requests = false;
        screen.interrupts_enabled = false;
        this.vg75_c001_00_cmd = 1;
        break;
      case 1:
        screen.display_off = false;
        screen.dma_requests = true;
        screen.interrupts_enabled = true;
        screen.burst_count = 1 << (byte & 3);
        screen.burst_space = Math.max((byte >> 2 & 7) * 8 - 1, 0);
        break;
      case 2:
        screen.display_off = true;
        break;
      case 3:
        if (screen.light_pen_active)
          this.vg75_c001_60_cmd = 1;
        break;
      case 4:
        this.vg75_c001_80_cmd = 1;
        break;
      case 7:
        screen.stop_counters();
        break;
      case 5:
      case 6:
        screen.interrupts_enabled = byte >> 5 === 5;
        break;
    }
  }
  write = (address, value8) => {
    const addr = address & 65535;
    const byte = value8 & 255;
    this.last_access_address = addr;
    this.last_access_operation = "write";
    this.tracer?.("write", addr, byte);
    if (addr < this.profile.rom_start)
      this.buf[addr] = byte;
    const chip = this.write_pages[addr >> 8];
    if (chip === PLAIN)
      return;
    if (chip === PPI)
      this.ppi_write(addr & 3, byte);
    else if (chip === VT57)
      this.vt57_write(addr & 15, byte);
    else if (chip === VI53)
      this.timer_write(addr & 3, byte);
    else if (chip === CHARSET_PPI)
      this.charset_ppi_write(addr & 3, byte);
    else if (addr & 1)
      this.vg75_command(byte);
    else
      this.vg75_parameter(byte);
  };
  ppi_write(register, byte) {
    if (register === PPI_CONTROL) {
      if (byte & 128) {
        this.port_c_write(0);
      } else {
        const bit = byte >> 1 & 3;
        const value = byte & 1;
        if (bit === 3)
          this.set_ruslat(value);
        if (this.timer_sound) {
          const mask = 1 << (byte >> 1 & 7);
          this.port_c_write(value ? this.port_c | mask : this.port_c & ~mask);
        }
      }
    } else if (register === PPI_PORT_C) {
      this.port_c_write(byte);
      if (this.tape_8002_as_output)
        this.tape_write_bit(byte & 1);
    }
  }
  port_c_write(byte) {
    if (!this.timer_sound)
      return;
    this.port_c = byte;
    this.timer_sound.port_c(byte, this.time);
  }
  timer_write(register, byte) {
    const { time } = this;
    this.timer_sound.sync(time);
    this.timer.write(register, byte, time);
    this.timer_sound.changed(time);
  }
  charset_ppi_write(register, byte) {
    if (register === PPI_PORT_B)
      this.machine.screen.charset = byte >> 7;
    else if (register === PPI_CONTROL && (byte & 130) === 128)
      this.machine.screen.charset = 0;
  }
  vg75_parameter(byte) {
    if (this.vg75_c001_80_cmd === 1) {
      this.vg75_c001_80_cmd += 1;
      this.cursor_x_buf = byte + 1;
      return;
    }
    if (this.vg75_c001_80_cmd === 2) {
      this.cursor_y_buf = byte + 1;
      this.machine.screen.set_cursor(this.cursor_x_buf - 1, this.cursor_y_buf - 1);
      this.video_screen_cursor_x = this.cursor_x_buf;
      this.video_screen_cursor_y = this.cursor_y_buf;
      this.vg75_c001_80_cmd = 0;
      return;
    }
    if (this.vg75_c001_00_cmd === 1) {
      this.video_screen_size_x_buf = (byte & 127) + 1;
      this.vg75_c001_00_cmd += 1;
      return;
    }
    if (this.vg75_c001_00_cmd === 2) {
      this.video_screen_size_y_buf = (byte & 63) + 1;
      const vrtc_rows = (byte >> 6 & 3) + 1;
      this.machine.screen.change_timing(() => this.machine.screen.vrtc_rows = vrtc_rows);
      this.vg75_c001_00_cmd += 1;
      return;
    }
    if (this.vg75_c001_00_cmd === 3) {
      this.machine.screen.change_timing(() => this.machine.screen.set_char_height((byte & 15) + 1));
      this.machine.screen.underline_scanline = byte >> 4 & 15;
      this.vg75_c001_00_cmd += 1;
      return;
    }
    if (this.vg75_c001_00_cmd === 4) {
      this.vg75_c001_00_cmd = 0;
      this.machine.screen.transparent_attr = (byte & 64) === 0;
      this.machine.screen.line_offset = (byte & 128) !== 0;
      this.machine.screen.change_timing(() => {
        this.machine.screen.hrtc_chars = ((byte & 15) + 1) * 2;
        if (!this.video_screen_size_x_buf || !this.video_screen_size_y_buf)
          return;
        this.video_screen_size_x = this.video_screen_size_x_buf;
        this.video_screen_size_y = this.video_screen_size_y_buf;
        this.machine.screen.set_geometry(this.video_screen_size_x, this.video_screen_size_y);
      });
    }
  }
  vt57_write(register, byte) {
    if (register < VT57_CH2_ADDRESS || register > VT57_MODE)
      return;
    this.machine.screen.before_dma_access();
    if (register === VT57_MODE) {
      this.dma_mode_value = byte;
      this.ik57_ff = 0;
      this.machine.screen.dma_programmed();
    }
    if (register === VT57_MODE && byte === 128) {
      this.ik57_e008_80_cmd = 1;
      this.tape_8002_as_output = 1;
      return;
    }
    if (register === VT57_CH2_ADDRESS && this.ik57_e008_80_cmd === 1) {
      this.video_memory_base_buf = byte;
      this.ik57_e008_80_cmd += 1;
      return;
    }
    if (register === VT57_CH2_ADDRESS && this.ik57_e008_80_cmd === 2) {
      this.video_memory_base_buf |= byte << 8;
      this.ik57_e008_80_cmd += 1;
      return;
    }
    if (register === VT57_CH2_COUNT && this.ik57_e008_80_cmd === 3) {
      this.video_memory_size_buf = byte;
      this.ik57_e008_80_cmd += 1;
      return;
    }
    if (register === VT57_CH2_COUNT && this.ik57_e008_80_cmd === 4) {
      this.video_memory_size_buf = ((this.video_memory_size_buf | byte << 8) & 16383) + 1;
      this.ik57_e008_80_cmd = 0;
      this.video_memory_base = this.video_memory_base_buf;
      this.video_memory_size = this.video_memory_size_buf;
      this.dma_reload_base = this.video_memory_base;
      this.dma_reload_size = this.video_memory_size;
      this.machine.screen.set_video_memory(this.video_memory_base);
      this.machine.screen.dma_programmed();
      return;
    }
    if (register === VT57_MODE && byte === 164) {
      this.tape_8002_as_output = 0;
      return;
    }
    if (register === VT57_MODE)
      return;
    const autoload = (this.dma_mode_value & 128) !== 0;
    if (register === VT57_CH2_ADDRESS && this.ik57_e008_80_cmd === 0) {
      if (this.ik57_ff === 0) {
        this.video_memory_base_buf = this.video_memory_base & 65280 | byte;
        this.ik57_ff = 1;
      } else {
        this.video_memory_base = this.video_memory_base_buf & 255 | byte << 8;
        this.video_memory_base_buf = this.video_memory_base;
        if (autoload)
          this.dma_reload_base = this.video_memory_base;
        const left = this.video_memory_size - this.machine.screen.dma_offset;
        this.video_memory_size = left > 0 ? left : autoload ? this.dma_reload_size : 16384;
        this.machine.screen.set_video_memory(this.video_memory_base);
        this.machine.screen.dma_programmed();
        this.ik57_ff = 0;
      }
      return;
    }
    if (register === VT57_CH2_COUNT && this.ik57_e008_80_cmd === 0) {
      if (this.ik57_ff === 0) {
        this.video_memory_size_buf = byte;
        this.ik57_ff = 1;
      } else {
        const { screen } = this.machine;
        if (screen.dma_offset) {
          this.video_memory_base = this.video_memory_base + screen.dma_offset & 65535;
          screen.set_video_memory(this.video_memory_base);
        }
        this.video_memory_size = ((this.video_memory_size_buf | byte << 8) & 16383) + 1;
        this.video_memory_size_buf = this.video_memory_size;
        if (autoload)
          this.dma_reload_size = this.video_memory_size;
        this.machine.screen.dma_programmed();
        this.ik57_ff = 0;
      }
      return;
    }
    if (register === VT57_CH3_ADDRESS && this.ik57_e008_80_cmd === 0) {
      if (this.ik57_ff === 0)
        this.dma_reload_base = this.dma_reload_base & 65280 | byte;
      else
        this.dma_reload_base = this.dma_reload_base & 255 | byte << 8;
      this.ik57_ff ^= 1;
      this.machine.screen.dma_programmed();
      return;
    }
    if (register === VT57_CH3_COUNT && this.ik57_e008_80_cmd === 0) {
      if (this.ik57_ff === 0)
        this.dma_reload_size_buf = byte;
      else
        this.dma_reload_size = ((this.dma_reload_size_buf | byte << 8) & 16383) + 1;
      this.ik57_ff ^= 1;
      this.machine.screen.dma_programmed();
    }
  }
  tape_write_bit(bit) {
    this.machine.tape.write_bit(bit);
  }
  set_ruslat(value) {
    if (this.update_ruslat)
      this.update_ruslat(value);
  }
  load_file(file) {
    for (let i = file.start;i <= file.end; ++i) {
      this.write_raw(i, file.image[i - file.start]);
    }
  }
}

// src/lib/core/rk86_glyph_lines.ts
var CHARACTER_ATTRIBUTES = [
  [true, false, false],
  [true, false, false],
  [false, true, false],
  [false, true, false],
  [true, false, true],
  [false, false, false],
  [false, false, false],
  [false, true, true],
  [true, true, true],
  [false, false, false],
  [false, false, true],
  [false, false, false]
];
function character_attribute(code) {
  return code >> 2 & 15;
}
function character_attribute_blanks_glyph(code) {
  return CHARACTER_ATTRIBUTES[character_attribute(code)][0];
}
function character_attribute_underlined(code) {
  return CHARACTER_ATTRIBUTES[character_attribute(code)][2];
}

// src/lib/core/rk86_screen_cells.ts
function cell_glyph(cell) {
  return cell.code && character_attribute_blanks_glyph(cell.code) ? 0 : cell.ch;
}
function cell_underlined(cell) {
  if (cell.code)
    return character_attribute_underlined(cell.code);
  return !cell.isFA && (cell.attrs & 32) !== 0;
}
function vg75_ends_screen(code) {
  return (code & 2) !== 0;
}
function vg75_stops_dma(code) {
  return (code & 1) !== 0;
}
function live_dma(machine) {
  const { memory, screen } = machine;
  const size = memory.video_memory_size || screen.width * screen.height;
  return {
    base: screen.video_memory_base,
    size,
    offset: screen.dma_offset,
    reload_base: memory.dma_reload_size ? memory.dma_reload_base : screen.video_memory_base,
    reload_size: memory.dma_reload_size || size
  };
}
function decode_frame(machine, dma, build = true, changes = [], until) {
  const { screen, memory } = machine;
  const width = screen.width;
  let { base, size, offset } = dma;
  const transparent = screen.transparent_attr;
  let { reload_base, reload_size } = dma;
  let enabled = true;
  let underrun = false;
  let next_change = 0;
  const apply = (change) => {
    ({ base, size, offset, reload_base, reload_size } = change.dma);
    enabled = change.enabled;
  };
  const fetch2 = () => {
    for (;next_change < changes.length; ++next_change) {
      const { at } = changes[next_change];
      if (at.row > y || at.row === y && at.bytes > fetched)
        break;
      apply(changes[next_change]);
    }
    if (!enabled) {
      underrun = true;
      return 0;
    }
    if (offset >= size) {
      base = reload_base;
      size = reload_size;
      offset = 0;
    }
    const value = memory.read_raw(base + offset & 65535);
    offset++;
    fetched++;
    return value;
  };
  let latchedAttrs = 0;
  let blink = false;
  let stop = 0;
  let blanked = 0;
  const rows = [];
  const row_bytes = [];
  let fetched = 0;
  let y = 0;
  for (;y < screen.height; ++y) {
    if (until && y > until.row)
      break;
    stop &= ~1;
    blanked &= ~1;
    fetched = 0;
    const cells = build ? new Array(width) : [];
    for (let x = 0;x < width; ++x) {
      let ch = 0;
      let isFA = false;
      let code = 0;
      if (until && y === until.row && fetched >= until.bytes)
        break;
      if (!stop && !underrun) {
        const raw = fetch2();
        if (raw >= 240) {
          stop = vg75_stops_dma(raw) ? raw & 3 : 0;
          blanked = vg75_ends_screen(raw) ? 2 : 1;
          if (x === width - 1)
            stop &= ~1;
        } else if (raw >= 192) {
          code = raw;
          ch = raw & 127;
        } else if (raw >= 128) {
          latchedAttrs = raw;
          blink = (raw & 2) !== 0;
          isFA = true;
          if (transparent) {
            let next = fetch2();
            for (let run = 1;next >= 128 && next < 192 && run < width; ++run) {
              latchedAttrs = next;
              blink = (next & 2) !== 0;
              next = fetch2();
            }
            ch = next & 127;
          }
        } else {
          ch = raw;
        }
      }
      if (blanked)
        ch = code = 0;
      if (!build)
        continue;
      cells[x] = code ? { ch, attrs: latchedAttrs & 156 | code & 3, blink: (code & 2) !== 0, isFA, code } : { ch, attrs: latchedAttrs, blink, isFA, code };
    }
    row_bytes.push(fetched);
    if (build)
      rows.push(underrun ? blank_row(width) : cells);
  }
  for (;next_change < changes.length; ++next_change)
    apply(changes[next_change]);
  return { rows, row_bytes, end_offset: offset, end_base: base, end_size: size };
}
function blank_row(width) {
  return Array.from({ length: width }, () => ({ ch: 0, attrs: 0, blink: false, isFA: false, code: 0 }));
}
function decode_screen(machine) {
  const { screen } = machine;
  if (screen.display_off) {
    return Array.from({ length: screen.height }, () => blank_row(screen.width));
  }
  return decode_frame(machine, screen.frame_dma, true, screen.dma_changes).rows;
}

// src/lib/core/rk86_screen.ts
class Screen {
  static CHAR_CLOCK_HZ = 8000000 / 6;
  static #IDLE_RENDER_MS = 40;
  static BLINK_PHASE_MS = 320;
  machine;
  cursor_rate;
  scale_x;
  scale_y;
  width;
  height;
  cursor_state;
  cursor_x;
  cursor_y;
  light_pen_x;
  light_pen_y;
  light_pen_active;
  video_memory_base = 0;
  video_memory_size = 0;
  transparent_attr = false;
  char_height = 10;
  underline_scanline = 9;
  line_offset = true;
  display_off = false;
  color_mode = DEFAULT_COLOR_MODE;
  charset = 0;
  inte = 0;
  charset_inte = false;
  tv_crop = false;
  ready = false;
  hrtc_chars = 8;
  vrtc_rows = 1;
  render_mode = "vg75";
  dma_offset = 0;
  frame_dma = { base: 0, size: 0, offset: 0, reload_base: 0, reload_size: 0 };
  dma_changes = [];
  ir = false;
  interrupts_enabled = true;
  burst_count = 8;
  burst_space = 7;
  dma_requests = true;
  renderer;
  render_timer;
  render_frame;
  constructor(machine) {
    this.machine = machine;
    this.cursor_rate = 500;
    this.scale_x = 1;
    this.scale_y = 1;
    this.width = 78;
    this.height = 30;
    this.cursor_state = false;
    this.cursor_x = 0;
    this.cursor_y = 0;
    this.light_pen_x = 0;
    this.light_pen_y = 0;
    this.light_pen_active = 0;
  }
  export() {
    const h16 = (n) => "0x" + hex16(n);
    const next_frame = this.next_frame_dma();
    return {
      scale_x: this.scale_x,
      scale_y: this.scale_y,
      width: this.width,
      height: this.height,
      cursor_state: this.cursor_state ? 1 : 0,
      cursor_x: this.cursor_x,
      cursor_y: this.cursor_y,
      video_memory_base: h16(next_frame?.base ?? this.video_memory_base),
      video_memory_size: h16(this.video_memory_size),
      light_pen_x: this.light_pen_x,
      light_pen_y: this.light_pen_y,
      light_pen_active: this.light_pen_active,
      dma_offset: next_frame?.offset ?? this.dma_offset,
      ...this.display_off ? { display_off: 1 } : {},
      ...this.interrupts_enabled ? {} : { interrupts_off: 1 },
      ...this.burst_count !== 8 || this.burst_space !== 7 ? { burst: { count: this.burst_count, space: this.burst_space } } : {}
    };
  }
  import(snapshot) {
    const h = fromHex;
    this.scale_x = h(snapshot.scale_x);
    this.scale_y = h(snapshot.scale_y);
    this.width = h(snapshot.width);
    this.height = h(snapshot.height);
    this.cursor_state = h(snapshot.cursor_state) ? true : false;
    this.cursor_x = h(snapshot.cursor_x);
    this.cursor_y = h(snapshot.cursor_y);
    this.video_memory_base = h(snapshot.video_memory_base);
    this.video_memory_size = h(snapshot.video_memory_size);
    this.light_pen_x = h(snapshot.light_pen_x);
    this.light_pen_y = h(snapshot.light_pen_y);
    this.light_pen_active = h(snapshot.light_pen_active);
    this.imported_dma_offset = h(snapshot.dma_offset ?? 0);
    this.display_off = snapshot.display_off === 1;
    this.dma_requests = !this.display_off;
    this.interrupts_enabled = snapshot.interrupts_off !== 1;
    this.burst_count = snapshot.burst?.count ?? 8;
    this.burst_space = snapshot.burst?.space ?? 7;
  }
  imported_dma_offset = 0;
  apply_import() {
    this.set_geometry(this.width, this.height);
    this.set_video_memory(this.video_memory_base);
    this.dma_offset = this.imported_dma_offset;
    this.counters_stopped = false;
    this.restart_frame(-1);
  }
  start(renderer) {
    this.stop();
    this.renderer = renderer;
    this.renderer.connect(this.machine);
    this.schedule_next_render();
  }
  stop() {
    clearTimeout(this.render_timer);
    if (this.render_frame !== undefined)
      cancelAnimationFrame(this.render_frame);
    this.render_timer = undefined;
    this.render_frame = undefined;
  }
  set_render_mode(mode) {
    if (this.render_mode === mode)
      return;
    this.render_mode = mode;
  }
  frame_period_ms() {
    const chars = (this.width + this.hrtc_chars) * (this.height + this.vrtc_rows) * this.char_height;
    return 1000 * chars / Screen.CHAR_CLOCK_HZ;
  }
  last_flip_ticks = 0;
  tick_cursor(total_ticks, ticks_per_flip) {
    if (this.machine.runner.turbo) {
      this.cursor_state = true;
      this.last_flip_ticks = total_ticks;
      return;
    }
    while (total_ticks - this.last_flip_ticks >= ticks_per_flip) {
      this.cursor_state = !this.cursor_state;
      this.last_flip_ticks += ticks_per_flip;
    }
  }
  blink_off = false;
  tick_blink(total_ticks, ticks_per_phase) {
    this.blink_off = !this.machine.runner.turbo && Math.floor(total_ticks / ticks_per_phase) % 2 === 1;
  }
  vrtc_ticks(ticks_per_ms) {
    const chars = (this.width + this.hrtc_chars) * this.vrtc_rows * this.char_height;
    return 1000 * chars / Screen.CHAR_CLOCK_HZ * ticks_per_ms;
  }
  frame_ticks = -1;
  in_vrtc = false;
  tick_frame(total_ticks, ticks_per_ms = this.machine.runner.TICKS_PER_WALL_MS) {
    if (this.counters_stopped)
      return;
    if (this.last_width === -1 || this.frame_ticks < 0 || total_ticks < this.frame_ticks) {
      this.restart_frame(total_ticks);
      return;
    }
    const period = this.frame_period_ms() * ticks_per_ms;
    const vrtc_start = period - this.vrtc_ticks(ticks_per_ms);
    let frames = 0;
    for (;; ) {
      if (!this.in_vrtc) {
        if (total_ticks < this.frame_ticks + vrtc_start)
          break;
        if (this.ready)
          this.advance_dma();
        this.in_vrtc = true;
        if (this.interrupts_enabled)
          this.ir = true;
        if (this.charset_inte)
          this.charset = this.inte;
      }
      if (total_ticks < this.frame_ticks + period)
        break;
      this.frame_ticks += period;
      this.in_vrtc = false;
      this.start_frame_fetches();
      if (++frames === 8) {
        this.restart_frame(total_ticks);
        break;
      }
    }
  }
  advance_dma(until) {
    const frame = decode_frame(this.machine, this.frame_dma, false, this.dma_changes, until);
    this.dma_offset = frame.end_offset;
    this.machine.memory.video_memory_size = frame.end_size;
    if (frame.end_base !== this.video_memory_base) {
      this.video_memory_base = frame.end_base;
      this.machine.memory.video_memory_base = frame.end_base;
      this.machine.ui.update_video_memory_address(frame.end_base);
    }
  }
  restart_frame(total_ticks) {
    this.frame_ticks = total_ticks;
    this.next_dma_tick = 0;
    this.dma_frame = NaN;
    this.in_vrtc = false;
    this.start_frame_fetches();
  }
  start_frame_fetches() {
    this.frame_dma = live_dma(this.machine);
    this.dma_changes = this.dma_enabled() ? [] : [this.dma_change({ row: 0, bytes: 0 })];
  }
  dma_enabled() {
    return (this.machine.memory.dma_mode_value & 4) !== 0;
  }
  dma_change(at) {
    return { at, dma: live_dma(this.machine), enabled: this.dma_enabled() };
  }
  burst_ticks(count, char_ticks) {
    const chars = Math.ceil((count * Screen.DMA_CLOCKS_PER_BYTE + 2) / char_ticks);
    return (chars + this.burst_space) * char_ticks;
  }
  frame_position(total_ticks) {
    const char_ticks = 1000 * this.machine.runner.TICKS_PER_WALL_MS / Screen.CHAR_CLOCK_HZ;
    const row_ticks = (this.width + this.hrtc_chars) * this.char_height * char_ticks;
    const burst_ticks = this.burst_ticks(this.burst_count, char_ticks);
    const ticks = Math.max(0, total_ticks - this.frame_ticks);
    const row = Math.floor(ticks / row_ticks);
    const bytes = (Math.floor((ticks - row * row_ticks) / burst_ticks) + 1) * this.burst_count;
    const last = this.dma_changes.at(-1)?.at;
    if (last && (last.row > row || last.row === row && last.bytes > bytes))
      return last;
    return { row, bytes };
  }
  change_timing(change) {
    if (!this.ready || this.frame_ticks < 0 || this.counters_stopped) {
      change();
      return;
    }
    const { total_ticks, TICKS_PER_WALL_MS } = this.machine.runner;
    const line_ticks = () => (this.width + this.hrtc_chars) * 1000 * TICKS_PER_WALL_MS / Screen.CHAR_CLOCK_HZ;
    this.before_dma_access();
    const lines = Math.max(0, total_ticks - this.frame_ticks) / line_ticks();
    const row = Math.floor(lines / this.char_height);
    const line = lines - row * this.char_height;
    change();
    this.frame_ticks = total_ticks - (row * this.char_height + line % this.char_height) * line_ticks();
    if (row < this.height)
      this.in_vrtc = false;
    this.dma_programmed();
    this.dma_frame = this.frame_ticks;
    this.dma_row = row + 1;
    this.dma_row_bytes = decode_frame(this.machine, this.frame_dma, false, this.dma_changes).row_bytes;
    this.dma_left = this.dma_row_bytes[this.dma_row] ?? 0;
    this.next_dma_tick = total_ticks + (this.char_height - line % this.char_height) * line_ticks();
  }
  counters_stopped = false;
  stop_counters() {
    if (!this.ready || this.counters_stopped)
      return;
    this.before_dma_access();
    this.counters_stopped = true;
    this.start_frame_fetches();
  }
  start_counters() {
    if (!this.counters_stopped)
      return;
    this.counters_stopped = false;
    this.restart_frame(this.machine.runner.total_ticks);
  }
  next_frame_dma() {
    if (!this.ready || this.in_vrtc || this.dma_changes.length === 0)
      return;
    const frame = decode_frame(this.machine, this.frame_dma, false, this.dma_changes);
    return { base: frame.end_base, size: frame.end_size, offset: frame.end_offset };
  }
  static DMA_CLOCKS_PER_BYTE = 4;
  next_dma_tick = 0;
  dma_frame = NaN;
  dma_frame_count = 0;
  dma_row = 0;
  dma_row_bytes = [];
  dma_left = 0;
  steal_ticks(total_ticks) {
    const { TICKS_PER_WALL_MS } = this.machine.runner;
    if (!this.ready || this.counters_stopped) {
      this.next_dma_tick = total_ticks + TICKS_PER_WALL_MS;
      return 0;
    }
    const char_ticks = 1000 * TICKS_PER_WALL_MS / Screen.CHAR_CLOCK_HZ;
    const row_ticks = (this.width + this.hrtc_chars) * this.char_height * char_ticks;
    let stolen = 0;
    while (this.next_dma_tick <= total_ticks + stolen) {
      this.tick_frame(total_ticks + stolen);
      if (this.dma_frame !== this.frame_ticks) {
        this.dma_frame = this.frame_ticks;
        this.dma_frame_count++;
        this.dma_row_bytes = decode_frame(this.machine, this.frame_dma, false, this.dma_changes).row_bytes;
        this.next_dma_tick = this.frame_ticks;
        this.dma_row = 0;
        this.dma_left = this.dma_row_bytes[0] ?? 0;
      }
      const enabled = this.dma_requests && this.dma_enabled();
      const row_end = this.frame_ticks + (this.dma_row + 1) * row_ticks;
      if (!enabled || this.dma_left > 0 && this.next_dma_tick >= row_end)
        this.dma_row = this.height;
      if (this.dma_row >= this.height) {
        this.next_dma_tick = this.frame_ticks + (this.height + this.vrtc_rows) * row_ticks;
        break;
      }
      if (this.dma_left > 0) {
        const count = Math.min(this.dma_left, this.burst_count);
        this.dma_left -= count;
        stolen += count * Screen.DMA_CLOCKS_PER_BYTE;
        this.next_dma_tick += this.burst_ticks(count, char_ticks);
      }
      if (this.dma_left === 0) {
        this.dma_row++;
        this.dma_left = this.dma_row_bytes[this.dma_row] ?? 0;
        this.next_dma_tick = this.frame_ticks + this.dma_row * row_ticks;
      }
    }
    return stolen;
  }
  before_dma_access() {
    const { total_ticks } = this.machine.runner;
    this.tick_frame(total_ticks);
    if (this.ready && !this.in_vrtc && !this.counters_stopped)
      this.advance_dma(this.frame_position(total_ticks));
  }
  dma_programmed() {
    if (this.frame_ticks < 0 || !this.ready || this.counters_stopped) {
      this.start_frame_fetches();
      return;
    }
    if (this.in_vrtc)
      return;
    const change = this.dma_change(this.frame_position(this.machine.runner.total_ticks));
    const last = this.dma_changes.at(-1);
    if (last && last.at.row === change.at.row && last.at.bytes === change.at.bytes)
      this.dma_changes.pop();
    this.dma_changes.push(change);
    this.update_row_bytes();
  }
  update_row_bytes() {
    if (this.dma_frame !== this.frame_ticks || this.dma_row >= this.height)
      return;
    const fetched = (this.dma_row_bytes[this.dma_row] ?? 0) - this.dma_left;
    this.dma_row_bytes = decode_frame(this.machine, this.frame_dma, false, this.dma_changes).row_bytes;
    this.dma_left = Math.max(0, (this.dma_row_bytes[this.dma_row] ?? 0) - fetched);
  }
  read_ir() {
    this.tick_frame(this.machine.runner.total_ticks);
    const ir = this.ir;
    this.ir = false;
    return ir;
  }
  render_loop = () => {
    this.render_timer = undefined;
    this.render_frame = undefined;
    if (this.ready)
      this.renderer.update();
    this.schedule_next_render();
  };
  schedule_next_render() {
    if (!this.ready) {
      this.render_timer = setTimeout(this.render_loop, Screen.#IDLE_RENDER_MS);
      return;
    }
    if (this.render_mode === "monitor" && typeof requestAnimationFrame !== "undefined") {
      this.render_frame = requestAnimationFrame(this.render_loop);
      return;
    }
    this.render_timer = setTimeout(this.render_loop, this.frame_period_ms());
  }
  last_width = -1;
  last_height = -1;
  set_geometry(width, height) {
    this.width = width;
    this.height = height;
    this.video_memory_size = width * height;
    this.machine.ui.update_screen_geometry(this.width, this.height, this.char_height);
    if (this.frame_ticks < 0 || !this.ready)
      this.start_frame_fetches();
    if (this.last_width === this.width && this.last_height === this.height)
      return;
    this.machine.log(`\u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0440\u0430\u0437\u043C\u0435\u0440 \u044D\u043A\u0440\u0430\u043D\u0430: ${width} x ${height}`);
    this.last_width = this.width;
    this.last_height = this.height;
    if (this.last_video_memory_base !== -1 && !this.ready) {
      this.ready = true;
      this.start_frame_fetches();
    }
  }
  set_char_height(char_height) {
    if (this.char_height === char_height)
      return;
    this.char_height = char_height;
    this.machine.ui.update_screen_geometry(this.width, this.height, this.char_height);
  }
  last_video_memory_base = -1;
  set_video_memory(base) {
    this.video_memory_base = base;
    this.dma_offset = 0;
    this.machine.ui.update_video_memory_address(this.video_memory_base);
    if (this.last_video_memory_base === this.video_memory_base)
      return;
    this.machine.log(`\u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430 \u0432\u0438\u0434\u0435\u043E\u043F\u0430\u043C\u044F\u0442\u044C \u0441 \u0430\u0434\u0440\u0435\u0441\u0430`, `${hex16(this.video_memory_base)}`, `\u0440\u0430\u0437\u043C\u0435\u0440\u043E\u043C ${hex16(this.video_memory_size)}`);
    this.last_video_memory_base = this.video_memory_base;
    if (this.last_width !== -1 && !this.ready) {
      this.ready = true;
      this.start_frame_fetches();
    }
  }
  set_cursor(x, y) {
    this.cursor_x = x;
    this.cursor_y = y;
  }
}

// src/lib/core/rk86_sound_clock.ts
class SoundClock {
  base_time = 0;
  base_cpu = 0;
  rate = 1;
  frame_total = 0;
  static MAX_CORRECTION = 0.005;
  at(cpu_ticks) {
    return this.base_time + (cpu_ticks - this.base_cpu) * this.rate;
  }
  frame(total_ticks, cpu_ticks) {
    const length = total_ticks - this.frame_total;
    const ran = cpu_ticks - this.base_cpu;
    const error = total_ticks - this.at(cpu_ticks);
    this.frame_total = total_ticks;
    if (length <= 0 || ran <= 0 || Math.abs(error) > length) {
      this.base_time = total_ticks;
      this.rate = 1;
    } else {
      this.base_time = this.at(cpu_ticks);
      const limit = SoundClock.MAX_CORRECTION;
      this.rate = length / ran * (1 + Math.max(-limit, Math.min(limit, error / length)));
    }
    this.base_cpu = cpu_ticks;
  }
}

// src/lib/core/rk86_runner.ts
class Runner {
  paused = false;
  turbo = false;
  hardware_id_enabled = false;
  stc_streak = 0;
  tracer = null;
  last_instructions = [];
  total_ticks = 0;
  dma_ticks = 0;
  total_instructions = 0;
  get cpu_ticks() {
    return this.total_ticks - this.dma_ticks;
  }
  last_iff = 0;
  sound = null;
  sound_clock = new SoundClock;
  sound_frame = 0;
  sound_factory;
  instructions_per_millisecond = 0;
  ticks_per_millisecond = 0;
  FREQ = 1780000;
  execute_timer;
  next_batch_boundary = 0;
  machine;
  BATCH_TICKS;
  TICKS_PER_WALL_MS;
  constructor(machine) {
    this.machine = machine;
    this.BATCH_TICKS = this.FREQ / 100;
    this.TICKS_PER_WALL_MS = this.FREQ / 1000;
    this.next_batch_boundary = this.BATCH_TICKS;
    this.machine.io.interrupt = (iff) => this.interrupt(iff);
    this.machine.cpu.jump(this.machine.memory.profile.boot_address);
  }
  interrupt(iff) {
    if (this.machine.memory.computer.charset_inte) {
      this.machine.screen.tick_frame(this.total_ticks);
      this.machine.screen.inte = iff;
    }
    if (!this.sound || this.turbo || this.machine.memory.timer_sound)
      return;
    if (this.last_iff == iff)
      return;
    this.last_iff = iff;
    this.sound.out(iff, this.sound_clock.at(this.cpu_ticks));
  }
  init_sound(enabled) {
    if (enabled && this.sound == null && this.sound_factory) {
      this.sound = this.sound_factory();
      this.machine.log("\u0437\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0435\u043D");
    } else if (!enabled) {
      this.sound?.done?.();
      this.sound = null;
      this.machine.log("\u0437\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D");
    }
  }
  execute(options = {}) {
    const { terminate_address, on_terminate, exit_on_halt, on_halt, on_batch_complete } = options;
    if (options.turbo !== undefined)
      this.turbo = options.turbo;
    clearTimeout(this.execute_timer);
    const QUANTUM_BUDGET_MS = 5;
    const TURBO_BUDGET_MS = 50;
    const MAX_DT_MS = 100;
    const PAUSED_TICK_MS = 50;
    const PERF_WINDOW_MS = 500;
    this.next_batch_boundary = this.total_ticks + this.BATCH_TICKS;
    let last_call_time = performance.now();
    let perf_window_start_wall = last_call_time;
    let perf_window_start_instructions = this.total_instructions;
    let perf_window_start_ticks = this.total_ticks;
    const tick = () => {
      if (this.paused) {
        last_call_time = performance.now();
        perf_window_start_wall = last_call_time;
        perf_window_start_instructions = this.total_instructions;
        perf_window_start_ticks = this.total_ticks;
        this.next_batch_boundary = this.total_ticks + this.BATCH_TICKS;
        this.execute_timer = setTimeout(tick, PAUSED_TICK_MS);
        return;
      }
      const call_start = performance.now();
      const dt_ms = Math.min(call_start - last_call_time, MAX_DT_MS);
      last_call_time = call_start;
      const target_total = this.turbo ? Number.POSITIVE_INFINITY : this.total_ticks + dt_ms * this.TICKS_PER_WALL_MS;
      const deadline = call_start + (this.turbo ? TURBO_BUDGET_MS : QUANTUM_BUDGET_MS);
      let terminated = false;
      while (!this.paused && !terminated && this.total_ticks < target_total && performance.now() < deadline) {
        if (this.tracer) {
          this.tracer("before");
          if (this.paused)
            break;
        }
        this.step();
        if (this.tracer) {
          this.tracer("after");
          if (this.paused)
            break;
        }
        if (this.machine.ui.visualizer_visible && this.machine.ui.on_visualizer_hit) {
          this.machine.ui.on_visualizer_hit(this.machine.memory.read_raw(this.machine.cpu.pc));
        }
        if (terminate_address !== undefined && this.machine.cpu.pc === terminate_address) {
          on_terminate?.();
          return;
        }
        if (this.machine.memory.read_raw(this.machine.cpu.pc) === 118) {
          if (exit_on_halt) {
            on_terminate?.();
            return;
          }
          if (on_halt && on_halt()) {
            terminated = true;
            break;
          }
        }
        if (this.total_ticks >= this.next_batch_boundary)
          this.batch_hooks(on_batch_complete);
      }
      this.sync_timer_sound();
      if (this.sound && !this.turbo) {
        const time = this.machine.memory.timer_sound ? this.total_ticks : this.sound_clock.at(this.cpu_ticks);
        this.sound.sync?.(time);
      }
      const window_elapsed = performance.now() - perf_window_start_wall;
      if (window_elapsed >= PERF_WINDOW_MS) {
        this.instructions_per_millisecond = (this.total_instructions - perf_window_start_instructions) / window_elapsed;
        this.ticks_per_millisecond = (this.total_ticks - perf_window_start_ticks) / window_elapsed;
        perf_window_start_wall = performance.now();
        perf_window_start_instructions = this.total_instructions;
        perf_window_start_ticks = this.total_ticks;
      }
      this.execute_timer = setTimeout(tick, 0);
    };
    tick();
  }
  step() {
    this.last_instructions.push(this.machine.cpu.pc);
    if (this.last_instructions.length > 5)
      this.last_instructions.shift();
    const opcode_pc = this.machine.cpu.pc;
    this.machine.memory.invalidate_access_variables();
    this.total_ticks += this.machine.cpu.instruction();
    this.total_instructions += 1;
    const { screen } = this.machine;
    if (this.total_ticks >= screen.next_dma_tick) {
      const stolen = screen.steal_ticks(this.total_ticks);
      this.total_ticks += stolen;
      this.dma_ticks += stolen;
      if (this.sound_frame !== screen.dma_frame_count) {
        this.sound_frame = screen.dma_frame_count;
        this.sound_clock.frame(this.total_ticks, this.cpu_ticks);
      }
    }
    if (this.hardware_id_enabled) {
      if (this.machine.memory.read_raw(opcode_pc) === 55) {
        if (++this.stc_streak >= 4) {
          this.stc_streak = 0;
          this.fire_hardware_id();
        }
      } else {
        this.stc_streak = 0;
      }
    }
  }
  timer_out = (level, time) => this.sound?.out(level, time);
  sync_timer_sound() {
    const { timer_sound } = this.machine.memory;
    if (!timer_sound)
      return;
    timer_sound.sync(this.total_ticks);
    timer_sound.out = this.sound && !this.turbo ? this.timer_out : null;
  }
  batch_hooks(on_batch_complete) {
    const screen = this.machine.screen;
    screen.tick_cursor(this.total_ticks, this.FREQ * (screen.cursor_rate / 1000));
    screen.tick_blink(this.total_ticks, this.FREQ * (Screen.BLINK_PHASE_MS / 1000));
    screen.tick_frame(this.total_ticks, this.TICKS_PER_WALL_MS);
    this.sync_timer_sound();
    on_batch_complete?.();
    this.next_batch_boundary += this.BATCH_TICKS;
  }
  run_until(target_ticks, on_batch_complete) {
    while (this.total_ticks < target_ticks) {
      this.step();
      if (this.total_ticks >= this.next_batch_boundary)
        this.batch_hooks(on_batch_complete);
    }
  }
  pause() {
    this.paused = true;
  }
  resume() {
    this.paused = false;
  }
  reset_inte() {
    if (!this.machine.memory.computer.charset_inte)
      return;
    this.machine.cpu.iff = 0;
    this.interrupt(0);
  }
  reset() {
    this.reset_inte();
    this.machine.cpu.jump(this.machine.memory.profile.boot_address);
    this.machine.keyboard.reset();
  }
  fire_hardware_id() {
    const colorIdx = COLOR_MODES.indexOf(this.machine.screen.color_mode);
    this.machine.cpu.set_a(1);
    this.machine.cpu.set_b(colorIdx < 0 ? 0 : colorIdx);
    this.machine.cpu.set_c(this.turbo ? 1 : 0);
    this.machine.cpu.cf = 0;
  }
}

// src/lib/core/rk86_snapshot.ts
function rk86_snapshot(machine, version) {
  const { screen, cpu, keyboard, memory } = machine;
  const h16 = (n) => "0x" + hex16(n);
  const snapshot = {
    id: "rk86",
    created: new Date().toISOString(),
    format: memory.computer === RK86 ? "2" : "3",
    ...memory.computer !== RK86 && { computer: memory.computer.id },
    emulator: "rk86.ru",
    version,
    start: h16(0),
    end: h16(65535),
    profile: exportProfile(memory.profile),
    boot: { keyboard: [] },
    cpu: cpu.export(),
    keyboard: keyboard.export(),
    screen: screen.export(),
    memory: memory.export()
  };
  return JSON.stringify(snapshot, null, 4);
}
function rk86_snapshot_restore(snapshot, machine, keys_injector) {
  try {
    const json = typeof snapshot === "string" ? JSON.parse(snapshot) : snapshot;
    if (json.id != "rk86")
      return false;
    if (!machine)
      return false;
    const { screen, cpu, memory, keyboard } = machine;
    const computer = json.computer === undefined ? RK86 : computerById(json.computer);
    if (!computer) {
      machine.log?.(`\u0441\u043D\u0430\u043F\u0448\u043E\u0442 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430: ${json.computer}`);
      return false;
    }
    if (computer !== memory.computer)
      memory.set_computer(computer);
    let profile = computer.profile;
    if (json.profile !== undefined) {
      const parsed = normalizeProfile(json.profile);
      const errors = parsed ? validateProfile(parsed) : ["\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C"];
      if (parsed && errors.length === 0)
        profile = parsed;
      else {
        machine.log?.(`\u043F\u0440\u043E\u0444\u0438\u043B\u044C \u0432 \u0441\u043D\u0430\u043F\u0448\u043E\u0442\u0435 \u043F\u0440\u043E\u0438\u0433\u043D\u043E\u0440\u0438\u0440\u043E\u0432\u0430\u043D: ${errors.join("; ")}`);
        profile = memory.profile;
      }
    }
    if (!profilesEqual(profile, memory.profile))
      memory.set_profile(profile);
    cpu.import(json.cpu);
    keyboard.import(json.keyboard);
    screen.import(json.screen);
    memory.import(json.memory);
    screen.apply_import();
    if (keys_injector && json.boot?.keyboard)
      keys_injector(json.boot?.keyboard);
    return true;
  } catch (e) {
    console.error("failed restoring snapshot", e);
    return false;
  }
}

// src/lib/core/rk86_tape_player.ts
var SYNC = 230;
var LEADER = 256;
var TRAILER = 2;
var HALF_BIT_TICKS = 800;
function tape_image(content) {
  let start = 0;
  while (start < content.length && content[start] === 0)
    start += 1;
  const has_sync = content[start] === SYNC;
  const data = Array.from(content).slice(has_sync ? start + 1 : 0);
  return [...new Array(LEADER).fill(0), SYNC, ...data, ...new Array(TRAILER).fill(0)];
}
function tape_file_problem(content) {
  if (content.length === 0)
    return "\u0444\u0430\u0439\u043B \u043F\u0443\u0441\u0442";
  if (String.fromCharCode(...Array.from(content).slice(0, 4)) === "RIFF") {
    return "\u044D\u0442\u043E \u0437\u0432\u0443\u043A\u043E\u0437\u0430\u043F\u0438\u0441\u044C WAV, \u0430 \u043D\u0443\u0436\u0435\u043D \u0444\u0430\u0439\u043B \u0441 \u0431\u0430\u0439\u0442\u0430\u043C\u0438 \u043B\u0435\u043D\u0442\u044B (.bin, .rk, .gam, .pki)";
  }
  return;
}

class TapePlayer {
  start_ticks;
  half_bit_ticks;
  length;
  image;
  constructor(content, start_ticks, half_bit_ticks = HALF_BIT_TICKS) {
    this.start_ticks = start_ticks;
    this.half_bit_ticks = half_bit_ticks;
    this.image = tape_image(content);
    this.length = this.image.length - LEADER - TRAILER;
  }
  level(ticks) {
    const half = Math.floor((ticks - this.start_ticks) / this.half_bit_ticks);
    const byte = this.image[half >> 4];
    if (byte === undefined)
      return;
    const bit = byte >> 7 - (half >> 1 & 7) & 1;
    return half & 1 ? bit : bit ^ 1;
  }
  ended(ticks) {
    return ticks - this.start_ticks >= this.image.length * 16 * this.half_bit_ticks;
  }
  played(ticks) {
    const bytes = Math.floor((ticks - this.start_ticks) / (16 * this.half_bit_ticks)) - LEADER;
    return Math.max(0, Math.min(this.length, bytes));
  }
}

// src/lib/web/tape.ts
class Tape {
  machine;
  previous_bit_ticks = 0;
  bit_started = false;
  bit_count = 0;
  current_byte = 0;
  written_bytes = [];
  written_bytes_from_e6 = 0;
  output_block_count = 0;
  report = (...args) => console.log(...args);
  save_file = (bytes, count) => Tape.saveAs(new Blob([bytes], { type: "image/gif" }), `rk86-tape-${count}.bin`);
  output_timer = null;
  player = null;
  inserted = null;
  constructor(machine) {
    this.machine = machine;
  }
  insert(content) {
    this.inserted = content;
  }
  play(content) {
    this.inserted = null;
    const { memory, runner } = this.machine;
    this.player = new TapePlayer(content, runner.total_ticks, memory.computer.tape_half_bit_ticks);
    return this.player;
  }
  stop() {
    this.player = null;
    this.inserted = null;
  }
  read_bit = () => {
    if (this.inserted && this.machine.memory.tape_8002_as_output)
      this.play(this.inserted);
    return this.player?.level(this.machine.runner.total_ticks);
  };
  save(bytes) {
    this.save_file(new Uint8Array(bytes), this.output_block_count);
    this.output_block_count += 1;
  }
  log(bytes) {
    for (let i = 0;i < bytes.length; i += 16) {
      const line = bytes.slice(i, i + 16);
      this.report(i.toString(16).padStart(4, "0").toUpperCase() + ":", line.map((byte) => byte.toString(16).padStart(2, "0")).join(" "));
    }
  }
  write_ended = () => {
    this.bit_started = false;
    this.current_byte = 0;
    this.bit_count = 0;
    this.written_bytes = [];
    this.written_bytes_from_e6 = 0;
    const ui = this.machine.ui;
    ui.update_activity_indicator(false);
    ui.hightlight_written_bytes(false);
  };
  flush_if_idle(ticks) {
    if (this.written_bytes.length === 0)
      return;
    if (this.machine.runner.total_ticks - this.previous_bit_ticks >= ticks)
      this.flush();
  }
  flush = () => {
    if (this.output_timer)
      clearTimeout(this.output_timer);
    this.output_timer = null;
    const sync_byte_index = this.written_bytes.findIndex((byte) => byte === 230);
    if (sync_byte_index === -1) {
      this.report("sync byte E6 is not found");
      this.log(this.written_bytes);
    } else {
      this.report(`${sync_byte_index} bytes before sync byte`);
      const bytes = this.written_bytes.slice(sync_byte_index);
      this.log(bytes);
      this.save(bytes);
    }
    this.write_ended();
  };
  write_bit = (bit) => {
    const runner_ticks = this.machine.runner.total_ticks;
    const time = runner_ticks - this.previous_bit_ticks;
    if (time > 1e4) {
      this.report("reset tape buffer due to timeout");
      this.write_ended();
    }
    if (!this.bit_started) {
      this.bit_started = true;
    } else {
      this.bit_started = false;
      this.current_byte |= (bit ? 128 : 0) >> this.bit_count;
      if (this.bit_count < 7) {
        this.bit_count += 1;
      } else {
        this.written_bytes.push(this.current_byte);
        if (this.current_byte === 230 || this.written_bytes_from_e6 > 0) {
          this.written_bytes_from_e6 += 1;
        }
        if (this.written_bytes.length === 1) {
          this.machine.ui.update_activity_indicator(true);
          this.machine.ui.update_written_bytes(0);
        }
        if (this.written_bytes_from_e6 === 1)
          this.machine.ui.hightlight_written_bytes(true);
        if (this.written_bytes_from_e6 > 0)
          this.machine.ui.update_written_bytes(this.written_bytes_from_e6);
        if (this.output_timer)
          clearTimeout(this.output_timer);
        this.output_timer = setTimeout(this.flush, 1000);
        this.current_byte = 0;
        this.bit_count = 0;
      }
    }
    this.previous_bit_ticks = runner_ticks;
  };
  static saveAs(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }
}

// src/lib/component/embedded_computers.ts
var EMBEDDED_COMPUTERS = {
  mikrosha: {
    monitor: "wxv4w9D+ww38wyX9w6v8wyX9w3/+w0L6w635PpgyA8A+mTIDyK8yAcg+tjID2CEC2DYFNgUhAdA2ACs2TTYdNpk2kz6AMgj4IQT4NtA2diM2IzZJIQHQNic24D6kMgj4Ic92+SIddiEAACIEdiIGdiIIdg4fzSX9IS92NjgjNjAjNh8jNiQ+wzIzdiFV+SI0djHPdiEL/c2t+QAAADHPdjoHdjICwCEZ/c2t+SE2ds3Q/v4IymH5xCT9d/4Nys/4PlW9I8Kv+D4/zST9w534Ng0hnfjlITZ2fv5Yyi779SEAACIodiIqdiIsds23+Sosdk1EKip26yoodvH+RMpZ+v5Dymv6/kbKgfr+U8qI+v5UypP6/k3Kuvr+R8rT+v5Jyln7/k/KvPv+TMqc+sPH+A0KUEMtDQpITC0NCkJDLQ0KREUtDQpBRi0NClNQLRkZGRkZGQAhjvsxz3bNrfnDkfjNZ/nDr/g+Nr3IPgjNJP0rySE2dgYAzdD+/gjKofnEJP13/g3Kmfn+Lsqd+Ab/PlW9ysf4I8N3+XgXETZ2BgDJzWf5ynX5w3f5MzPJfqfIzST9I8Ot+SEodgYGr3cFI8K9+RE3ds3h+SIodiIqdtjN4fkiKnbYzeH5Iix22MPH+CEAABoT/g3KFfr+LMj+IMrk+dYw+sf4/gr6Cfr+EfrH+P4X8sf41gdPKSkpKdrH+AnD5Pk3yXy6wH27yc0X+sqq+ToLdv4Dyqr5I8nlIR79za354cl+xc1C+j4gzST9wcn1Dw8PD81L+vHmD/4K+lT6xgfGMMMk/c3t+802+s0d+n3mD8pZ+sNc+gq+ynr6ze37zTb6Cs03+gPNHfrDa/pxzR36w4H6eb7M7fvNHfrDiPp+AgPNHfrDk/rN7ft+t/qp+v4g0qv6Pi7NJP3NHfp95g/KnPrDn/rN7fvNNvrlzXL54dLP+uXN4fl94Xcjw7r6zRf6yu766yIkdn4yJnY29z7DMjAAIQH7IjEAPsMyJ3YxF3bB0fHh+SoVdsMndiIVduErIhN2IQAAOTEfduX11cUqE3Yxz3bN7fvrKiR2zRf6wp34OiZ2d8Od+CEw+c2t+SETdgYGXiNWxeXrze37zXL50lH7zeH50dXrcitz4cEFI8I5+8k+/82T++UJ682R++EJ6+XNnvvNkfvhze37xc2q++Hrze37aWDN7fvNF/rIIY77za3568Pt+z8hAD4IzQ38Rz4IzQ38T8k+CM0N/HfNHfrDnvsBAAB+qU/NHfp+qEfNHfrDrft5t8rJ+zIxdsYRMjB25c2q++HFAQAAzav8BcLS+w7mzav8zQX8680F/OvN+/vhzQX8xc0t+nzNQvp9zTf6wclOzav8zR36w/v7TM2r/E3Dq/zlxdUhAAA5Igx2DgBXOgLADw8PD+YBXz6AMgj48XnmfwdPIQAAK320yjN28ToCwA8PDw/mAbvKMvyxTxXCUvw6MnbDVfw6L3ZH8QXCVvwUOgLADw8PD+YBX3q38oT8ef7mwnj8rzIudsOC/P4Zwin8Pv8yLnYWCRXCKfwhBPg20DZ2IzYjNkkhAdA2JzbgPqQyCPgqDHb5Oi52qcMH/eXF1fUhAAA5Fgg+gDII+PF5B08+AakyAsA6MHZH8QXCyPw+AKkyAsAVwt38OjF2w+D8OjB2R/EFwuH8FBXCuvzrIQT4NtA2diM2IzZJIQHQNic24D6kMgj46/nx0cHhyQ0KLSBtaWtyb3thIC0ADQotPgANChgYGABP9cXV5c1//iH2/eUqAnbrKgB2OgR2PfpZ/crW/eLk/XnWIE8N+lT9xc0q/sHDSP2vMgR2yXnmf0/+H8oU/v4MyiP+/g3Kcf7+Csq4/f4Iyjn+/hjKKv7+Gcpe/v4aykv+/hvKD/7+B8Kp/QEAEDoCwPYCMgLAC3ixwpr9OgLA5v0yAsDJcc0q/nr+A8B7/gjAzV7+ev4bwkv+5dUhwncREHgBngcadyMTC3mwwsn90eHJef5ZwlT9zSP+PgLDVf151iBPDT4E+lX9xc1L/sHD6P0iAHbrIgJ2PoAyAdB9MgDQfDIA0OHRwfHJPgHDVf0h9H8RJQmvdysbe7LCGv4RCAMhwnfJe/5Hwjb+zXH+w0v+IxzJe/4Iwkj+HkcBPwAJw17+Kx3Jev4bwlj+FgMBsPgJyRQBTgAJyXr+A8Jr/hYbAVAHCckVAbL/Ccl9k9J3/iVvHggBCAAJyc3q/jILdjoFdrfAzer+t+Xynf4yCnY+gDIGduGvyW86Cna9ysT+fTIKdj6AMgZ2Ogh2t8K9/sUBgADNkv3BPv8yBXbhyToGdj3Cl/4+CMOr/s1//rfK0P6vMgV2Ogp2t8A6AcgvMgHIw9D+5ToCwOYgwkT/OgLA5iDK8/46AsDmgMIN/zoJdrfKH//DM/8hB3Y6AsDmQMI+/yN+L3fDRP89Mgl2IQAAOSIMds3Q/s0k/cMq/yoMdvmvMgl2w0T/fi93MgLALgEmB30Pby8yAcA6AMAvt8Jf/yXySP8+/+HJLkA6AMAvp8pb/y3CYf8uCC0H0m//ff4Byp3/2pb/BwcHxiC0w6n/GRoMAAECAwQgGwkKDR8IGHwhjv/Dof98IYb/hW9+/kDh2OVvOgLAZ+ZAwr3/ff5A+uL/5h/hyToHdrfKzf99/kD6zf/2IG985oDC4v99/kD63v997iDhyX3mL299/kDh8OVv5g/+DH368//uEOHJTyG2ds38aipUdkQ=",
    font: "///////////Hx8fH//////j4+Pj/////wMDAwP//////////+Pj4+MfHx8f4+Pj4+Pj4+Pj4+PjAwMDA+Pj4+P//////////8/PA0vPz7d7///////////PhwPPz8/Pz//////////////////////fz0cDA0fP38/Pz8/PA4fP/////x8fHx8fHx8fHx8fH+Pj4+MfHx8fAwMDAx8fHx//////AwMDAx8fHx8DAwMD4+Pj4wMDAwMDAwMDAwMDA////////////////////////////////8/Pz8/Pz8/P////AwP////vz4sDA4vP748HAwMDB4///////////////////////+/v7+/v/+//19fX///////X14PXg9fX/0u3e3t7t0v/n5v379+z8//v19fPq7fL/+fn9+//////9+/f39/v9//f7/f39+/f///vq8er7////+/vg+/v///////Pz+/f/////4P////////////Pz///+/fv37///8e7s6ubu8f/78/v7+/vx//Hu/vn37+D/4P79+f7u8f/9+fXt4P39/+Dv4f7+7vH/+Pfv4e7u8f/g/v379/f3//Hu7vHu7vH/8e7u8P794///8/P///Pz//Pz//Pz+/f//fv37/f7/f///+D/4P////f7/f79+/f/8e7+/fv/+//x7uzq6O/x//v17u7g7u7/4e7u4e7u4f/x7u/v7+7x/+H29vb29uH/4O/v4e/v4P/g7+/h7+/v//Hu7+/s7vD/7u7u4O7u7v/x+/v7+/vx//7+/v7u7vH/7u3r5+vt7v/v7+/v7+7g/+7k6uru7u7/7u7m6uzu7v/x7u7u7u7x/+Hu7uHv7+//8e7u7urt8v/h7u7h6+3u//Hu7/H+7vH/4Pv7+/v7+//u7u7u7u7x/+7u7vX1+/v/7u7u6urq9f/u7vX79e7u/+7u9fv7+/v/4P798ffv4P/x9/f39/fx///v9/v9/v//8f39/f398f/x7v///////////////+D/7erq4urq7f/79e7u4O7u/+Dv7+Hu7uH/7e3t7e3g/v/59fX19eDu/+Dv7+Hv7+D/++Dq6uD7+//g7u/v7+/v/+7u9fv17u7/7u7s6ubu7v/q7uzq5u7u/+7t6+fr7e7/+Pb29vb25v/u5Orq7u7u/+7u7uDu7u7/8e7u7u7u8f/g7u7u7u7u//Du7vD69u7/4e7u4e/v7//x7u/v7+7x/+D7+/v7+/v/7u7u9fv37//u6urx6uru/+Hu7uHu7uH/7+/v4e7u4f/u7u7m6urm//Hu/vn+7vH/7urq6urq4P/x7v74/u7x/+rq6urq4P7/7u7u4P7+/v/H9/fx9vbx////////////8/Pzw8P////////w8PPz8////8PD8/Pz8/Pz8PDz8/Pz8/PDw/Pz8////8DA8/Pz8/PzwMD////z8/Pz8/Pz8////8DA///////////////z8/PAwPPz8/Pz8/Dw///////////////z8/Pz88Dh8/PhwPPz8/Pz//v5wMD5+///9+fAwOf3///rwcHj9/////PhwMDS8+Hh89LA0vPz4f/348Hj9///8/PA8/Ph7cz+wO727sD+/uHeyt7Z3tbh//fTwPP3////8+3S0u3z///38efX8O/f//vj9vXD/f78++nS3t7t8/Ph4fPz4eHz////4cDt//////////////v7+/v7//v/9fX1///////19eD14PX1//vw6/H64fv/5+b9+/fs/P/79fXz6u3y//n5/fv//////fv39/f7/f/3+/39/fv3///76vHq+/////v74Pv7///////z8/v3/////+D////////////z8////v379+////Hu7Orm7vH/+/P7+/v78f/x7v759+/g/+D+/fn+7vH//fn17eD9/f/g7+H+/u7x//j37+Hu7vH/4P79+/f39//x7u7x7u7x//Hu7vD+/eP///Pz///z8//z8//z8/v3//379+/3+/3////g/+D////3+/3+/fv3//Hu/v37//v////t6uLq7f////3x7e3y//Hv7/Pt7fP////t7e3t8P7z/f3x7e3z////8+3j7/H////78erq8fv/8+379+3z////7vX79e7////t7e3p9v/7/+3t7en2////7evn6+3////59fX17f///+7k6u7u////7e3h7e3////z7e3t8////+Ht7e3t////8e3x+eX//+/j7e3j7+////Pt7+3z////4Orq6ur////t7e3x/eP//+rx8eru//fr5+Pt7fP////v5+vr5////+7m6urm////8+3z7fP////q6urq4P////Pt+e3z////6urq6uD+///t7e3x/f/AwMDAwMDAwO3q6uLq6u3/+/Xu7uDu7v/g7+/h7u7h/+3t7e3t4P7/+fX19fXg7v/g7+/h7+/g//vg6urg+/v/4O7v7+/v7//u7vX79e7u/+7u7Orm7u7/6u7s6ubu7v/u7evn6+3u//j29vb29ub/7uTq6u7u7v/u7u7g7u7u//Hu7u7u7vH/4O7u7u7u7v/w7u7w+vbu/+Hu7uHv7+//8e7v7+/u8f/g+/v7+/v7/+7u7vX79+//7urq8erq7v/h7u7h7u7h/+/v7+Hu7uH/7u7u5urq5v/x7v75/u7x/+7q6urq6uD/8e7++P7u8f/q6urq6uD+/+7u7uD+/v7/wMDAwMDAwP8="
  },
  apogey: {
    monitor: "wxj4w2/2wzb1w8H2w2L2w9z2w9P2w8b1qlU6AAAy/386AIAy/+shA+w2PjZ+Nr4+ijID7T6AMgPuMgHvMgjwr19XIQLsTzIA7jIB7jIC7j4ChYWHd3cberPCVvg2AnN5Ly3yRfghAABETBE6+Rq3ymr4dxMjfP7swm34IQAAETr5GrfKfviuyo/4sU8yAO4TI3z+gMKB+CEAgBE6+Rq3ypr4rsqr+LBHMgHuEyN8/uzCnfh4scIa+SHQ4TYAI3z+68K7+CHC4h4ABhkOQHvmf3ccIw3Czfg+DoVvPgCMZwXCy/ghAe82AC02TTYdNpk2wyw2gC02JzYPLDYnfn7mIMr9+CEI8DaALgQ20DbhLDYjNkkuCDakwxf5IQDsPgh3dzIC7Rt6s8Ik+T4Md3cyAu0berPCMfnDHfnwH+E+wyzSbZZ5h1ilSrQLAAf+Sspx8/5aykr0/lfKX/P+SMoM8/5Ryhvz/kHKYPL+Qsqs8v5LykXy/lbKJvL+UMKu+iGK980i+SPNIvkhAPgR///NFvtQWSFc982Q+RYAIej3yqTxIev3BgjlzSL5BeHCpvGyws3xIdD3zSL5IQDwEf/3zRb7UFkh2h7NkPnDm/Eh3ffNIvkhAAAG4Q4AXjx3vsrj8Q7/L3e+yuvxDv8vh8Lc8XMjtcLa8eUh6PexygHyIev3zSL54c0d8gXC2PEhdug2gs0d8it8tcIR8sN+8c1w/v4DwMMA+D6AMgPuMgLueTIB7nj2gDIC7n4yAO778wPNmfnDLvLNePvrzXj763ixwljyzRb7w1vyzfryYGnDePs6L+EyIuF7t8Jt8j5IMi/hPv/N//rlCevN/frhCevlzQr7zf364c3O+joi4TIv4c14++vNePvrxc368mBpzXj70c2Q+cjrzXj7w676OjDhMiLhebfCufI+MDIw4eXN+vLhzXj76814++vlYGnNePvhxQEAAM1G/AXj48LU8g7mzUb8zZD7682Q++vNhvvhzZD7OiLhMjDhw876AQAAfqlPzZn5fqhHzZn5w/3y5RnNePvhfZNvfJpnw3j7PoAyCPAhAAA5Ig3hIQAA+eshAu0O1PF+5hDKMfNH8RN+5hC4yjnzRw3COfMqDeH5zc76zbD5eoLNpfzNsPl6goLDpfx+ucJr8yN+K7jMePvNlvnDX/Plzdb0Ifj3zSL5zcb12kf2FgoOAM029dpH9rFPFcKF88UhUuEWBs029dpH9v4g8qTz9iDmf3cjFcKX83LNzvohUuHNIvk+IM25/CEA4Ct8tcK+88F5/tDC3fN4t8oP9CFS4RFZ4Q4GGr7KCfQ+gDII8CEAADkxAAA6Au3mEE8RoA/xG3qzwv3z+cN18zoC7eYQucry88Pp8yMTDcLY88HNU/YJ5c1T9gnrzVP2Iivh4eXNYvbNzvrhzSL3Pi3NufzrzSL36z4szbn8KivhzSL36yop4et6s8Dp5dUhM+EGAH7+Dcph9P4swl30BCPDUfR4/gLybfQhdfgiK+HN1vR4t8KD9CFZ4QFfBnHNuvwFwnv00eE+IM25/M0i9z4tzbn8680i9+s+LM25/OUqK+HNIvfVzdz2BgoO0M1v9gXCq/QhWeERXuHNwfbN0/bR4c3L9uvNy/br5Sor4c3L9uHNwfbDzvoh+PfNIvkhWeHlEV7hDiDN7fnhBgDNYf7+CMoi9f5/yiL1/g3I/gPKdfj+IPrr9PV4/gb6GPXxxQEQUM0k/cHD6/TxBHfNufwjw+v0eLfK6/TlIaD/zSL54Ss2IAXD6/TlxdU+gDII8CEAADkiDeExAAAhAu06IeFXD+Z/R37mEF/xfuYQu8pX9V8OAPEMylf1fuYQu8pi9V96kfpg9XiR8mD1Fgh+5hBfOiHhR/F+5hC7yoP1Xw4A8QXKn/V+5hC7yo71XwzDjvV5/gTyIfa3yiH2/gL6tvU6IOH2AcO79Tog4eb+DzIg4RXCe/XDHfblxdU+gDII8CEAADkiDeExAAAhAu0RABAGAPF+5hDK4PXxfuYQwuf1G3qzwuD1fuYQX/F+5hC7yvj1Xw4Y8QTKIfZ+5hC7ygP2Xw3CA/Z4Dw8P5h8yIeGvwyL2NyEE8DbQNuEsNiM2ST4nMgHvPuAyAe8uCDakKg3h+Tog4dHB4cnNzvoh7vfNIvnDdfjNNvXaR/ZnzTb12kf2b8nNNvXaR/Z3zZn5w2L25cXV9T6AMgjwIQAAOSIN4TEAAHkHTxYLryEaAR/SkvYhDQI+ATIC7UXxBcKY9q8yAu1F8QXCovYlwpL2FXr+A/q49nkPT8OI9rfKFfc+AcOI9k7Nb/bNmfnDwfZMzW/2TcNv9tURoA/N5fbRydURgD7N5fbRyeXF1fU+gDII8CEAADkiDeExAAA+ATIC7QYN8QXC//avMgLtBg3xBcIK9xt6s8L49ioN4QY/8QXCGvfDhfx8zaX8fcOl/AEFBjoC7eYgyj33Ogbht8gMDMk6BuG3wAwMycUBBQY6BuG3ylL3DAzNJP3Bw0/+xQEFBjoG4bfKZvcMDM0k/cHDGP59kXyY0v/55XuVb3qcZwlNROEaAgvNkPnIG8N/9x8bWSI0kHQgZSBzIHQgICBwIGEgbSBxIHQgaSAggBtZMzQgd3lob2QgdyBtb25pdG9yIC0gRjSAABtZJSdwenUtMSA6IAAbWSVBcHp1LTIgOiAAG1knIm96dSA6IAAXIAB/IAAgb3tpYmthICEADQppbXE6IADDNvjDYf7DmPvDuvzDRvzD//3D//3DpfzDIvnDcP7De/rDf/rDtvrDSfvDFvvDzvrDTv/DUv8+ijID7THP4c3O+iEA4RFf4Q4Aze35Ic/hIhzhIQPsNj42fja+IVb/zSL5zc76If/gIjHhISodIi/hPsMyJuExz+EhZ//NIvkyAu3N7vghdfjlITPhfv5YytX/9c0s+Sor4U1EKinh6yon4fH+RMrF+f5Dytf5/kbK7fn+U8r0+f5Uym33/k3KJvr+R8o/+v5Jyob6/k/KLfv+TMoI+v5Symj6w0zxPjO9yvH45SGg/80i+eErw/P4ITPhBgDNYf7+CMrc+P5/ytz4xLn8d/4Nyhr5/i7KdfgG/z5Svcqu+iPD8/h4FxEz4QYAyX6nyM25/CPDIvkhJ+ERLeEOAM3t+RE04c1a+SIn4SIp4dg+/zIt4c1a+SIp4djNWvkiK+HYw676IQAAGhP+DcqO+f4syP4gyl351jD6rvr+CvqC+f4R+q76/hfyrvrWB08pKSkp2q76CcNd+TfJfLrAfbvJzaT5zZD5wqL5MzPJI8nNcP7+A8DNzvrDrvrlIW7/zSL54cl+xc2l/D4gzbn8wcnNePvNufnNlvl95g/KxfnDyPkKvsrm+c14+825+QrNuvkDzZb5w9f5cc2Z+cPt+Xm+zHj7zZb5w/T5fgIDzZn5w//5zXj7frf6Ffr+INIX+j4uzbn8zZb5feYPygj6wwv6zXj7zbn55c3u+OHSO/rlzVr5feF3I8Mm+s2Q+cpa+usiI+F+MiXhNvc+wzIwACGk/yIxADEY4cHR4fH5KhbhwybhPpAyA+4iAe46AO4CA82Z+cNt+ioC4cnlKgDhfuHJOi3ht8qR+nsyL+HNtvrNePvrzXj768XNFvtgac14+9HNkPnI6814+z4/zbn8w3X4Pv/N//rlCevN/frhCevlzQr7Pv/N//rh5SEB7zYALTZNNh02mTbTLDYnfn7mIMrh+iEI8DaALgQ20DbhLDYjNkkuCDak4ck+CM2Y+0c+CM2Y+0/JPgjNmPt3zZn5wwr7AQAAfoFP9c2Q+cqf+fF4jkcjwxn7AAB5t8o1+zIw4eXNFvvhzXj76814++vlYGnNePvhxQEAAM1G/AXj48JN+w7mzUb8zZD7682Q++vNhvshAADNkPsO5s1G/OHNkPvDzvrFzbD5fM2l/H3NuvnByU7NRvzNmfnDhvtMzUb8TcNG/OXF1Vc+gDII8CEAADkxAAAiDeEOADoC7Q8PDw/mAV/xeeZ/B08mACXKNPzxOgLtDw8PD+YBu8q/+7FPFTov4cLc+9YSR/EFwt37FDoC7Q8PDw/mAV96t/IL/Hn+5sL/+68yLuHDCfz+GcK3+z7/Mi7hFgkVwrf7IQTwNtA24SM2IzZJPicyAe8+4DIB7y4INqQqDeH5Oi7hqcOh/CoN4fnNzvp6t/Ku+s2k+cOc++XF1fU+gDII8CEAADkxAAAWCPF5B08+AakyAu06MOFH8QXCZvw+AKkyAu0VOjDhwnr81g5H8QXCe/wUFcJY/PkhBPA20DbhIzYjNkk+JzIB7z7gMgHvLgg2pPHRweHJ9Q8PDw/Nrvzx5g/+Cvq3/MYHxjBP9cXV5c3//SGD/eUqAuHrKgDhOgThPfru/Mpj/eJx/XnWIE8N+un8xc23/cHD3fyvMgThyXn+H8qh/f4MyrD9/g3K8f3+CspF/f4IytT9/hjKt/3+Gcrg/f4aysP9/hvKnP3+B8I2/QEICuUhAOxxcQt4scIq/S4DNj7hyXHNt/16/gPAe/4IwM3g/Xr+G8LD/eXVIcLiERDjAZ4HGncjEwt5sMJW/dHhyXn+WcLp/M2w/T4Cw+r8edYgTw0+BPrq/MXNw/3Bw3X9IgDh6yIC4T6AMgHvfTIA73wyAO/h0cHxyT4Bw+r8IfTqESUJr3crG3uywqf9EQgDIcLiyXsjHP5HwB4IAcD/CXr+GwFOAMLR/RYCAbD4FAnJeysd/gjAHkcBQAAJev4DAbL/wu79FhwBUAcVCcl9k9L3/SVvHggBCAAJyToC7eaAygz+OgXht8DlKgnhzXD+vW/KKP4+ATIL4SYQryIJ4eEyBeHJJcIf/jzKIP48ykX3xc0q980k/cE6C+Em4D0yC+HKSv4mED7/wyD+OgLt5oDKT/46BuEvMgbhw1n3zf/9t8ph/q8yBeE6CeHJOgLt5oDCe/4+/smvMgDtMgLtOgbh5gH2BjID7ToB7TzClf49yeUuASYHfQ9vLzIA7ToB7S+3wrH+JfKa/j7/4ckuIDoB7S+3yq3+LcKz/i4ILQfSwf58ZW/+Acr2/trv/gcHB8YgtP5fwgL/PiDhyQkKDX8IGRgaDB8bAAECA3wh6P7D+v58IeD+hW9+/kDh2OVvOgLtZ+ZAwhb/ff5A+jv/5h/hyToG4bfKJv99/kD6Jv/2IG985iDCO/99/kD6N/997iDhyX3mL299/kDh8OVv5g/+DH36TP/uEOHJKjHhySIx4ckfkGFwb2dlaiBiay0wMSCAAA0KPT0+BwANChgYGBgADQogUEMtDQogSEwtDQogQkMtDQogREUtDQogU1AtDQogQUYtGRkZGRkZAAggCAAiFuH14SIe4eErIhThIQAAOTEe4eXVxSoU4THP4c14++sqI+HNkPnCdfg6JeF3w3X4IXX/zSL5IRThBgZeI1bF5evNePvN7vjS+P/NWvnR1etyK3PhwQUjwuD/yQ==",
    font: "///////////Hx8fH//////j4+Pj/////wMDAwP//////////+Pj4+MfHx8f4+Pj4+Pj4+Pj4+PjAwMDA+Pj4+P//////////8/Ph0tLz7czw7t7e3t3j//PhwPPz8/Pz8ODAwMDB4//////////////7+cDA+fv/8/Pz8/PA4fP/////x8fHx8fHx8fHx8fH+Pj4+MfHx8fAwMDAx8fHx//////AwMDAx8fHx8DAwMD4+Pj4wMDAwMDAwMDAwMDA/9/j/f3/////3+P93+P9//Pz88DA8/Pz8/Pz8/Pz8/P////AwP/////358DA5/f//Pvp0t7e7fP+/v7+/v7+/v//////////+/v7+/v/+//19fX///////X14PXg9fX//+7x9fXx7v/n5v379+z8//fr6/fq7fL/+fn9+//////9+/f39/v9//f7/f39+/f///vq8er7////+/vg+/v///////Pz+/f/////4P////////////Pz///+/fv37///8e7s6ubu8f/78/v7+/vx//Hu/vn37+D/4P79+f7u8f/9+fXt4P39/+Dv4f7+7vH/+Pfv4e7u8f/g/v379/f3//Hu7vHu7vH/8e7u8P794///8/P///Pz//Pz//Pz+/f//fv37/f7/f///+D/4P////f7/f79+/f/8e7+/fv/+//x7uzq6O/x//v17u7g7u7/4e7u4e7u4f/x7u/v7+7x/+H29vb29uH/4O/v4e/v4P/g7+/h7+/v//Hu7+/s7vD/7u7u4O7u7v/x+/v7+/vx//7+/v7u7vH/7u3r5+vt7v/v7+/v7+7g/+7k6uru7u7/7u7m6uzu7v/x7u7u7u7x/+Hu7uHv7+//8e7u7urt8v/h7u7h6+3u//Hu7/H+7vH/4Pv7+/v7+//u7u7u7u7x/+7u7vX1+/v/7u7u6urq9f/u7vX79e7u/+7u9fv7+/v/4P798ffv4P/x9/f39/fx///v9/v9/v//8f39/f398f/79e7//////////////+D/7erq4urq7f/79e7u4O7u/+Dv7+Hu7uH/7e3t7e3g/v/59fX19eDu/+Dv7+Hv7+D/++Dq6uD7+//g7u/v7+/v/+7u9fv17u7/7u7s6ubu7v/q7uzq5u7u/+7t6+fr7e7/+Pb29vb25v/u5Orq7u7u/+7u7uDu7u7/8e7u7u7u8f/g7u7u7u7u//Du7vD69u7/4e7u4e/v7//x7u/v7+7x/+D7+/v7+/v/7u7u9fv37//u6urx6uru/+Hu7uHu7uH/7+/v4e7u4f/u7u7m6urm//Hu/vn+7vH/7urq6urq4P/x7v74/u7x/+rq6urq4P7/7u7u4P7+/v/q1erV6tXq1f//////////z8/////////z8////////8PD/////////Pz////////MzP////////Dw////////wMD//////////8/P/////8/Pz8//////8/PPz//////Dw8/P//////z8z8//////zMzPz//////w8M/P/////8DAz8/////////z8//////Pz/Pz//////Pz8/P/////w8Pz8//////8/PPz/////8zM8/P/////8PDz8//////AwPPz////////w8P/////z8/Dw//////z88PD/////8PDw8P//////PzDw//////MzMPD//////Dww8P/////wMDDw/////////z8/////8/P/Pz/////8/P8/P/////Dw/z8//////z8/Pz/////zMz8/P/////w8Pz8/////8DA/Pz////////MzP/////Pz8zM//////PzzMz/////w8PMzP/////8/MzM/////8zMzMz/////8PDMzP/////AwMzM////////8PD/////z8/w8P/////z8/Dw/////8PD8PD//////Pzw8P/////MzPDw//////Dw8PD/////wMDw8P///////8DA/////8/PwMD/////8/PAwP/////Dw8DA//////z8wMD/////zMzAwP/////w8MDA/////8DAwMD/////3//////////v3/////////fv3///////+/fv3//////9+/fv//////79+/f///////79+/////////79//////////7/////////3////////9/v///////f7/f/////3+/3+//////v9/v9//////f7/f7/////+/3+///////9/v////////7/////////39/f3//////v7+/v//////f39/f/////+/v7+//////9/f39//////7+/v7/////wP//////////wP//////////wP//////////wP/////f5/n+//////7559//////wN/f3//////f39/A/////8D+/v7//////v7+wP/////A3t7A/////9/v9/j//////v37x//////49+/f/////8f7/f7///////Pt3v/////e7fP//////9/v79///////f7+/f/////v39/v//////79/f7//////8DA///////zwMDz/////8f/////////////x//////4//////////////j/////wO/3+//////A/fv3//////f7/cD/////+/fvwP/////22+32/////+322+3/////2+322//////27dv2/////+3b9u3/////2/bt2//////H+Mf4/////9XV6ur/////1erV6v////8="
  }
};

// src/lib/component/install_computer.ts
var decode = (base64) => Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
function follow_computer_font(machine) {
  machine.memory.on_computer_changed = (computer) => {
    machine.font = computer === RK86 ? rk86_font_image() : font_image_from_rom(decode(EMBEDDED_COMPUTERS[computer.id].font));
  };
}
function install_computer(machine, computer, monitor) {
  machine.memory.set_computer(computer);
  const rom = monitor ?? decode(EMBEDDED_COMPUTERS[computer.id].monitor);
  for (let i = 0;i < rom.length; i++)
    machine.memory.write_raw(65536 - rom.length + i, rom[i]);
  machine.runner.reset();
}

// src/lib/core/rk86_keyboard_injector.ts
function monitor_go_sequence(address) {
  const digits = [...address.toString(16).toUpperCase()].map((c) => c >= "0" && c <= "9" ? `Digit${c}` : `Key${c}`);
  return ["KeyG", ...digits, "Enter"].map((keys) => ({ keys, duration: 100, action: "press" }));
}

// src/lib/terminal/asm_files.ts
import { readFileSync } from "fs";
import { dirname, relative, resolve } from "path";
function asm_file_options(file) {
  return {
    file: resolve(file),
    readInclude(path, fromFile) {
      const resolvedFile = resolve(dirname(fromFile ?? file), path);
      return { source: readFileSync(resolvedFile, "utf-8"), resolvedFile };
    }
  };
}
function asm_error_text(file, e) {
  if (!(e instanceof AsmError))
    return `${file}: ${e.message}`;
  const where = e.file && e.file !== resolve(file) ? relative(process.cwd(), e.file) : file;
  return `${where}:${e.line}: ${e.message}`;
}

// src/lib/terminal/asm_rk.ts
function asm_to_rk(source, options) {
  const sections = asm(source, options).filter((s) => s.data.length > 0);
  if (sections.length === 0)
    throw new Error("\u0430\u0441\u0441\u0435\u043C\u0431\u043B\u0435\u0440 \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0431\u0430\u0439\u0442\u0430");
  const sorted = [...sections].sort((a, b) => a.start - b.start);
  for (let i = 1;i < sorted.length; i++) {
    const [a, b] = [sorted[i - 1], sorted[i]];
    if (b.start <= a.end) {
      const hex = (n) => n.toString(16).toUpperCase().padStart(4, "0");
      throw new Error(`\u0441\u0435\u043A\u0446\u0438\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F: ${hex(a.start)}-${hex(a.end)} \u0438 ${hex(b.start)}-${hex(b.end)}`);
    }
  }
  const start = sorted[0].start;
  const end = Math.max(...sorted.map((s) => s.end));
  const payload = new Uint8Array(end - start + 1);
  for (const s of sorted)
    payload.set(s.data, s.start - start);
  return { rk: wrapRk86File(payload, start, end, "rk"), start, end, entry: sections[0].start };
}

// src/lib/terminal/terminal_debug.ts
import { closeSync, openSync, writeSync } from "fs";

// src/lib/core/i8080_disasm.ts
function i8080_opcode(opcode, byte2 = 0, byte3 = 0) {
  const imm8_ = byte2 & 255;
  const imm16_ = imm8_ | (byte3 & 255) << 8;
  const imm8 = hex8(imm8_);
  const imm16 = hex16(imm16_);
  const opcodes = {
    0: { cmd: "NOP", length: 1 },
    1: { cmd: "LXI", length: 3, arg1: "B", arg2: imm16, data2: true },
    2: { cmd: "STAX", length: 1, arg1: "B" },
    3: { cmd: "INX", length: 1, arg1: "B" },
    4: { cmd: "INR", length: 1, arg1: "B" },
    5: { cmd: "DCR", length: 1, arg1: "B" },
    6: { cmd: "MVI", length: 2, arg1: "B", arg2: imm8 },
    7: { cmd: "RLC", length: 1 },
    8: { cmd: "NOP?", length: 1, bad: true },
    9: { cmd: "DAD", length: 1, arg1: "B" },
    10: { cmd: "LDAX", length: 1, arg1: "B" },
    11: { cmd: "DCX", length: 1, arg1: "B" },
    12: { cmd: "INR", length: 1, arg1: "C" },
    13: { cmd: "DCR", length: 1, arg1: "C" },
    14: { cmd: "MVI", length: 2, arg1: "C", arg2: imm8 },
    15: { cmd: "RRC", length: 1 },
    16: { cmd: "NOP?", length: 1, bad: true },
    17: { cmd: "LXI", length: 3, arg1: "D", arg2: imm16, data2: true },
    18: { cmd: "STAX", length: 1, arg1: "D" },
    19: { cmd: "INX", length: 1, arg1: "D" },
    20: { cmd: "INR", length: 1, arg1: "D" },
    21: { cmd: "DCR", length: 1, arg1: "D" },
    22: { cmd: "MVI", length: 2, arg1: "D", arg2: imm8 },
    23: { cmd: "RAL", length: 1 },
    24: { cmd: "NOP?", length: 1, bad: true },
    25: { cmd: "DAD", length: 1, arg1: "D" },
    26: { cmd: "LDAX", length: 1, arg1: "D" },
    27: { cmd: "DCX", length: 1, arg1: "D" },
    28: { cmd: "INR", length: 1, arg1: "E" },
    29: { cmd: "DCR", length: 1, arg1: "E" },
    30: { cmd: "MVI", length: 2, arg1: "E", arg2: imm8 },
    31: { cmd: "RAR", length: 1 },
    32: { cmd: "NOP?", length: 1, bad: true },
    33: { cmd: "LXI", length: 3, arg1: "H", arg2: imm16, data2: true },
    34: { cmd: "SHLD", length: 3, arg1: imm16, data1: true },
    35: { cmd: "INX", length: 1, arg1: "H" },
    36: { cmd: "INR", length: 1, arg1: "H" },
    37: { cmd: "DCR", length: 1, arg1: "H" },
    38: { cmd: "MVI", length: 2, arg1: "H", arg2: imm8 },
    39: { cmd: "DAA", length: 1 },
    40: { cmd: "NOP?", length: 1, bad: true },
    41: { cmd: "DAD", length: 1, arg1: "H" },
    42: { cmd: "LHLD", length: 3, arg1: imm16, data1: true },
    43: { cmd: "DCX", length: 1, arg1: "H" },
    44: { cmd: "INR", length: 1, arg1: "L" },
    45: { cmd: "DCR", length: 1, arg1: "L" },
    46: { cmd: "MVI", length: 2, arg1: "L", arg2: imm8 },
    47: { cmd: "CMA", length: 1 },
    48: { cmd: "NOP?", length: 1, bad: true },
    49: { cmd: "LXI", length: 3, arg1: "SP", arg2: imm16, data2: true },
    50: { cmd: "STA", length: 3, arg1: imm16, data1: true },
    51: { cmd: "INX", length: 1, arg1: "SP" },
    52: { cmd: "INR", length: 1, arg1: "M" },
    53: { cmd: "DCR", length: 1, arg1: "M" },
    54: { cmd: "MVI", length: 2, arg1: "M", arg2: imm8 },
    55: { cmd: "STC", length: 1 },
    56: { cmd: "NOP?", length: 1, bad: true },
    57: { cmd: "DAD", length: 1, arg1: "SP" },
    58: { cmd: "LDA", length: 3, arg1: imm16, data1: true },
    59: { cmd: "DCX", length: 1, arg1: "SP" },
    60: { cmd: "INR", length: 1, arg1: "A" },
    61: { cmd: "DCR", length: 1, arg1: "A" },
    62: { cmd: "MVI", length: 2, arg1: "A", arg2: imm8 },
    63: { cmd: "CMC", length: 1 },
    64: { cmd: "MOV", length: 1, arg1: "B", arg2: "B" },
    65: { cmd: "MOV", length: 1, arg1: "B", arg2: "C" },
    66: { cmd: "MOV", length: 1, arg1: "B", arg2: "D" },
    67: { cmd: "MOV", length: 1, arg1: "B", arg2: "E" },
    68: { cmd: "MOV", length: 1, arg1: "B", arg2: "H" },
    69: { cmd: "MOV", length: 1, arg1: "B", arg2: "L" },
    70: { cmd: "MOV", length: 1, arg1: "B", arg2: "M" },
    71: { cmd: "MOV", length: 1, arg1: "B", arg2: "A" },
    72: { cmd: "MOV", length: 1, arg1: "C", arg2: "B" },
    73: { cmd: "MOV", length: 1, arg1: "C", arg2: "C" },
    74: { cmd: "MOV", length: 1, arg1: "C", arg2: "D" },
    75: { cmd: "MOV", length: 1, arg1: "C", arg2: "E" },
    76: { cmd: "MOV", length: 1, arg1: "C", arg2: "H" },
    77: { cmd: "MOV", length: 1, arg1: "C", arg2: "L" },
    78: { cmd: "MOV", length: 1, arg1: "C", arg2: "M" },
    79: { cmd: "MOV", length: 1, arg1: "C", arg2: "A" },
    80: { cmd: "MOV", length: 1, arg1: "D", arg2: "B" },
    81: { cmd: "MOV", length: 1, arg1: "D", arg2: "C" },
    82: { cmd: "MOV", length: 1, arg1: "D", arg2: "D" },
    83: { cmd: "MOV", length: 1, arg1: "D", arg2: "E" },
    84: { cmd: "MOV", length: 1, arg1: "D", arg2: "H" },
    85: { cmd: "MOV", length: 1, arg1: "D", arg2: "L" },
    86: { cmd: "MOV", length: 1, arg1: "D", arg2: "M" },
    87: { cmd: "MOV", length: 1, arg1: "D", arg2: "A" },
    88: { cmd: "MOV", length: 1, arg1: "E", arg2: "B" },
    89: { cmd: "MOV", length: 1, arg1: "E", arg2: "C" },
    90: { cmd: "MOV", length: 1, arg1: "E", arg2: "D" },
    91: { cmd: "MOV", length: 1, arg1: "E", arg2: "E" },
    92: { cmd: "MOV", length: 1, arg1: "E", arg2: "H" },
    93: { cmd: "MOV", length: 1, arg1: "E", arg2: "L" },
    94: { cmd: "MOV", length: 1, arg1: "E", arg2: "M" },
    95: { cmd: "MOV", length: 1, arg1: "E", arg2: "A" },
    96: { cmd: "MOV", length: 1, arg1: "H", arg2: "B" },
    97: { cmd: "MOV", length: 1, arg1: "H", arg2: "C" },
    98: { cmd: "MOV", length: 1, arg1: "H", arg2: "D" },
    99: { cmd: "MOV", length: 1, arg1: "H", arg2: "E" },
    100: { cmd: "MOV", length: 1, arg1: "H", arg2: "H" },
    101: { cmd: "MOV", length: 1, arg1: "H", arg2: "L" },
    102: { cmd: "MOV", length: 1, arg1: "H", arg2: "M" },
    103: { cmd: "MOV", length: 1, arg1: "H", arg2: "A" },
    104: { cmd: "MOV", length: 1, arg1: "L", arg2: "B" },
    105: { cmd: "MOV", length: 1, arg1: "L", arg2: "C" },
    106: { cmd: "MOV", length: 1, arg1: "L", arg2: "D" },
    107: { cmd: "MOV", length: 1, arg1: "L", arg2: "E" },
    108: { cmd: "MOV", length: 1, arg1: "L", arg2: "H" },
    109: { cmd: "MOV", length: 1, arg1: "L", arg2: "L" },
    110: { cmd: "MOV", length: 1, arg1: "L", arg2: "M" },
    111: { cmd: "MOV", length: 1, arg1: "L", arg2: "A" },
    112: { cmd: "MOV", length: 1, arg1: "M", arg2: "B" },
    113: { cmd: "MOV", length: 1, arg1: "M", arg2: "C" },
    114: { cmd: "MOV", length: 1, arg1: "M", arg2: "D" },
    115: { cmd: "MOV", length: 1, arg1: "M", arg2: "E" },
    116: { cmd: "MOV", length: 1, arg1: "M", arg2: "H" },
    117: { cmd: "MOV", length: 1, arg1: "M", arg2: "L" },
    118: { cmd: "HLT", length: 1 },
    119: { cmd: "MOV", length: 1, arg1: "M", arg2: "A" },
    120: { cmd: "MOV", length: 1, arg1: "A", arg2: "B" },
    121: { cmd: "MOV", length: 1, arg1: "A", arg2: "C" },
    122: { cmd: "MOV", length: 1, arg1: "A", arg2: "D" },
    123: { cmd: "MOV", length: 1, arg1: "A", arg2: "E" },
    124: { cmd: "MOV", length: 1, arg1: "A", arg2: "H" },
    125: { cmd: "MOV", length: 1, arg1: "A", arg2: "L" },
    126: { cmd: "MOV", length: 1, arg1: "A", arg2: "M" },
    127: { cmd: "MOV", length: 1, arg1: "A", arg2: "A" },
    128: { cmd: "ADD", length: 1, arg1: "B" },
    129: { cmd: "ADD", length: 1, arg1: "C" },
    130: { cmd: "ADD", length: 1, arg1: "D" },
    131: { cmd: "ADD", length: 1, arg1: "E" },
    132: { cmd: "ADD", length: 1, arg1: "H" },
    133: { cmd: "ADD", length: 1, arg1: "L" },
    134: { cmd: "ADD", length: 1, arg1: "M" },
    135: { cmd: "ADD", length: 1, arg1: "A" },
    136: { cmd: "ADC", length: 1, arg1: "B" },
    137: { cmd: "ADC", length: 1, arg1: "C" },
    138: { cmd: "ADC", length: 1, arg1: "D" },
    139: { cmd: "ADC", length: 1, arg1: "E" },
    140: { cmd: "ADC", length: 1, arg1: "H" },
    141: { cmd: "ADC", length: 1, arg1: "L" },
    142: { cmd: "ADC", length: 1, arg1: "M" },
    143: { cmd: "ADC", length: 1, arg1: "A" },
    144: { cmd: "SUB", length: 1, arg1: "B" },
    145: { cmd: "SUB", length: 1, arg1: "C" },
    146: { cmd: "SUB", length: 1, arg1: "D" },
    147: { cmd: "SUB", length: 1, arg1: "E" },
    148: { cmd: "SUB", length: 1, arg1: "H" },
    149: { cmd: "SUB", length: 1, arg1: "L" },
    150: { cmd: "SUB", length: 1, arg1: "M" },
    151: { cmd: "SUB", length: 1, arg1: "A" },
    152: { cmd: "SBB", length: 1, arg1: "B" },
    153: { cmd: "SBB", length: 1, arg1: "C" },
    154: { cmd: "SBB", length: 1, arg1: "D" },
    155: { cmd: "SBB", length: 1, arg1: "E" },
    156: { cmd: "SBB", length: 1, arg1: "H" },
    157: { cmd: "SBB", length: 1, arg1: "L" },
    158: { cmd: "SBB", length: 1, arg1: "M" },
    159: { cmd: "SBB", length: 1, arg1: "A" },
    160: { cmd: "ANA", length: 1, arg1: "B" },
    161: { cmd: "ANA", length: 1, arg1: "C" },
    162: { cmd: "ANA", length: 1, arg1: "D" },
    163: { cmd: "ANA", length: 1, arg1: "E" },
    164: { cmd: "ANA", length: 1, arg1: "H" },
    165: { cmd: "ANA", length: 1, arg1: "L" },
    166: { cmd: "ANA", length: 1, arg1: "M" },
    167: { cmd: "ANA", length: 1, arg1: "A" },
    168: { cmd: "XRA", length: 1, arg1: "B" },
    169: { cmd: "XRA", length: 1, arg1: "C" },
    170: { cmd: "XRA", length: 1, arg1: "D" },
    171: { cmd: "XRA", length: 1, arg1: "E" },
    172: { cmd: "XRA", length: 1, arg1: "H" },
    173: { cmd: "XRA", length: 1, arg1: "L" },
    174: { cmd: "XRA", length: 1, arg1: "M" },
    175: { cmd: "XRA", length: 1, arg1: "A" },
    176: { cmd: "ORA", length: 1, arg1: "B" },
    177: { cmd: "ORA", length: 1, arg1: "C" },
    178: { cmd: "ORA", length: 1, arg1: "D" },
    179: { cmd: "ORA", length: 1, arg1: "E" },
    180: { cmd: "ORA", length: 1, arg1: "H" },
    181: { cmd: "ORA", length: 1, arg1: "L" },
    182: { cmd: "ORA", length: 1, arg1: "M" },
    183: { cmd: "ORA", length: 1, arg1: "A" },
    184: { cmd: "CMP", length: 1, arg1: "B" },
    185: { cmd: "CMP", length: 1, arg1: "C" },
    186: { cmd: "CMP", length: 1, arg1: "D" },
    187: { cmd: "CMP", length: 1, arg1: "E" },
    188: { cmd: "CMP", length: 1, arg1: "H" },
    189: { cmd: "CMP", length: 1, arg1: "L" },
    190: { cmd: "CMP", length: 1, arg1: "M" },
    191: { cmd: "CMP", length: 1, arg1: "A" },
    192: { cmd: "RNZ", length: 1 },
    193: { cmd: "POP", length: 1, arg1: "B" },
    194: { cmd: "JNZ", length: 3, arg1: imm16, code: true },
    195: { cmd: "JMP", length: 3, arg1: imm16, code: true },
    196: { cmd: "CNZ", length: 3, arg1: imm16, code: true },
    197: { cmd: "PUSH", length: 1, arg1: "B" },
    198: { cmd: "ADI", length: 2, arg1: imm8 },
    199: { cmd: "RST", length: 1, arg1: "0" },
    200: { cmd: "RZ", length: 1 },
    201: { cmd: "RET", length: 1 },
    202: { cmd: "JZ", length: 3, arg1: imm16, code: true },
    203: { cmd: "JMP?", length: 3, arg1: imm16, code: true, bad: true },
    204: { cmd: "CZ", length: 3, arg1: imm16, code: true },
    205: { cmd: "CALL", length: 3, arg1: imm16, code: true },
    206: { cmd: "ACI", length: 2, arg1: imm8 },
    207: { cmd: "RST", length: 1, arg1: "1" },
    208: { cmd: "RNC", length: 1 },
    209: { cmd: "POP", length: 1, arg1: "D" },
    210: { cmd: "JNC", length: 3, arg1: imm16, code: true },
    211: { cmd: "OUT", length: 2, arg1: imm8 },
    212: { cmd: "CNC", length: 3, arg1: imm16, code: true },
    213: { cmd: "PUSH", length: 1, arg1: "D" },
    214: { cmd: "SUI", length: 2, arg1: imm8 },
    215: { cmd: "RST", length: 1, arg1: "2" },
    216: { cmd: "RC", length: 1 },
    217: { cmd: "RET?", length: 1, bad: true },
    218: { cmd: "JC", length: 3, arg1: imm16, code: true },
    219: { cmd: "IN", length: 2, arg1: imm8 },
    220: { cmd: "CC", length: 3, arg1: imm16, code: true },
    221: { cmd: "CALL?", length: 3, arg1: imm16, code: true, bad: true },
    222: { cmd: "SBI", length: 2, arg1: imm8 },
    223: { cmd: "RST", length: 1, arg1: "3" },
    224: { cmd: "RPO", length: 1 },
    225: { cmd: "POP", length: 1, arg1: "H" },
    226: { cmd: "JPO", length: 3, arg1: imm16, code: true },
    227: { cmd: "XTHL", length: 1 },
    228: { cmd: "CPO", length: 3, arg1: imm16, code: true },
    229: { cmd: "PUSH", length: 1, arg1: "H" },
    230: { cmd: "ANI", length: 2, arg1: imm8 },
    231: { cmd: "RST", length: 1, arg1: "4" },
    232: { cmd: "RPE", length: 1 },
    233: { cmd: "PCHL", length: 1 },
    234: { cmd: "JPE", length: 3, arg1: imm16, code: true },
    235: { cmd: "XCHG", length: 1 },
    236: { cmd: "CPE", length: 3, arg1: imm16, code: true },
    237: { cmd: "CALL?", length: 3, arg1: imm16, code: true, bad: true },
    238: { cmd: "XRI", length: 2, arg1: imm8 },
    239: { cmd: "RST", length: 1, arg1: "5" },
    240: { cmd: "RP", length: 1 },
    241: { cmd: "POP", length: 1, arg1: "PSW" },
    242: { cmd: "JP", length: 3, arg1: imm16, code: true },
    243: { cmd: "DI", length: 1 },
    244: { cmd: "CP", length: 3, arg1: imm16, code: true },
    245: { cmd: "PUSH", length: 1, arg1: "PSW" },
    246: { cmd: "ORI", length: 2, arg1: imm8 },
    247: { cmd: "RST", length: 1, arg1: "6" },
    248: { cmd: "RM", length: 1 },
    249: { cmd: "SPHL", length: 1 },
    250: { cmd: "JM", length: 3, arg1: imm16, code: true },
    251: { cmd: "EI", length: 1 },
    253: { cmd: "CALL?", length: 3, arg1: imm16, code: true, bad: true },
    252: { cmd: "CM", length: 3, arg1: imm16, code: true },
    254: { cmd: "CPI", length: 2, arg1: imm8 },
    255: { cmd: "RST", length: 1, arg1: "7" }
  };
  const instr = opcodes[opcode];
  const { cmd, arg1, arg2 } = instr;
  instr.instr = cmd.padEnd(5, " ");
  if (arg1)
    instr.instr += " " + arg1;
  if (arg2)
    instr.instr += ", " + arg2;
  instr.instr = instr.instr.trim();
  return instr;
}
var LENGTHS = Uint8Array.from({ length: 256 }, (_, op) => i8080_opcode(op).length);
function i8080_length(opcode) {
  return LENGTHS[opcode & 255];
}

// src/lib/core/rk86_expr.ts
class ExprError extends Error {
}
var REGISTERS = new Set(["A", "B", "C", "D", "E", "H", "L", "BC", "DE", "HL", "SP", "PC", "PSW", "F"]);
var PLAIN_REGISTERS = new Set(["H", "L", "HL", "SP", "PC", "PSW"]);
function evaluate(text, ctx) {
  const tokens = text.match(/\s*(\$?[0-9A-Fa-f]+h?\b|0x[0-9A-Fa-f]+|%?[A-Za-z_.?@][\w.?@$]*|==|!=|<=|>=|&&|\|\||[-+()[\]{}<>&|!]|\S)/g);
  if (!tokens)
    throw new ExprError("\u043F\u0443\u0441\u0442\u043E\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435");
  const list = tokens.map((t) => t.trim());
  let i = 0;
  const peek = () => list[i];
  const take = () => list[i++];
  function primary() {
    const t = take();
    if (t === undefined)
      throw new ExprError("\u043D\u0435\u043E\u0436\u0438\u0434\u0430\u043D\u043D\u044B\u0439 \u043A\u043E\u043D\u0435\u0446 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u044F");
    if (t === "(") {
      const v = or();
      if (take() !== ")")
        throw new ExprError("\u043D\u0435\u0442 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0435\u0439 \u0441\u043A\u043E\u0431\u043A\u0438 )");
      return v;
    }
    if (t === "[") {
      const v = or();
      if (take() !== "]")
        throw new ExprError("\u043D\u0435\u0442 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0435\u0439 \u0441\u043A\u043E\u0431\u043A\u0438 ]");
      return ctx.readWord(v & 65535) & 65535;
    }
    if (t === "{") {
      const v = or();
      if (take() !== "}")
        throw new ExprError("\u043D\u0435\u0442 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0435\u0439 \u0441\u043A\u043E\u0431\u043A\u0438 }");
      const a = v & 65535;
      return ctx.readByte ? ctx.readByte(a) & 255 : ctx.readWord(a) & 255;
    }
    if (t === "-")
      return -primary();
    if (t === "+")
      return primary();
    if (t === "!")
      return primary() ? 0 : 1;
    let m = /^(?:0x|\$)([0-9A-Fa-f]+)$/i.exec(t) ?? /^([0-9A-Fa-f]+)h?$/i.exec(t);
    if (m)
      return parseInt(m[1], 16);
    m = /^%([A-Za-z]+)$/.exec(t);
    if (m) {
      const r = m[1].toUpperCase();
      const v = REGISTERS.has(r) ? ctx.register(r) : undefined;
      if (v === undefined)
        throw new ExprError(`\u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0440\u0435\u0433\u0438\u0441\u0442\u0440 ${m[1]}`);
      return v;
    }
    const upper = t.toUpperCase();
    if (PLAIN_REGISTERS.has(upper)) {
      const v = ctx.register(upper);
      if (v !== undefined)
        return v;
    }
    if (ctx.names && upper in ctx.names)
      return ctx.names[upper];
    const s = ctx.symbol(t);
    if (s !== undefined)
      return s;
    throw new ExprError(`\u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E\u0435 \u0438\u043C\u044F ${t}`);
  }
  function sum() {
    let v = primary();
    while (peek() === "+" || peek() === "-") {
      const op = take();
      const r = primary();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function bits() {
    let v = sum();
    while (peek() === "&" || peek() === "|") {
      const op = take();
      const r = sum();
      v = op === "&" ? v & r : v | r;
    }
    return v;
  }
  function compare() {
    const v = bits();
    const op = peek();
    if (op === "==" || op === "!=" || op === "<" || op === ">" || op === "<=" || op === ">=") {
      take();
      const [a, b] = [v & 65535, bits() & 65535];
      const r = op === "==" ? a === b : op === "!=" ? a !== b : op === "<" ? a < b : op === ">" ? a > b : op === "<=" ? a <= b : a >= b;
      return r ? 1 : 0;
    }
    return v;
  }
  function and() {
    let v = compare();
    while (peek() === "&&") {
      take();
      const r = compare();
      v = v && r ? 1 : 0;
    }
    return v;
  }
  function or() {
    let v = and();
    while (peek() === "||") {
      take();
      const r = and();
      v = v || r ? 1 : 0;
    }
    return v;
  }
  const v = or();
  if (i < list.length)
    throw new ExprError(`\u043B\u0438\u0448\u043D\u0435\u0435: ${list.slice(i).join("")}`);
  return v & 65535;
}
function machineContext(cpu, readByte, symbol) {
  return {
    register(name) {
      const r = cpu.regs;
      const f = cpu.sf << 7 | cpu.zf << 6 | cpu.hf << 4 | cpu.pf << 2 | 2 | cpu.cf;
      switch (name) {
        case "A":
          return r[7];
        case "B":
          return r[0];
        case "C":
          return r[1];
        case "D":
          return r[2];
        case "E":
          return r[3];
        case "H":
          return r[4];
        case "L":
          return r[5];
        case "F":
          return f;
        case "BC":
          return r[0] << 8 | r[1];
        case "DE":
          return r[2] << 8 | r[3];
        case "HL":
          return r[4] << 8 | r[5];
        case "PSW":
          return r[7] << 8 | f;
        case "SP":
          return cpu.sp;
        case "PC":
          return cpu.pc;
      }
      return;
    },
    readWord: (a) => readByte(a & 65535) | readByte(a + 1 & 65535) << 8,
    readByte: (a) => readByte(a & 65535),
    symbol
  };
}

// src/lib/core/rk86_history.ts
class History {
  capacity;
  size = 0;
  head = 0;
  recorded = 0;
  pc;
  sp;
  regs;
  flags;
  bytes;
  ticks;
  writeCount;
  writeAddress;
  writeOld;
  open = false;
  openTicks = 0;
  constructor(capacity = 50000) {
    this.capacity = capacity;
    this.pc = new Uint16Array(capacity);
    this.sp = new Uint16Array(capacity);
    this.regs = new Uint8Array(capacity * 8);
    this.flags = new Uint8Array(capacity);
    this.bytes = new Uint8Array(capacity * 3);
    this.ticks = new Uint32Array(capacity);
    this.writeCount = new Uint8Array(capacity);
    this.writeAddress = new Uint16Array(capacity * 2);
    this.writeOld = new Uint8Array(capacity * 2);
  }
  clear() {
    this.size = 0;
    this.head = 0;
    this.recorded = 0;
    this.open = false;
  }
  begin(cpu, readByte, totalTicks) {
    const i = this.head;
    this.pc[i] = cpu.pc;
    this.sp[i] = cpu.sp;
    for (let r = 0;r < 8; r++)
      this.regs[i * 8 + r] = cpu.regs[r];
    this.flags[i] = cpu.sf << 7 | cpu.zf << 6 | cpu.hf << 4 | cpu.pf << 2 | cpu.iff << 1 | cpu.cf;
    for (let j = 0;j < 3; j++)
      this.bytes[i * 3 + j] = readByte(cpu.pc + j & 65535);
    this.writeCount[i] = 0;
    this.openTicks = totalTicks;
    this.open = true;
  }
  write(address, old) {
    if (!this.open)
      return;
    const i = this.head;
    const n = this.writeCount[i];
    if (n >= 2)
      return;
    this.writeAddress[i * 2 + n] = address;
    this.writeOld[i * 2 + n] = old;
    this.writeCount[i] = n + 1;
  }
  commit(totalTicks) {
    if (!this.open)
      return;
    this.ticks[this.head] = totalTicks - this.openTicks;
    this.open = false;
    this.head = (this.head + 1) % this.capacity;
    if (this.size < this.capacity)
      this.size++;
    this.recorded++;
  }
  discard() {
    this.open = false;
  }
  get(n) {
    if (n < 0 || n >= this.size)
      return;
    const i = (this.head - 1 - n + this.capacity) % this.capacity;
    const f = this.flags[i];
    const writes = [];
    for (let k = 0;k < this.writeCount[i]; k++) {
      writes.push({ address: this.writeAddress[i * 2 + k], old: this.writeOld[i * 2 + k] });
    }
    return {
      pc: this.pc[i],
      sp: this.sp[i],
      regs: [...this.regs.subarray(i * 8, i * 8 + 8)],
      sf: f >> 7 & 1,
      zf: f >> 6 & 1,
      hf: f >> 4 & 1,
      pf: f >> 2 & 1,
      iff: f >> 1 & 1,
      cf: f & 1,
      bytes: [this.bytes[i * 3], this.bytes[i * 3 + 1], this.bytes[i * 3 + 2]],
      ticks: this.ticks[i],
      writes
    };
  }
  pop() {
    const e = this.get(0);
    if (!e)
      return;
    this.head = (this.head - 1 + this.capacity) % this.capacity;
    this.size--;
    this.recorded--;
    return e;
  }
}

// src/lib/core/rk86_debugger.ts
var STORAGE_KEY = "rk86:debugger:breakpoints";
var STORAGE_VERSION = 1;

class Debugger {
  machine;
  breaks = [];
  nextId = 1;
  listeners = new Set;
  hasActiveExec = false;
  hasActiveOpcode = false;
  hasActiveReadWrite = false;
  resumeGuard = -1;
  stepping = false;
  stepOutSP = null;
  pendingIds = new Map;
  symbolLookup = () => {
    return;
  };
  heat = null;
  history = null;
  program = "";
  lastStop = null;
  stopListeners = new Set;
  stopwatchOrigin = 0;
  lastStopTicks = 0;
  lastStopInstructions = 0;
  fetchStart = 0;
  fetchLength = 0;
  opcodeBefore = 0;
  spBefore = 0;
  accessHits = new Set;
  accessStop = null;
  constructor(machine) {
    this.machine = machine;
    this.load();
    this.recomputeFlags();
  }
  list() {
    return this.breaks;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.breaks);
    return () => this.listeners.delete(listener);
  }
  notify() {
    for (const l of this.listeners)
      l(this.breaks);
  }
  add(input) {
    const bp = {
      id: this.nextId++,
      type: input.type,
      address: input.address & 65535,
      length: this.normalizeLength(input.type, input.length ?? 1),
      count: input.count ?? 0,
      hits: 0,
      temp: input.temp ?? false,
      active: input.active ?? true
    };
    if (input.sp !== undefined)
      bp.sp = input.sp & 65535;
    if (input.condition?.trim())
      bp.condition = input.condition.trim();
    if (input.type === "opcode")
      bp.address &= 255;
    this.breaks.push(bp);
    this.afterMutation();
    return bp;
  }
  update(id, patch) {
    const bp = this.breaks.find((b) => b.id === id);
    if (!bp)
      return;
    if (patch.type !== undefined)
      bp.type = patch.type;
    if (patch.address !== undefined) {
      bp.address = bp.type === "opcode" ? patch.address & 255 : patch.address & 65535;
    }
    if (patch.length !== undefined)
      bp.length = this.normalizeLength(bp.type, patch.length);
    if (patch.count !== undefined) {
      bp.count = patch.count;
      bp.hits = 0;
    }
    if (patch.temp !== undefined)
      bp.temp = patch.temp;
    if (patch.active !== undefined)
      bp.active = patch.active;
    if (patch.condition !== undefined) {
      if (patch.condition.trim())
        bp.condition = patch.condition.trim();
      else
        delete bp.condition;
    }
    bp.length = this.normalizeLength(bp.type, bp.length);
    if (bp.type === "opcode")
      bp.address &= 255;
    else
      bp.address &= 65535;
    this.afterMutation();
  }
  remove(id) {
    const i = this.breaks.findIndex((b) => b.id === id);
    if (i < 0)
      return;
    this.breaks.splice(i, 1);
    this.afterMutation();
  }
  resetHits() {
    for (const b of this.breaks)
      b.hits = 0;
    this.notify();
  }
  normalizeLength(type, length) {
    if (type === "exec" || type === "opcode")
      return 1;
    return Math.max(1, Math.min(65536, length | 0));
  }
  afterMutation() {
    this.recomputeFlags();
    this.save();
    this.notify();
  }
  recomputeFlags() {
    this.hasActiveExec = false;
    this.hasActiveOpcode = false;
    this.hasActiveReadWrite = false;
    for (const b of this.breaks) {
      if (!b.active)
        continue;
      if (b.type === "exec")
        this.hasActiveExec = true;
      else if (b.type === "opcode")
        this.hasActiveOpcode = true;
      else
        this.hasActiveReadWrite = true;
    }
    this.syncTracer();
  }
  save() {
    if (typeof localStorage === "undefined")
      return;
    const persistable = this.breaks.filter((b) => !b.temp).map(({ hits: _hits, ...rest }) => rest);
    try {
      localStorage.setItem(this.storageKey(), JSON.stringify({ version: STORAGE_VERSION, breakpoints: persistable }));
    } catch {}
  }
  load() {
    if (typeof localStorage === "undefined")
      return;
    const raw = localStorage.getItem(this.storageKey());
    if (!raw)
      return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed.version !== STORAGE_VERSION || !Array.isArray(parsed.breakpoints))
        return;
      for (const b of parsed.breakpoints) {
        this.breaks.push({
          id: this.nextId++,
          type: b.type,
          address: b.address & 65535,
          length: this.normalizeLength(b.type, b.length ?? 1),
          count: b.count ?? 0,
          hits: 0,
          temp: false,
          active: b.active ?? true,
          ...typeof b.condition === "string" && b.condition ? { condition: b.condition } : {}
        });
      }
    } catch {
      localStorage.removeItem(this.storageKey());
    }
  }
  onInstruction(when) {
    const { cpu, memory } = this.machine;
    if (when === "before") {
      const op = memory.read_raw(cpu.pc);
      this.opcodeBefore = op;
      if (this.heat)
        this.heat.exec[cpu.pc]++;
      this.history?.begin(cpu, (a) => memory.read_raw(a), this.machine.runner.cpu_ticks);
      this.spBefore = cpu.sp;
      this.fetchStart = cpu.pc;
      this.fetchLength = i8080_length(op);
      if (this.accessHits.size)
        this.accessHits.clear();
      const guarded = this.resumeGuard === cpu.pc;
      this.resumeGuard = -1;
      if (guarded)
        return;
      let hits = null;
      if (this.hasActiveExec) {
        for (const bp of this.breaks) {
          if (!bp.active || bp.type !== "exec" || bp.address !== cpu.pc)
            continue;
          if (bp.sp !== undefined && bp.sp !== cpu.sp)
            continue;
          if (bp.condition && !this.conditionHolds(bp))
            continue;
          (hits ??= []).push(bp);
        }
      }
      if (this.hasActiveOpcode) {
        for (const bp of this.breaks) {
          if (!bp.active || bp.type !== "opcode" || bp.address !== op)
            continue;
          if (bp.condition && !this.conditionHolds(bp))
            continue;
          (hits ??= []).push(bp);
        }
      }
      if (hits && this.fireAll(hits)) {
        this.resumeGuard = cpu.pc;
        this.history?.discard();
      }
      return;
    }
    this.fetchLength = 0;
    this.history?.commit(this.machine.runner.cpu_ticks);
    if (this.accessStop) {
      const reason = this.accessStop;
      this.accessStop = null;
      this.stop(reason);
      return;
    }
    if (this.stepping) {
      this.stop({ kind: "step" });
      this.resumeGuard = cpu.pc;
      return;
    }
    if (this.stepOutSP !== null && isReturn(this.opcodeBefore)) {
      const taken = cpu.sp === (this.spBefore + 2 & 65535);
      if (taken && this.spBefore >= this.stepOutSP) {
        this.stop({ kind: "step-out" });
        this.resumeGuard = cpu.pc;
      }
    }
  }
  onMemoryAccess(operation, address, value) {
    const addr = address & 65535;
    if (operation === "read" && (addr - this.fetchStart & 65535) < this.fetchLength)
      return;
    if (this.heat)
      this.heat[operation][addr]++;
    if (operation === "write" && this.history)
      this.history.write(addr, this.machine.memory.read_raw(addr));
    if (!this.hasActiveReadWrite || this.machine.runner.paused)
      return;
    let hits = null;
    for (const bp of this.breaks) {
      if (!bp.active || bp.type !== operation)
        continue;
      if (addr < bp.address || addr >= bp.address + bp.length || this.accessHits.has(bp.id))
        continue;
      if (bp.condition && !this.conditionHolds(bp, operation === "write" ? value ?? 0 : this.machine.memory.read_raw(addr))) {
        continue;
      }
      this.accessHits.add(bp.id);
      (hits ??= []).push(bp);
    }
    if (!hits)
      return;
    const old = this.machine.memory.read_raw(addr);
    const access = operation === "write" ? { operation, address: addr, value: (value ?? old) & 255, old, pc: this.fetchStart } : { operation, address: addr, value: old, pc: this.fetchStart };
    this.fireAll(hits, access);
  }
  conditionErrors = new Map;
  conditionHolds(bp, value) {
    const { cpu, memory } = this.machine;
    try {
      const ctx = machineContext(cpu, (a) => memory.read_raw(a), this.symbolLookup);
      if (value !== undefined)
        ctx.names = { VAL: value };
      const ok = evaluate(bp.condition, ctx) !== 0;
      if (this.conditionErrors.delete(bp.id))
        this.notify();
      return ok;
    } catch (e) {
      this.conditionErrors.set(bp.id, e.message);
      return true;
    }
  }
  setRecording(on, capacity = 50000) {
    this.history = on ? new History(capacity) : null;
    this.notifyStop();
  }
  stepBack() {
    const e = this.history?.pop();
    if (!e)
      return false;
    const { cpu, memory, runner } = this.machine;
    if (!runner.paused)
      this.machine.pause(true);
    for (let k = e.writes.length - 1;k >= 0; k--)
      memory.write_raw(e.writes[k].address, e.writes[k].old);
    for (let r = 0;r < 8; r++)
      cpu.regs[r] = e.regs[r];
    cpu.sp = e.sp;
    cpu.pc = e.pc;
    cpu.sf = e.sf;
    cpu.zf = e.zf;
    cpu.hf = e.hf;
    cpu.pf = e.pf;
    cpu.cf = e.cf;
    cpu.iff = e.iff;
    runner.total_ticks -= e.ticks;
    runner.total_instructions -= 1;
    this.clearPending();
    this.resumeGuard = cpu.pc;
    this.record({ kind: "step-back" });
    this.machine.ui.refreshDebugger?.();
    this.notify();
    return true;
  }
  setProgram(name) {
    if (name === this.program)
      return;
    this.clearPending();
    this.program = name;
    this.breaks = [];
    this.load();
    this.recomputeFlags();
    this.notify();
  }
  storageKey() {
    return this.program ? `${STORAGE_KEY}:${this.program}` : STORAGE_KEY;
  }
  setHeatmap(on) {
    this.heat = on ? { exec: new Uint32Array(65536), read: new Uint32Array(65536), write: new Uint32Array(65536) } : null;
  }
  resetHeatmap() {
    if (this.heat)
      this.setHeatmap(true);
  }
  fireAll(hits, access) {
    let stop = false;
    let reason = null;
    for (const bp of hits) {
      if (bp.count > 0) {
        bp.hits += 1;
        if (bp.hits < bp.count)
          continue;
        bp.hits = 0;
      }
      stop = true;
      const pending = this.pendingIds.get(bp.id);
      if (!reason || reason.kind !== "breakpoint" && !pending) {
        reason = pending ? { kind: pending } : {
          kind: "breakpoint",
          breakpoint: { id: bp.id, type: bp.type, address: bp.address, length: bp.length },
          access
        };
      }
      if (bp.temp) {
        const i = this.breaks.indexOf(bp);
        if (i >= 0)
          this.breaks.splice(i, 1);
        this.pendingIds.delete(bp.id);
        this.recomputeFlags();
        this.save();
      }
    }
    if (!reason)
      this.notify();
    else if (access) {
      this.accessStop = reason;
      if (!this.machine.runner.paused)
        this.machine.pause(true);
    } else
      this.stop(reason);
    return stop;
  }
  stop(reason) {
    this.clearPending();
    this.record(reason);
    if (!this.machine.runner.paused)
      this.machine.pause(true);
    if (!this.panelAttached)
      this.machine.ui.showDebugger?.();
    this.machine.ui.refreshDebugger?.();
    this.notify();
  }
  record(reason) {
    const { cpu, runner } = this.machine;
    const ticks = runner.total_ticks;
    const instructions = runner.total_instructions;
    this.lastStop = {
      ...reason,
      pc: cpu.pc,
      ticks,
      instructions,
      deltaTicks: ticks - this.lastStopTicks,
      deltaInstructions: instructions - this.lastStopInstructions,
      stopwatch: ticks - this.stopwatchOrigin
    };
    this.lastStopTicks = ticks;
    this.lastStopInstructions = instructions;
    this.notifyStop();
  }
  recordStop(kind) {
    this.cancel();
    this.record({ kind });
  }
  resetStopwatch() {
    this.stopwatchOrigin = this.machine.runner.total_ticks;
    if (this.lastStop)
      this.lastStop = { ...this.lastStop, stopwatch: this.lastStop.ticks - this.stopwatchOrigin };
    this.notifyStop();
  }
  subscribeStop(listener) {
    this.stopListeners.add(listener);
    listener(this.lastStop);
    return () => this.stopListeners.delete(listener);
  }
  notifyStop() {
    for (const l of this.stopListeners)
      l(this.lastStop);
  }
  clearPending() {
    this.stepping = false;
    this.stepOutSP = null;
    if (this.pendingIds.size === 0)
      return;
    this.breaks = this.breaks.filter((b) => !this.pendingIds.has(b.id));
    this.pendingIds.clear();
    this.recomputeFlags();
  }
  cancel() {
    const before = this.breaks.length;
    this.clearPending();
    if (this.breaks.length !== before)
      this.notify();
  }
  panelAttached = false;
  tracing = false;
  attach() {
    this.panelAttached = true;
    this.syncTracer();
  }
  detach() {
    this.panelAttached = false;
    this.cancel();
    this.syncTracer();
  }
  syncTracer() {
    const on = this.panelAttached || this.hasActiveExec || this.hasActiveOpcode || this.hasActiveReadWrite;
    if (on === this.tracing)
      return;
    this.tracing = on;
    const { runner, memory } = this.machine;
    if (on) {
      runner.tracer = (when) => this.onInstruction(when);
      memory.tracer = (op, addr, value) => this.onMemoryAccess(op, addr, value);
    } else {
      runner.tracer = null;
      memory.tracer = null;
      this.resumeGuard = -1;
      this.accessStop = null;
      this.history?.discard();
    }
  }
  step() {
    this.clearPending();
    this.stepping = true;
    this.resume();
  }
  stepOver() {
    const { cpu, memory } = this.machine;
    const op = memory.read_raw(cpu.pc);
    if (!isCall(op)) {
      this.step();
      return;
    }
    this.clearPending();
    const next = cpu.pc + i8080_length(op) & 65535;
    this.pendingIds.set(this.add({ type: "exec", address: next, temp: true, sp: cpu.sp }).id, "step-over");
    this.resume();
  }
  stepOut() {
    this.clearPending();
    this.stepOutSP = this.machine.cpu.sp;
    this.resume();
  }
  runToCursor(addr) {
    this.clearPending();
    this.pendingIds.set(this.add({ type: "exec", address: addr & 65535, temp: true }).id, "run-to-cursor");
    this.resume();
  }
  go() {
    this.clearPending();
    this.resume();
  }
  resume() {
    this.notify();
    this.machine.pause(false);
  }
  toggleExecAt(addr) {
    const a = addr & 65535;
    const existing = this.breaks.find((b) => b.type === "exec" && b.address === a && !b.temp);
    if (existing) {
      this.remove(existing.id);
    } else {
      this.add({ type: "exec", address: a });
    }
  }
}
function isCall(op) {
  return op === 205 || op === 221 || op === 237 || op === 253 || (op & 199) === 196 || (op & 199) === 199;
}
function isReturn(op) {
  return op === 201 || op === 217 || (op & 199) === 192;
}

// src/lib/core/rk86_callstack.ts
function callStack(readByte, sp, { maxWords = 64, top = 65536 } = {}) {
  const frames = [];
  for (let n = 0;n < maxWords; n++) {
    const slot = sp + n * 2 & 65535;
    if (slot + 1 >= top)
      break;
    const ret = readByte(slot) | readByte(slot + 1 & 65535) << 8;
    const call3 = ret - 3 & 65535;
    const op3 = readByte(call3);
    if (ret >= 3 && isCall(op3) && (op3 & 199) !== 199) {
      const target = readByte(call3 + 1 & 65535) | readByte(call3 + 2 & 65535) << 8;
      frames.push({ slot, returnAddress: ret, callAddress: call3, target });
      continue;
    }
    const call1 = ret - 1 & 65535;
    const op1 = readByte(call1);
    if (ret >= 1 && (op1 & 199) === 199) {
      frames.push({ slot, returnAddress: ret, callAddress: call1, target: op1 & 56 });
    }
  }
  return frames;
}
// src/lib/hexview/8080-monitor.json
var _8080_monitor_default = {
  F803: { comment: "\u0432\u0432\u043E\u0434 \u0441\u0438\u043C\u0432\u043E\u043B\u0430 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B (\u0432\u044B\u0445\u043E\u0434: A - \u0441\u0438\u043C\u0432\u043E\u043B)", anchor: "FE63" },
  F806: { comment: "\u0432\u0432\u043E\u0434 \u0431\u0430\u0439\u0442\u0430 \u0441 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u0444\u043E\u043D\u0430 (A = 08h - \u0431\u0435\u0437 \u043F\u043E\u0438\u0441\u043A\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u0431\u0430\u0439\u0442\u0430, A = 80h..FFh - \u0441 \u043F\u043E\u0438\u0441\u043A\u043E\u043C, \u0432\u044B\u0445\u043E\u0434: A - \u0431\u0430\u0439\u0442)", anchor: "FB98" },
  F809: { comment: "\u0432\u044B\u0432\u043E\u0434 \u0441\u0438\u043C\u0432\u043E\u043B\u0430 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D (C - \u0441\u0438\u043C\u0432\u043E\u043B)", anchor: "FCBA" },
  F80C: { comment: "\u0432\u044B\u0432\u043E\u0434 \u0431\u0430\u0439\u0442\u0430 \u043D\u0430 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u0444\u043E\u043D (C - \u0431\u0430\u0439\u0442)", anchor: "FC46" },
  F80F: { comment: "\u0440\u0435\u0437\u0435\u0440\u0432 (\u0434\u0443\u0431\u043B\u0438\u0440\u0443\u0435\u0442 putc) (C - \u0441\u0438\u043C\u0432\u043E\u043B)", anchor: "FCBA" },
  F812: { comment: "\u043E\u043F\u0440\u043E\u0441 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B (\u0432\u044B\u0445\u043E\u0434: A = FFh - \u043A\u043B\u0430\u0432\u0438\u0448\u0430 \u043D\u0430\u0436\u0430\u0442\u0430, A = 00h - \u043D\u0435\u0442)", anchor: "FE01" },
  F815: { comment: "\u0432\u044B\u0432\u043E\u0434 \u0431\u0430\u0439\u0442\u0430 \u0432 hex \u043D\u0430 \u044D\u043A\u0440\u0430\u043D (A - \u0431\u0430\u0439\u0442)", anchor: "FCA5" },
  F818: { comment: "\u0432\u044B\u0432\u043E\u0434 \u0441\u0442\u0440\u043E\u043A\u0438 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D (HL - \u0430\u0434\u0440\u0435\u0441 \u0441\u0442\u0440\u043E\u043A\u0438 \u0441 \u043D\u0443\u043B\u0451\u043C \u0432 \u043A\u043E\u043D\u0446\u0435, \u0432\u044B\u0445\u043E\u0434: HL - \u0430\u0434\u0440\u0435\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u044E\u0449\u0435\u0433\u043E \u043D\u0443\u043B\u044F)", anchor: "F922" },
  F81B: { comment: "\u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B (\u0432\u044B\u0445\u043E\u0434: A - \u043A\u043E\u0434 \u0441\u0438\u043C\u0432\u043E\u043B\u0430, FEh - \u0420\u0423\u0421/\u041B\u0410\u0422, FFh - \u043D\u0435\u0442 \u043D\u0430\u0436\u0430\u0442\u0438\u044F)", anchor: "FE72" },
  F81E: { comment: "\u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u043A\u0443\u0440\u0441\u043E\u0440\u0430 (\u0432\u044B\u0445\u043E\u0434: H - \u0441\u0442\u0440\u043E\u043A\u0430, L - \u0441\u0442\u043E\u043B\u0431\u0435\u0446)", anchor: "FA7B" },
  F821: { comment: "\u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0441\u0438\u043C\u0432\u043E\u043B \u043F\u043E\u0434 \u043A\u0443\u0440\u0441\u043E\u0440\u043E\u043C (\u0432\u044B\u0445\u043E\u0434: A - \u0441\u0438\u043C\u0432\u043E\u043B)", anchor: "FA7F" },
  F824: { comment: "\u0432\u0432\u043E\u0434 \u0431\u043B\u043E\u043A\u0430 \u0441 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u0444\u043E\u043D\u0430 (HL - \u0441\u043C\u0435\u0449\u0435\u043D\u0438\u0435, \u0432\u044B\u0445\u043E\u0434: HL - \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441, DE - \u043A\u043E\u043D\u0435\u0447\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441, BC - \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u0441 \u043B\u0435\u043D\u0442\u044B)", anchor: "FAB6" },
  F827: { comment: "\u0432\u044B\u0432\u043E\u0434 \u0431\u043B\u043E\u043A\u0430 \u043D\u0430 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u0444\u043E\u043D (HL - \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441, DE - \u043A\u043E\u043D\u0435\u0447\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441, BC - \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430)", anchor: "FB49" },
  F82A: { comment: "\u043F\u043E\u0434\u0441\u0447\u0435\u0442 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u043E\u0439 \u0441\u0443\u043C\u043C\u044B (HL - \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441, DE - \u043A\u043E\u043D\u0435\u0447\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441, \u0432\u044B\u0445\u043E\u0434: BC - \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430)", anchor: "FB16" },
  F82D: { comment: "\u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0432\u0438\u0434\u0435\u043E\u043A\u043E\u043D\u0442\u0440\u043E\u043B\u043B\u0435\u0440\u0430 (\u0431\u0435\u0437 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u043E\u0432)", anchor: "FACE" },
  F830: { comment: "\u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0433\u0440\u0430\u043D\u0438\u0446\u0443 \u043F\u0430\u043C\u044F\u0442\u0438 (\u0432\u044B\u0445\u043E\u0434: HL - \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0433\u0440\u0430\u043D\u0438\u0446\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u043F\u0430\u043C\u044F\u0442\u0438)", anchor: "FF52" },
  F833: { comment: "\u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0433\u0440\u0430\u043D\u0438\u0446\u0443 \u043F\u0430\u043C\u044F\u0442\u0438 (HL - \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0433\u0440\u0430\u043D\u0438\u0446\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u043F\u0430\u043C\u044F\u0442\u0438)", anchor: "FF56" }
};

// src/lib/core/rk86_symbols.ts
var JUMP_TABLE = [
  [63488, "start"],
  [63491, "getc"],
  [63494, "inpb"],
  [63497, "putc"],
  [63500, "outb"],
  [63503, "putc2"],
  [63506, "kbhit"],
  [63509, "hexb"],
  [63512, "puts"],
  [63515, "scan_kbd"],
  [63518, "getxy"],
  [63521, "curc"],
  [63524, "inpblock"],
  [63527, "outblock"],
  [63530, "chksum"],
  [63533, "video"],
  [63536, "getlim"],
  [63539, "setlim"]
];
var MIKROSHA_MONITOR = [
  [65258, "scan_kbd", "\u043E\u043F\u0440\u043E\u0441 \u043A\u043E\u0434\u0430 \u043D\u0430\u0436\u0430\u0442\u043E\u0439 \u043A\u043B\u0430\u0432\u0438\u0448\u0438"],
  [30416, "video_ram", "\u0432\u0438\u0434\u0435\u043E\u043F\u0430\u043C\u044F\u0442\u044C 78\xD730"]
];
var MONITOR_EXTRA = [
  [63542, "entry_start", "\u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0439 \u0441\u0442\u0430\u0440\u0442 (\u0431\u0430\u043D\u043D\u0435\u0440 + \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435)"],
  [63596, "prompt_loop", "\u0432\u043E\u0437\u0432\u0440\u0430\u0442 \u043A \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430"],
  [30208, "cursor_addr", "\u0430\u0434\u0440\u0435\u0441 \u044F\u0447\u0435\u0439\u043A\u0438 \u043A\u0443\u0440\u0441\u043E\u0440\u0430 \u0432 \u0432\u0438\u0434\u0435\u043E-\u041E\u0417\u0423"],
  [30210, "cursor_xy", "H = \u0441\u0442\u0440\u043E\u043A\u0430, L = \u043A\u043E\u043B\u043E\u043D\u043A\u0430"],
  [30212, "ap2_seq", "\u0438\u043D\u0434\u0435\u043A\u0441 \u0431\u0430\u0439\u0442\u0430 \u0432 \u0410\u04202 escape-\u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438"],
  [30213, "pressed_key", "FFh = \u043A\u043B\u0430\u0432\u0438\u0448\u0430 \u0434\u0435\u0440\u0436\u0438\u0442\u0441\u044F, 00h = \u043E\u0442\u043F\u0443\u0449\u0435\u043D\u0430"],
  [30214, "ruslat_flag", "00h = LAT, FFh = RUS"],
  [30217, "keyboard_repeat", "L = \u043A\u043E\u0434 \u043A\u043B\u0430\u0432\u0438\u0448\u0438, H = \u0441\u0447\u0451\u0442\u0447\u0438\u043A \u0430\u0432\u0442\u043E\u043F\u043E\u0432\u0442\u043E\u0440\u0430"],
  [30221, "temp_sp", "\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0441\u043B\u043E\u0442 SP"],
  [30228, "pc_storage", "\u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439 PC (G / \u0442\u043E\u0447\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0430)"],
  [30230, "hl_storage"],
  [30232, "bc_storage"],
  [30234, "de_storage"],
  [30236, "sp_storage"],
  [30238, "af_storage"],
  [30243, "stop_addr", "\u0430\u0434\u0440\u0435\u0441 \u0442\u043E\u0447\u043A\u0438 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0430 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430"],
  [30245, "stop_addr_value", "\u0431\u0430\u0439\u0442, \u0437\u0430\u043C\u0435\u043D\u0451\u043D\u043D\u044B\u0439 \u0442\u043E\u0447\u043A\u043E\u0439 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0430"],
  [30246, "jump_to_go", "\u0442\u0440\u0430\u043C\u043F\u043B\u0438\u043D C3 xx xx \u043A\u043E\u043C\u0430\u043D\u0434\u044B G"],
  [30247, "cmd_param_1"],
  [30249, "cmd_param_2"],
  [30251, "cmd_param_3"],
  [30253, "param_2_present"],
  [30254, "tape_polarity"],
  [30255, "tape_read_const"],
  [30256, "tape_write_const"],
  [30257, "memory_limit", "\u0432\u0435\u0440\u0445 \u041E\u0417\u0423, \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u043C\u044B\u0439 getlim"],
  [30259, "kbd_buf", "\u043A\u043E\u043B\u044C\u0446\u0435\u0432\u043E\u0439 \u0431\u0443\u0444\u0435\u0440 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B (32 \u0431\u0430\u0439\u0442\u0430)"],
  [30415, "stack_bottom", "SP \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430"],
  [30416, "video_ram", "\u0432\u0438\u0434\u0435\u043E\u043F\u0430\u043C\u044F\u0442\u044C 78\xD730"]
];
var APOGEY_MONITOR = [[57808, "video_ram", "\u0432\u0438\u0434\u0435\u043E\u043F\u0430\u043C\u044F\u0442\u044C 78\xD730"]];
function otherMonitorSymbols(computer) {
  const names = computer === APOGEY ? [...JUMP_TABLE, ...APOGEY_MONITOR] : [...JUMP_TABLE.filter(([address]) => address <= 63512), ...MIKROSHA_MONITOR];
  return names.map(([address, name, comment]) => ({
    address,
    name,
    comment,
    origin: "monitor"
  }));
}
function monitorSymbols() {
  const comments = _8080_monitor_default;
  const out = [];
  for (const [address, name] of JUMP_TABLE) {
    const entry = comments[address.toString(16).toUpperCase()];
    out.push({ address, name, comment: entry?.comment, origin: "monitor" });
    if (entry && name !== "putc2") {
      out.push({ address: parseInt(entry.anchor, 16), name: `${name}_impl`, origin: "monitor" });
    }
  }
  for (const [address, name, comment] of MONITOR_EXTRA)
    out.push({ address, name, comment, origin: "monitor" });
  return out;
}
function hardwareSymbols(profile, computer) {
  const s = (address, name, comment) => ({
    address,
    name,
    comment,
    origin: "hardware"
  });
  const ppi = profile.keyboard_ppi_base;
  const crtc = profile.crtc_base;
  const dma = profile.dma_base;
  const select = "\u0441\u043A\u0430\u043D\u0438\u0440\u0443\u0435\u043C\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430";
  const data = "\u0441\u0442\u043E\u043B\u0431\u0446\u044B";
  const [a, b] = computer.keyboard_select_port === 0 ? [select, data] : [data, select];
  const { timer_base: timer, charset_ppi_base: ppi2 } = computer;
  return [
    s(ppi, "ppi_a", `\u041F\u041F\u0418 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B, \u043F\u043E\u0440\u0442 A (${a})`),
    s(ppi + 1, "ppi_b", `\u041F\u041F\u0418 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B, \u043F\u043E\u0440\u0442 B (${b})`),
    s(ppi + 2, "ppi_c", "\u041F\u041F\u0418 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B, \u043F\u043E\u0440\u0442 C (\u043C\u043E\u0434\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u044B, \u043B\u0435\u043D\u0442\u0430)"),
    s(ppi + 3, "ppi_ctl", "\u041F\u041F\u0418 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B, \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0439 \u0440\u0435\u0433\u0438\u0441\u0442\u0440"),
    s(crtc, "vg75_data", "\u0412\u041375, \u0440\u0435\u0433\u0438\u0441\u0442\u0440 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u043E\u0432"),
    s(crtc + 1, "vg75_cmd", "\u0412\u041375, \u0440\u0435\u0433\u0438\u0441\u0442\u0440 \u043A\u043E\u043C\u0430\u043D\u0434 / \u0441\u0442\u0430\u0442\u0443\u0441\u0430"),
    s(dma + 4, "dma_ch2_addr", "\u0412\u042257, \u043A\u0430\u043D\u0430\u043B 2 (\u0432\u0438\u0434\u0435\u043E): \u0430\u0434\u0440\u0435\u0441"),
    s(dma + 5, "dma_ch2_count", "\u0412\u042257, \u043A\u0430\u043D\u0430\u043B 2 (\u0432\u0438\u0434\u0435\u043E): \u0441\u0447\u0451\u0442\u0447\u0438\u043A"),
    s(dma + 6, "dma_ch3_addr", "\u0412\u042257, \u043A\u0430\u043D\u0430\u043B 3 (\u0430\u0432\u0442\u043E\u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0430): \u0430\u0434\u0440\u0435\u0441"),
    s(dma + 7, "dma_ch3_count", "\u0412\u042257, \u043A\u0430\u043D\u0430\u043B 3 (\u0430\u0432\u0442\u043E\u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0430): \u0441\u0447\u0451\u0442\u0447\u0438\u043A"),
    s(dma + 8, "dma_mode", "\u0412\u042257, \u0440\u0435\u0433\u0438\u0441\u0442\u0440 \u0440\u0435\u0436\u0438\u043C\u0430"),
    ...ppi2 === undefined ? [] : [
      s(ppi2, "ppi2_a", "\u0432\u0442\u043E\u0440\u043E\u0439 \u041F\u041F\u0418, \u043F\u043E\u0440\u0442 A"),
      s(ppi2 + 1, "ppi2_b", "\u0432\u0442\u043E\u0440\u043E\u0439 \u041F\u041F\u0418, \u043F\u043E\u0440\u0442 B (\u0431\u0438\u0442 7 \u2014 \u043D\u0430\u0431\u043E\u0440 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432)"),
      s(ppi2 + 2, "ppi2_c", "\u0432\u0442\u043E\u0440\u043E\u0439 \u041F\u041F\u0418, \u043F\u043E\u0440\u0442 C"),
      s(ppi2 + 3, "ppi2_ctl", "\u0432\u0442\u043E\u0440\u043E\u0439 \u041F\u041F\u0418, \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0439 \u0440\u0435\u0433\u0438\u0441\u0442\u0440")
    ],
    ...timer === undefined ? [] : [
      s(timer, "vi53_0", "\u0412\u041853, \u0441\u0447\u0451\u0442\u0447\u0438\u043A 0"),
      s(timer + 1, "vi53_1", "\u0412\u041853, \u0441\u0447\u0451\u0442\u0447\u0438\u043A 1"),
      s(timer + 2, "vi53_2", "\u0412\u041853, \u0441\u0447\u0451\u0442\u0447\u0438\u043A 2"),
      s(timer + 3, "vi53_ctl", "\u0412\u041853, \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0438\u0439 \u0440\u0435\u0433\u0438\u0441\u0442\u0440")
    ]
  ];
}
var NAME = /^[A-Za-z_.?@$][\w.?@$]*$/;
function parseSymbolList(text) {
  const out = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/[;#].*$/, "").trim();
    if (!line)
      continue;
    const parts = line.split(/\s*(?:\s|=|:|\bequ\b)\s*/i).filter(Boolean);
    if (parts.length !== 2)
      continue;
    const [a, b] = parts;
    const asNumber = (t) => {
      const m = /^(?:0x|\$)?([0-9a-f]{1,4})h?$/i.exec(t);
      return m ? parseInt(m[1], 16) : null;
    };
    let name = null;
    let address = null;
    if (NAME.test(a) && asNumber(b) !== null)
      [name, address] = [a, asNumber(b)];
    else if (asNumber(a) !== null && NAME.test(b))
      [name, address] = [b, asNumber(a)];
    if (name !== null && address !== null)
      out.push({ address, name, origin: "user" });
  }
  return out;
}
function parseAsmSource(source, options = {}) {
  const files = new Map([[options.file, source.split(/\r?\n/)]]);
  const { readInclude } = options;
  const recording = {
    ...options,
    readInclude: readInclude && ((path, fromFile) => {
      const included = readInclude(path, fromFile);
      files.set(included.resolvedFile, included.source.split(/\r?\n/));
      return included;
    })
  };
  const symbols = parseSymbolList(symbolTable(source, recording));
  const text = new Map;
  for (const row of lineInfo(source, recording)) {
    if (row.addr !== undefined)
      text.set(row.addr, files.get(row.file)?.[row.orig - 1] ?? "");
  }
  const lines = new Map;
  const comments = new Map;
  for (const l of lineJson(source, recording)) {
    if (l.addr === undefined || !l.length)
      continue;
    const address = parseInt(l.addr, 16);
    if (!lines.has(address))
      lines.set(address, (text.get(address) ?? "").trim());
    if (l.label && l.comment)
      comments.set(address, l.comment.replace(/^;\s*/, ""));
  }
  for (const s of symbols) {
    const c = comments.get(s.address);
    if (c)
      s.comment = c;
  }
  return { symbols, lines };
}

class Symbols {
  byAddress = new Map;
  byName = new Map;
  builtin = [];
  user = [];
  lines = new Map;
  userFile = "";
  revision = 0;
  showBuiltin = true;
  constructor(profile) {
    this.setProfile(profile);
  }
  setProfile(profile, computer = RK86) {
    const names = computer === RK86 ? monitorSymbols() : otherMonitorSymbols(computer);
    this.builtin = [...hardwareSymbols(profile, computer), ...names];
    this.rebuild();
  }
  load(fileName, text, options) {
    if (/\.(asm|a80|s)$/i.test(fileName)) {
      const info = parseAsmSource(text, options);
      this.user = info.symbols;
      this.lines = info.lines;
    } else {
      this.user = parseSymbolList(text);
      this.lines = new Map;
    }
    this.userFile = fileName;
    this.rebuild();
    return this.user.length;
  }
  clearUser() {
    this.user = [];
    this.lines = new Map;
    this.userFile = "";
    this.rebuild();
  }
  get builtinShown() {
    return this.showBuiltin;
  }
  setBuiltinShown(on) {
    if (on === this.showBuiltin)
      return;
    this.showBuiltin = on;
    this.rebuild();
  }
  rebuild() {
    this.byAddress.clear();
    this.byName.clear();
    for (const s of [...this.builtin, ...this.user]) {
      if (s.origin === "user" || this.showBuiltin)
        this.byAddress.set(s.address & 65535, s);
      this.byName.set(s.name.toLowerCase(), s);
    }
    this.revision++;
  }
  at(address) {
    return this.byAddress.get(address & 65535);
  }
  lookup(name) {
    return this.byName.get(name.toLowerCase())?.address;
  }
  all() {
    return [...this.byAddress.values()].sort((a, b) => a.address - b.address);
  }
  nearest(address, range = 256) {
    let best;
    for (const s of this.byAddress.values()) {
      if (s.address <= address && address - s.address < range && (!best || s.address > best.address))
        best = s;
    }
    return best ? { symbol: best, offset: address - best.address } : undefined;
  }
  describe(address) {
    const n = this.nearest(address);
    if (!n)
      return "";
    return n.offset ? `${n.symbol.name}+${n.offset.toString(16).toUpperCase()}` : n.symbol.name;
  }
}

// src/lib/terminal/terminal_debug.ts
var h2 = (v) => v.toString(16).toUpperCase().padStart(2, "0");
var h4 = (v) => v.toString(16).toUpperCase().padStart(4, "0");
function terminalDebugWanted(o) {
  return Boolean(o.breaks || o.watches || o.trace);
}
function instruction(machine, symbols, pc) {
  const b = [0, 1, 2].map((k) => machine.memory.read_raw(pc + k & 65535));
  const d = i8080_opcode(b[0], b[1], b[2]);
  const ops = [d.arg1, d.arg2].filter(Boolean).join(", ");
  const target = d.arg1 && (d.code || d.data1) ? symbols.at(parseInt(d.arg1, 16))?.name : undefined;
  return `${h4(pc)}  ${b.slice(0, d.length).map(h2).join(" ").padEnd(8)}  ${d.cmd} ${ops}${target ? ` (${target})` : ""}`.trimEnd();
}
function registers(machine) {
  const c = machine.cpu;
  const r = c.regs;
  const f = c.sf << 7 | c.zf << 6 | c.hf << 4 | c.pf << 2 | 2 | c.cf;
  return `A=${h2(r[7])} F=${h2(f)} BC=${h4(r[0] << 8 | r[1])} DE=${h4(r[2] << 8 | r[3])} ` + `HL=${h4(r[4] << 8 | r[5])} SP=${h4(c.sp)} PC=${h4(c.pc)}`;
}
function reason(stop, symbols) {
  const where = symbols.describe(stop.pc);
  const at = `${h4(stop.pc)}${where ? ` (${where})` : ""}`;
  const a = stop.access;
  if (a?.operation === "write") {
    return `\u0437\u0430\u043F\u0438\u0441\u044C ${h4(a.address)} \u2190 ${h2(a.value)} (\u0431\u044B\u043B\u043E ${h2(a.old ?? 0)}) \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439 \u043D\u0430 ${h4(a.pc)}, PC=${at}`;
  }
  if (a?.operation === "read")
    return `\u0447\u0442\u0435\u043D\u0438\u0435 ${h4(a.address)} \u2192 ${h2(a.value)} \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439 \u043D\u0430 ${h4(a.pc)}, PC=${at}`;
  return `\u0442\u043E\u0447\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0430 \u043D\u0430 ${at}`;
}
function setupTerminalDebug(machine, o, onStop) {
  machine.pause ??= (value) => {
    machine.runner.paused = value;
  };
  const symbols = new Symbols(machine.memory.profile);
  symbols.setProfile(machine.memory.profile, machine.memory.computer);
  if (o.asmSource)
    symbols.load(o.asmSource.name, o.asmSource.text, o.asmSource.options);
  const dbg = new Debugger(machine);
  dbg.symbolLookup = (n) => symbols.lookup(n);
  const ctx = () => machineContext(machine.cpu, (a) => machine.memory.read_raw(a), (n) => symbols.lookup(n));
  const parseList = (text) => (text ?? "").split(",").map((s) => s.trim()).filter(Boolean).map((s) => {
    try {
      return evaluate(s, ctx());
    } catch (e) {
      throw new Error(`\u0430\u0434\u0440\u0435\u0441 \xAB${s}\xBB: ${e.message}`);
    }
  });
  for (const address of parseList(o.breaks))
    dbg.add({ type: "exec", address });
  for (const address of parseList(o.watches))
    dbg.add({ type: "write", address });
  dbg.attach();
  machine.ui.refreshDebugger = () => {
    const stop = dbg.lastStop;
    if (!stop)
      return;
    const frames = callStack((a) => machine.memory.read_raw(a), machine.cpu.sp, { maxWords: 16 });
    const lines = [
      `\u043E\u0441\u0442\u0430\u043D\u043E\u0432: ${reason(stop, symbols)}`,
      registers(machine),
      instruction(machine, symbols, machine.cpu.pc),
      `\u0442\u0430\u043A\u0442 ${stop.ticks}, \u043A\u043E\u043C\u0430\u043D\u0434 ${stop.instructions}`
    ];
    if (frames.length) {
      lines.push("\u0441\u0442\u0435\u043A \u0432\u044B\u0437\u043E\u0432\u043E\u0432: " + frames.map((f) => `${h4(f.returnAddress)}${symbols.describe(f.returnAddress) ? ` (${symbols.describe(f.returnAddress)})` : ""}`).join(" \u2190 "));
    }
    flushTrace();
    onStop(lines.join(`
`));
  };
  let fd = null;
  let buffer = "";
  let written = 0;
  const limit = o.traceLimit ?? 1e6;
  const flushTrace = () => {
    if (fd === null)
      return;
    if (buffer)
      writeSync(fd, buffer);
    buffer = "";
  };
  if (o.trace) {
    fd = openSync(o.trace, "w");
    let active = o.traceFrom === undefined;
    const from = o.traceFrom === undefined ? -1 : evaluate(o.traceFrom, ctx());
    const inner = machine.runner.tracer;
    machine.runner.tracer = (when) => {
      if (when === "before" && fd !== null) {
        if (!active && machine.cpu.pc === from)
          active = true;
        if (active) {
          buffer += `${instruction(machine, symbols, machine.cpu.pc).padEnd(34)} ${registers(machine)}
`;
          if (buffer.length > 1 << 16)
            flushTrace();
          if (++written >= limit) {
            flushTrace();
            closeSync(fd);
            fd = null;
          }
        }
      }
      inner?.(when);
    };
    process.on("exit", () => {
      if (fd !== null) {
        flushTrace();
        closeSync(fd);
      }
    });
  }
}

// src/lib/terminal/rk86_terminal.ts
var UPLOAD_SERVER = "https://rk86.vercel.app";

class TerminalUI {
  canvas = { getContext: () => null, width: 0, height: 0 };
  visualizer_visible = false;
  i8080disasm;
  visualizer;
  on_visualizer_hit;
  on_pause_changed;
  refreshDebugger;
  resize_canvas() {}
  update_screen_geometry() {}
  update_video_memory_address() {}
  update_ruslat = () => {};
  update_activity_indicator = () => {};
  update_written_bytes = () => {};
  hightlight_written_bytes = () => {};
  start_update_perf = () => {};
  screenshot() {}
  memory_snapshot() {}
  emulator_snapshot() {}
}

class IO {
  input = (_port) => 0;
  output = (_port, _w8) => {};
  interrupt = (_iff) => {};
}

class TerminalRenderer {
  machine;
  loadInfo = "";
  loadInfoPrinted = false;
  connect(machine) {
    this.machine = machine;
  }
  update() {
    const { memory, screen } = this.machine;
    const dim = "\x1B[2m";
    const reset = "\x1B[0m";
    const w = screen.width;
    const mode = screen.color_mode;
    let output = "\x1B[H";
    output += `${dim}\u250C${"\u2500".repeat(w)}\u2510${reset}
`;
    const transparent = screen.transparent_attr;
    const offset = hasCellOffset(mode) && !transparent;
    const blinkOff = screen.blink_off;
    const rows = decode_screen(this.machine);
    const char = screen_char(this.machine);
    for (let y = 0;y < screen.height; y++) {
      let line = `${dim}\u2502${reset}`;
      const cells = rows[y];
      let prevAnsi = -1;
      let prevReverse = false;
      let prevUnderline = false;
      for (let x = 0;x < w; x++) {
        const cell = cells[x];
        const ch = cell.blink && blinkOff ? 0 : cell_glyph(cell);
        const glyph = char(ch);
        let colorAttrs = cell.attrs;
        if (offset && x + 1 < w) {
          colorAttrs = cells[x + 1].attrs;
        }
        const ansi = rgbToAnsiBaseFg(attrToRgb(mode, colorAttrs));
        const reverse = !cell.isFA && (cell.attrs & 16) !== 0;
        const underline = cell_underlined(cell);
        if (ansi !== prevAnsi) {
          line += `\x1B[${ansi}m`;
          prevAnsi = ansi;
        }
        if (reverse !== prevReverse) {
          line += reverse ? `\x1B[7m` : `\x1B[27m`;
          prevReverse = reverse;
        }
        if (underline !== prevUnderline) {
          line += underline ? `\x1B[4m` : `\x1B[24m`;
          prevUnderline = underline;
        }
        if (x === screen.cursor_x && y === screen.cursor_y && !screen.display_off) {
          line += `\x1B[4m${glyph}\x1B[24m`;
          prevUnderline = false;
        } else {
          line += glyph;
        }
      }
      line += `${reset}${dim}\u2502${reset}`;
      output += line + `
`;
    }
    output += `${dim}\u2514${"\u2500".repeat(w)}\u2518${reset}
`;
    if (this.loadInfo && !this.loadInfoPrinted && screen.video_memory_base > 0) {
      output += this.loadInfo + `
`;
      this.loadInfoPrinted = true;
    }
    process.stdout.write(output);
  }
}

class HeadlessRenderer {
  connect(_machine) {}
  update() {}
}
var KEY_MAP = {
  a: "KeyA",
  b: "KeyB",
  c: "KeyC",
  d: "KeyD",
  e: "KeyE",
  f: "KeyF",
  g: "KeyG",
  h: "KeyH",
  i: "KeyI",
  j: "KeyJ",
  k: "KeyK",
  l: "KeyL",
  m: "KeyM",
  n: "KeyN",
  o: "KeyO",
  p: "KeyP",
  q: "KeyQ",
  r: "KeyR",
  s: "KeyS",
  t: "KeyT",
  u: "KeyU",
  v: "KeyV",
  w: "KeyW",
  x: "KeyX",
  y: "KeyY",
  z: "KeyZ",
  "0": "Digit0",
  "1": "Digit1",
  "2": "Digit2",
  "3": "Digit3",
  "4": "Digit4",
  "5": "Digit5",
  "6": "Digit6",
  "7": "Digit7",
  "8": "Digit8",
  "9": "Digit9",
  "\r": "Enter",
  "\n": "Enter",
  "\t": "Tab",
  "\x7F": "Backspace",
  "\b": "Backspace",
  " ": "Space",
  ",": "Comma",
  ".": "Period",
  "/": "Slash",
  ";": "Semicolon",
  "-": "Minus",
  "[": "BracketLeft",
  "]": "BracketRight",
  "\\": "Backslash",
  "`": "Backquote",
  "'": "Quote",
  "\x1B[A": "ArrowUp",
  "\x1B[B": "ArrowDown",
  "\x1B[C": "ArrowRight",
  "\x1B[D": "ArrowLeft",
  "\x1BOP": "F1",
  "\x1BOQ": "F2",
  "\x1BOR": "F3",
  "\x1BOS": "F4",
  "\x1B[15~": "F5",
  "\x1B[17~": "F6",
  "\x1B[18~": "F7",
  "\x1B[19~": "F8",
  "\x1B[20~": "F9",
  "\x1B[21~": "F10"
};
function setupKeyboard(keyboard, onExit) {
  if (!process.stdin.isTTY)
    return;
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (data) => {
    if (data === "\x03") {
      onExit();
      process.stdout.write("\x1B[?25h");
      process.stdout.write("\x1B[2J\x1B[H");
      process.exit(0);
    }
    if (data.length === 1 && data >= "\x01" && data <= "\x1A" && data !== "\b" && data !== "\t" && data !== `
` && data !== "\r") {
      const code = `Key${String.fromCharCode(data.charCodeAt(0) + 64)}`;
      keyboard.onkeydown("ControlLeft");
      keyboard.onkeydown(code);
      setTimeout(() => {
        keyboard.onkeyup(code);
        keyboard.onkeyup("ControlLeft");
      }, 50);
      return;
    }
    const code = KEY_MAP[data] || KEY_MAP[data.toLowerCase()];
    if (code) {
      if (data.length === 1 && data >= "A" && data <= "Z") {
        keyboard.onkeydown("ShiftLeft");
      }
      keyboard.onkeydown(code);
      setTimeout(() => {
        keyboard.onkeyup(code);
        if (data.length === 1 && data >= "A" && data <= "Z") {
          keyboard.onkeyup("ShiftLeft");
        }
      }, 50);
    }
  });
}
var MON32_B64 = "wzb4w2P+w5j7w7r8w0b8w7r8wwH+w6X8wyL5w3L+w3v6w3/6w7b6w0n7wxb7" + "w876w1L/w1b/PooyA4Axz3bNzvohAHYRX3YOAM3t+SHPdiIcdiFa/80i+c3O" + "+iH/dSIxdiEqHSIvdj7DMiZ2Mc92IWb/zSL5MgKAPTICoM3u+CFs+OUhM3Z+" + "/ljK0//+VcoA8PXNLPkqK3ZNRCopdusqJ3bx/kTKxfn+Q8rX+f5Gyu35/lPK" + "9Pn+VMr/+f5Nyib6/kfKP/r+ScqG+v5Pyi37/kzKCPr+Uspo+sMA8D4zvcrx" + "+OUhnv/NIvnhK8Pz+CEzdgYAzWP+/gjK3Pj+f8rc+MS5/Hf+Dcoa+f4uymz4" + "Bv8+Ur3Krvojw/P4eBcRM3YGAMl+p8jNufwjwyL5ISd2ES12DgDN7fkRNHbN" + "WvkiJ3YiKXbYPv8yLXbNWvkiKXbYzVr5Iit22MOu+iEAABoT/g3Kjvn+LMj+" + "IMpd+dYw+q76/gr6gvn+Efqu+v4X8q761gdPKSkpKdqu+gnDXfk3yXy6wH27" + "yc2k+c2Q+cKi+TMzySPJzXL+/gPAzc76w6765SFs/80i+eHJfsXNpfw+IM25" + "/MHJzXj7zbn5zZb5feYPysX5w8j5Cr7K5vnNePvNufkKzbr5A82W+cPX+XHN" + "mfnD7fl5vsx4+82W+cP0+X4CA82Z+cP/+c14+363+hX6/iDSF/o+Ls25/M2W" + "+X3mD8oI+sML+s14+825+eXN7vjh0jv65c1a+X3hdyPDJvrNkPnKWvrrIiN2" + "fjIldjb3PsMyMAAhov8iMQAxGHbB0eHx+SoWdsMmdj6QMgOgIgGgOgCgAgPN" + "mfnDbfoqAnbJ5SoAdn7hyTotdrfKkfp7Mi92zbb6zXj76814++vFzRb7YGnN" + "ePvRzZD5yOvNePs+P825/MNs+D7/zf/65Qnrzf364Qnr5c0K+z7/zf/64eUh" + "AcA2ACs2TTYdNpk2kyM2J35+5iDK4fohCOA2gC4ENtA2diw2IzZJLgg2pOHJ" + "PgjNmPtHPgjNmPtPyT4IzZj7d82Z+cMK+wEAAH6BT/XNkPnKn/nxeI5HzZn5" + "wxn7ebfKNfsyMHblzRb74c14++vNePvr5WBpzXj74cUBAADNRvwF4+PCTfsO" + "5s1G/M2Q++vNkPvrzYb7IQAAzZD7DubNRvzhzZD7w876xc2w+XzNpfx9zbr5" + "wclOzUb8zZn5w4b7TM1G/E3DRvzlxdVXPoAyCOAhAAA5MQAAIg12DgA6AoAP" + "Dw8P5gFf8XnmfwdPJgAlyjT88ToCgA8PDw/mAbvKv/uxTxU6L3bC3PvWEkfx" + "BcLd+xQ6AoAPDw8P5gFferfyC/x5/ubC//uvMi52wwn8/hnCt/s+/zIudhYJ" + "FcK3+yEE4DbQNnYjNiM2ST4nMgHAPuAyAcAuCDakKg12+ToudqnDofwqDXb5" + "zc76erfyrvrNpPnDnPvlxdX1PoAyCOAhAAA5MQAAFgjxeQdPPgGpMgKAOjB2" + "R/EFwmb8PgCpMgKAFTowdsJ6/NYOR/EFwnv8FBXCWPz5IQTgNtA2diM2IzZJ" + "PicyAcA+4DIBwC4INqTx0cHhyfUPDw8Pza788eYP/gr6t/zGB8YwT/XF1eXN" + "Af4hhf3lKgJ26yoAdjoEdj367vzKZf3ic/151iBPDfrp/MXNuf3Bw938rzIE" + "dsl55n9P/h/Ko/3+DMqy/f4NyvP9/grKR/3+CMrW/f4Yyrn9/hnK4v3+GsrF" + "/f4byp79/gfCOP0B8AV4+z3CKP148z3CLv0Nwif9yXHNuf16/gPAe/4IwM3i" + "/Xr+G8LF/eXVIcJ3ERB4AZ4HGncjEwt5sMJY/dHhyXn+WcLp/M2y/T4Cw+r8" + "edYgTw0+BPrq/MXNxf3Bw3f9IgB26yICdj6AMgHAfTIAwHwyAMDh0cHxyT4B" + "w+r8IfR/ESUJr3crG3uywqn9EQgDIcJ3yXsjHP5HwB4IAcD/CXr+GwFOAMLT" + "/RYCAbD4FAnJeysd/gjAHkcBQAAJev4DAbL/wvD9FhwBUAcVCcl9k9L5/SVv" + "HggBCAAJyToCgOaAyg7+OgV2t8DlKgl2zXL+vW/KKv4+ATILdiYVryIJduEy" + "BXbJJcIh/jzKIv48ylH+xQEDUM0n/cE6C3Ym4D0yC3bKTP4mQD7/wyL+OgKA" + "5oDKUf46BnYvMgZ2wxr+zQH+t8pj/q8yBXY6CXbJOgKA5oDCff4+/smvMgCA" + "MgKAOgZ25gH2BjIDgDoBgDzCl/49yeUuASYHfQ9vLzIAgDoBgC+3wrP+JfKc" + "/j7/4ckuIDoBgC+3yq/+LcK1/i4ILQfSw/58ZW/+Acr6/trz/gcHB8YgtP5f" + "wgb/PiDhyQkKDX8IGRgaDB8bAAECAwQFfCHq/sP+/nwh4v6Fb37+QOHY5W86" + "AoBn5kDCGv99/kD6P//mH+HJOgZ2t8oq/33+QPoq//Ygb3zmIMI//33+QPo7" + "/33uIOHJfeYvb33+QOHw5W/mD/4MffpQ/+4Q4ckqMXbJIjF2yR9yYWRpby04" + "NnJrAA0KLS0+AA0KGBgYGAANCiBQQy0NCiBITC0NCiBCQy0NCiBERS0NCiBT" + "UC0NCiBBRi0ZGRkZGRkACCAIACIWdvXhIh524SsiFHYhAAA5MR525dXFKhR2" + "Mc92zXj76yojds2Q+cJs+DoldnfDbPghc//NIvkhFHYGBl4jVsXl6814+83u" + "+NL2/81a+dHV63Irc+HBBSPC3v/J//8=";
function decodeMon32() {
  return Array.from(new Uint8Array(Uint8Array.from(atob(MON32_B64), (c) => c.charCodeAt(0))));
}
async function fetchFile(name) {
  if (!existsSync(name)) {
    console.error(`\u0444\u0430\u0439\u043B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D: ${name}`);
    process.exit(1);
  }
  const data = await readFile(name);
  return Array.from(data);
}
function saveTape(bytes) {
  for (let i = 0;; i++) {
    const name = `rk86-tape-${i}.bin`;
    try {
      writeFileSync(name, bytes, { flag: "wx" });
      return name;
    } catch (e) {
      if (e.code === "EEXIST")
        continue;
      console.error(`\u043E\u0448\u0438\u0431\u043A\u0430: \u043B\u0435\u043D\u0442\u0430 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430: ${e.message}`);
      return "-";
    }
  }
}
function printHelp() {
  console.log(`\u042D\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0420\u0430\u0434\u0438\u043E-86\u0420\u041A (\u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B)

\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435: bunx rk86 [\u043E\u043F\u0446\u0438\u0438] [\u0444\u0430\u0439\u043B]

\u041E\u043F\u0446\u0438\u0438:
  -v                       \u0432\u0435\u0440\u0441\u0438\u044F
  -h                       \u0441\u043F\u0440\u0430\u0432\u043A\u0430
  -m <\u0444\u0430\u0439\u043B>                \u043C\u043E\u043D\u0438\u0442\u043E\u0440 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 mon32.bin)
  --machine <\u0438\u043C\u044F>          \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440: rk86 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E), mikrosha (\u041C\u0438\u043A\u0440\u043E\u0448\u0430),
                           apogey (\u0410\u043F\u043E\u0433\u0435\u0439 \u0411\u041A-01); \u0444\u0430\u0439\u043B\u044B .rkm \u0438 .rka \u0441\u0430\u043C\u0438
                           \u0432\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u041C\u0438\u043A\u0440\u043E\u0448\u0443 \u0438 \u0410\u043F\u043E\u0433\u0435\u0439
  -p                       \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0430\u0439\u043B \u0431\u0435\u0437 \u0437\u0430\u043F\u0443\u0441\u043A\u0430
  -g <\u0430\u0434\u0440\u0435\u0441>               \u0430\u0434\u0440\u0435\u0441 \u0437\u0430\u043F\u0443\u0441\u043A\u0430 (\u043D\u0435\u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C \u0441 -p)
  -G <\u0430\u0434\u0440\u0435\u0441>               \u0437\u0430\u043F\u0443\u0441\u043A \u0447\u0435\u0440\u0435\u0437 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 G \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430 (\u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u043A\u043B\u0430\u0432\u0438\u0448)
  --exit-halt              \u0432\u044B\u0445\u043E\u0434 \u043F\u0440\u0438 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0438 HLT
  --exit-address [\u0430\u0434\u0440\u0435\u0441]   \u0432\u044B\u0445\u043E\u0434 \u043F\u0440\u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0435 \u043D\u0430 \u0430\u0434\u0440\u0435\u0441 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: 0xFFFE)
  --headless               \u0431\u0435\u0437 \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u044D\u043A\u0440\u0430\u043D\u0430 (\u0434\u043B\u044F \u0430\u0432\u0442\u043E\u0442\u0435\u0441\u0442\u043E\u0432)
  --turbo                  \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0431\u0435\u0437 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 (\u0434\u043B\u044F \u0430\u0432\u0442\u043E\u0442\u0435\u0441\u0442\u043E\u0432)
  --timeout <\u0441\u0435\u043A>          \u0432\u044B\u0445\u043E\u0434 \u043F\u043E \u0442\u0430\u0439\u043C\u0430\u0443\u0442\u0443
  --memory <\u0444\u0430\u0439\u043B>          \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u044C \u0432 \u0444\u0430\u0439\u043B \u043F\u0440\u0438 \u0432\u044B\u0445\u043E\u0434\u0435
  --memory-from <\u0430\u0434\u0440\u0435\u0441>    \u043D\u0430\u0447\u0430\u043B\u043E \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0434\u0430\u043C\u043F\u0430 \u043F\u0430\u043C\u044F\u0442\u0438 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: 0x0000)
  --memory-to <\u0430\u0434\u0440\u0435\u0441>      \u043A\u043E\u043D\u0435\u0446 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0434\u0430\u043C\u043F\u0430 \u043F\u0430\u043C\u044F\u0442\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: 0xFFFF)
  --screen <\u0444\u0430\u0439\u043B>          \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u044D\u043A\u0440\u0430\u043D 78x30 \u043A\u0430\u043A \u0442\u0435\u043A\u0441\u0442 \u043F\u0440\u0438 \u0432\u044B\u0445\u043E\u0434\u0435
  --snapshot <\u0444\u0430\u0439\u043B>        \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F (JSON) \u043F\u0440\u0438 \u0432\u044B\u0445\u043E\u0434\u0435
  --break <\u0430\u0434\u0440\u0435\u0441\u0430>         \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0430\u0434\u0440\u0435\u0441\u0430\u0445 (\u0447\u0435\u0440\u0435\u0437 \u0437\u0430\u043F\u044F\u0442\u0443\u044E; hex,
                           \u0441\u0438\u043C\u0432\u043E\u043B\u044B \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430 putc/prompt_loop, \u043C\u0435\u0442\u043A\u0438 .asm),
                           \u043D\u0430\u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u044B \u0438 \u0441\u0442\u0435\u043A \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0438 \u0432\u044B\u0439\u0442\u0438
  --watch <\u0430\u0434\u0440\u0435\u0441\u0430>         \u0442\u043E \u0436\u0435 \u043F\u0440\u0438 \u0437\u0430\u043F\u0438\u0441\u0438 \u0432 \u044D\u0442\u0438 \u0430\u0434\u0440\u0435\u0441\u0430
  --trace <\u0444\u0430\u0439\u043B>           \u0442\u0440\u0430\u0441\u0441\u0430: \u0441\u0442\u0440\u043E\u043A\u0430 \u043D\u0430 \u043A\u0430\u0436\u0434\u0443\u044E \u043A\u043E\u043C\u0430\u043D\u0434\u0443 (\u0430\u0434\u0440\u0435\u0441, \u0431\u0430\u0439\u0442\u044B,
                           \u043A\u043E\u043C\u0430\u043D\u0434\u0430, \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u044B)
  --trace-from <\u0430\u0434\u0440\u0435\u0441>     \u043D\u0430\u0447\u0430\u0442\u044C \u0442\u0440\u0430\u0441\u0441\u0443, \u043A\u043E\u0433\u0434\u0430 PC \u0432\u043F\u0435\u0440\u0432\u044B\u0435 \u0434\u043E\u0439\u0434\u0451\u0442 \u0434\u043E \u0430\u0434\u0440\u0435\u0441\u0430
  --trace-limit <n>        \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 n \u0441\u0442\u0440\u043E\u043A \u0442\u0440\u0430\u0441\u0441\u044B (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 1000000)
  --input <seq>            \u0438\u043D\u044A\u0435\u043A\u0446\u0438\u044F \u043A\u043B\u0430\u0432\u0438\u0448 (\u0447\u0435\u0440\u0435\u0437 \u0437\u0430\u043F\u044F\u0442\u0443\u044E): KeyA,Digit1,Enter,...
                           \u0442\u043E\u043A\u0435\u043D *N \u0437\u0430\u0434\u0430\u0451\u0442 \u043F\u0430\u0443\u0437\u0443 N \u043C\u0441 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 *200)
  --tape <\u0444\u0430\u0439\u043B>            \u043B\u0435\u043D\u0442\u0430 \u0432 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u0444\u043E\u043D\u0435 (.rk, .gam, .pki, rk86-tape-N.bin):
                           \u0438\u0433\u0440\u0430\u0435\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u043D\u0430\u0447\u043D\u0451\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u043B\u0435\u043D\u0442\u0443
                           (\u0437\u0430\u043F\u0438\u0441\u044C \u043D\u0430 \u043B\u0435\u043D\u0442\u0443 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0432 rk86-tape-N.bin
                           \u0432 \u0442\u0435\u043A\u0443\u0449\u0435\u043C \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435)
  --color <0|1|2|3>        \u0440\u0435\u0436\u0438\u043C \u0446\u0432\u0435\u0442\u0430: 0=\u0447/\u0431 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E), 1=\u0422\u043E\u043B\u043A\u0430\u043B\u0438\u043D,
                           2=\u0410\u043A\u0438\u043C\u0435\u043D\u043A\u043E, 3=\u0410\u043F\u043E\u0433\u0435\u0439 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0434\u043B\u044F \u0410\u043F\u043E\u0433\u0435\u044F)
  --online                 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043E\u043D\u043B\u0430\u0439\u043D-\u044D\u043C\u0443\u043B\u044F\u0442\u043E\u0440\u0435 rk86.ru (.asm \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0432 .rk)

\u041F\u0440\u0438\u043C\u0435\u0440\u044B:
  bunx rk86                          \u0437\u0430\u043F\u0443\u0441\u043A \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430
  bunx rk86 CHESS.GAM                \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0444\u0430\u0439\u043B
  bunx rk86 kolobok.rka              \u0438\u0433\u0440\u0430 \u0410\u043F\u043E\u0433\u0435\u044F \u0411\u041A-01
  bunx rk86 --machine mikrosha       \u043C\u043E\u043D\u0438\u0442\u043E\u0440 \u041C\u0438\u043A\u0440\u043E\u0448\u0438
  bunx rk86 -p CHESS.GAM             \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0430\u0439\u043B (\u0431\u0435\u0437 \u0437\u0430\u043F\u0443\u0441\u043A\u0430)
  bunx rk86 -m mon16.bin             \u0437\u0430\u043F\u0443\u0441\u043A \u0441 \u0434\u0440\u0443\u0433\u0438\u043C \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u043C
  bunx rk86 --exit-halt prog.bin     \u0432\u044B\u0445\u043E\u0434 \u043F\u0440\u0438 HLT
  bunx rk86 --exit-address prog.bin  \u0432\u044B\u0445\u043E\u0434 \u043F\u0440\u0438 JMP FFFEh
  bunx rk86 --exit-halt prog.asm     \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0438 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C .asm \u0444\u0430\u0439\u043B
  bunx rk86 -g 0x100 prog.bin        \u0437\u0430\u043F\u0443\u0441\u043A \u0441 \u0430\u0434\u0440\u0435\u0441\u0430 100h
  bunx rk86 --tape prog.rk           \u043B\u0435\u043D\u0442\u0430 \u0434\u043B\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u044B I \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430

\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435:
  Ctrl+C       \u0432\u044B\u0445\u043E\u0434
  Ctrl+<\u0431\u0443\u043A\u0432\u0430> \u0421\u0421 + <\u0431\u0443\u043A\u0432\u0430> (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 Ctrl+A = \u0421\u0421+A)`);
}
function flag(args, name) {
  const i = args.indexOf(name);
  if (i == -1)
    return false;
  args.splice(i, 1);
  return true;
}
function arg(args, name, defaultValue, matcher, convertor) {
  const convert = (v) => convertor ? convertor(v) : v;
  const i = args.indexOf(name);
  if (i == -1)
    return;
  if (i + 1 >= args.length || matcher && !matcher.test(args[i + 1])) {
    args.splice(i, 1);
    return defaultValue ? convert(defaultValue) : defaultValue;
  }
  const value = args[i + 1];
  args.splice(i, 2);
  return convert(value);
}
function takeComputer(args) {
  if (!args.includes("--machine"))
    return;
  const name = arg(args, "--machine");
  const computer = name === undefined ? undefined : computerById(name);
  if (!computer) {
    console.error(`\u043E\u0448\u0438\u0431\u043A\u0430: --machine: \u043D\u0443\u0436\u043D\u043E \u043E\u0434\u043D\u043E \u0438\u0437: ${COMPUTERS.map(({ id }) => id).join(", ")}`);
    process.exit(1);
  }
  return computer;
}
async function runOnline(file, computer) {
  if (!file) {
    console.error("--online \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430");
    process.exit(1);
  }
  if (!existsSync(file)) {
    console.error(`\u0444\u0430\u0439\u043B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D: ${file}`);
    process.exit(1);
  }
  let data = await readFile(file);
  let name = basename(file);
  if (file_ext(name).toLowerCase() === "asm") {
    let assembled;
    try {
      assembled = asm_to_rk(new TextDecoder().decode(data), asm_file_options(file));
    } catch (e) {
      console.error(`\u043E\u0448\u0438\u0431\u043A\u0430: ${asm_error_text(file, e)}`);
      process.exit(1);
    }
    data = assembled.rk;
    name = name.replace(/\.asm$/i, "") + ".rk";
    console.log(`\u0441\u043E\u0431\u0440\u0430\u043D: ${file} -> ${name} (${hex16(assembled.start)}-${hex16(assembled.end)})`);
    if (assembled.entry !== assembled.start) {
      console.log(`\u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435: \u043A\u043E\u0434 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0441 ${hex16(assembled.entry)}, ` + `\u043D\u043E \u044D\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0443 \u0441 \u043D\u0430\u0438\u043C\u0435\u043D\u044C\u0448\u0435\u0433\u043E \u0430\u0434\u0440\u0435\u0441\u0430 ${hex16(assembled.start)}`);
    }
  }
  const binary = Buffer.from(data).toString("base64");
  const response = await fetch(`${UPLOAD_SERVER}/load`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ binary, name })
  });
  if (!response.ok) {
    console.error(`\u043E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438: HTTP ${response.status}`);
    process.exit(1);
  }
  const { id } = await response.json();
  const fileUrl = `${UPLOAD_SERVER}/file/${encodeURIComponent(name)}?${id}`;
  const machine = computer ? `machine=${computer.id}&` : "";
  const url = `https://rk86.ru/index.html?${machine}run=${encodeURIComponent(fileUrl)}`;
  console.log(url);
  const opener = process.platform === "darwin" ? "open" : process.platform === "win32" ? "start" : "xdg-open";
  const openerArgs = process.platform === "win32" ? ["", url] : [url];
  spawn(opener, openerArgs, {
    detached: true,
    stdio: "ignore",
    shell: process.platform === "win32"
  }).unref();
}
async function main() {
  const args = process.argv.slice(2);
  if (flag(args, "-v") || flag(args, "--version")) {
    console.log(`rk86 ${package_default.version}`);
    process.exit(0);
  }
  if (flag(args, "-h") || flag(args, "--help")) {
    printHelp();
    process.exit(0);
  }
  const chosenComputer = takeComputer(args);
  if (flag(args, "--online")) {
    await runOnline(args[0], chosenComputer);
    process.exit(0);
  }
  const loadOnly = flag(args, "-p");
  const goAddr = arg(args, "-g", undefined, /^0x[0-9a-fA-F]+$/i, (v) => parseInt(v, 16));
  if (loadOnly && goAddr !== undefined) {
    console.error("\u043E\u0448\u0438\u0431\u043A\u0430: -p \u0438 -g \u043D\u0435\u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u044B");
    process.exit(1);
  }
  const exitOnHalt = flag(args, "--exit-halt");
  const exitAddrValue = arg(args, "--exit-address", "0xFFFE", /^0x[0-9a-fA-F]+$/i, (v) => parseInt(v, 16));
  const exitAddr = exitAddrValue !== undefined;
  const monitorFile_ = arg(args, "-m");
  const headless = flag(args, "--headless");
  const turbo = flag(args, "--turbo");
  const timeoutSec = arg(args, "--timeout", undefined, /^\d+(\.\d+)?$/, parseFloat);
  const memoryFile = arg(args, "--memory");
  const addrRe = /^(0x)?[0-9a-fA-F]+$/i;
  const parseAddr = (v) => parseInt(v.toLowerCase().startsWith("0x") ? v.slice(2) : v, 16) & 65535;
  const memoryFrom = arg(args, "--memory-from", undefined, addrRe, parseAddr) ?? 0;
  const memoryTo = arg(args, "--memory-to", undefined, addrRe, parseAddr) ?? 65535;
  const screenFile = arg(args, "--screen");
  const snapshotFile = arg(args, "--snapshot");
  const goViaMonitor = arg(args, "-G", undefined, addrRe, parseAddr);
  const colorIdx = arg(args, "--color", "0", /^[0-3]$/, (v) => parseInt(v, 10));
  const chosenColor = colorIdx === undefined ? undefined : COLOR_MODES[colorIdx];
  const tapeWanted = args.includes("--tape");
  const tapeFile = arg(args, "--tape");
  if (tapeWanted && tapeFile === undefined) {
    console.error("\u043E\u0448\u0438\u0431\u043A\u0430: --tape \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0438\u043C\u044F \u0444\u0430\u0439\u043B\u0430");
    process.exit(1);
  }
  let inputSeq = arg(args, "--input");
  if (goViaMonitor !== undefined) {
    const hex = goViaMonitor.toString(16).toUpperCase();
    const keys = [...hex].map((c) => c >= "0" && c <= "9" ? `Digit${c}` : `Key${c}`);
    const gSeq = ["KeyG", ...keys, "Enter"].join(",");
    inputSeq = inputSeq ? `${inputSeq},${gSeq}` : gSeq;
  }
  const debugOptions = {
    breaks: arg(args, "--break"),
    watches: arg(args, "--watch"),
    trace: arg(args, "--trace"),
    traceFrom: arg(args, "--trace-from"),
    traceLimit: arg(args, "--trace-limit", undefined, /^\d+$/, (v) => parseInt(v, 10))
  };
  const programFile = args[0];
  const computer = chosenComputer ?? computerOfFile(programFile ?? "") ?? RK86;
  const keyboard = new Keyboard;
  const io = new IO;
  const machineBuilder = {
    font: rk86_font_image(),
    keyboard,
    io,
    log: (...args) => console.log(...args)
  };
  const machine = machineBuilder;
  machine.ui = new TerminalUI;
  machine.memory = new Memory(machine);
  io.input = (port) => machine.memory.read(port | port << 8);
  io.output = (port, w8) => machine.memory.write(port | port << 8, w8);
  machine.cpu = new I8080(machine);
  machine.screen = new Screen(machine);
  machine.screen.color_mode = chosenColor ?? COLOR_MODES[0];
  const tape = new Tape(machine);
  machine.tape = tape;
  const savedTapes = [];
  tape.report = () => {};
  tape.save_file = (bytes) => {
    const name = saveTape(bytes);
    savedTapes.push(name);
    if (headless)
      console.log(`\u043B\u0435\u043D\u0442\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430: ${name}`);
  };
  if (tapeFile !== undefined) {
    const content = await fetchFile(tapeFile);
    const problem = tape_file_problem(content);
    if (problem) {
      console.error(`\u043E\u0448\u0438\u0431\u043A\u0430: ${tapeFile}: ${problem}`);
      process.exit(1);
    }
    tape.insert(content);
  }
  machine.runner = new Runner(machine);
  machine.memory.update_ruslat = machine.ui.update_ruslat;
  follow_computer_font(machine);
  if (computer === RK86) {
    const monitorContent = monitorFile_ ? await fetchFile(monitorFile_) : decodeMon32();
    const monitorFile = parse_rk86_binary(monitorFile_ || "mon32.bin", monitorContent);
    machine.memory.load_file(monitorFile);
  } else {
    install_computer(machine, computer, monitorFile_ ? await fetchFile(monitorFile_) : undefined);
  }
  let entryPoint;
  let loadInfo = "";
  let fromSnapshot = false;
  if (programFile) {
    const ext = file_ext(programFile).toLowerCase();
    if (ext === "asm") {
      const source = await readFile(programFile, "utf-8");
      const asmOptions = asm_file_options(programFile);
      debugOptions.asmSource = { name: programFile, text: source, options: asmOptions };
      let sections;
      try {
        sections = asm(source, asmOptions);
      } catch (e) {
        console.error(`\u043E\u0448\u0438\u0431\u043A\u0430: ${asm_error_text(programFile, e)}`);
        process.exit(1);
      }
      if (sections.length === 0) {
        console.error("\u043E\u0448\u0438\u0431\u043A\u0430: \u0430\u0441\u0441\u0435\u043C\u0431\u043B\u0435\u0440 \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B \u0441\u0435\u043A\u0446\u0438\u0439");
        process.exit(1);
      }
      const lines = [];
      for (const section of sections) {
        const data = section.data;
        for (let i = 0;i < data.length; i++) {
          machine.memory.write_raw(section.start + i, data[i]);
        }
        const name = section.name ? ` [${section.name}]` : "";
        lines.push(`${hex16(section.start)}-${hex16(section.end)}${name} (${data.length} \u0431\u0430\u0439\u0442)`);
      }
      entryPoint = goAddr ?? sections[0].start;
      loadInfo = `\u0441\u043E\u0431\u0440\u0430\u043D: ${programFile}
` + lines.join(`
`) + `
\u0437\u0430\u043F\u0443\u0441\u043A: G${hex16(entryPoint)}`;
    } else {
      const content = await fetchFile(programFile);
      const { ok, json } = parse(content);
      if (ok) {
        rk86_snapshot_restore(json, machine);
        fromSnapshot = true;
        entryPoint = parseInt(json.cpu.pc);
        loadInfo = `\u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D: ${programFile} (PC=${hex16(entryPoint)})`;
      } else {
        const file = parse_rk86_binary(programFile, content);
        machine.memory.load_file(file);
        entryPoint = file.entry;
        loadInfo = `\u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D: ${programFile}` + ` (${hex16(file.start)}-${hex16(file.end)}, G${hex16(file.entry)})`;
      }
    }
    if (goAddr !== undefined)
      entryPoint = goAddr;
  }
  if (chosenColor)
    machine.screen.color_mode = chosenColor;
  if (!headless) {
    process.stdout.write("\x1B[?25l");
    process.stdout.write("\x1B[2J");
    setupKeyboard(keyboard, () => tape.flush_if_idle(0));
  } else {
    process.on("SIGINT", () => doExit(null));
  }
  const renderer = headless ? new HeadlessRenderer : Object.assign(new TerminalRenderer, { loadInfo });
  machine.screen.start(renderer);
  let exiting = false;
  const doExit = async (message) => {
    if (exiting)
      return;
    exiting = true;
    tape.flush_if_idle(0);
    if (screenFile)
      await writeFile(screenFile, dumpScreen(machine));
    if (memoryFile)
      await writeFile(memoryFile, new Uint8Array(machine.memory.buf.slice(memoryFrom, memoryTo + 1)));
    if (snapshotFile)
      await writeFile(snapshotFile, rk86_snapshot(machine, package_default.version));
    if (!headless)
      process.stdout.write("\x1B[?25h");
    if (message !== null && !headless) {
      console.log();
      console.log(message);
    }
    if (!headless)
      for (const name of savedTapes)
        console.log(`\u043B\u0435\u043D\u0442\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430: ${name}`);
    process.exit(0);
  };
  const onTerminate = exitOnHalt || exitAddr ? () => {
    if (!headless)
      renderer.update();
    setTimeout(() => doExit(`\u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u0430 \u0440\u0430\u0431\u043E\u0442\u0443 \u043D\u0430 ${hex16(machine.cpu.pc)}`), headless ? 0 : 1000);
  } : undefined;
  const armDelayMs = 500;
  const autorun = entryPoint !== undefined && !loadOnly && (!fromSnapshot || goAddr !== undefined);
  const goByKeys = autorun && computer !== RK86 && !fromSnapshot;
  if (autorun && !goByKeys) {
    setTimeout(() => {
      machine.cpu.jump(entryPoint);
    }, armDelayMs);
  }
  const tickEvents = [];
  if (inputSeq || goByKeys) {
    const keys = (inputSeq ?? "").split(",").map((s) => s.trim()).filter((s) => s.length > 0);
    if (goByKeys)
      keys.unshift(...monitor_go_sequence(entryPoint).map((action) => action.keys));
    const TICKS_PER_MS = machine.runner.FREQ / 1000;
    const settleMs = armDelayMs + 1000;
    const keyDownMs = 50;
    const keyGapMs = 50;
    let t = settleMs * TICKS_PER_MS;
    for (const token of keys) {
      if (token.startsWith("*")) {
        const delayMs = parseInt(token.slice(1), 10);
        if (!Number.isFinite(delayMs) || delayMs < 0) {
          console.error(`\u043D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u0432 --input: ${token}`);
          process.exit(1);
        }
        t += delayMs * TICKS_PER_MS;
        continue;
      }
      const code = token;
      tickEvents.push({ at_ticks: t, action: () => keyboard.onkeydown(code) });
      t += keyDownMs * TICKS_PER_MS;
      tickEvents.push({ at_ticks: t, action: () => keyboard.onkeyup(code) });
      t += keyGapMs * TICKS_PER_MS;
    }
  }
  if (terminalDebugWanted(debugOptions)) {
    try {
      setupTerminalDebug(machine, debugOptions, (report) => {
        if (headless) {
          console.log(report);
          doExit(null);
        } else {
          renderer.update();
          doExit(report);
        }
      });
    } catch (e) {
      if (!headless)
        process.stdout.write("\x1B[?25h");
      console.error(`\u043E\u0448\u0438\u0431\u043A\u0430: ${e.message}`);
      process.exit(1);
    }
  }
  machine.runner.execute({
    terminate_address: exitAddr ? exitAddrValue : undefined,
    exit_on_halt: exitOnHalt,
    on_terminate: onTerminate,
    turbo,
    on_batch_complete: () => {
      const now = machine.runner.total_ticks;
      tape.flush_if_idle(machine.runner.FREQ);
      while (tickEvents.length > 0 && tickEvents[0].at_ticks <= now) {
        tickEvents.shift().action();
      }
    }
  });
  if (timeoutSec !== undefined) {
    setTimeout(() => doExit(`\u0432\u044B\u0445\u043E\u0434 \u043F\u043E \u0442\u0430\u0439\u043C\u0430\u0443\u0442\u0443 ${timeoutSec}\u0441`), timeoutSec * 1000);
  }
}
function dumpScreen(machine) {
  const { memory, screen } = machine;
  const char = screen_char(machine);
  const lines = [];
  let addr = screen.video_memory_base;
  let frameStopped = false;
  for (let y = 0;y < screen.height; y++) {
    let line = "";
    let rowStopped = frameStopped;
    for (let x = 0;x < screen.width; x++) {
      const raw = memory.read_raw(addr++);
      if (rowStopped || raw >= 192) {
        line += ".";
        if (raw >= 240) {
          rowStopped = true;
          if (vg75_ends_screen(raw))
            frameStopped = true;
        }
        continue;
      }
      if (raw >= 128) {
        line += ".";
        continue;
      }
      const byte = raw & 127;
      if (byte === 0 || byte === 9 || byte === 10 || byte === 13) {
        line += ".";
      } else {
        line += char(byte);
      }
    }
    lines.push(line);
  }
  return lines.join(`\r
`) + `\r
`;
}
main();
