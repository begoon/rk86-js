// asm8.ts
var {readFileSync, writeFileSync, mkdirSync} = (() => ({}));

// node:path
function assertPath(path) {
  if (typeof path !== "string")
    throw TypeError("Path must be a string. Received " + JSON.stringify(path));
}
function normalizeStringPosix(path, allowAboveRoot) {
  var res = "", lastSegmentLength = 0, lastSlash = -1, dots = 0, code;
  for (var i = 0;i <= path.length; ++i) {
    if (i < path.length)
      code = path.charCodeAt(i);
    else if (code === 47)
      break;
    else
      code = 47;
    if (code === 47) {
      if (lastSlash === i - 1 || dots === 1)
        ;
      else if (lastSlash !== i - 1 && dots === 2) {
        if (res.length < 2 || lastSegmentLength !== 2 || res.charCodeAt(res.length - 1) !== 46 || res.charCodeAt(res.length - 2) !== 46) {
          if (res.length > 2) {
            var lastSlashIndex = res.lastIndexOf("/");
            if (lastSlashIndex !== res.length - 1) {
              if (lastSlashIndex === -1)
                res = "", lastSegmentLength = 0;
              else
                res = res.slice(0, lastSlashIndex), lastSegmentLength = res.length - 1 - res.lastIndexOf("/");
              lastSlash = i, dots = 0;
              continue;
            }
          } else if (res.length === 2 || res.length === 1) {
            res = "", lastSegmentLength = 0, lastSlash = i, dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          if (res.length > 0)
            res += "/..";
          else
            res = "..";
          lastSegmentLength = 2;
        }
      } else {
        if (res.length > 0)
          res += "/" + path.slice(lastSlash + 1, i);
        else
          res = path.slice(lastSlash + 1, i);
        lastSegmentLength = i - lastSlash - 1;
      }
      lastSlash = i, dots = 0;
    } else if (code === 46 && dots !== -1)
      ++dots;
    else
      dots = -1;
  }
  return res;
}
function _format(sep, pathObject) {
  var dir = pathObject.dir || pathObject.root, base = pathObject.base || (pathObject.name || "") + (pathObject.ext || "");
  if (!dir)
    return base;
  if (dir === pathObject.root)
    return dir + base;
  return dir + sep + base;
}
function resolve() {
  var resolvedPath = "", resolvedAbsolute = false, cwd;
  for (var i = arguments.length - 1;i >= -1 && !resolvedAbsolute; i--) {
    var path;
    if (i >= 0)
      path = arguments[i];
    else {
      if (cwd === undefined)
        cwd = process.cwd();
      path = cwd;
    }
    if (assertPath(path), path.length === 0)
      continue;
    resolvedPath = path + "/" + resolvedPath, resolvedAbsolute = path.charCodeAt(0) === 47;
  }
  if (resolvedPath = normalizeStringPosix(resolvedPath, !resolvedAbsolute), resolvedAbsolute)
    if (resolvedPath.length > 0)
      return "/" + resolvedPath;
    else
      return "/";
  else if (resolvedPath.length > 0)
    return resolvedPath;
  else
    return ".";
}
function normalize(path) {
  if (assertPath(path), path.length === 0)
    return ".";
  var isAbsolute = path.charCodeAt(0) === 47, trailingSeparator = path.charCodeAt(path.length - 1) === 47;
  if (path = normalizeStringPosix(path, !isAbsolute), path.length === 0 && !isAbsolute)
    path = ".";
  if (path.length > 0 && trailingSeparator)
    path += "/";
  if (isAbsolute)
    return "/" + path;
  return path;
}
function isAbsolute(path) {
  return assertPath(path), path.length > 0 && path.charCodeAt(0) === 47;
}
function join() {
  if (arguments.length === 0)
    return ".";
  var joined;
  for (var i = 0;i < arguments.length; ++i) {
    var arg = arguments[i];
    if (assertPath(arg), arg.length > 0)
      if (joined === undefined)
        joined = arg;
      else
        joined += "/" + arg;
  }
  if (joined === undefined)
    return ".";
  return normalize(joined);
}
function relative(from, to) {
  if (assertPath(from), assertPath(to), from === to)
    return "";
  if (from = resolve(from), to = resolve(to), from === to)
    return "";
  var fromStart = 1;
  for (;fromStart < from.length; ++fromStart)
    if (from.charCodeAt(fromStart) !== 47)
      break;
  var fromEnd = from.length, fromLen = fromEnd - fromStart, toStart = 1;
  for (;toStart < to.length; ++toStart)
    if (to.charCodeAt(toStart) !== 47)
      break;
  var toEnd = to.length, toLen = toEnd - toStart, length = fromLen < toLen ? fromLen : toLen, lastCommonSep = -1, i = 0;
  for (;i <= length; ++i) {
    if (i === length) {
      if (toLen > length) {
        if (to.charCodeAt(toStart + i) === 47)
          return to.slice(toStart + i + 1);
        else if (i === 0)
          return to.slice(toStart + i);
      } else if (fromLen > length) {
        if (from.charCodeAt(fromStart + i) === 47)
          lastCommonSep = i;
        else if (i === 0)
          lastCommonSep = 0;
      }
      break;
    }
    var fromCode = from.charCodeAt(fromStart + i), toCode = to.charCodeAt(toStart + i);
    if (fromCode !== toCode)
      break;
    else if (fromCode === 47)
      lastCommonSep = i;
  }
  var out = "";
  for (i = fromStart + lastCommonSep + 1;i <= fromEnd; ++i)
    if (i === fromEnd || from.charCodeAt(i) === 47)
      if (out.length === 0)
        out += "..";
      else
        out += "/..";
  if (out.length > 0)
    return out + to.slice(toStart + lastCommonSep);
  else {
    if (toStart += lastCommonSep, to.charCodeAt(toStart) === 47)
      ++toStart;
    return to.slice(toStart);
  }
}
function _makeLong(path) {
  return path;
}
function dirname(path) {
  if (assertPath(path), path.length === 0)
    return ".";
  var code = path.charCodeAt(0), hasRoot = code === 47, end = -1, matchedSlash = true;
  for (var i = path.length - 1;i >= 1; --i)
    if (code = path.charCodeAt(i), code === 47) {
      if (!matchedSlash) {
        end = i;
        break;
      }
    } else
      matchedSlash = false;
  if (end === -1)
    return hasRoot ? "/" : ".";
  if (hasRoot && end === 1)
    return "//";
  return path.slice(0, end);
}
function basename(path, ext) {
  if (ext !== undefined && typeof ext !== "string")
    throw TypeError('"ext" argument must be a string');
  assertPath(path);
  var start = 0, end = -1, matchedSlash = true, i;
  if (ext !== undefined && ext.length > 0 && ext.length <= path.length) {
    if (ext.length === path.length && ext === path)
      return "";
    var extIdx = ext.length - 1, firstNonSlashEnd = -1;
    for (i = path.length - 1;i >= 0; --i) {
      var code = path.charCodeAt(i);
      if (code === 47) {
        if (!matchedSlash) {
          start = i + 1;
          break;
        }
      } else {
        if (firstNonSlashEnd === -1)
          matchedSlash = false, firstNonSlashEnd = i + 1;
        if (extIdx >= 0)
          if (code === ext.charCodeAt(extIdx)) {
            if (--extIdx === -1)
              end = i;
          } else
            extIdx = -1, end = firstNonSlashEnd;
      }
    }
    if (start === end)
      end = firstNonSlashEnd;
    else if (end === -1)
      end = path.length;
    return path.slice(start, end);
  } else {
    for (i = path.length - 1;i >= 0; --i)
      if (path.charCodeAt(i) === 47) {
        if (!matchedSlash) {
          start = i + 1;
          break;
        }
      } else if (end === -1)
        matchedSlash = false, end = i + 1;
    if (end === -1)
      return "";
    return path.slice(start, end);
  }
}
function extname(path) {
  assertPath(path);
  var startDot = -1, startPart = 0, end = -1, matchedSlash = true, preDotState = 0;
  for (var i = path.length - 1;i >= 0; --i) {
    var code = path.charCodeAt(i);
    if (code === 47) {
      if (!matchedSlash) {
        startPart = i + 1;
        break;
      }
      continue;
    }
    if (end === -1)
      matchedSlash = false, end = i + 1;
    if (code === 46) {
      if (startDot === -1)
        startDot = i;
      else if (preDotState !== 1)
        preDotState = 1;
    } else if (startDot !== -1)
      preDotState = -1;
  }
  if (startDot === -1 || end === -1 || preDotState === 0 || preDotState === 1 && startDot === end - 1 && startDot === startPart + 1)
    return "";
  return path.slice(startDot, end);
}
function format(pathObject) {
  if (pathObject === null || typeof pathObject !== "object")
    throw TypeError('The "pathObject" argument must be of type Object. Received type ' + typeof pathObject);
  return _format("/", pathObject);
}
function parse(path) {
  assertPath(path);
  var ret = { root: "", dir: "", base: "", ext: "", name: "" };
  if (path.length === 0)
    return ret;
  var code = path.charCodeAt(0), isAbsolute = code === 47, start;
  if (isAbsolute)
    ret.root = "/", start = 1;
  else
    start = 0;
  var startDot = -1, startPart = 0, end = -1, matchedSlash = true, i = path.length - 1, preDotState = 0;
  for (;i >= start; --i) {
    if (code = path.charCodeAt(i), code === 47) {
      if (!matchedSlash) {
        startPart = i + 1;
        break;
      }
      continue;
    }
    if (end === -1)
      matchedSlash = false, end = i + 1;
    if (code === 46) {
      if (startDot === -1)
        startDot = i;
      else if (preDotState !== 1)
        preDotState = 1;
    } else if (startDot !== -1)
      preDotState = -1;
  }
  if (startDot === -1 || end === -1 || preDotState === 0 || preDotState === 1 && startDot === end - 1 && startDot === startPart + 1) {
    if (end !== -1)
      if (startPart === 0 && isAbsolute)
        ret.base = ret.name = path.slice(1, end);
      else
        ret.base = ret.name = path.slice(startPart, end);
  } else {
    if (startPart === 0 && isAbsolute)
      ret.name = path.slice(1, startDot), ret.base = path.slice(1, end);
    else
      ret.name = path.slice(startPart, startDot), ret.base = path.slice(startPart, end);
    ret.ext = path.slice(startDot, end);
  }
  if (startPart > 0)
    ret.dir = path.slice(0, startPart - 1);
  else if (isAbsolute)
    ret.dir = "/";
  return ret;
}
var sep = "/";
var delimiter = ":";
var posix = ((p) => (p.posix = p, p))({ resolve, normalize, isAbsolute, join, relative, _makeLong, dirname, basename, extname, format, parse, sep, delimiter, win32: null, posix: null });

// asm8.ts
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
var DATA_DIRECTIVES = new Set(["DB", "DW", "DS"]);
if (false) {}

// docs/build-info.ts
var BUILD_TIME = "2026-12-28 19:09:49";

// docs/inline-panel.ts
var arrowSteps = new Map([
  ["ArrowLeft", { x: -16, y: 0 }],
  ["ArrowRight", { x: 16, y: 0 }],
  ["ArrowUp", { x: 0, y: -16 }],
  ["ArrowDown", { x: 0, y: 16 }]
]);
function makePanelDraggable(panel, handle) {
  const viewport = window.visualViewport;
  const header = handle.parentElement ?? handle;
  let position;
  let drag;
  function windowBounds() {
    const left = viewport?.offsetLeft ?? 0;
    const top = viewport?.offsetTop ?? 0;
    const width = viewport?.width ?? document.documentElement.clientWidth;
    const height = viewport?.height ?? document.documentElement.clientHeight;
    return { left, top, width, height, right: left + width, bottom: top + height };
  }
  function moveTo(x, y) {
    const visible = windowBounds();
    panel.classList.add("is-floating");
    panel.style.maxWidth = `${visible.width}px`;
    panel.style.maxHeight = `${visible.height}px`;
    const bounds = panel.getBoundingClientRect();
    position = {
      x: Math.max(visible.left, Math.min(x, visible.right - bounds.width)),
      y: Math.max(visible.top, Math.min(y, visible.bottom - bounds.height))
    };
    panel.style.left = `${position.x}px`;
    panel.style.top = `${position.y}px`;
  }
  function keepInViewport() {
    if (panel.hidden)
      return;
    if (position) {
      moveTo(position.x, position.y);
      return;
    }
    const visible = windowBounds();
    const dock = panel.getBoundingClientRect();
    if (dock.left < visible.left || dock.right > visible.right || dock.top < visible.top || dock.bottom > visible.bottom || panel.clientHeight < header.offsetHeight) {
      moveTo(dock.left, dock.top);
    }
  }
  handle.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0 || drag)
      return;
    const { left, top } = panel.getBoundingClientRect();
    drag = {
      id: event.pointerId,
      offset: { x: event.clientX - left, y: event.clientY - top }
    };
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener("pointermove", (event) => {
    if (drag?.id === event.pointerId) {
      moveTo(event.clientX - drag.offset.x, event.clientY - drag.offset.y);
    }
  });
  handle.addEventListener("lostpointercapture", (event) => {
    if (drag?.id === event.pointerId)
      drag = undefined;
  });
  handle.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && position) {
      event.preventDefault();
      event.stopPropagation();
      if (drag)
        handle.releasePointerCapture(drag.id);
      drag = undefined;
      position = undefined;
      panel.classList.remove("is-floating");
      for (const property of ["left", "top", "max-width", "max-height"]) {
        panel.style.removeProperty(property);
      }
      keepInViewport();
      return;
    }
    const step = arrowSteps.get(event.key);
    if (!step)
      return;
    event.preventDefault();
    const { left, top } = panel.getBoundingClientRect();
    moveTo(left + step.x, top + step.y);
  });
  window.addEventListener("resize", keepInViewport);
  viewport?.addEventListener("resize", keepInViewport);
  viewport?.addEventListener("scroll", keepInViewport);
  new ResizeObserver(keepInViewport).observe(panel);
}

// docs/projects.ts
var LEGACY_TABS_KEY = "asm8-playground:tabs";
var LEGACY_ACTIVE_KEY = "asm8-playground:active";
var LEGACY_MAIN_KEY = "asm8-playground:main";
var PROJECTS_KEY = "asm8-playground:projects";
var CURRENT_PROJECT_KEY = "asm8-playground:current-project";
var PROJECT_KEY_PREFIX = "asm8-playground:project:";
var NO_PROJECT_NAME = "Without project";
var PROJECT_FILE_FORMAT = "asm8-project";
var PROJECT_FILE_VERSION = 1;
var MAX_NAME_LENGTH = 100;
var projectKey = (id) => PROJECT_KEY_PREFIX + id;
function numOrUndef(v) {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : undefined;
}
function parseTabs(raw, defaultFilename) {
  if (!Array.isArray(raw) || raw.length === 0)
    return null;
  return raw.map((t) => ({
    filename: String(t?.filename ?? defaultFilename),
    source: String(t?.source ?? ""),
    selectionStart: numOrUndef(t?.selectionStart),
    selectionEnd: numOrUndef(t?.selectionEnd),
    scrollTop: numOrUndef(t?.scrollTop),
    scrollLeft: numOrUndef(t?.scrollLeft)
  }));
}
function parseIndex(v, length) {
  if (v === null || v === undefined || v === "")
    return null;
  const n = Number(v);
  return Number.isInteger(n) && n >= 0 && n < length ? n : null;
}
function readJson(storage, key) {
  try {
    const raw = storage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}
function loadLegacyWorkspace(storage, defaultFilename) {
  const tabs = parseTabs(readJson(storage, LEGACY_TABS_KEY), defaultFilename);
  if (!tabs)
    return null;
  let a = 0;
  let savedMain = null;
  try {
    a = Number(storage.getItem(LEGACY_ACTIVE_KEY) ?? 0) | 0;
    savedMain = storage.getItem(LEGACY_MAIN_KEY);
  } catch {}
  return {
    tabs,
    active: a < 0 || a >= tabs.length ? 0 : a,
    main: parseIndex(savedMain, tabs.length)
  };
}
function saveLegacyWorkspace(storage, ws) {
  storage.setItem(LEGACY_TABS_KEY, JSON.stringify(ws.tabs));
  storage.setItem(LEGACY_ACTIVE_KEY, String(ws.active));
  storage.setItem(LEGACY_MAIN_KEY, ws.main === null ? "" : String(ws.main));
}
function listProjects(storage) {
  const raw = readJson(storage, PROJECTS_KEY);
  if (!Array.isArray(raw))
    return [];
  const seen = new Set;
  const out = [];
  for (const p of raw) {
    if (!p || typeof p.id !== "string" || !p.id || seen.has(p.id))
      continue;
    if (typeof p.name !== "string" || !p.name.trim())
      continue;
    seen.add(p.id);
    out.push({
      id: p.id,
      name: p.name,
      created: typeof p.created === "number" ? p.created : 0
    });
  }
  return out;
}
function sortProjects(list) {
  return [...list].sort((a, b) => a.name.localeCompare(b.name, undefined, {
    numeric: true,
    sensitivity: "base"
  }));
}
function writeProjects(storage, list) {
  storage.setItem(PROJECTS_KEY, JSON.stringify(list));
}
function loadProjectWorkspace(storage, id, defaultFilename) {
  const raw = readJson(storage, projectKey(id));
  if (!raw || typeof raw !== "object")
    return null;
  const tabs = parseTabs(raw.tabs, defaultFilename);
  if (!tabs)
    return null;
  return {
    tabs,
    active: parseIndex(raw.active, tabs.length) ?? 0,
    main: parseIndex(raw.main, tabs.length)
  };
}
function currentProjectId(storage) {
  let id = null;
  try {
    id = storage.getItem(CURRENT_PROJECT_KEY);
  } catch {}
  if (!id)
    return null;
  return listProjects(storage).some((p) => p.id === id) ? id : null;
}
function setCurrentProjectId(storage, id) {
  storage.setItem(CURRENT_PROJECT_KEY, id ?? "");
}
function saveWorkspace(storage, id, ws) {
  if (id === null) {
    saveLegacyWorkspace(storage, ws);
    return;
  }
  storage.setItem(projectKey(id), JSON.stringify({ tabs: ws.tabs, active: ws.active, main: ws.main }));
}
function newProjectId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function validateProjectName(list, name, exceptId = null) {
  const n = name.trim();
  if (!n)
    return "The project name cannot be empty.";
  if (n.length > MAX_NAME_LENGTH)
    return `The project name is longer than ${MAX_NAME_LENGTH} characters.`;
  const lower = n.toLocaleLowerCase();
  if (lower === NO_PROJECT_NAME.toLocaleLowerCase())
    return `"${NO_PROJECT_NAME}" is reserved.`;
  if (list.some((p) => p.id !== exceptId && p.name.toLocaleLowerCase() === lower))
    return `A project named "${n}" already exists.`;
  return null;
}
function nextProjectName(list) {
  let n = 1;
  while (validateProjectName(list, `Project ${n}`) !== null)
    n++;
  return `Project ${n}`;
}
function uniqueProjectName(list, name) {
  const base = name.trim().slice(0, MAX_NAME_LENGTH - 8);
  if (!base || base.toLocaleLowerCase() === NO_PROJECT_NAME.toLocaleLowerCase())
    return nextProjectName(list);
  if (validateProjectName(list, base) === null)
    return base;
  let n = 2;
  while (validateProjectName(list, `${base} (${n})`) !== null)
    n++;
  return `${base} (${n})`;
}
function createProject(storage, name, ws) {
  const list = listProjects(storage);
  const err = validateProjectName(list, name);
  if (err)
    throw new Error(err);
  const meta = {
    id: newProjectId(),
    name: name.trim(),
    created: Date.now()
  };
  saveWorkspace(storage, meta.id, ws);
  try {
    writeProjects(storage, [...list, meta]);
  } catch (e) {
    try {
      storage.removeItem(projectKey(meta.id));
    } catch {}
    throw e;
  }
  return meta;
}
function renameProject(storage, id, name) {
  const list = listProjects(storage);
  const err = validateProjectName(list, name, id);
  if (err)
    throw new Error(err);
  writeProjects(storage, list.map((p) => p.id === id ? { ...p, name: name.trim() } : p));
}
function deleteProject(storage, id) {
  writeProjects(storage, listProjects(storage).filter((p) => p.id !== id));
  storage.removeItem(projectKey(id));
  try {
    if (storage.getItem(CURRENT_PROJECT_KEY) === id)
      storage.setItem(CURRENT_PROJECT_KEY, "");
  } catch {}
}
function exportProject(name, ws) {
  return {
    format: PROJECT_FILE_FORMAT,
    version: PROJECT_FILE_VERSION,
    name,
    main: ws.main === null ? null : ws.tabs[ws.main].filename,
    active: ws.tabs[ws.active].filename,
    files: ws.tabs.map((t) => ({ filename: t.filename, source: t.source }))
  };
}
function parseProjectFile(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("The file is not valid JSON.");
  }
  if (!data || typeof data !== "object" || data.format !== PROJECT_FILE_FORMAT)
    throw new Error("The file is not an asm8 project.");
  if (typeof data.version !== "number" || data.version > PROJECT_FILE_VERSION)
    throw new Error(`Unsupported project file version: ${String(data.version)}.`);
  if (!Array.isArray(data.files) || data.files.length === 0)
    throw new Error("The project has no files.");
  const names = new Set;
  const tabs = data.files.map((f, i) => {
    if (!f || typeof f.filename !== "string" || !f.filename.trim())
      throw new Error(`File #${i + 1} has no name.`);
    if (typeof f.source !== "string")
      throw new Error(`File "${f.filename}" has no source text.`);
    const filename = f.filename.trim();
    if (names.has(filename))
      throw new Error(`The file "${filename}" appears twice.`);
    names.add(filename);
    return { filename, source: f.source };
  });
  const indexOf = (v) => {
    if (typeof v !== "string")
      return null;
    const i = tabs.findIndex((t) => t.filename === v.trim());
    return i === -1 ? null : i;
  };
  return {
    name: typeof data.name === "string" ? data.name.trim() : "",
    workspace: {
      tabs,
      active: indexOf(data.active) ?? 0,
      main: indexOf(data.main)
    }
  };
}

// docs/share.ts
var RUN_LINK_BASE = "https://rk86.ru/";
var MAX_RUN_LINK_LENGTH = 8000;
function base64url(bytes) {
  let s = "";
  for (let i = 0;i < bytes.length; i++)
    s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function runLink(rk, filename, base = RUN_LINK_BASE) {
  return `${base}?run=data:;name=${encodeURIComponent(filename)};base64,${base64url(rk)}`;
}
function bbcodeSources(files) {
  const block = (f) => `[code]${f.source.replace(/\s+$/, "")}[/code]`;
  if (files.length === 1)
    return block(files[0]);
  return files.map((f) => `[b]${f.filename}[/b]
${block(f)}`).join(`

`);
}
function bbcodePost(link, linkText, code) {
  return link ? `[url=${link}]${linkText}[/url]

${code}` : code;
}

// docs/tab-includes.ts
function tabIncludeOptions(tabs, file) {
  return {
    file,
    readInclude(name) {
      const matches = tabs.filter((tab) => tab.filename === name);
      if (matches.length === 0)
        throw new Error(`no open tab named "${name}"`);
      if (matches.length > 1)
        throw new Error(`multiple tabs named "${name}"`);
      return { source: matches[0].source, resolvedFile: matches[0].filename };
    }
  };
}
function includeClosure(tabs, entry) {
  const out = [];
  const seen = new Set;
  const visit = (name) => {
    if (seen.has(name))
      return;
    const matches = tabs.filter((tab) => tab.filename === name);
    if (matches.length !== 1)
      return;
    seen.add(name);
    const tab = matches[0];
    out.push(tab);
    for (const line of tab.source.split(`
`)) {
      const m = line.match(/^\s*\.?include\s+(?:"([^"]*)"|'([^']*)'|([^\s"';]+)\s*(?:;|$))/i);
      if (m)
        visit(m[1] ?? m[2] ?? m[3]);
    }
  };
  visit(entry);
  return out;
}

// docs/playground.ts
var fetchExample = (f) => fetch(`examples/${f}`).then((r) => r.text());
var EXAMPLES = (window.asm8Examples ?? []).map((e) => {
  const ex = {
    name: e.name,
    filename: e.filename,
    source: fetchExample(e.filename)
  };
  ex.source.then((s) => {
    ex.resolvedSource = s;
    renderTabs();
  }, () => {});
  return ex;
});
function tabMatchesExample(t) {
  const ex = EXAMPLES.find((e) => e.filename === t.filename);
  return !!ex && ex.resolvedSource === t.source;
}
var STORAGE_KEY = "asm8-playground:source";
var FILENAME_KEY = "asm8-playground:filename";
var THEME_KEY = "asm8-playground:theme";
var EMULATOR_DESTINATION_KEY = "asm8-playground:emulator-destination";
var DEFAULT_FILENAME = "program.asm";
var DOWNLOAD_FORMATS = [
  { format: "asm", label: "Source (.asm)" },
  { format: "rk", label: "Tape .rk" },
  { format: "rkr", label: "Tape .rkr" },
  { format: "rks", label: "Tape .rks" },
  { format: "pki", label: "Tape .pki" },
  { format: "gam", label: "Tape .gam" },
  { format: "bin", label: "Raw binary (.bin)" }
];
var tabs = [];
var active = 0;
var main = null;
var currentProject = null;
function applyTheme(t) {
  const light = t === "light";
  document.documentElement.classList.toggle("theme-light", light);
  const label = light ? "Switch to dark theme" : "Switch to light theme";
  themeBtn.setAttribute("aria-label", label);
  themeBtn.title = label;
}
function currentTheme() {
  return document.documentElement.classList.contains("theme-light") ? "light" : "dark";
}
function saveTheme(t) {
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {}
}
var source = document.getElementById("source");
var gutter = document.getElementById("gutter");
var highlight = document.getElementById("highlight");
var hlText = document.getElementById("hl-text");
var errorEl = document.getElementById("error");
var select = document.getElementById("example");
var modal = document.getElementById("modal");
var modalContent = document.getElementById("modal-content");
var confirmModal = document.getElementById("confirm-modal");
var confirmMessage = document.getElementById("confirm-message");
var confirmOk = document.getElementById("confirm-ok");
var confirmCancel = document.getElementById("confirm-cancel");
var loadEmuBtn = document.getElementById("load-emu");
var uploadBtn = document.getElementById("upload-asm");
var fileInput = document.getElementById("file-input");
var downloadBtn = document.getElementById("download-btn");
var downloadMenu = document.getElementById("download-menu");
var bbcodeButton = document.getElementById("bbcode-btn");
var bbcodeModal = document.getElementById("bbcode-modal");
var bbcodeLinkTextInput = document.getElementById("bbcode-link-text");
var bbcodeLinkInput = document.getElementById("bbcode-link");
var bbcodeLinkStatus = document.getElementById("bbcode-link-status");
var bbcodeText = document.getElementById("bbcode-text");
var bbcodeCopyButton = document.getElementById("bbcode-copy");
var bbcodeCloseButton = document.getElementById("bbcode-close");
var bbcodeCopied = document.getElementById("bbcode-copied");
var runBinBtn = document.getElementById("run-bin");
var resetBtn = document.getElementById("reset");
var themeBtn = document.getElementById("theme");
var filenameInput = document.getElementById("filename");
var mainSelect = document.getElementById("main-file");
var tabsEl = document.getElementById("tabs");
var projectButton = document.getElementById("project-button");
var projectNameElement = document.getElementById("project-name");
var projectMenu = document.getElementById("project-menu");
var projectDownloadButton = document.getElementById("project-download");
var projectInput = document.getElementById("project-input");
var storageErrorElement = document.getElementById("storage-error");
var promptModal = document.getElementById("prompt-modal");
var promptForm = document.getElementById("prompt-form");
var promptMessage = document.getElementById("prompt-message");
var promptInput = document.getElementById("prompt-input");
var promptErrorElement = document.getElementById("prompt-error");
var promptCancel = document.getElementById("prompt-cancel");
function asmName() {
  return filenameInput.value.trim() || DEFAULT_FILENAME;
}
function captureView() {
  const t = tabs[active];
  if (!t)
    return;
  t.source = source.value;
  t.selectionStart = source.selectionStart;
  t.selectionEnd = source.selectionEnd;
  t.scrollTop = source.scrollTop;
  t.scrollLeft = source.scrollLeft;
}
function showTab(t) {
  source.value = t.source;
  filenameInput.value = t.filename;
  lastGoodName = t.filename;
  const len = source.value.length;
  const start = Math.min(t.selectionStart ?? 0, len);
  const end = Math.min(t.selectionEnd ?? start, len);
  source.setSelectionRange(start, end);
  source.focus({ preventScroll: true });
  source.scrollTop = t.scrollTop ?? 0;
  source.scrollLeft = t.scrollLeft ?? 0;
}
function outputName(format) {
  const n = main === null ? asmName() : tabs[main].filename;
  const base = n.replace(/\.[^.]*$/, "") || n;
  return `${base}.${format}`;
}
function rk86CheckSum(v) {
  let sum = 0;
  let j = 0;
  while (j < v.length - 1) {
    const c = v[j];
    sum = sum + c + (c << 8) & 65535;
    j += 1;
  }
  const sum_h = sum & 65280;
  const sum_l = sum & 255;
  sum = sum_h | sum_l + v[j] & 255;
  return sum;
}
function buildOutputFile(sections, format) {
  if (sections.length === 0)
    return new Uint8Array(0);
  const start = sections.reduce((m, s) => Math.min(m, s.start), Infinity);
  const end = sections.reduce((m, s) => Math.max(m, s.end), 0);
  const size = end - start + 1;
  const payload = new Uint8Array(size);
  for (const s of sections)
    payload.set(s.data, s.start - start);
  if (format === "bin")
    return payload;
  const checksum = rk86CheckSum(payload);
  if (format === "rks") {
    const out = new Uint8Array(4 + size + 2);
    const view = new DataView(out.buffer);
    view.setUint16(0, start, true);
    view.setUint16(2, end, true);
    out.set(payload, 4);
    view.setUint16(4 + size, checksum, true);
    return out;
  }
  const hasSync = format === "pki" || format === "gam";
  const headerLen = hasSync ? 5 : 4;
  const out = new Uint8Array(headerLen + size + 3);
  let o = 0;
  if (hasSync)
    out[o++] = 230;
  out[o++] = start >> 8 & 255;
  out[o++] = start & 255;
  out[o++] = end >> 8 & 255;
  out[o++] = end & 255;
  out.set(payload, o);
  o += size;
  out[o++] = 230;
  out[o++] = checksum >> 8 & 255;
  out[o++] = checksum & 255;
  return out;
}
var LINE_HEIGHT = 20;
var PAD_TOP = 8;
for (const ex of EXAMPLES) {
  const opt = document.createElement("option");
  opt.value = ex.name;
  opt.textContent = ex.name;
  select.appendChild(opt);
}
select.addEventListener("change", async () => {
  const ex = EXAMPLES.find((e) => e.name === select.value);
  select.value = "";
  if (!ex)
    return;
  const exSource = await ex.source;
  captureView();
  const uniqueName = uniqueFilename(ex.filename, null);
  tabs.push({ filename: uniqueName, source: exSource });
  active = tabs.length - 1;
  showTab(tabs[active]);
  saveTabs();
  renderTabs();
  onChange();
});
function uniqueFilename(base, exclude = active) {
  if (!tabs.some((t, i) => i !== exclude && t.filename === base))
    return base;
  const m = base.match(/^(.*?)(\.[^.]*)?$/);
  const stem = m ? m[1] : base;
  const ext = m && m[2] ? m[2] : "";
  let n = 2;
  while (tabs.some((t, i) => i !== exclude && t.filename === `${stem}-${n}${ext}`))
    n++;
  return `${stem}-${n}${ext}`;
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function hex22(n) {
  return n.toString(16).toUpperCase().padStart(2, "0");
}
function hex42(n) {
  return n.toString(16).toUpperCase().padStart(4, "0");
}
function formatDump(display, baseAddr, bytes, perRow) {
  const lines = [];
  const trimmed = display.replace(/^\s+/, "");
  if (trimmed)
    lines.push(trimmed);
  if (lines.length)
    lines.push("");
  for (let i = 0;i < bytes.length; i += perRow) {
    const chunk = bytes.slice(i, i + perRow);
    lines.push(`${hex42(baseAddr + i)}: ${chunk.map(hex22).join(" ")}`);
  }
  return lines.join(`
`);
}
function fmtGutterGroup(rs) {
  if (!rs || rs.length === 0)
    return "";
  const first = rs[0];
  if (!first.prefix)
    return "";
  if (first.prefix.startsWith("=")) {
    return `<span class="equ">${esc(first.prefix)}</span>`;
  }
  const m = first.prefix.match(/^([0-9A-F]{4}):/);
  if (!m)
    return esc(first.prefix);
  const addr = m[1];
  const allBytes = rs.flatMap((r) => r.bytes);
  if (allBytes.length === 0) {
    return `<span class="addr">${addr}:</span>`;
  }
  const head = allBytes.slice(0, 4).map(hex22).join(" ");
  if (allBytes.length <= 4) {
    return `<span class="addr">${addr}:</span> <span class="bytes">${head}</span>`;
  }
  const baseAddr = first.addr ?? parseInt(addr, 16);
  const dump = formatDump(first.display, baseAddr, allBytes, 8);
  return `<span class="addr">${addr}:</span> <span class="bytes">${head}</span>` + `<span class="more" data-dump="${esc(dump)}">…</span>`;
}
function openModal(text) {
  modalContent.textContent = text;
  modal.hidden = false;
}
function closeModal() {
  modal.hidden = true;
}
var confirmResolver = null;
function askConfirm(message) {
  confirmMessage.textContent = message;
  confirmModal.hidden = false;
  confirmOk.focus();
  return new Promise((resolve) => {
    confirmResolver = resolve;
  });
}
function closeConfirm(result) {
  confirmModal.hidden = true;
  const r = confirmResolver;
  confirmResolver = null;
  if (r)
    r(result);
}
confirmOk.addEventListener("click", () => closeConfirm(true));
confirmCancel.addEventListener("click", () => closeConfirm(false));
confirmModal.addEventListener("click", (e) => {
  if (e.target === confirmModal)
    closeConfirm(false);
});
gutter.addEventListener("click", (e) => {
  const t = e.target;
  if (!t.classList.contains("more"))
    return;
  const dump = t.getAttribute("data-dump");
  if (dump !== null)
    openModal(dump);
});
modal.addEventListener("click", (e) => {
  if (e.target === modal)
    closeModal();
});
var promptResolver = null;
var promptValidate = () => null;
function askPrompt(message, value, validate) {
  promptMessage.textContent = message;
  promptInput.value = value;
  promptErrorElement.textContent = "";
  promptValidate = validate;
  promptModal.hidden = false;
  promptInput.focus();
  promptInput.select();
  return new Promise((resolve) => {
    promptResolver = resolve;
  });
}
function closePrompt(value) {
  promptModal.hidden = true;
  const r = promptResolver;
  promptResolver = null;
  if (r)
    r(value);
}
promptForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const err = promptValidate(promptInput.value);
  if (err) {
    promptErrorElement.textContent = err;
    return;
  }
  closePrompt(promptInput.value.trim());
});
promptInput.addEventListener("input", () => {
  promptErrorElement.textContent = "";
});
promptCancel.addEventListener("click", () => closePrompt(null));
promptModal.addEventListener("click", (e) => {
  if (e.target === promptModal)
    closePrompt(null);
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!modal.hidden)
      closeModal();
    else if (!promptModal.hidden)
      closePrompt(null);
    else if (!confirmModal.hidden)
      closeConfirm(false);
  }
  if (e.key === "Enter" && !confirmModal.hidden) {
    e.preventDefault();
    closeConfirm(true);
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "e") {
    if (runBinBtn.disabled)
      return;
    e.preventDefault();
    runBinBtn.click();
  }
});
function renderGutter(info, totalLines) {
  const groups = new Map;
  for (const r of info) {
    const arr = groups.get(r.orig);
    if (arr)
      arr.push(r);
    else
      groups.set(r.orig, [r]);
  }
  const width = String(Math.max(totalLines, 1)).length;
  const out = [];
  for (let i = 1;i <= totalLines; i++) {
    const num = String(i).padStart(width, " ");
    const body = fmtGutterGroup(groups.get(i));
    out.push(`<span class="lineno">${num}</span>` + (body ? body : ""));
  }
  gutter.innerHTML = out.join(`
`);
}
function renderHighlight(errLine) {
  highlight.innerHTML = "";
  if (errLine === null)
    return;
  const div = document.createElement("div");
  div.className = "err-line";
  div.style.position = "absolute";
  div.style.left = "0";
  div.style.right = "0";
  div.style.top = `${PAD_TOP + (errLine - 1) * LINE_HEIGHT}px`;
  div.style.height = `${LINE_HEIGHT}px`;
  highlight.appendChild(div);
}
var MNEMONICS = new Set([
  "mov",
  "mvi",
  "lxi",
  "lda",
  "sta",
  "lhld",
  "shld",
  "ldax",
  "stax",
  "xchg",
  "push",
  "pop",
  "xthl",
  "sphl",
  "add",
  "adc",
  "sub",
  "sbb",
  "ana",
  "ora",
  "xra",
  "cmp",
  "adi",
  "aci",
  "sui",
  "sbi",
  "ani",
  "ori",
  "xri",
  "cpi",
  "inr",
  "dcr",
  "inx",
  "dcx",
  "dad",
  "daa",
  "rlc",
  "rrc",
  "ral",
  "rar",
  "cma",
  "cmc",
  "stc",
  "jmp",
  "jnz",
  "jz",
  "jnc",
  "jc",
  "jpo",
  "jpe",
  "jp",
  "jm",
  "pchl",
  "call",
  "cnz",
  "cz",
  "cnc",
  "cc",
  "cpo",
  "cpe",
  "cp",
  "cm",
  "ret",
  "rnz",
  "rz",
  "rnc",
  "rc",
  "rpo",
  "rpe",
  "rp",
  "rm",
  "rst",
  "ei",
  "di",
  "nop",
  "hlt",
  "in",
  "out"
]);
var REGISTERS = new Set([
  "a",
  "b",
  "c",
  "d",
  "e",
  "h",
  "l",
  "m",
  "sp",
  "psw"
]);
var DIRECTIVES2 = new Set([
  "org",
  "equ",
  "db",
  "dw",
  "ds",
  "align",
  "end",
  "section",
  "include",
  "if",
  "else",
  "endif",
  "proc",
  "endp",
  "return",
  "low",
  "high"
]);
function highlightLine(line) {
  let out = "";
  let i = 0;
  let firstTok = true;
  const n = line.length;
  while (i < n) {
    const c = line[i];
    if (c === " " || c === "\t") {
      let j = i;
      while (j < n && (line[j] === " " || line[j] === "\t"))
        j++;
      out += esc(line.slice(i, j));
      i = j;
      continue;
    }
    if (c === ";") {
      out += `<span class="tok-comment">${esc(line.slice(i))}</span>`;
      return out;
    }
    if (c === "'" || c === '"') {
      let j = i + 1;
      while (j < n) {
        if (line[j] === "\\" && j + 1 < n) {
          j += 2;
          continue;
        }
        if (line[j] === c) {
          j++;
          break;
        }
        j++;
      }
      out += `<span class="tok-string">${esc(line.slice(i, j))}</span>`;
      i = j;
      firstTok = false;
      continue;
    }
    if ((c === "$" || c === ".") && !/[A-Za-z0-9_]/.test(line[i + 1] ?? "")) {
      out += `<span class="tok-number">${c}</span>`;
      i++;
      firstTok = false;
      continue;
    }
    if (c >= "0" && c <= "9") {
      const nm = /^(?:0[xX][0-9a-fA-F]+|[0-9][0-9a-fA-F]*[hH]|[01]+[bB]|[0-9]+)/.exec(line.slice(i));
      if (nm) {
        out += `<span class="tok-number">${esc(nm[0])}</span>`;
        i += nm[0].length;
        firstTok = false;
        continue;
      }
    }
    const hash = firstTok && /^#\s*(?:define|undef|ifdef|ifndef|else|endif)\b/i.exec(line.slice(i));
    if (hash) {
      out += `<span class="tok-directive">${esc(hash[0])}</span>`;
      i += hash[0].length;
      firstTok = false;
      continue;
    }
    const idm = /^[@.]?[A-Za-z_][A-Za-z0-9_]*/.exec(line.slice(i));
    if (idm) {
      const word = idm[0];
      const after = i + word.length;
      const lower = word.toLowerCase();
      const stripped = lower.replace(/^[.@]/, "");
      if (line[after] === ":") {
        out += `<span class="tok-label">${esc(word + ":")}</span>`;
        i = after + 1;
        firstTok = false;
        continue;
      }
      let cls;
      if (word.startsWith(".") && DIRECTIVES2.has(stripped))
        cls = "tok-directive";
      else if (MNEMONICS.has(lower))
        cls = "tok-mnemonic";
      else if (firstTok && DIRECTIVES2.has(stripped))
        cls = "tok-directive";
      else if (DIRECTIVES2.has(stripped))
        cls = "tok-directive";
      else if (REGISTERS.has(lower))
        cls = "tok-register";
      else if (word.startsWith("@") || word.startsWith("."))
        cls = "tok-label";
      else if (firstTok)
        cls = "tok-label";
      else
        cls = "tok-ident";
      out += `<span class="${cls}">${esc(word)}</span>`;
      i += word.length;
      firstTok = false;
      continue;
    }
    const pm = /^[<>=!&|^~+\-*/%(),:\[\]\\]/.exec(line.slice(i));
    if (pm) {
      out += `<span class="tok-punct">${esc(pm[0])}</span>`;
      i += pm[0].length;
      firstTok = false;
      continue;
    }
    out += esc(c);
    i++;
    firstTok = false;
  }
  return out;
}
function renderHighlightText(src) {
  const lines = src.split(`
`);
  hlText.innerHTML = lines.map(highlightLine).join(`
`);
}
var errLine = null;
var lastSections = null;
function compile() {
  captureView();
  const src = source.value;
  const file = asmName();
  const liveTabs = tabs.map((tab, i) => i === active ? { filename: file, source: src } : tab);
  const entry = liveTabs[main ?? active];
  const opts = tabIncludeOptions(liveTabs, entry.filename);
  const totalLines = src.length === 0 ? 1 : src.split(`
`).length;
  renderHighlightText(src);
  try {
    const info = lineInfo(entry.source, opts);
    lastSections = asm(entry.source, opts);
    renderGutter(info.filter((row) => row.file === file), totalLines);
    errLine = null;
    renderHighlight(null);
    errorEl.classList.remove("visible");
    errorEl.textContent = "";
    runBinBtn.disabled = lastSections.length === 0;
    loadEmuBtn.disabled = lastSections.length === 0;
  } catch (e) {
    lastSections = null;
    runBinBtn.disabled = true;
    loadEmuBtn.disabled = true;
    if (e instanceof AsmError) {
      errLine = (e.file ?? entry.filename) === file ? e.line : null;
      errorEl.classList.add("visible");
      errorEl.textContent = `${e.file ?? entry.filename}:${e.line}: ${e.message}`;
    } else {
      errLine = null;
      errorEl.classList.add("visible");
      errorEl.textContent = e.message;
    }
    renderGutter([], totalLines);
    renderHighlight(errLine);
  }
}
function workspace() {
  return { tabs, active, main };
}
function showStorageError(message) {
  storageErrorElement.textContent = message ?? "";
  storageErrorElement.classList.toggle("visible", message !== null);
}
function saveTabs() {
  try {
    saveWorkspace(localStorage, currentProject, workspace());
    showStorageError(null);
  } catch (e) {
    showStorageError(`Could not save your files in the browser: ${e.message}. ` + "Recent changes may be lost on reload; save the project to a file.");
  }
}
function save() {
  captureView();
  saveTabs();
}
mainSelect.addEventListener("change", () => {
  main = mainSelect.value === "" ? null : Number(mainSelect.value);
  save();
  compile();
});
function renderTabs() {
  mainSelect.replaceChildren(new Option("active tab", ""));
  tabs.forEach((tab, i) => {
    mainSelect.add(new Option(tab.filename || "(untitled)", String(i)));
  });
  mainSelect.value = main === null ? "" : String(main);
  tabsEl.innerHTML = "";
  tabs.forEach((t, i) => {
    const el = document.createElement("div");
    const live = i === active ? source.value : t.source;
    const matches = tabMatchesExample({ filename: t.filename, source: live });
    el.className = "tab" + (i === active ? " active" : "") + (matches ? " example" : " modified");
    el.title = t.filename;
    const name = document.createElement("span");
    name.textContent = t.filename || "(untitled)";
    el.appendChild(name);
    const close = document.createElement("button");
    close.type = "button";
    close.className = "close";
    close.textContent = "×";
    close.title = "close tab";
    close.addEventListener("click", (e) => {
      e.stopPropagation();
      closeTab(i);
    });
    el.appendChild(close);
    el.addEventListener("click", () => switchTab(i));
    tabsEl.appendChild(el);
  });
  const add = document.createElement("button");
  add.type = "button";
  add.className = "tab-add";
  add.textContent = "+";
  add.title = "new tab";
  add.addEventListener("click", () => newTab());
  tabsEl.appendChild(add);
}
function nextUntitled() {
  let n = 1;
  while (tabs.some((t) => t.filename === `untitled-${n}.asm`))
    n++;
  return `untitled-${n}.asm`;
}
function switchTab(i) {
  if (i === active || i < 0 || i >= tabs.length)
    return;
  captureView();
  active = i;
  showTab(tabs[active]);
  saveTabs();
  renderTabs();
  compile();
  syncScroll();
}
function newTab() {
  captureView();
  tabs.push({ filename: nextUntitled(), source: "" });
  active = tabs.length - 1;
  showTab(tabs[active]);
  saveTabs();
  renderTabs();
  compile();
  syncScroll();
}
async function closeTab(i) {
  const current = i === active ? source.value : tabs[i].source;
  const matchesExample = tabMatchesExample({
    filename: tabs[i].filename,
    source: current
  });
  if (current.trim().length > 0 && !matchesExample) {
    const ok = await askConfirm(`Close "${tabs[i].filename}"? Its content will be lost.`);
    if (!ok)
      return;
  }
  if (i !== active)
    captureView();
  if (main === i)
    main = null;
  else if (main !== null && main > i)
    main--;
  if (tabs.length === 1) {
    tabs[0] = { filename: DEFAULT_FILENAME, source: "" };
    active = 0;
  } else {
    tabs.splice(i, 1);
    if (active > i)
      active--;
    else if (active === i && active >= tabs.length)
      active = tabs.length - 1;
  }
  showTab(tabs[active]);
  saveTabs();
  renderTabs();
  compile();
  syncScroll();
}
var lastGoodName = "";
filenameInput.addEventListener("focus", () => {
  lastGoodName = filenameInput.value;
});
filenameInput.addEventListener("input", () => {
  tabs[active].filename = filenameInput.value;
  saveTabs();
  renderTabs();
  compile();
});
filenameInput.addEventListener("change", () => {
  const val = filenameInput.value.trim();
  const dup = tabs.findIndex((t, i) => i !== active && t.filename === val);
  if (!val || dup !== -1) {
    if (dup !== -1)
      alert(`A tab named "${val}" already exists.`);
    filenameInput.value = lastGoodName;
    tabs[active].filename = lastGoodName;
  } else {
    filenameInput.value = val;
    tabs[active].filename = val;
    lastGoodName = val;
  }
  saveTabs();
  renderTabs();
  compile();
});
function syncScroll() {
  const dx = -source.scrollLeft;
  const dy = -source.scrollTop;
  gutter.style.transform = `translateY(${dy}px)`;
  hlText.style.transform = `translate(${dx}px, ${dy}px)`;
  highlight.style.transform = `translateY(${dy}px)`;
}
function onChange() {
  save();
  compile();
  syncScroll();
  renderTabs();
}
source.addEventListener("input", onChange);
source.addEventListener("keydown", (e) => {
  if (e.key !== "Tab" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) {
    return;
  }
  e.preventDefault();
  if (!document.execCommand("insertText", false, "\t")) {
    source.setRangeText("\t", source.selectionStart, source.selectionEnd, "end");
    onChange();
  }
});
source.addEventListener("scroll", syncScroll);
window.addEventListener("resize", syncScroll);
function downloadBlob(data, name, type) {
  const blob = new Blob([data], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
function findOverlap(sections) {
  const sorted = [...sections].sort((a, b) => a.start - b.start);
  for (let i = 1;i < sorted.length; i++) {
    if (sorted[i].start <= sorted[i - 1].end)
      return [sorted[i - 1], sorted[i]];
  }
  return null;
}
function buildOutput(format) {
  if (!lastSections || lastSections.length === 0)
    return null;
  const overlap = findOverlap(lastSections);
  if (overlap) {
    const [a, b] = overlap;
    alert(`sections overlap: ${hex42(a.start)}-${hex42(a.end)} and ${hex42(b.start)}-${hex42(b.end)}`);
    return null;
  }
  return buildOutputFile(lastSections, format);
}
function toBase64(bytes) {
  let s = "";
  for (let i = 0;i < bytes.length; i++)
    s += String.fromCharCode(bytes[i]);
  return btoa(s);
}
function downloadSources() {
  captureView();
  const file = asmName();
  const liveTabs = tabs.map((tab, i) => i === active ? { filename: file, source: source.value } : tab);
  const entry = liveTabs[main ?? active];
  for (const tab of includeClosure(liveTabs, entry.filename)) {
    downloadBlob(tab.source, tab.filename, "text/plain");
  }
}
function hasAssembly() {
  return !!lastSections && lastSections.length > 0;
}
function downloadAs(fmt) {
  if (fmt === "asm") {
    downloadSources();
    return;
  }
  const data = buildOutput(fmt);
  if (!data)
    return;
  downloadBlob(data, outputName(fmt), "application/octet-stream");
}
function menuKeydown(e, menu, close) {
  const items = [
    ...menu.querySelectorAll(".menu-item")
  ].filter((b) => !b.disabled);
  const i = items.indexOf(document.activeElement);
  let next = null;
  if (e.key === "ArrowDown")
    next = (i + 1) % items.length;
  else if (e.key === "ArrowUp")
    next = (i - 1 + items.length) % items.length;
  else if (e.key === "Home")
    next = 0;
  else if (e.key === "End")
    next = items.length - 1;
  else if (e.key === "Escape" || e.key === "Tab") {
    if (e.key === "Escape")
      e.preventDefault();
    e.stopPropagation();
    close(e.key === "Escape");
    return;
  }
  if (next !== null) {
    e.preventDefault();
    items[next]?.focus();
  }
}
function openDownloadMenu() {
  downloadMenu.replaceChildren();
  const assembled = hasAssembly();
  for (const { format, label } of DOWNLOAD_FORMATS) {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "menuitem");
    b.className = "menu-item";
    b.textContent = label;
    b.disabled = format !== "asm" && !assembled;
    if (b.disabled)
      b.title = "Fix the assembly errors first";
    b.addEventListener("click", () => {
      closeDownloadMenu();
      downloadAs(format);
    });
    downloadMenu.appendChild(b);
  }
  downloadMenu.hidden = false;
  downloadBtn.setAttribute("aria-expanded", "true");
  downloadMenu.querySelector(".menu-item")?.focus();
}
function closeDownloadMenu(refocus = false) {
  if (downloadMenu.hidden)
    return;
  downloadMenu.hidden = true;
  downloadBtn.setAttribute("aria-expanded", "false");
  if (refocus)
    downloadBtn.focus();
}
downloadBtn.addEventListener("click", () => {
  if (downloadMenu.hidden)
    openDownloadMenu();
  else
    closeDownloadMenu();
});
downloadBtn.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" && downloadMenu.hidden) {
    e.preventDefault();
    openDownloadMenu();
  }
});
downloadMenu.addEventListener("keydown", (e) => menuKeydown(e, downloadMenu, closeDownloadMenu));
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  if (!downloadMenu.contains(t) && !downloadBtn.contains(t))
    closeDownloadMenu();
});
var shareLink = null;
var shareCode = "";
function renderSharePost() {
  bbcodeText.value = bbcodePost(shareLink, bbcodeLinkTextInput.value, shareCode);
  bbcodeCopied.textContent = "";
}
function openBbcode() {
  captureView();
  const file = asmName();
  const liveTabs = tabs.map((tab, i) => i === active ? { filename: file, source: source.value } : tab);
  const entry = liveTabs[main ?? active];
  const code = bbcodeSources(includeClosure(liveTabs, entry.filename));
  let link = null;
  let status;
  let error = true;
  const overlap = hasAssembly() ? findOverlap(lastSections) : null;
  if (!hasAssembly()) {
    status = "No run link: the source does not assemble.";
  } else if (overlap) {
    const [a, b] = overlap;
    status = `No run link: sections overlap (${hex42(a.start)}-${hex42(a.end)} and ${hex42(b.start)}-${hex42(b.end)}).`;
  } else {
    const candidate = runLink(buildOutputFile(lastSections, "rk"), outputName("rk"));
    if (candidate.length > MAX_RUN_LINK_LENGTH) {
      status = `No run link: the program is too big. The link would be ` + `${candidate.length} characters, and rk86.ru accepts at most ` + `${MAX_RUN_LINK_LENGTH}. Only the source is copied.`;
    } else {
      link = candidate;
      error = false;
      status = `${link.length} of ${MAX_RUN_LINK_LENGTH} characters.`;
    }
  }
  bbcodeLinkInput.value = link ?? "";
  bbcodeLinkInput.placeholder = link ? "" : "no run link";
  bbcodeLinkStatus.textContent = status;
  bbcodeLinkStatus.classList.toggle("error", error);
  shareLink = link;
  shareCode = code;
  bbcodeLinkTextInput.value = `Запустить ${entry.filename}`;
  bbcodeLinkTextInput.disabled = !link;
  renderSharePost();
  bbcodeText.scrollTop = 0;
  bbcodeModal.hidden = false;
  bbcodeCopyButton.focus();
}
function closeBbcode() {
  bbcodeModal.hidden = true;
  bbcodeButton.focus();
}
bbcodeButton.addEventListener("click", openBbcode);
bbcodeLinkTextInput.addEventListener("input", renderSharePost);
bbcodeCloseButton.addEventListener("click", closeBbcode);
bbcodeModal.addEventListener("click", (e) => {
  if (e.target === bbcodeModal)
    closeBbcode();
});
bbcodeModal.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    e.preventDefault();
    closeBbcode();
  }
});
bbcodeCopyButton.addEventListener("click", async () => {
  const post = bbcodeText.value;
  try {
    await navigator.clipboard.writeText(post);
    bbcodeCopied.textContent = bbcodeLinkInput.value ? "Copied the link and the source." : "Copied the source.";
  } catch {
    bbcodeCopied.textContent = "Copy failed: select the text and copy it.";
  }
});
var EMULATOR_URL_DEFAULT = "https://rk86.ru/";
var EMULATOR_URL = window.asm8EmulatorUrl ?? EMULATOR_URL_DEFAULT;
var inlineEmulator = window.asm8InlineEmulator;
var destination = document.getElementById("emulator-destination");
var inlinePanel = document.getElementById("inline-emulator");
var inlineMount = document.getElementById("inline-emulator-mount");
var inlineStatus = document.getElementById("inline-emulator-status");
var inlineControlsPanel = document.getElementById("inline-emulator-controls");
var inlinePause = document.getElementById("inline-emulator-pause");
var inlineRestart = document.getElementById("inline-emulator-restart");
var inlineReset = document.getElementById("inline-emulator-reset");
var inlineControls;
var inlineRequest = 0;
if (inlineEmulator) {
  makePanelDraggable(inlinePanel, document.getElementById("inline-emulator-handle"));
  destination.hidden = false;
  document.getElementById("emulator-destination-label").hidden = false;
  try {
    if (localStorage.getItem(EMULATOR_DESTINATION_KEY) === "inline") {
      destination.value = "inline";
    }
  } catch {}
  destination.addEventListener("change", () => {
    inlinePanel.hidden = destination.value !== "inline" || inlineRequest === 0;
    try {
      localStorage.setItem(EMULATOR_DESTINATION_KEY, destination.value);
    } catch {}
  });
  inlinePause.addEventListener("click", () => {
    if (!inlineControls)
      return;
    inlineControls.setPaused(!inlineControls.paused);
    updateInlineControls();
  });
  inlineRestart.addEventListener("click", () => {
    const controls = inlineControls;
    if (controls)
      runInlineOperation(() => controls.restartProgram());
  });
  inlineReset.addEventListener("click", () => {
    inlineControls?.reset();
    updateInlineControls();
  });
}
function updateInlineControls(busy = false) {
  inlineControlsPanel.hidden = !inlineControls;
  inlinePause.textContent = inlineControls?.paused ? "Start" : "Stop";
  const disabled = busy || !inlineControls;
  inlinePause.disabled = inlineRestart.disabled = inlineReset.disabled = disabled;
}
async function runInlineOperation(operation, status = "") {
  const request = ++inlineRequest;
  updateInlineControls(true);
  inlineStatus.textContent = status;
  try {
    const controls = await operation();
    if (request === inlineRequest) {
      if (controls)
        inlineControls = controls;
      inlineStatus.textContent = "";
    }
  } catch (error) {
    if (request === inlineRequest) {
      const message = error instanceof Error ? error.message : String(error);
      inlineStatus.textContent = `Inline emulator: ${message}`;
    }
  } finally {
    if (request === inlineRequest)
      updateInlineControls();
  }
}
var HANDOFF_PREFIX = "asm8-handoff:";
var HANDOFF_TTL_MS = 60 * 60 * 1000;
function sweepStaleHandoffs() {
  try {
    const now = Date.now();
    for (let i = localStorage.length - 1;i >= 0; i--) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(HANDOFF_PREFIX))
        continue;
      const raw = localStorage.getItem(key);
      if (!raw)
        continue;
      try {
        const { ts } = JSON.parse(raw);
        if (!ts || now - ts > HANDOFF_TTL_MS)
          localStorage.removeItem(key);
      } catch {
        localStorage.removeItem(key);
      }
    }
  } catch {}
}
function newHandoffId() {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === "function")
    return c.randomUUID();
  return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
}
function sendToEmulator(mode) {
  const rk = buildOutput("rk");
  if (!rk)
    return;
  const filename = outputName("rk");
  if (inlineEmulator && destination.value === "inline") {
    inlinePanel.hidden = false;
    runInlineOperation(() => inlineEmulator(inlineMount, { bytes: rk, filename, mode }), inlineMount.firstElementChild ? "" : "Starting emulator…");
    return;
  }
  const target = new URL(EMULATOR_URL, location.href);
  const dataUrl = `data:;name=${filename};base64,${toBase64(rk)}`;
  if (target.origin === location.origin) {
    sweepStaleHandoffs();
    const id = newHandoffId();
    try {
      localStorage.setItem(HANDOFF_PREFIX + id, JSON.stringify({ ts: Date.now(), url: dataUrl }));
    } catch (e) {
      alert(`localStorage unavailable, cannot hand off to emulator: ${e.message}`);
      return;
    }
    target.searchParams.set(mode === "run" ? "handoff" : "loadoff", id);
  } else {
    target.searchParams.set(mode, dataUrl);
  }
  window.open(target.toString(), "_blank", "noopener");
}
runBinBtn.addEventListener("click", () => sendToEmulator("run"));
loadEmuBtn.addEventListener("click", () => sendToEmulator("load"));
uploadBtn.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", async () => {
  const f = fileInput.files?.[0];
  if (!f)
    return;
  const text = await f.text();
  const uniqueName = uniqueFilename(f.name);
  captureView();
  tabs.push({ filename: uniqueName, source: text });
  active = tabs.length - 1;
  showTab(tabs[active]);
  fileInput.value = "";
  saveTabs();
  renderTabs();
  onChange();
});
resetBtn.addEventListener("click", async () => {
  const def = EXAMPLES.find((e) => e.name === "aloha");
  if (!def)
    return;
  const ok = await askConfirm(`Reset the current tab to the starter program (${def.filename})? This replaces its content.`);
  if (!ok)
    return;
  const defSource = await def.source;
  const uniqueName = uniqueFilename(def.filename);
  tabs[active] = { filename: uniqueName, source: defSource };
  showTab(tabs[active]);
  saveTabs();
  renderTabs();
  onChange();
});
var buildTimeEl = document.getElementById("build-time");
if (buildTimeEl && BUILD_TIME)
  buildTimeEl.textContent = BUILD_TIME;
themeBtn.addEventListener("click", () => {
  const next = currentTheme() === "light" ? "dark" : "light";
  applyTheme(next);
  saveTheme(next);
});
applyTheme(currentTheme());
async function loadTabsFromStorage() {
  currentProject = currentProjectId(localStorage);
  if (currentProject !== null) {
    const ws = loadProjectWorkspace(localStorage, currentProject, DEFAULT_FILENAME);
    if (ws) {
      ({ tabs, active, main } = ws);
      return;
    }
    currentProject = null;
  }
  const ws = loadLegacyWorkspace(localStorage, DEFAULT_FILENAME);
  if (ws) {
    ({ tabs, active, main } = ws);
    return;
  }
  let src = "";
  let name = "";
  try {
    src = localStorage.getItem(STORAGE_KEY) ?? "";
    name = localStorage.getItem(FILENAME_KEY) ?? "";
  } catch {}
  if (!src)
    src = await EXAMPLES[0]?.source ?? "";
  if (!name)
    name = EXAMPLES[0]?.filename ?? DEFAULT_FILENAME;
  tabs = [{ filename: name, source: src }];
  active = 0;
  saveTabs();
}
function currentProjectName() {
  if (currentProject === null)
    return NO_PROJECT_NAME;
  return listProjects(localStorage).find((p) => p.id === currentProject)?.name ?? NO_PROJECT_NAME;
}
function renderProjects() {
  const name = currentProjectName();
  projectNameElement.textContent = name;
  projectButton.title = `Project: ${name}. Click to switch or manage projects.`;
  const downloadLabel = currentProject === null ? "Download open files (.json)" : "Download project (.json)";
  projectDownloadButton.title = downloadLabel;
  projectDownloadButton.setAttribute("aria-label", downloadLabel);
  if (!projectMenu.hidden)
    renderProjectMenu();
}
function renderProjectMenu() {
  projectMenu.replaceChildren();
  const item = (label, action, opts = {}) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", opts.checked === undefined ? "menuitem" : "menuitemradio");
    if (opts.checked !== undefined)
      b.setAttribute("aria-checked", String(opts.checked));
    b.className = "menu-item" + (opts.checked ? " checked" : "");
    b.textContent = label;
    if (opts.icon) {
      const icon = opts.icon.cloneNode(true);
      icon.classList.add("menu-icon");
      b.prepend(icon);
    }
    b.disabled = !!opts.disabled;
    b.addEventListener("click", () => {
      closeProjectMenu();
      action();
    });
    projectMenu.appendChild(b);
  };
  const separator = () => {
    const d = document.createElement("div");
    d.className = "menu-separator";
    d.setAttribute("role", "separator");
    projectMenu.appendChild(d);
  };
  item(NO_PROJECT_NAME, () => switchProject(null), {
    checked: currentProject === null
  });
  for (const p of sortProjects(listProjects(localStorage))) {
    item(p.name, () => switchProject(p.id), {
      checked: p.id === currentProject
    });
  }
  separator();
  const inProject = currentProject !== null;
  item("New project…", () => newProject(false));
  item("New project from open files…", () => newProject(true));
  item("Rename project…", renameCurrentProject, { disabled: !inProject });
  item("Delete project…", deleteCurrentProject, { disabled: !inProject });
  separator();
  item(inProject ? "Download project…" : "Download open files…", exportCurrentProject, { icon: projectDownloadButton.querySelector("svg") ?? undefined });
  item("Open project file…", () => projectInput.click());
}
function menuItems() {
  return [
    ...projectMenu.querySelectorAll(".menu-item")
  ].filter((b) => !b.disabled);
}
function openProjectMenu() {
  renderProjectMenu();
  projectMenu.hidden = false;
  projectButton.setAttribute("aria-expanded", "true");
  const items = menuItems();
  (items.find((b) => b.classList.contains("checked")) ?? items[0])?.focus();
}
function closeProjectMenu(refocus = false) {
  if (projectMenu.hidden)
    return;
  projectMenu.hidden = true;
  projectButton.setAttribute("aria-expanded", "false");
  if (refocus)
    projectButton.focus();
}
function switchProject(id) {
  if (id !== currentProject)
    openProject(id);
}
projectButton.addEventListener("click", () => {
  if (projectMenu.hidden)
    openProjectMenu();
  else
    closeProjectMenu();
});
projectButton.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" && projectMenu.hidden) {
    e.preventDefault();
    openProjectMenu();
  }
});
projectMenu.addEventListener("keydown", (e) => menuKeydown(e, projectMenu, closeProjectMenu));
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  if (!projectMenu.contains(t) && !projectButton.contains(t))
    closeProjectMenu();
});
projectDownloadButton.addEventListener("click", () => exportCurrentProject());
function openProject(id, saveCurrent = true) {
  let ws;
  if (id === null) {
    ws = loadLegacyWorkspace(localStorage, DEFAULT_FILENAME) ?? {
      tabs: [{ filename: DEFAULT_FILENAME, source: "" }],
      active: 0,
      main: null
    };
  } else {
    ws = loadProjectWorkspace(localStorage, id, DEFAULT_FILENAME);
    if (!ws) {
      alert("This project's files could not be read.");
      renderProjects();
      return false;
    }
  }
  if (saveCurrent) {
    captureView();
    saveTabs();
  }
  currentProject = id;
  ({ tabs, active, main } = ws);
  try {
    setCurrentProjectId(localStorage, id);
  } catch {}
  showTab(tabs[active]);
  renderProjects();
  renderTabs();
  compile();
  syncScroll();
  return true;
}
function storeNewProject(name, ws) {
  let id;
  try {
    id = createProject(localStorage, name, ws).id;
  } catch (e) {
    alert(`Could not create the project: ${e.message}`);
    renderProjects();
    return;
  }
  openProject(id);
}
async function askProjectName(message, value, exceptId = null) {
  return askPrompt(message, value, (v) => validateProjectName(listProjects(localStorage), v, exceptId));
}
async function newProject(fromOpenFiles) {
  const name = await askProjectName(fromOpenFiles ? "Name of the new project (the open files are copied into it):" : "Name of the new project:", nextProjectName(listProjects(localStorage)));
  if (name === null)
    return;
  captureView();
  const ws = fromOpenFiles ? structuredClone(workspace()) : {
    tabs: [{ filename: DEFAULT_FILENAME, source: "" }],
    active: 0,
    main: null
  };
  storeNewProject(name, ws);
}
async function renameCurrentProject() {
  const id = currentProject;
  if (id === null)
    return;
  const name = await askProjectName("New name of the project:", currentProjectName(), id);
  if (name === null)
    return;
  try {
    renameProject(localStorage, id, name);
  } catch (e) {
    alert(`Could not rename the project: ${e.message}`);
  }
  renderProjects();
}
async function deleteCurrentProject() {
  const id = currentProject;
  if (id === null)
    return;
  const ok = await askConfirm(`Delete project "${currentProjectName()}" and all its files? ` + "This cannot be undone. Download it first if you may need it.");
  if (!ok)
    return;
  try {
    deleteProject(localStorage, id);
  } catch (e) {
    alert(`Could not delete the project: ${e.message}`);
    return;
  }
  openProject(null, false);
}
function exportCurrentProject() {
  captureView();
  saveTabs();
  const name = currentProjectName();
  const data = exportProject(name, workspace());
  const base = name.trim().replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_").replace(/\s+/g, " ") || "project";
  downloadBlob(JSON.stringify(data, null, 2) + `
`, `${base}.asm8.json`, "application/json");
}
projectInput.addEventListener("change", async () => {
  const f = projectInput.files?.[0];
  projectInput.value = "";
  if (!f)
    return;
  let parsed;
  try {
    parsed = parseProjectFile(await f.text());
  } catch (e) {
    alert(`Could not load "${f.name}": ${e.message}`);
    return;
  }
  const fallback = f.name.replace(/(\.asm8)?\.json$/i, "");
  const name = uniqueProjectName(listProjects(localStorage), parsed.name || fallback);
  storeNewProject(name, parsed.workspace);
});
window.addEventListener("pagehide", () => {
  captureView();
  saveTabs();
});
(async () => {
  await loadTabsFromStorage();
  showTab(tabs[active]);
  renderProjects();
  renderTabs();
  onChange();
})();
