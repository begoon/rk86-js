// src/frontend/lex.ts
class ParserError extends Error {
  fileName;
  line;
  column;
  constructor(message, fileName, line, column) {
    super(`${fileName}:${line}:${column}: ${message}`);
    this.fileName = fileName;
    this.line = line;
    this.column = column;
  }
}

class Lex {
  pp;
  buffer = [];
  cursor = 0;
  constructor(pp) {
    this.pp = pp;
  }
  get token() {
    return this.at(0);
  }
  get kind() {
    return this.at(0).kind;
  }
  get text() {
    return this.at(0).text;
  }
  get line() {
    return this.at(0).line;
  }
  get column() {
    return this.at(0).column;
  }
  get fileName() {
    return this.at(0).fileName;
  }
  at(offset) {
    while (this.buffer.length <= this.cursor + offset) {
      this.buffer.push(this.pp.next());
    }
    return this.buffer[this.cursor + offset];
  }
  advance() {
    this.cursor++;
  }
  atEnd() {
    return this.at(0).kind === "eof";
  }
  ifText(text) {
    if (this.at(0).text === text) {
      this.advance();
      return true;
    }
    return false;
  }
  needText(text) {
    if (!this.ifText(text))
      this.throwUnexpected(`expected '${text}'`);
  }
  ifKind(kind) {
    if (this.at(0).kind === kind) {
      this.advance();
      return true;
    }
    return false;
  }
  ifIdent() {
    if (this.at(0).kind !== "ident")
      return null;
    const t = this.at(0).text;
    this.advance();
    return t;
  }
  needIdent() {
    const id = this.ifIdent();
    if (id === null)
      this.throwUnexpected("expected identifier");
    return id;
  }
  ifInteger() {
    if (this.at(0).kind !== "integer")
      return null;
    const v = this.at(0).integer ?? 0n;
    this.advance();
    return v;
  }
  peekText(text, offset = 0) {
    return this.at(offset).text === text;
  }
  peekIdent(name, offset = 0) {
    const t = this.at(offset);
    return t.kind === "ident" && t.text === name;
  }
  throwHere(message) {
    throw new ParserError(message, this.at(0).fileName, this.at(0).line, this.at(0).column);
  }
  throwUnexpected(expected) {
    const t = this.at(0);
    this.throwHere(`${expected}, got '${t.text || t.kind}'`);
  }
}

// src/frontend/types.ts
var INT = { kind: "base", base: "int" };
var UINT = { kind: "base", base: "uint" };
var ULONG = { kind: "base", base: "ulong" };
var CHAR = { kind: "base", base: "char" };
var BASE_SIZES = {
  void: 0,
  bool: 1,
  char: 1,
  schar: 1,
  uchar: 1,
  short: 2,
  ushort: 2,
  int: 2,
  uint: 2,
  long: 4,
  ulong: 4,
  llong: 8,
  ullong: 8,
  float: 4,
  double: 8
};
var RANK = ["int", "uint", "long", "ulong", "llong", "ullong", "float", "double"];
var UNSIGNED = new Set(["bool", "uchar", "ushort", "uint", "ulong", "ullong"]);
function sizeOf(t) {
  switch (t.kind) {
    case "base":
      return BASE_SIZES[t.base];
    case "pointer":
      return 2;
    case "array":
      return sizeOf(t.of) * (t.length ?? 0);
    case "struct":
      return t.size;
    case "function":
      return 0;
  }
}
function isByteType(t) {
  return t.kind === "base" && BASE_SIZES[t.base] === 1;
}
function isBoolType(t) {
  return t.kind === "base" && t.base === "bool";
}
function isWideType(t) {
  return t.kind === "base" && (t.base === "long" || t.base === "ulong" || t.base === "llong" || t.base === "ullong");
}
function isUnsignedType(t) {
  return t.kind === "base" ? UNSIGNED.has(t.base) : true;
}
var TEXT = { kind: "pointer", to: CHAR };
var BUILTIN_FUNCTIONS = new Map([
  ["putchar", { kind: "function", ret: INT, params: [INT] }],
  ["puts", { kind: "function", ret: INT, params: [TEXT] }],
  ["printf", { kind: "function", ret: INT, params: [TEXT] }],
  ["sprintf", { kind: "function", ret: INT, params: [TEXT, TEXT] }]
]);
function builtinFunctionType(name) {
  return BUILTIN_FUNCTIONS.get(name) ?? null;
}
function decay(t) {
  if (t.kind === "array")
    return { kind: "pointer", to: t.of };
  if (t.kind === "function")
    return { kind: "pointer", to: t };
  return t;
}
function pointee(t) {
  const d = decay(t);
  return d.kind === "pointer" ? d.to : null;
}
function promote(t) {
  if (t.kind !== "base")
    return t;
  if (t.base === "ushort")
    return UINT;
  return RANK.includes(t.base) ? t : INT;
}
function commonType(a, b) {
  const x = promote(decay(a));
  const y = promote(decay(b));
  if (x.kind !== "base")
    return x;
  if (y.kind !== "base")
    return y;
  return RANK.indexOf(x.base) >= RANK.indexOf(y.base) ? x : y;
}
function operandType(op, lhs, rhs) {
  if (op === "shl" || op === "shr")
    return promote(exprType(lhs));
  const common = commonType(exprType(lhs), exprType(rhs));
  if (!isWideType(common))
    return common;
  const areUnsigned = (bits) => isUnsignedValue(lhs, bits) && isUnsignedValue(rhs, bits);
  if (isCompare(op) && areUnsigned(16))
    return UINT;
  return (isCompare(op) || op === "div" || op === "mod") && areUnsigned(32) ? ULONG : common;
}
function isUnsignedValue(n, bits) {
  const value = foldConst(n);
  if (value !== null)
    return value === BigInt.asUintN(bits, value);
  const type = exprType(n);
  return isUnsignedType(type) && sizeOf(type) * 8 <= bits;
}
function isCompare(op) {
  return op === "eq" || op === "ne" || op === "lt" || op === "le" || op === "gt" || op === "ge";
}
function keepsLowBits(op, rhs, bits) {
  if (op === "shl") {
    const count = foldConst(rhs);
    return count !== null && count >= 0n && count < bits;
  }
  return op === "add" || op === "sub" || op === "mul" || op === "and" || op === "or" || op === "xor";
}
function findField(struct, name) {
  return struct.fields?.find((f) => f.name === name) ?? null;
}
function memberStruct(n) {
  const object = exprType(n.object);
  const t = n.arrow ? pointee(object) : object;
  return t?.kind === "struct" ? t : null;
}
function calledFunctionType(target) {
  const t = exprType(target);
  const f = t.kind === "pointer" ? t.to : t;
  return f.kind === "function" ? f : null;
}
function exprType(n) {
  switch (n.kind) {
    case "const":
      return n.type;
    case "var":
      return n.resolved?.type ?? INT;
    case "cast":
      return n.type;
    case "assign":
    case "compound":
      return exprType(n.target);
    case "call":
      return calledFunctionType(n.target)?.ret ?? INT;
    case "ternary":
      return commonType(exprType(n.then), exprType(n.else));
    case "member": {
      const struct = memberStruct(n);
      return (struct && findField(struct, n.field)?.type) ?? INT;
    }
    case "unary": {
      const t = exprType(n.arg);
      switch (n.op) {
        case "deref":
          return t.kind === "function" ? t : pointee(t) ?? INT;
        case "addr":
          return { kind: "pointer", to: t };
        case "not":
          return INT;
        case "neg":
        case "bnot":
          return promote(t);
        default:
          return t;
      }
    }
    case "binary": {
      const l = exprType(n.lhs);
      const r = exprType(n.rhs);
      switch (n.op) {
        case "eq":
        case "ne":
        case "lt":
        case "le":
        case "gt":
        case "ge":
        case "logand":
        case "logor":
          return INT;
        case "comma":
          return r;
        case "shl":
        case "shr":
          return promote(l);
        case "sub":
          if (pointee(l) && pointee(r))
            return INT;
          return commonType(l, r);
        default:
          return commonType(l, r);
      }
    }
    default:
      return INT;
  }
}
function wrapToType(v, t) {
  if (isBoolType(t))
    return bool(v !== 0n);
  const bits = sizeOf(t) * 8;
  if (bits === 0 || t.kind !== "base" && t.kind !== "pointer")
    return v;
  return isUnsignedType(t) ? BigInt.asUintN(bits, v) : BigInt.asIntN(bits, v);
}
var bool = (b) => b ? 1n : 0n;
function foldConst(n) {
  switch (n.kind) {
    case "const":
      return typeof n.value === "bigint" ? n.value : null;
    case "cast": {
      const v = foldConst(n.arg);
      return v === null ? null : wrapToType(v, n.type);
    }
    case "unary": {
      const v = foldConst(n.arg);
      if (v === null)
        return null;
      switch (n.op) {
        case "neg":
          return wrapToType(-v, exprType(n));
        case "bnot":
          return wrapToType(~v, exprType(n));
        case "not":
          return bool(v === 0n);
        default:
          return null;
      }
    }
    case "ternary": {
      const cond = foldConst(n.cond);
      if (cond === null)
        return null;
      const v = foldConst(cond !== 0n ? n.then : n.else);
      return v === null ? null : wrapToType(v, exprType(n));
    }
    case "binary":
      return foldBinary(n);
    default:
      return null;
  }
}
function foldBinary(n) {
  let l = foldConst(n.lhs);
  let r = foldConst(n.rhs);
  if (l === null || r === null)
    return null;
  const type = exprType(n);
  if (n.op === "shl" || n.op === "shr") {
    if (r < 0n || r >= 64n)
      return null;
    return wrapToType(n.op === "shl" ? l << r : wrapToType(l, type) >> r, type);
  }
  if (n.op === "logand")
    return bool(l !== 0n && r !== 0n);
  if (n.op === "logor")
    return bool(l !== 0n || r !== 0n);
  const operandType = commonType(exprType(n.lhs), exprType(n.rhs));
  l = wrapToType(l, operandType);
  r = wrapToType(r, operandType);
  switch (n.op) {
    case "add":
      return pointerArithmetic(n) ? null : wrapToType(l + r, type);
    case "sub":
      return pointerArithmetic(n) ? null : wrapToType(l - r, type);
    case "mul":
      return wrapToType(l * r, type);
    case "div":
      return r === 0n ? null : wrapToType(l / r, type);
    case "mod":
      return r === 0n ? null : wrapToType(l % r, type);
    case "and":
      return wrapToType(l & r, type);
    case "or":
      return wrapToType(l | r, type);
    case "xor":
      return wrapToType(l ^ r, type);
    case "eq":
      return bool(l === r);
    case "ne":
      return bool(l !== r);
    case "lt":
      return bool(l < r);
    case "le":
      return bool(l <= r);
    case "gt":
      return bool(l > r);
    case "ge":
      return bool(l >= r);
    default:
      return null;
  }
}
function pointerArithmetic(n) {
  return pointee(exprType(n.lhs)) !== null || pointee(exprType(n.rhs)) !== null;
}
function sizeOfExpr(n) {
  if (n.kind === "const" && typeof n.value === "string")
    return n.value.length + 1;
  return Math.max(sizeOf(exprType(n)), 1);
}
var MAX_UINT64 = 0xffffffffffffffffn;
var INT_MAX = 0x7fffn;
var UINT_MAX = 0xffffn;
var LONG_MAX = 0x7fffffffn;
var ULONG_MAX = 0xffffffffn;
function integerLiteral(text, value, suffix) {
  const s = suffix.toLowerCase();
  const longs = [...s].filter((c) => c === "l").length;
  const unsigned = s.includes("u");
  if (!/^[ul]*$/.test(s) || longs > 2 || s.length - longs > 1)
    return null;
  const v = value > MAX_UINT64 ? MAX_UINT64 : value;
  return { type: { kind: "base", base: literalBase(text.startsWith("0"), v, unsigned, longs) }, value: v };
}
function literalBase(octalOrHex, v, unsigned, longs) {
  if (octalOrHex) {
    if (v > ULONG_MAX)
      return v > MAX_UINT64 >> 1n || unsigned ? "ullong" : "llong";
    if (v > LONG_MAX || longs === 2)
      return unsigned ? "ullong" : "llong";
    if (v > UINT_MAX || longs === 1)
      return unsigned ? "ulong" : "long";
    return v > INT_MAX || unsigned ? "uint" : "int";
  }
  if (unsigned) {
    if (v > ULONG_MAX || longs === 2)
      return "ullong";
    return v > UINT_MAX || longs === 1 ? "ulong" : "uint";
  }
  if (v > MAX_UINT64 >> 1n)
    return "ullong";
  if (v > LONG_MAX || longs === 2)
    return "llong";
  return v > INT_MAX || longs === 1 ? "long" : "int";
}

// src/frontend/walk.ts
function childNodes(n) {
  switch (n.kind) {
    case "block":
      return [...n.stmts];
    case "if":
      return n.else ? [n.cond, n.then, n.else] : [n.cond, n.then];
    case "while":
      return [n.cond, n.body];
    case "do":
      return [n.body, n.cond];
    case "for":
      return [n.init, n.cond, n.step, n.body].filter((x) => x !== null);
    case "return":
      return n.value ? [n.value] : [];
    case "assign":
    case "compound":
      return [n.target, n.value];
    case "init":
      return initializerExprs(n.value);
    case "unary":
      return [n.arg];
    case "cast":
      return [n.arg];
    case "binary":
      return [n.lhs, n.rhs];
    case "ternary":
      return [n.cond, n.then, n.else];
    case "call":
      return [n.target, ...n.args];
    case "member":
      return [n.object];
    case "switch":
      return [n.expr, n.body];
    case "case":
      return [n.value];
    case "load":
      return [n.target];
    case "pushPop":
      return [...n.regs, n.body];
    default:
      return [];
  }
}
function valueIsUnused(n, child, unused) {
  switch (n.kind) {
    case "block":
      return true;
    case "if":
    case "while":
    case "do":
      return child !== n.cond;
    case "for":
      return child !== n.cond;
    case "switch":
      return child !== n.expr;
    case "pushPop":
      return child === n.body;
    case "binary":
      return n.op === "comma" && (child === n.lhs || unused);
    case "ternary":
      return child !== n.cond && unused;
    case "cast":
      return unused || n.type.kind === "base" && n.type.base === "void";
    default:
      return false;
  }
}
function initializerExprs(init) {
  return init.kind === "expr" ? [init.expr] : init.items.flatMap(initializerExprs);
}
function someNode(n, predicate) {
  return predicate(n) || childNodes(n).some((c) => someNode(c, predicate));
}
function collectReferencedNames(program) {
  const names = new Set;
  const visit = (n) => {
    if (n.kind === "var")
      names.add(n.name);
    childNodes(n).forEach(visit);
  };
  for (const f of program.functions)
    if (f.body)
      visit(f.body);
  for (const g of program.globals)
    if (g.initializer)
      initializerExprs(g.initializer).forEach(visit);
  return names;
}
function isExternDeclaration(v) {
  return v.storage === "extern" && v.initializer === null;
}

// src/frontend/check.ts
function checkProgram(program) {
  const defined = program.functions.filter((f) => f.body !== null);
  for (const f of defined)
    checkStructParameters(f);
  checkUndeclaredFunctions(program);
  checkRecursion(defined);
  return pointerRecursion(defined, addressTakenFunctions(program));
}
function checkStructParameters(f) {
  for (const p of f.params) {
    if (p.type.kind === "struct")
      fail(p.pos, `struct parameter '${p.name}' by value is not supported, pass a pointer`);
  }
  for (const { args } of callsIn(f.body)) {
    for (const arg of args) {
      if (exprType(arg).kind === "struct")
        fail(arg.pos, "struct argument by value is not supported, pass a pointer");
    }
  }
}
function checkUndeclaredFunctions(program) {
  const names = new Set(program.functions.map(({ name }) => name));
  const visit = (n) => {
    if (n.kind === "var" && n.resolved === null && names.has(n.name)) {
      fail(n.pos, `function '${n.name}' is used as a pointer before it is declared`);
    }
    if (n.kind === "call" && calledName(n) !== null)
      n.args.forEach(visit);
    else if (n.kind !== "unary" || n.op !== "addr" || n.arg.kind !== "var")
      childNodes(n).forEach(visit);
  };
  for (const f of program.functions)
    if (f.body)
      visit(f.body);
  for (const g of program.globals)
    if (g.initializer)
      initializerExprs(g.initializer).forEach(visit);
}
function checkRecursion(functions) {
  const calls = new Map(functions.map((f) => [f.name, directCalls(f)]));
  for (const f of functions.filter(hasStaticFrame)) {
    const cycle = findCycle(f.name, calls);
    if (cycle === null)
      continue;
    const path = [f.name, ...cycle.map(({ name }) => name)].join(" -> ");
    fail(cycle[0].pos, `recursion in __global function '${f.name}' (${path}), declare it __stack or compile with -S`);
  }
}
function pointerRecursion(functions, targets) {
  const calls = new Map(functions.map((f) => [f.name, callsIn(f.body).flatMap((call) => {
    const name = calledName(call);
    if (name !== null)
      return [{ name, pos: call.pos }];
    return targets.filter((t) => t.params.length === call.args.length).map((t) => ({ name: t.name, pos: call.pos }));
  })]));
  return functions.filter(hasStaticFrame).flatMap((f) => {
    const cycle = findCycle(f.name, calls);
    if (cycle === null)
      return [];
    const { file, line, column } = cycle[0].pos;
    const path = [f.name, ...cycle.map(({ name }) => name)].join(" -> ");
    return [`${file}:${line}:${column}: __global function '${f.name}' may be called through a pointer while it is running (${path}), declare it __stack if so`];
  });
}
function hasStaticFrame(f) {
  return f.storage === "global" && f.params.length + f.locals.length > 0;
}
function addressTakenFunctions(program) {
  const names = new Set;
  const visit = (n) => {
    if (n.kind === "var" && (n.resolved === null || n.resolved.type.kind === "function"))
      names.add(n.name);
    if (n.kind === "call" && calledName(n) !== null)
      n.args.forEach(visit);
    else
      childNodes(n).forEach(visit);
  };
  for (const f of program.functions)
    if (f.body)
      visit(f.body);
  for (const g of program.globals)
    if (g.initializer)
      initializerExprs(g.initializer).forEach(visit);
  return program.functions.filter((f) => f.body !== null && names.has(f.name));
}
function findCycle(start, calls) {
  const seen = new Set;
  const queue = [[]];
  for (const path of queue) {
    for (const call of calls.get(path.at(-1)?.name ?? start) ?? []) {
      if (call.name === start)
        return [...path, call];
      if (seen.has(call.name))
        continue;
      seen.add(call.name);
      queue.push([...path, call]);
    }
  }
  return null;
}
function directCalls(f) {
  return callsIn(f.body).flatMap((call) => {
    const name = calledName(call);
    return name === null ? [] : [{ name, pos: call.pos }];
  });
}
function calledName(call) {
  let target = call.target;
  while (target.kind === "unary" && (target.op === "deref" || target.op === "addr"))
    target = target.arg;
  if (target.kind !== "var")
    return null;
  return target.resolved === null || target.resolved.type.kind === "function" ? target.name : null;
}
function callsIn(n) {
  const inner = childNodes(n).flatMap(callsIn);
  return n.kind === "call" ? [n, ...inner] : inner;
}
function fail(pos, message) {
  throw new ParserError(message, pos.file, pos.line, pos.column);
}

// src/frontend/initializer.ts
var ZERO = { kind: "list", items: [] };
function normalizeInitializer(type, init, fail) {
  if (type.kind !== "array" && type.kind !== "struct") {
    if (init.kind === "expr")
      return init;
    const [item] = init.items;
    if (!item)
      return fail("empty scalar initializer");
    if (item.path.length > 0)
      fail("designator in initializer for a scalar");
    if (init.items.length > 1)
      fail("excess elements in initializer");
    return normalizeInitializer(type, item.value, fail);
  }
  if (init.kind === "expr") {
    if (type.kind === "array" && !isStringFor(type, init))
      fail("invalid initializer");
    return init;
  }
  const [first] = init.items;
  if (init.items.length === 1 && first && first.path.length === 0 && isStringFor(type, first.value)) {
    return normalizeInitializer(type, first.value, fail);
  }
  const cursor = { items: init.items, next: 0 };
  const elements = takeElements(type, cursor, [], null, fail);
  if (cursor.next < init.items.length)
    fail("excess elements in initializer");
  return { kind: "list", items: elements };
}
function takeElements(type, cursor, elements, path, fail) {
  const braced = path === null;
  const isUnion = type.kind === "struct" && isUnionType(type);
  const limit = type.kind === "array" ? type.length ?? Infinity : isUnion ? 1 : structFields(type, fail).length;
  let index = 0;
  let pending = path;
  while (cursor.next < cursor.items.length) {
    const item = cursor.items[cursor.next];
    if (!braced && pending === null && item.path.length > 0)
      break;
    const [designator, ...rest] = pending ?? item.path;
    pending = null;
    if (designator)
      index = designatedIndex(type, designator, fail);
    else if (index >= limit)
      break;
    const element = type.kind === "array" ? type.of : structFields(type, fail)[index].type;
    if (isUnion)
      elements.length = 0;
    while (elements.length <= index)
      elements.push(ZERO);
    if (rest.length === 0 && (item.value.kind === "list" || fitsWhole(element, item.value))) {
      cursor.next++;
      elements[index] = normalizeInitializer(element, item.value, fail);
    } else {
      if (element.kind !== "array" && element.kind !== "struct")
        fail("designator in initializer for a scalar");
      const before = cursor.next;
      const current = elements[index];
      const inner = current.kind === "list" ? [...current.items] : [];
      elements[index] = { kind: "list", items: takeElements(element, cursor, inner, rest, fail) };
      if (cursor.next === before)
        fail("invalid initializer");
    }
    index++;
  }
  return elements;
}
function designatedIndex(type, designator, fail) {
  if (designator.kind === "field") {
    if (type.kind !== "struct")
      return fail("field name not in struct or union initializer");
    const index = structFields(type, fail).findIndex((f) => f.name === designator.field);
    return index < 0 ? fail(`unknown field '${designator.field}' in initializer`) : index;
  }
  if (type.kind !== "array")
    return fail("array index in non-array initializer");
  if (designator.index === null)
    return fail("array index in initializer is not constant");
  if (designator.index < 0n || designator.index >= BigInt(type.length ?? 65536)) {
    return fail("array index in initializer exceeds array bounds");
  }
  return Number(designator.index);
}
function fitsWhole(type, item) {
  if (type.kind === "array")
    return isStringFor(type, item);
  return type.kind !== "struct" || exprType(item.expr).kind === "struct";
}
function isStringFor(type, init) {
  return type.kind === "array" && isByteType(type.of) && init.kind === "expr" && init.expr.kind === "const" && typeof init.expr.value === "string";
}
function structFields(type, fail) {
  return type.kind === "struct" && type.fields !== null ? type.fields : fail("initializer for an incomplete type");
}
function isUnionType(type) {
  return type.fields !== null && type.fields.length > 1 && type.fields[1].offset === 0;
}
function completeArray(type, init) {
  if (type.kind !== "array" || type.length !== null || init === null)
    return type;
  if (init.kind === "list")
    return { ...type, length: init.items.length };
  const e = init.expr;
  return e.kind === "const" && typeof e.value === "string" ? { ...type, length: e.value.length + 1 } : type;
}
function initializerLeaves(type, init, offset = 0) {
  if (init.kind === "expr")
    return [{ offset, type, expr: init.expr }];
  if (type.kind === "array") {
    return init.items.flatMap((item, i) => initializerLeaves(type.of, item, offset + i * sizeOf(type.of)));
  }
  if (type.kind === "struct" && type.fields) {
    const fields = type.fields;
    return init.items.flatMap((item, i) => initializerLeaves(fields[i].type, item, offset + fields[i].offset));
  }
  return [];
}

// src/frontend/check-long-long.ts
function longLongWarnings(program) {
  const constants = [];
  const operations = [];
  const visit = (n, low, f) => {
    const go = (child, childLow = false) => visit(child, childLow, f);
    const type = exprType(n);
    const value = foldConst(n);
    if (value !== null) {
      if (!low && isLongLong(type) && value !== wrapTo32(value, type)) {
        constants.push(`${at(n.pos)}: ${value} does not fit in the 32 bits in which long long is computed`);
      }
      return;
    }
    switch (n.kind) {
      case "cast":
        go(n.arg, keepsOnlyLow(n.type) || isLongLong(n.type) && low);
        return;
      case "assign":
        go(n.target);
        go(n.value, keepsOnlyLow(type));
        return;
      case "init":
        visitInitializer(n.variable.type, n.value, f);
        return;
      case "return": {
        const returned = f?.type.kind === "function" ? f.type.ret : f?.type;
        if (n.value)
          go(n.value, returned !== undefined && keepsOnlyLow(returned));
        return;
      }
      case "call": {
        const params = calledFunctionType(n.target)?.params ?? [];
        go(n.target);
        n.args.forEach((arg, i) => go(arg, params[i] !== undefined && keepsOnlyLow(params[i])));
        return;
      }
      case "ternary":
        go(n.cond);
        go(n.then, low);
        go(n.else, low);
        return;
      case "unary": {
        const lowOperand = low && (n.op === "neg" || n.op === "bnot");
        const changes = n.op !== "addr" && n.op !== "deref" && n.op !== "not";
        if (changes && isLongLong(type) && !lowOperand)
          operations.push(n.pos);
        go(n.arg, lowOperand);
        return;
      }
      case "binary":
      case "compound": {
        const [lhs, rhs] = n.kind === "binary" ? [n.lhs, n.rhs] : [n.target, n.value];
        if (n.op === "comma" || n.op === "logand" || n.op === "logor") {
          go(lhs);
          go(rhs, low && n.op === "comma");
          return;
        }
        const operands = operandType(n.op, lhs, rhs);
        const resultLow = n.kind === "binary" ? low : keepsOnlyLow(type);
        const shift = n.op === "shl" || n.op === "shr";
        const lowOperands = isLongLong(operands) ? resultLow && keepsLowBits(n.op, rhs, 32) : true;
        const wideResult = isLongLong(type) && !resultLow;
        if (!lowOperands || wideResult && !shift && !isLongLong(operands))
          operations.push(n.pos);
        go(lhs, lowOperands);
        go(rhs, lowOperands && !shift);
        return;
      }
      default:
        childNodes(n).forEach((child) => go(child));
    }
  };
  const visitInitializer = (type, init, f) => {
    for (const leaf of initializerLeaves(type, init))
      visit(leaf.expr, keepsOnlyLow(leaf.type), f);
  };
  for (const g of program.globals)
    if (g.initializer)
      visitInitializer(g.type, g.initializer, null);
  for (const f of program.functions)
    if (f.body)
      visit(f.body, false, f);
  const [first, ...rest] = operations;
  if (!first)
    return constants;
  const more = rest.length > 0 ? ` (and in ${rest.length} more ${rest.length > 1 ? "places" : "place"})` : "";
  return [...constants, `${at(first)}: long long is computed in 32 bits, larger results are wrong${more}`];
}
function isLongLong(t) {
  return isWideType(t) && sizeOf(t) === 8;
}
function keepsOnlyLow(t) {
  return t.kind === "base" && sizeOf(t) <= 4 && !isBoolType(t) || t.kind === "pointer";
}
function wrapTo32(value, type) {
  return isUnsignedType(type) ? BigInt.asUintN(32, value) : BigInt.asIntN(32, value);
}
var at = (pos) => `${pos.file}:${pos.line}:${pos.column}`;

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

// src/frontend/fs.ts
class MemoryFileSystem {
  files;
  constructor(files = {}) {
    this.files = new Map(Object.entries(files));
  }
  set(path, text) {
    this.files.set(this.normalize(path), text);
  }
  readText(path) {
    return this.files.get(this.normalize(path)) ?? null;
  }
  exists(path) {
    return this.files.has(this.normalize(path));
  }
  resolve(...parts) {
    if (parts.length === 0)
      return "";
    const joined = parts.reduce((acc, p) => p.startsWith("/") ? p : acc ? join(acc, p) : p, "");
    return this.normalize(joined);
  }
  dirname(path) {
    return dirname(this.normalize(path));
  }
  normalize(p) {
    return p.replace(/\/+/g, "/");
  }
}
function findIncludeFile(fs, name, localDir, globalDirs) {
  if (localDir !== null) {
    const candidate = fs.resolve(localDir, name);
    if (fs.exists(candidate))
      return candidate;
  }
  for (const dir of globalDirs) {
    const candidate = fs.resolve(dir, name);
    if (fs.exists(candidate))
      return candidate;
  }
  return null;
}

// src/frontend/tokenizer.ts
class TokenizerError extends Error {
  fileName;
  line;
  column;
  constructor(message, fileName, line, column) {
    super(`${fileName}:${line}:${column}: ${message}`);
    this.fileName = fileName;
    this.line = line;
    this.column = column;
  }
}
var TAB_SIZE = 4;
function tab(column) {
  return (column + TAB_SIZE & ~TAB_SIZE) + 1;
}
function isIdentStart(c) {
  return c === 95 || c >= 97 && c <= 122 || c >= 65 && c <= 90;
}
function isIdentCont(c) {
  return isIdentStart(c) || c >= 48 && c <= 57;
}
function isHexDigit(c) {
  return c >= 48 && c <= 57 || c >= 97 && c <= 102 || c >= 65 && c <= 70;
}
function isOctDigit(c) {
  return c >= 48 && c <= 55;
}
function isDecDigit(c) {
  return c >= 48 && c <= 57;
}

class Tokenizer {
  source;
  fileName;
  cursor = 0;
  line = 1;
  column = 1;
  kind = "eof";
  tokenLine = 0;
  tokenColumn = 0;
  tokenStart = 0;
  tokenEnd = 0;
  tokenInteger = 0n;
  tokenFloat = 0;
  tokenSuffix = "";
  constructor(source, fileName) {
    this.source = source;
    this.fileName = fileName;
  }
  get tokenText() {
    return this.source.slice(this.tokenStart, this.tokenEnd);
  }
  snapshot() {
    const t = {
      kind: this.kind,
      line: this.tokenLine,
      column: this.tokenColumn,
      start: this.tokenStart,
      end: this.tokenEnd,
      ...this.kind === "integer" ? { integer: this.tokenInteger } : {},
      ...this.kind === "float" ? { float: this.tokenFloat } : {}
    };
    return t;
  }
  next() {
    this.skipTrivia();
    this.tokenLine = this.line;
    this.tokenColumn = this.column;
    this.tokenStart = this.cursor;
    this.kind = this.scan();
    this.tokenEnd = this.cursor;
    this.advanceColumns(this.tokenStart, this.tokenEnd);
  }
  skipTrivia() {
    for (;; ) {
      const c = this.source.charCodeAt(this.cursor);
      if (c === 9) {
        this.cursor++;
        this.column = tab(this.column);
      } else if (c === 32) {
        this.cursor++;
        this.column++;
      } else if (c === 13) {
        this.cursor++;
      } else {
        break;
      }
    }
  }
  advanceColumns(from, to) {
    for (let i = from;i < to; i++) {
      const c = this.source.charCodeAt(i);
      if (c === 9)
        this.column = tab(this.column);
      else if (c === 13)
        continue;
      else if (c === 10) {
        this.line++;
        this.column = 1;
      } else {
        this.column++;
      }
    }
  }
  throwHere(message) {
    throw new TokenizerError(message, this.fileName, this.tokenLine || this.line, this.tokenColumn || this.column);
  }
  peek(offset = 0) {
    return this.source.charCodeAt(this.cursor + offset);
  }
  scan() {
    const c0 = this.peek();
    this.cursor++;
    if (isIdentStart(c0)) {
      while (isIdentCont(this.peek()))
        this.cursor++;
      return "ident";
    }
    if (isDecDigit(c0)) {
      this.cursor--;
      this.scanNumber();
      if (this.kind === "float")
        return "float";
      return "integer";
    }
    switch (c0) {
      case 35:
        if (this.peek() === 35)
          this.cursor++;
        return "operator";
      case Number.NaN:
      case 0:
        this.cursor--;
        return "eof";
      case 10:
        return "eol";
      case 39:
        return this.scanQuoted(39, "string1");
      case 34:
        return this.scanQuoted(34, "string2");
      case 33:
      case 61:
      case 37:
      case 94:
        if (this.peek() === 61)
          this.cursor++;
        return "operator";
      case 47:
        return this.scanSlash();
      case 42:
        if (this.peek() === 47 || this.peek() === 61)
          this.cursor++;
        return "operator";
      case 46:
        if (this.peek() === 46 && this.peek(1) === 46)
          this.cursor += 2;
        return "operator";
      case 43:
        if (this.peek() === 43 || this.peek() === 61)
          this.cursor++;
        return "operator";
      case 45:
        if (this.peek() === 45 || this.peek() === 61 || this.peek() === 62)
          this.cursor++;
        return "operator";
      case 60:
        return this.scanAngle(60);
      case 62:
        return this.scanAngle(62);
      case 124:
        if (this.peek() === 124 || this.peek() === 61)
          this.cursor++;
        return "operator";
      case 38:
        if (this.peek() === 38 || this.peek() === 61)
          this.cursor++;
        return "operator";
      case 92:
        if (this.peek() === 10) {
          this.cursor++;
          return "remark";
        }
        if (this.peek() === 13 && this.peek(1) === 10) {
          this.cursor += 2;
          return "remark";
        }
        return "operator";
      default:
        if (Number.isNaN(c0)) {
          this.cursor--;
          return "eof";
        }
        return "operator";
    }
  }
  scanNumber() {
    const start = this.cursor;
    let end = start;
    let radix = 10;
    if (this.source.charCodeAt(start) === 48 && (this.peek(1) === 120 || this.peek(1) === 88)) {
      end = start + 2;
      while (isHexDigit(this.source.charCodeAt(end)))
        end++;
      if (end === start + 2)
        this.throwHere("number out of range");
      radix = 16;
      this.cursor = end;
      this.tokenInteger = BigInt(this.source.slice(start, end));
    } else if (this.source.charCodeAt(start) === 48) {
      end = start + 1;
      while (isOctDigit(this.source.charCodeAt(end)))
        end++;
      radix = 8;
      this.cursor = end;
      this.tokenInteger = BigInt("0o" + (end === start + 1 ? "0" : this.source.slice(start + 1, end)));
    } else {
      end = start;
      while (isDecDigit(this.source.charCodeAt(end)))
        end++;
      if (end === start)
        this.throwHere("number out of range");
      this.cursor = end;
      this.tokenInteger = BigInt(this.source.slice(start, end));
    }
    this.kind = "integer";
    if (radix !== 16)
      this.scanFraction(start);
    const suffixStart = this.cursor;
    while (isIdentCont(this.peek()))
      this.cursor++;
    this.tokenSuffix = this.source.slice(suffixStart, this.cursor);
  }
  scanFraction(start) {
    const rest = /^(?:\.[0-9]*(?:[eE][+-]?[0-9]+)?|[eE][+-]?[0-9]+)/.exec(this.source.slice(this.cursor, this.cursor + 64));
    if (rest === null)
      return;
    const end = this.cursor + rest[0].length;
    const f = Number.parseFloat(this.source.slice(start, end));
    if (!Number.isFinite(f))
      this.throwHere("number out of range");
    this.tokenFloat = f;
    this.cursor = end;
    this.kind = "float";
  }
  scanQuoted(quote, kind) {
    const quoteName = quote === 39 ? "'" : '"';
    for (;; ) {
      const c = this.peek();
      if (Number.isNaN(c) || c === 0 || c === 10)
        this.throwHere(`missing terminating ${quoteName} character`);
      this.cursor++;
      if (c === quote)
        return kind;
      if (c === 92) {
        const c1 = this.peek();
        if (Number.isNaN(c1) || c1 === 0 || c1 === 10)
          this.throwHere(`missing terminating ${quoteName} character`);
        this.cursor++;
      }
    }
  }
  scanSlash() {
    const next = this.peek();
    if (next === 61) {
      this.cursor++;
      return "operator";
    }
    if (next === 47) {
      this.cursor++;
      for (;; ) {
        const c = this.peek();
        if (Number.isNaN(c) || c === 0)
          break;
        if (c === 10 && this.source.charCodeAt(this.cursor - 2) !== 92)
          break;
        this.cursor++;
      }
      return "remark";
    }
    if (next === 42) {
      this.cursor++;
      let c = this.peek();
      if (Number.isNaN(c) || c === 0)
        this.throwHere("unterminated comment");
      this.cursor++;
      for (;; ) {
        const c1 = this.peek();
        if (Number.isNaN(c1) || c1 === 0)
          this.throwHere("unterminated comment");
        this.cursor++;
        if (c === 42 && c1 === 47)
          break;
        c = c1;
      }
      return "remark";
    }
    return "operator";
  }
  scanAngle(lead) {
    if (this.peek() === 61) {
      this.cursor++;
      return "operator";
    }
    if (this.peek() === lead) {
      this.cursor++;
      if (this.peek() === 61)
        this.cursor++;
    }
    return "operator";
  }
}

// src/frontend/preprocessor.ts
class PreprocessorError extends Error {
  fileName;
  line;
  column;
  constructor(message, fileName, line, column) {
    super(`${fileName}:${line}:${column}: ${message}`);
    this.fileName = fileName;
    this.line = line;
    this.column = column;
  }
}
var FILE_SCOPE = { args: null, hidden: new Set };

class Preprocessor {
  fs;
  includeDirs;
  frames = [];
  macros = new Map;
  pragmaOnce = new Set;
  pendingSpace = false;
  warnings = [];
  constructor(opts) {
    this.fs = opts.fs;
    this.includeDirs = [...opts.includeDirs ?? []];
    for (const d of opts.defines ?? [])
      this.defineFromCli(d);
  }
  openFile(path) {
    const resolved = this.fs.resolve(path);
    const text = this.fs.readText(resolved);
    if (text === null)
      throw new Error(`file not found: ${path}`);
    this.pushFrame(text, resolved, "file", FILE_SCOPE);
  }
  openSource(source, fileName) {
    this.pushFrame(source, fileName, "file", FILE_SCOPE);
  }
  defineMacro(name, body = "") {
    this.addMacroInternal(name, body, null, "none");
  }
  hasMacro(name) {
    return this.macros.has(name);
  }
  currentFileName() {
    return this.top().tokenizer.fileName;
  }
  isDefinedForIf(name) {
    if (name === "__has_include")
      return true;
    return this.macros.has(name);
  }
  hasIncludeCheck(name, currentFile, quoted) {
    const localDir = quoted ? this.fs.dirname(currentFile) : null;
    return findIncludeFile(this.fs, name, localDir, this.includeDirs) !== null;
  }
  next() {
    return this.pull(0);
  }
  pull(base) {
    while (this.frames.length > base) {
      const frame = this.top();
      const t = frame.tokenizer;
      t.next();
      const kind = t.kind;
      if (kind === "eof") {
        this.leave();
        continue;
      }
      if (kind === "remark" || kind === "eol")
        continue;
      if (frame.kind === "file" && kind === "operator" && t.tokenText === "#") {
        this.handleDirective(frame);
        continue;
      }
      if (kind === "ident") {
        const name = t.tokenText;
        const arg = frame.scope.args?.get(name);
        if (arg !== undefined) {
          this.enterMacro(frame, arg.text, name, arg.scope);
          continue;
        }
        const m = this.macros.get(name);
        if (m !== undefined && !frame.scope.hidden.has(name)) {
          const hidden = new Set(frame.scope.hidden).add(name);
          if (m.args === null) {
            this.enterMacro(frame, this.substitute(m, null), name, { args: null, hidden });
            continue;
          }
          if (t.source.charCodeAt(t.tokenEnd) === 40) {
            const spaced = this.spaceBefore(t);
            t.next();
            const args = this.captureMacroArgs(frame, m);
            this.pendingSpace = spaced;
            this.pushFrame(this.substitute(m, args), name, "macro", { args, hidden });
            continue;
          }
        }
      }
      return this.toPPToken(frame);
    }
    return { kind: "eof", text: "", fileName: "<eof>", line: 0, column: 0 };
  }
  spaceBefore(t) {
    const own = t.tokenStart > 0 && /\s/.test(t.source[t.tokenStart - 1]);
    const spaced = own || this.pendingSpace;
    this.pendingSpace = false;
    return spaced;
  }
  toPPToken(frame) {
    const t = frame.tokenizer;
    const base = {
      kind: t.kind,
      text: t.tokenText,
      fileName: t.fileName,
      line: t.tokenLine,
      column: t.tokenColumn,
      spaceBefore: this.spaceBefore(t)
    };
    if (t.kind === "integer")
      return { ...base, integer: t.tokenInteger, suffix: t.tokenSuffix };
    if (t.kind === "float")
      return { ...base, float: t.tokenFloat, suffix: t.tokenSuffix };
    return base;
  }
  enterMacro(caller, source, name, scope) {
    this.pendingSpace = this.spaceBefore(caller.tokenizer);
    this.pushFrame(source, name, "macro", scope);
  }
  pushFrame(source, fileName, kind, scope) {
    this.frames.push({ tokenizer: new Tokenizer(source, fileName), kind, conditionals: [], scope });
  }
  expandText(text, scope) {
    const base = this.frames.length;
    this.pendingSpace = false;
    this.pushFrame(text, this.top().tokenizer.fileName, "macro", scope);
    const tokens = [];
    for (let t = this.pull(base);t.kind !== "eof"; t = this.pull(base))
      tokens.push(t);
    this.pendingSpace = false;
    return tokens;
  }
  get fileLine() {
    const t = this.frames[0]?.tokenizer;
    return t ? t.tokenLine || t.line : null;
  }
  top() {
    const f = this.frames[this.frames.length - 1];
    if (!f)
      throw new Error("preprocessor: no active frame");
    return f;
  }
  leave() {
    const frame = this.frames.pop();
    if (frame && frame.conditionals.length > 0)
      this.error(frame, "unterminated #if");
  }
  substitute(m, args) {
    if (!m.body.includes("#"))
      return m.body;
    const fail = (message) => this.errorT(this.top().tokenizer, message);
    const tokens = tokenizeText(m.body, m.name);
    const units = [];
    for (let i = 0;i < tokens.length; i++) {
      const t = tokens[i];
      const space = i > 0 && tokens[i - 1].end !== t.start ? " " : "";
      if (t.text === "#" && args !== null) {
        const arg = args.get(tokens[++i]?.text ?? "");
        if (arg === undefined)
          return fail("'#' is not followed by a macro parameter");
        const text = stringify(this.rawArgText(arg));
        units.push({ text, raw: text, space });
        continue;
      }
      const arg = args?.get(t.text);
      units.push({ text: t.text, raw: arg ? this.rawArgText(arg).trim() : t.text, space });
    }
    const variadicName = m.variadic === "va_last" ? m.args.at(-1) : null;
    let out = "";
    for (let i = 0;i < units.length; i++) {
      const { text, raw, space } = units[i];
      if (text === "##")
        return fail("'##' cannot appear at either end of a macro expansion");
      if (units[i + 1]?.text !== "##") {
        out += space + text;
        continue;
      }
      if (text === "," && units[i + 2]?.text === variadicName) {
        if (units[i + 2].raw !== "")
          out += `, ${variadicName}`;
        i += 2;
        continue;
      }
      let pasted = raw;
      while (units[i + 1]?.text === "##") {
        const rhs = units[i + 2];
        if (rhs === undefined)
          return fail("'##' cannot appear at either end of a macro expansion");
        pasted += rhs.raw;
        i += 2;
      }
      out += space + pasted;
    }
    return out;
  }
  rawArgText(arg) {
    const outer = arg.scope.args;
    if (outer === null)
      return arg.text;
    let out = "";
    let prevEnd = 0;
    for (const t of tokenizeText(arg.text, "<macro argument>")) {
      out += arg.text.slice(prevEnd, t.start);
      const param = t.kind === "ident" ? outer.get(t.text) : undefined;
      if (param === undefined)
        out += t.text;
      else
        out += this.expandText(param.text, param.scope).map((e, i) => (e.spaceBefore && i > 0 ? " " : "") + e.text).join("");
      prevEnd = t.end;
    }
    return out;
  }
  handleDirective(frame) {
    const startLine = frame.tokenizer.tokenLine;
    const startColumn = frame.tokenizer.tokenColumn;
    const tokens = this.readDirectiveTokens(frame);
    const r = new DirectiveReader(tokens, frame.tokenizer.fileName, startLine, startColumn);
    if (r.atEnd())
      return;
    const name = r.takeIdent();
    switch (name) {
      case "include":
        return this.dirInclude(frame, r);
      case "define":
        return this.dirDefine(r);
      case "undef":
        return this.dirUndef(r);
      case "if":
        return this.dirIf(frame, r);
      case "ifdef":
        return this.dirIfdef(frame, r, false);
      case "ifndef":
        return this.dirIfdef(frame, r, true);
      case "else":
        return this.dirElse(frame, r);
      case "elif":
      case "elifdef":
      case "elifndef":
        return this.dirElif(frame, r, name);
      case "endif":
        return this.dirEndif(frame, r);
      case "pragma":
        return this.dirPragma(frame, r);
      case "error":
        throw new PreprocessorError(`#error ${r.restText().trim()}`, r.fileName, r.line, r.column);
      case "warning":
        this.warnings.push(`${r.fileName}:${r.line}:${r.column}: #warning ${r.restText().trim()}`);
        return;
      default:
        throw new PreprocessorError(`invalid preprocessing directive #${name}`, r.fileName, startLine, startColumn);
    }
  }
  readDirectiveTokens(frame) {
    return collectTokens(frame.tokenizer, true);
  }
  dirInclude(frame, r) {
    const first = r.take();
    if (!first)
      r.fail("expected filename after #include");
    let name;
    let quoted;
    if (first.kind === "string2" && first.text.length >= 2) {
      name = first.text.slice(1, -1);
      quoted = true;
    } else if (first.text === "<") {
      let buf = "";
      for (;; ) {
        const nx = r.take();
        if (!nx)
          r.fail("expected '>'");
        if (nx.text === ">")
          break;
        buf += nx.text;
      }
      name = buf;
      quoted = false;
    } else {
      r.fail('#include expects "FILENAME" or <FILENAME>');
    }
    const localDir = quoted ? this.fs.dirname(frame.tokenizer.fileName) : null;
    const fullPath = findIncludeFile(this.fs, name, localDir, this.includeDirs);
    if (fullPath === null)
      r.fail(`file "${name}" not found`);
    if (this.pragmaOnce.has(fullPath))
      return;
    const text = this.fs.readText(fullPath);
    if (text === null)
      r.fail(`file "${name}" not readable`);
    this.pushFrame(text, fullPath, "file", FILE_SCOPE);
  }
  dirDefine(r) {
    const nameTok = r.take();
    if (!nameTok || nameTok.kind !== "ident")
      r.fail("expected identifier");
    const name = nameTok.text;
    const next = r.peek();
    const functionLike = next !== null && next.text === "(" && next.start === nameTok.end;
    let args = null;
    let variadic = "none";
    if (functionLike) {
      r.take();
      args = [];
      if (r.peek()?.text !== ")") {
        for (;; ) {
          const argTok = r.take();
          if (!argTok)
            r.fail("expected identifier or ')'");
          if (argTok.text === "...") {
            args.push("__VA_ARGS__");
            variadic = "va_last";
            break;
          }
          if (argTok.kind !== "ident")
            r.fail("expected identifier");
          args.push(argTok.text);
          if (r.peek()?.text === "...") {
            r.take();
            variadic = "va_last";
            break;
          }
          if (!r.consumeIfText(","))
            break;
        }
      }
      if (!r.consumeIfText(")"))
        r.fail("expected ')'");
    }
    const body = r.restText();
    this.addMacroInternal(name, body, args, variadic);
  }
  dirUndef(r) {
    const name = r.takeIdent();
    r.expectEnd();
    this.deleteMacroInternal(name);
  }
  dirIfdef(frame, r, negate) {
    this.enterIf(frame, this.evalIfdef(r) !== negate);
  }
  dirIf(frame, r) {
    this.enterIf(frame, this.evalIf(r));
  }
  evalIfdef(r) {
    const name = r.takeIdent();
    r.expectEnd();
    return this.isDefinedForIf(name);
  }
  evalIf(r) {
    let text = "";
    let prevEnd = -1;
    for (let t = r.take();t !== null; t = r.take()) {
      if (t.start !== prevEnd)
        text += " ";
      prevEnd = t.end;
      if (t.text === "defined")
        text += ` ${this.evalDefined(r)} `;
      else if (t.text === "__has_include")
        text += ` ${this.evalHasInclude(r)} `;
      else
        text += t.text;
    }
    const tokens = this.expandText(text, FILE_SCOPE).map((t) => ({ ...t, start: 0, end: 0 }));
    const expanded = new DirectiveReader(tokens, r.fileName, r.line, r.column);
    const value = new IfExpr(expanded).parse();
    expanded.expectEnd();
    return value !== 0n;
  }
  evalDefined(r) {
    const needClose = r.consumeIfText("(");
    const id = r.takeIdent();
    if (needClose && !r.consumeIfText(")"))
      r.fail("expected ')'");
    return this.isDefinedForIf(id) ? 1 : 0;
  }
  evalHasInclude(r) {
    if (!r.consumeIfText("("))
      r.fail("expected '(' after __has_include");
    let name = "";
    let quoted = false;
    const first = r.take();
    if (!first)
      r.fail("expected filename in __has_include");
    if (first.kind === "string2") {
      name = first.text.slice(1, -1);
      quoted = true;
    } else if (first.text === "<") {
      for (;; ) {
        const nx = r.take();
        if (!nx)
          r.fail("expected '>'");
        if (nx.text === ">")
          break;
        name += nx.text;
      }
    } else {
      r.fail('__has_include expects "FILE" or <FILE>');
    }
    if (!r.consumeIfText(")"))
      r.fail("expected ')'");
    return this.hasIncludeCheck(name, this.currentFileName(), quoted) ? 1 : 0;
  }
  dirElse(frame, r) {
    r.expectEnd();
    this.noteAlternative(frame, r, "else");
    this.skipBranch(frame, false);
  }
  dirElif(frame, r, name) {
    this.noteAlternative(frame, r, name);
    this.skipBranch(frame, false);
  }
  noteAlternative(frame, r, name) {
    const current = frame.conditionals.at(-1);
    if (current === undefined)
      r.fail(`#${name} without #if`);
    if (current.elseSeen)
      r.fail(`#${name} after #else`);
    if (name === "else")
      current.elseSeen = true;
  }
  dirEndif(frame, r) {
    r.expectEnd();
    if (frame.conditionals.pop() === undefined)
      r.fail("#endif without #if");
  }
  dirPragma(frame, r) {
    const name = r.takeIdent();
    if (name === "once") {
      r.expectEnd();
      this.pragmaOnce.add(frame.tokenizer.fileName);
      return;
    }
    r.restText();
  }
  enterIf(frame, cond) {
    frame.conditionals.push({ elseSeen: false });
    if (!cond)
      this.skipBranch(frame, true);
  }
  skipBranch(frame, seekAlternative) {
    const t = frame.tokenizer;
    let depth = 0;
    for (;; ) {
      t.next();
      if (t.kind === "eof")
        this.error(frame, "unterminated #if");
      if (t.kind !== "operator" || t.tokenText !== "#")
        continue;
      const line = t.tokenLine;
      const column = t.tokenColumn;
      const [directive, ...rest] = this.readDirectiveTokens(frame);
      const r = new DirectiveReader(rest, t.fileName, line, column);
      const name = directive?.text ?? "";
      if (name === "if" || name === "ifdef" || name === "ifndef") {
        depth++;
      } else if (name === "endif") {
        if (depth === 0) {
          frame.conditionals.pop();
          return;
        }
        depth--;
      } else if (depth === 0 && (name === "else" || name === "elif" || name === "elifdef" || name === "elifndef")) {
        this.noteAlternative(frame, r, name);
        if (!seekAlternative)
          continue;
        if (name === "else")
          return;
        if (name === "elif" ? this.evalIf(r) : this.evalIfdef(r) === (name === "elifdef"))
          return;
      }
    }
  }
  addMacroInternal(name, body, args = null, variadic = "none") {
    const prev = this.macros.get(name) ?? null;
    this.macros.set(name, { name, body, args, variadic, prev });
  }
  deleteMacroInternal(name) {
    const cur = this.macros.get(name);
    if (!cur)
      return;
    if (cur.prev)
      this.macros.set(name, cur.prev);
    else
      this.macros.delete(name);
  }
  defineFromCli(def) {
    const [, name = "", rest = ""] = /^(\w*)([^]*)$/.exec(def);
    if (rest === "")
      return this.addMacroInternal(name, "1");
    if (rest.startsWith("="))
      return this.addMacroInternal(name, rest.slice(1));
    this.dirDefine(new DirectiveReader(tokenizeText(def, "<command line>"), "<command line>", 1, 1));
  }
  captureMacroArgs(frame, m) {
    const names = m.args ?? [];
    const t = frame.tokenizer;
    const captured = [];
    let text = "";
    let depth = 0;
    let prevEnd = t.tokenEnd;
    for (;; ) {
      t.next();
      if (t.kind === "eof")
        this.errorT(t, "unterminated macro argument list");
      const token = t.kind === "operator" ? t.tokenText : "";
      if (token === "#" || token === "##")
        this.errorT(t, "can't use # here");
      if (token === ")" && depth === 0)
        break;
      if (token === "(")
        depth++;
      else if (token === ")")
        depth--;
      const inVariadic = m.variadic === "va_last" && captured.length === names.length - 1;
      if (token === "," && depth === 0 && !inVariadic) {
        captured.push(text);
        text = "";
      } else {
        text += t.source.slice(prevEnd, t.tokenStart) + (t.kind === "remark" ? " " : t.tokenText);
      }
      prevEnd = t.tokenEnd;
    }
    if (names.length > 0 || captured.length > 0 || text.trim() !== "")
      captured.push(text);
    if (m.variadic === "va_last" && captured.length === names.length - 1)
      captured.push("");
    if (captured.length < names.length)
      this.errorT(t, "not enough parameters in macro");
    if (captured.length > names.length)
      this.errorT(t, "extra parameters in macro");
    return new Map(names.map((name, i) => [name, { text: captured[i], scope: frame.scope }]));
  }
  errorT(t, message) {
    throw new PreprocessorError(message, t.fileName, t.tokenLine || t.line, t.tokenColumn || t.column);
  }
  error(frame, message) {
    throw new PreprocessorError(message, frame.tokenizer.fileName, frame.tokenizer.line, frame.tokenizer.column);
  }
}
function collectTokens(t, stopAtEol) {
  const tokens = [];
  for (;; ) {
    t.next();
    if (t.kind === "eof" || stopAtEol && t.kind === "eol")
      return tokens;
    if (t.kind === "remark" || t.kind === "eol")
      continue;
    tokens.push({
      kind: t.kind,
      text: t.tokenText,
      line: t.tokenLine,
      column: t.tokenColumn,
      start: t.tokenStart,
      end: t.tokenEnd,
      ...t.kind === "integer" ? { integer: t.tokenInteger } : {},
      ...t.kind === "float" ? { float: t.tokenFloat } : {}
    });
  }
}
function tokenizeText(text, fileName) {
  return collectTokens(new Tokenizer(text, fileName), false);
}
function stringify(text) {
  let out = "";
  let prevEnd = -1;
  for (const t of tokenizeText(text, "<stringify>")) {
    if (out !== "" && t.start !== prevEnd)
      out += " ";
    prevEnd = t.end;
    out += t.kind === "string1" || t.kind === "string2" ? t.text.replace(/["\\]/g, "\\$&") : t.text;
  }
  return `"${out}"`;
}

class DirectiveReader {
  tokens;
  pos = 0;
  fileName;
  line;
  column;
  constructor(tokens, fileName, line, column) {
    this.tokens = tokens;
    this.fileName = fileName;
    this.line = line;
    this.column = column;
  }
  atEnd() {
    return this.pos >= this.tokens.length;
  }
  peek(offset = 0) {
    return this.tokens[this.pos + offset] ?? null;
  }
  take() {
    return this.tokens[this.pos++] ?? null;
  }
  takeIdent() {
    const t = this.take();
    if (!t || t.kind !== "ident")
      this.fail("expected identifier");
    return t.text;
  }
  consumeIfText(text) {
    const t = this.peek();
    if (t && t.text === text) {
      this.pos++;
      return true;
    }
    return false;
  }
  expectEnd() {
    if (!this.atEnd())
      this.fail("extra tokens at end of directive");
  }
  restText() {
    let out = "";
    for (let t = this.take(), prev = null;t !== null; prev = t, t = this.take()) {
      if (prev !== null && prev.end !== t.start)
        out += " ";
      out += t.text;
    }
    return out;
  }
  fail(message) {
    throw new PreprocessorError(message, this.fileName, this.line, this.column);
  }
}

class IfExpr {
  r;
  constructor(r) {
    this.r = r;
  }
  parse() {
    return this.ternary();
  }
  ternary() {
    const cond = this.logicalOr();
    if (this.r.consumeIfText("?")) {
      const t = this.ternary();
      if (!this.r.consumeIfText(":"))
        this.r.fail("expected ':' in ternary");
      const f = this.ternary();
      return cond !== 0n ? t : f;
    }
    return cond;
  }
  logicalOr() {
    let v = this.logicalAnd();
    while (this.r.consumeIfText("||")) {
      const rhs = this.logicalAnd();
      v = v !== 0n || rhs !== 0n ? 1n : 0n;
    }
    return v;
  }
  logicalAnd() {
    let v = this.bitOr();
    while (this.r.consumeIfText("&&")) {
      const rhs = this.bitOr();
      v = v !== 0n && rhs !== 0n ? 1n : 0n;
    }
    return v;
  }
  bitOr() {
    let v = this.bitXor();
    while (this.r.consumeIfText("|"))
      v = v | this.bitXor();
    return v;
  }
  bitXor() {
    let v = this.bitAnd();
    while (this.r.consumeIfText("^"))
      v = v ^ this.bitAnd();
    return v;
  }
  bitAnd() {
    let v = this.equality();
    while (this.r.consumeIfText("&"))
      v = v & this.equality();
    return v;
  }
  equality() {
    let v = this.relational();
    for (;; ) {
      if (this.r.consumeIfText("=="))
        v = v === this.relational() ? 1n : 0n;
      else if (this.r.consumeIfText("!="))
        v = v !== this.relational() ? 1n : 0n;
      else
        break;
    }
    return v;
  }
  relational() {
    let v = this.shift();
    for (;; ) {
      if (this.r.consumeIfText("<="))
        v = v <= this.shift() ? 1n : 0n;
      else if (this.r.consumeIfText(">="))
        v = v >= this.shift() ? 1n : 0n;
      else if (this.r.consumeIfText("<"))
        v = v < this.shift() ? 1n : 0n;
      else if (this.r.consumeIfText(">"))
        v = v > this.shift() ? 1n : 0n;
      else
        break;
    }
    return v;
  }
  shift() {
    let v = this.additive();
    for (;; ) {
      if (this.r.consumeIfText("<<"))
        v = v << this.additive();
      else if (this.r.consumeIfText(">>"))
        v = v >> this.additive();
      else
        break;
    }
    return v;
  }
  additive() {
    let v = this.multiplicative();
    for (;; ) {
      if (this.r.consumeIfText("+"))
        v = v + this.multiplicative();
      else if (this.r.consumeIfText("-"))
        v = v - this.multiplicative();
      else
        break;
    }
    return v;
  }
  multiplicative() {
    let v = this.unary();
    for (;; ) {
      if (this.r.consumeIfText("*"))
        v = v * this.unary();
      else if (this.r.consumeIfText("/")) {
        const y = this.unary();
        if (y === 0n)
          this.r.fail("division by zero in preprocessor expression");
        v = v / y;
      } else if (this.r.consumeIfText("%")) {
        const y = this.unary();
        if (y === 0n)
          this.r.fail("division by zero in preprocessor expression");
        v = v % y;
      } else
        break;
    }
    return v;
  }
  unary() {
    if (this.r.consumeIfText("+"))
      return this.unary();
    if (this.r.consumeIfText("-"))
      return -this.unary();
    if (this.r.consumeIfText("!"))
      return this.unary() === 0n ? 1n : 0n;
    if (this.r.consumeIfText("~"))
      return ~this.unary();
    return this.primary();
  }
  primary() {
    const t = this.r.take();
    if (!t)
      this.r.fail("unexpected end of expression");
    if (t.kind === "integer")
      return t.integer ?? 0n;
    if (t.text === "(") {
      const v = this.parse();
      if (!this.r.consumeIfText(")"))
        this.r.fail("expected ')'");
      return v;
    }
    if (t.kind === "ident")
      return 0n;
    this.r.fail(`unexpected token '${t.text}' in preprocessor expression`);
  }
}

// src/frontend/symbols.ts
function emptyScope() {
  return { variables: new Map, typedefs: new Map, structTags: new Map };
}

class SymbolTable {
  stack = [emptyScope()];
  functions = new Map;
  enumConstants = new Map;
  defineEnumConstant(name, value) {
    this.enumConstants.set(name, value);
  }
  lookupEnumConstant(name) {
    return this.enumConstants.get(name) ?? null;
  }
  pushScope() {
    this.stack.push(emptyScope());
  }
  popScope() {
    if (this.stack.length > 1)
      this.stack.pop();
  }
  declareVariable(v, name = v.name) {
    this.top().variables.set(name, v);
  }
  lookupVariable(name) {
    for (let i = this.stack.length - 1;i >= 0; i--) {
      const v = this.stack[i].variables.get(name);
      if (v !== undefined)
        return v;
    }
    return null;
  }
  declareTypedef(name, type) {
    this.top().typedefs.set(name, type);
  }
  lookupTypedef(name) {
    for (let i = this.stack.length - 1;i >= 0; i--) {
      const t = this.stack[i].typedefs.get(name);
      if (t !== undefined)
        return t;
    }
    return null;
  }
  hasTypedef(name) {
    return this.lookupTypedef(name) !== null;
  }
  declareFunction(f) {
    this.functions.set(f.name, f);
    this.stack[0].variables.set(f.name, {
      name: f.name,
      type: f.type,
      pos: f.pos,
      storage: "global",
      address: null,
      linkFile: null,
      initializer: null
    });
  }
  declareStruct(name, type) {
    this.top().structTags.set(name, type);
  }
  lookupStruct(name) {
    for (let i = this.stack.length - 1;i >= 0; i--) {
      const t = this.stack[i].structTags.get(name);
      if (t !== undefined)
        return t;
    }
    return null;
  }
  isAtGlobalScope() {
    return this.stack.length === 1;
  }
  top() {
    return this.stack[this.stack.length - 1];
  }
}

// src/frontend/parser.ts
var BASE_TYPE_KEYWORDS = new Set([
  "void",
  "char",
  "short",
  "int",
  "long",
  "signed",
  "unsigned",
  "_Bool",
  "float",
  "double"
]);
var STORAGE_KEYWORDS = new Set(["extern", "static", "auto", "register", "__global", "__stack", "inline"]);
var TYPE_QUAL_KEYWORDS = new Set(["const", "volatile"]);

class Parser {
  lex;
  symbols = new SymbolTable;
  functionLinks = new Map;
  currentFunctionLocals = [];
  currentFunctionName = "";
  staticLocals = [];
  defaultMode;
  constructor(lex, options = {}) {
    this.lex = lex;
    this.defaultMode = options.defaultMode ?? "global";
  }
  parseProgram() {
    const globals = [];
    const functions = [];
    while (!this.lex.atEnd())
      this.parseTopLevel(globals, functions);
    return { globals: [...globals, ...this.staticLocals], functions, cmm: false };
  }
  parseTopLevel(globals, functions) {
    const pos = this.pos();
    if (this.lex.ifText(";"))
      return;
    if (this.lex.peekIdent("typedef")) {
      this.parseTypedef();
      return;
    }
    if (this.lex.peekIdent("asm")) {
      this.parseAsm();
      return;
    }
    const ts = this.parseDeclSpec();
    if (this.lex.ifText(";"))
      return;
    let varPos = pos;
    for (let first = true;; first = false) {
      const d = this.parseNamedDeclarator(ts.base);
      if (first && this.lex.ifText("(")) {
        this.parseFunction(pos, ts, d, functions);
        return;
      }
      const attributes = this.parseAttributes(d.name);
      if (attributes.address !== null && ts.storage !== "extern") {
        this.lex.throwHere("__address can only be used for external variables");
      }
      const initializer = this.lex.ifText("=") ? this.parseInitializerFor(d.type) : null;
      const variable = {
        name: d.name,
        type: completeArray(d.type, initializer),
        pos: varPos,
        storage: ts.storage === "auto" ? "global" : ts.storage,
        address: attributes.address,
        linkFile: null,
        initializer
      };
      globals.push(variable);
      this.symbols.declareVariable(variable);
      if (!this.lex.ifText(","))
        break;
      varPos = this.pos();
    }
    this.lex.needText(";");
  }
  parseNamedDeclarator(base) {
    const d = this.parseDeclarator(base);
    if (d.name === "")
      this.lex.throwUnexpected("expected identifier");
    return d;
  }
  parseDeclarator(base) {
    const { stars, mode } = this.parsePointers();
    const type = this.wrapPointers(base, stars);
    if (this.lex.peekText("(") && this.isPointerDeclarator()) {
      this.lex.advance();
      const inner = this.parsePointers();
      const name = this.lex.ifIdent() ?? "";
      const dims = this.parseArrayBounds();
      this.lex.needText(")");
      let target;
      if (this.lex.ifText("(")) {
        const { params } = this.parseParamList();
        target = { kind: "function", ret: type, params: params.map((p) => p.type) };
      } else {
        target = arrayOf(type, this.parseArrayBounds());
      }
      return { name, type: arrayOf(this.wrapPointers(target, inner.stars), dims), mode };
    }
    const name = this.lex.ifIdent() ?? "";
    return { name, type: arrayOf(type, this.parseArrayBounds()), mode };
  }
  isPointerDeclarator() {
    const offset = this.lex.peekIdent("__global", 1) || this.lex.peekIdent("__stack", 1) ? 2 : 1;
    return this.lex.peekText("*", offset);
  }
  parseArrayBounds() {
    const dims = [];
    while (this.lex.ifText("[")) {
      let length = null;
      if (!this.lex.peekText("]")) {
        const folded = foldConst(this.parseAssign());
        if (folded !== null) {
          if (folded < 0n)
            this.lex.throwHere("size of array is negative");
          length = Number(folded);
        }
      }
      this.lex.needText("]");
      dims.push(length);
    }
    return dims;
  }
  parseTypedef() {
    this.lex.advance();
    const ts = this.parseDeclSpec();
    if (ts.storage !== "auto")
      this.lex.throwHere("multiple storage classes in declaration specifiers");
    do {
      const d = this.parseDeclarator(ts.base);
      let type = d.type;
      if (d.name !== "" && this.lex.ifText("(")) {
        const { params } = this.parseParamList();
        type = { kind: "function", ret: type, params: params.map((p) => p.type) };
      }
      if (d.name !== "")
        this.symbols.declareTypedef(d.name, type);
    } while (this.lex.ifText(","));
    this.lex.needText(";");
  }
  parseFunction(pos, ts, d, functions) {
    const { name } = d;
    const { params, variadic } = this.parseParamList();
    const { address } = this.parseAttributes(name);
    const funcType = {
      kind: "function",
      ret: d.type,
      params: params.map((p) => p.type)
    };
    const storage = ts.mode ?? d.mode ?? this.symbols.functions.get(name)?.storage ?? this.defaultMode;
    const func = {
      name,
      type: funcType,
      params,
      locals: [],
      body: null,
      storage,
      variadic,
      address,
      pos
    };
    if (this.lex.ifText(";")) {
      this.symbols.declareFunction(func);
      functions.push(func);
      return;
    }
    this.lex.needText("{");
    this.symbols.declareFunction(func);
    this.symbols.pushScope();
    this.currentFunctionLocals = [];
    this.currentFunctionName = func.name;
    for (const p of params)
      if (p.name)
        this.symbols.declareVariable(p);
    const body = this.parseBlock(pos);
    const locals = this.currentFunctionLocals;
    this.currentFunctionLocals = [];
    this.symbols.popScope();
    const finished = { ...func, body, locals };
    functions.push(finished);
    this.symbols.declareFunction(finished);
  }
  parseParamList() {
    const params = [];
    let variadic = false;
    if (this.lex.ifText(")"))
      return { params, variadic };
    if (this.lex.peekIdent("void") && this.lex.peekText(")", 1)) {
      this.lex.advance();
      this.lex.advance();
      return { params, variadic };
    }
    for (;; ) {
      if (this.lex.ifText("...")) {
        variadic = true;
        break;
      }
      const pos = this.pos();
      const ts = this.parseDeclSpec();
      const d = this.parseDeclarator(ts.base);
      params.push({
        name: d.name,
        type: decay(d.type),
        pos,
        storage: "auto",
        address: null,
        linkFile: null,
        initializer: null
      });
      if (!this.lex.ifText(","))
        break;
    }
    this.lex.needText(")");
    return { params, variadic };
  }
  parseDeclSpec() {
    let storage = "auto";
    let mode = null;
    const baseParts = [];
    let typedefType = null;
    let structType = null;
    for (;; ) {
      const t = this.lex.text;
      if (this.lex.kind !== "ident")
        break;
      if (STORAGE_KEYWORDS.has(t)) {
        if (t === "__global")
          mode = "global";
        else if (t === "__stack")
          mode = "stack";
        else if (t === "extern" || t === "static") {
          if (storage !== "auto" && storage !== t)
            this.lex.throwHere("multiple storage classes in declaration specifiers");
          storage = t;
        }
        this.lex.advance();
        continue;
      }
      if (TYPE_QUAL_KEYWORDS.has(t)) {
        this.lex.advance();
        continue;
      }
      if (BASE_TYPE_KEYWORDS.has(t)) {
        baseParts.push(t);
        this.lex.advance();
        continue;
      }
      if (t === "struct" || t === "union") {
        structType = this.parseStructRef();
        continue;
      }
      if (t === "enum") {
        this.parseEnumSpec();
        baseParts.push("int");
        continue;
      }
      if (baseParts.length === 0 && typedefType === null && this.symbols.hasTypedef(t)) {
        typedefType = this.symbols.lookupTypedef(t);
        this.lex.advance();
        continue;
      }
      break;
    }
    if (baseParts.length === 0 && typedefType === null && structType === null) {
      this.lex.throwUnexpected("expected a type");
    }
    const base = structType ?? typedefType ?? this.composeBaseType(baseParts);
    return { base, storage, mode };
  }
  parseAttributes(declaredName) {
    let address = null;
    for (;; ) {
      if (this.lex.peekIdent("__link")) {
        const sourceFile = this.lex.fileName;
        this.lex.advance();
        this.lex.needText("(");
        if (this.lex.kind === "string2") {
          this.functionLinks.set(declaredName, { rel: this.lex.text.slice(1, -1), sourceFile });
          this.lex.advance();
        }
        this.lex.needText(")");
        continue;
      }
      if (this.lex.peekIdent("__address")) {
        this.lex.advance();
        address = this.parseAddress();
        continue;
      }
      if (this.lex.peekIdent("__attribute__")) {
        this.lex.advance();
        this.lex.needText("(");
        let depth = 1;
        while (depth > 0) {
          if (this.lex.atEnd())
            this.lex.throwHere("unterminated attribute");
          if (this.lex.ifText("(")) {
            depth++;
            continue;
          }
          if (this.lex.ifText(")")) {
            depth--;
            continue;
          }
          this.lex.advance();
        }
        continue;
      }
      return { address };
    }
  }
  parseAddress() {
    this.lex.needText("(");
    let address;
    if (this.lex.kind === "string2") {
      address = decodeEscapes(this.lex.text);
      if (address === "")
        this.lex.throwHere("__address can't be empty");
      this.lex.advance();
    } else {
      const value = foldConst(this.parseAssign());
      if (value === null || value < 0n)
        this.lex.throwHere("__address must be a non-negative constant");
      address = value.toString();
    }
    this.lex.needText(")");
    return address;
  }
  parseEnumSpec() {
    this.lex.advance();
    if (this.lex.kind === "ident" && !this.lex.peekText("{"))
      this.lex.advance();
    if (!this.lex.ifText("{"))
      return;
    let next = 0n;
    while (!this.lex.ifText("}")) {
      if (this.lex.atEnd())
        this.lex.throwHere("unterminated enum");
      const name = this.lex.needIdent();
      let value = next;
      if (this.lex.ifText("=")) {
        const expr = this.parseAssign();
        const folded = foldConst(expr);
        if (folded === null)
          this.lex.throwHere(`enum value for '${name}' is not a constant`);
        value = folded;
      }
      this.symbols.defineEnumConstant(name, value);
      next = value + 1n;
      if (!this.lex.ifText(",")) {
        this.lex.needText("}");
        break;
      }
    }
  }
  parseStructRef() {
    const isUnion = this.lex.text === "union";
    this.lex.advance();
    const name = this.lex.ifIdent() ?? "";
    const isDefinition = this.lex.ifText("{");
    const prior = name === "" ? null : this.symbols.lookupStruct(name);
    if (prior && !isDefinition)
      return prior;
    const type = prior?.fields === null ? prior : { kind: "struct", name, fields: null, size: 0 };
    if (name !== "" && type !== prior)
      this.symbols.declareStruct(name, type);
    if (isDefinition)
      this.parseStructBody(type, isUnion);
    return type;
  }
  parseStructBody(type, isUnion) {
    const fields = [];
    let size = 0;
    const place = (memberSize) => {
      const offset = isUnion ? 0 : size;
      size = isUnion ? Math.max(size, memberSize) : size + memberSize;
      return offset;
    };
    while (!this.lex.ifText("}")) {
      if (this.lex.atEnd())
        this.lex.throwHere("unterminated struct body");
      if (this.lex.ifText(";"))
        continue;
      const { base } = this.parseDeclSpec();
      if (base.kind === "struct" && this.lex.ifText(";")) {
        const offset = place(base.size);
        for (const f of base.fields ?? [])
          fields.push({ ...f, offset: offset + f.offset });
        continue;
      }
      do {
        const d = this.parseNamedDeclarator(base);
        this.parseAttributes(d.name);
        fields.push({ name: d.name, type: d.type, offset: place(Math.max(sizeOf(d.type), 1)) });
      } while (this.lex.ifText(","));
      this.lex.needText(";");
    }
    type.fields = fields;
    type.size = size;
  }
  composeBaseType(parts) {
    const has = (s) => parts.includes(s);
    const countLong = parts.filter((p) => p === "long").length;
    if (has("void"))
      return { kind: "base", base: "void" };
    if (has("_Bool"))
      return { kind: "base", base: "bool" };
    if (has("char")) {
      if (has("signed"))
        return { kind: "base", base: "schar" };
      if (has("unsigned"))
        return { kind: "base", base: "uchar" };
      return { kind: "base", base: "char" };
    }
    if (has("float"))
      return { kind: "base", base: "float" };
    if (has("double"))
      return { kind: "base", base: "double" };
    if (has("short"))
      return { kind: "base", base: has("unsigned") ? "ushort" : "short" };
    if (countLong >= 2)
      return { kind: "base", base: has("unsigned") ? "ullong" : "llong" };
    if (countLong === 1)
      return { kind: "base", base: has("unsigned") ? "ulong" : "long" };
    if (has("unsigned"))
      return { kind: "base", base: "uint" };
    if (has("signed") || has("int"))
      return { kind: "base", base: "int" };
    return { kind: "base", base: "int" };
  }
  parsePointers() {
    let stars = 0;
    let mode = null;
    for (;; ) {
      if (this.lex.ifText("*")) {
        stars++;
        continue;
      }
      const t = this.lex.text;
      if (this.lex.kind !== "ident" || !(STORAGE_KEYWORDS.has(t) || TYPE_QUAL_KEYWORDS.has(t)))
        return { stars, mode };
      if (t === "__global")
        mode = "global";
      else if (t === "__stack")
        mode = "stack";
      this.lex.advance();
    }
  }
  parseTypeName() {
    const { base } = this.parseDeclSpec();
    return this.parseDeclarator(base).type;
  }
  wrapPointers(base, stars) {
    let t = base;
    for (let i = 0;i < stars; i++)
      t = { kind: "pointer", to: t };
    return t;
  }
  parseBlock(pos) {
    const stmts = [];
    this.symbols.pushScope();
    while (!this.lex.ifText("}")) {
      if (this.lex.atEnd())
        this.lex.throwHere("unexpected end of file, expected '}'");
      stmts.push(this.parseStatement());
    }
    this.symbols.popScope();
    return { kind: "block", pos, stmts };
  }
  parseStatement() {
    const pos = this.pos();
    if (this.lex.ifText(";"))
      return { kind: "block", pos, stmts: [] };
    if (this.lex.ifText("{"))
      return this.parseBlock(pos);
    if (this.lex.peekIdent("return"))
      return this.parseReturn();
    if (this.lex.peekIdent("if"))
      return this.parseIf();
    if (this.lex.peekIdent("while"))
      return this.parseWhile();
    if (this.lex.peekIdent("do"))
      return this.parseDoWhile();
    if (this.lex.peekIdent("for"))
      return this.parseFor();
    if (this.lex.peekIdent("switch"))
      return this.parseSwitch();
    if (this.lex.peekIdent("push_pop"))
      return this.parsePushPop();
    if (this.lex.peekIdent("asm"))
      return this.parseAsm();
    if (this.lex.peekIdent("break")) {
      this.lex.advance();
      this.lex.needText(";");
      return { kind: "break", pos };
    }
    if (this.lex.peekIdent("continue")) {
      this.lex.advance();
      this.lex.needText(";");
      return { kind: "continue", pos };
    }
    if (this.lex.peekIdent("goto")) {
      this.lex.advance();
      const label = this.lex.needIdent();
      this.lex.needText(";");
      return { kind: "goto", pos, label };
    }
    if (this.lex.peekIdent("case")) {
      this.lex.advance();
      const value = this.parseExpression();
      this.lex.needText(":");
      return { kind: "case", pos, value };
    }
    if (this.lex.peekIdent("default")) {
      this.lex.advance();
      this.lex.needText(":");
      return { kind: "default", pos };
    }
    if (this.lex.kind === "ident" && this.lex.at(1).text === ":") {
      const name = this.lex.needIdent();
      this.lex.advance();
      return { kind: "label", pos, name };
    }
    if (this.lex.peekIdent("typedef")) {
      this.parseTypedef();
      return { kind: "block", pos, stmts: [] };
    }
    if (this.isDeclStart())
      return this.parseLocalDecl();
    const e = this.parseExpressionWithComma();
    this.lex.needText(";");
    return e;
  }
  isDeclStart() {
    const t = this.lex.text;
    if (this.lex.kind !== "ident")
      return false;
    if (BASE_TYPE_KEYWORDS.has(t))
      return true;
    if (STORAGE_KEYWORDS.has(t))
      return true;
    if (TYPE_QUAL_KEYWORDS.has(t))
      return true;
    if (t === "struct" || t === "union" || t === "enum" || t === "typedef")
      return true;
    if (this.symbols.hasTypedef(t))
      return true;
    return false;
  }
  parseLocalDecl() {
    const pos = this.pos();
    const ts = this.parseDeclSpec();
    if (this.lex.ifText(";"))
      return { kind: "block", pos, stmts: [] };
    const stmts = [];
    for (;; ) {
      const declPos = this.pos();
      const { name, type } = this.parseNamedDeclarator(ts.base);
      if (ts.storage === "static") {
        this.parseStaticLocal(name, type, declPos);
      } else {
        const init = this.parseAutoLocal({
          name,
          type,
          pos: declPos,
          storage: ts.storage,
          address: null,
          linkFile: null,
          initializer: null
        });
        if (init)
          stmts.push(init);
      }
      if (!this.lex.ifText(","))
        break;
    }
    this.lex.needText(";");
    return { kind: "block", pos, stmts };
  }
  parseAutoLocal(declared) {
    this.symbols.declareVariable(declared);
    const value = this.lex.ifText("=") ? this.parseInitializerFor(declared.type) : null;
    const type = completeArray(declared.type, value);
    const local = type === declared.type ? declared : { ...declared, type };
    this.symbols.declareVariable(local);
    this.currentFunctionLocals.push(local);
    if (value === null)
      return null;
    const { pos, name } = local;
    if (value.kind === "list" || type.kind === "array")
      return { kind: "init", pos, variable: local, value };
    return { kind: "assign", pos, target: { kind: "var", pos, name, resolved: local }, value: value.expr };
  }
  parseStaticLocal(name, type, pos) {
    const declared = {
      name: `__v_${this.staticLocals.length}_${this.currentFunctionName}`,
      type,
      pos,
      storage: "static",
      address: null,
      linkFile: null,
      initializer: null
    };
    this.symbols.declareVariable(declared, name);
    const initializer = this.lex.ifText("=") ? this.parseInitializerFor(type) : null;
    const variable = { ...declared, type: completeArray(type, initializer), initializer };
    this.symbols.declareVariable(variable, name);
    this.staticLocals.push(variable);
  }
  parseInitializerFor(type) {
    return normalizeInitializer(type, this.parseInitializer(), (message) => this.lex.throwHere(message));
  }
  parseInitializer() {
    if (!this.lex.ifText("{"))
      return { kind: "expr", expr: this.parseAssign() };
    const items = [];
    while (!this.lex.ifText("}")) {
      const path = this.parseDesignators();
      items.push({ path, value: this.parseInitializer() });
      if (this.lex.ifText(","))
        continue;
      this.lex.needText("}");
      break;
    }
    return { kind: "list", items };
  }
  parseDesignators() {
    const path = [];
    for (;; ) {
      if (this.lex.ifText("[")) {
        path.push({ kind: "index", index: foldConst(this.parseTernary()) });
        this.lex.needText("]");
      } else if (this.lex.ifText(".")) {
        path.push({ kind: "field", field: this.lex.needIdent() });
      } else {
        break;
      }
    }
    if (path.length > 0)
      this.lex.needText("=");
    return path;
  }
  parseSwitch() {
    const pos = this.pos();
    this.lex.advance();
    this.lex.needText("(");
    const expr = this.parseExpressionWithComma();
    this.lex.needText(")");
    const body = this.parseStatement();
    return { kind: "switch", pos, expr, body };
  }
  parseAsm() {
    const pos = this.pos();
    this.lex.advance();
    if (this.lex.ifText("(")) {
      const parts = [];
      while (!this.lex.ifText(")")) {
        if (this.lex.atEnd())
          this.lex.throwHere("unterminated asm(...)");
        parts.push(this.lex.text);
        this.lex.advance();
      }
      this.lex.ifText(";");
      return { kind: "asm", pos, text: parts.join(" ") };
    }
    this.lex.needText("{");
    const parts = [];
    let depth = 1;
    let lastLine = this.lex.line;
    let lastFile = this.lex.fileName;
    let lastColEnd = -1;
    while (depth > 0) {
      if (this.lex.atEnd())
        this.lex.throwHere("unterminated asm { ... }");
      if (this.lex.peekText("{"))
        depth++;
      else if (this.lex.peekText("}")) {
        depth--;
        if (depth === 0)
          break;
      }
      const tok = this.lex.token;
      let sep;
      if (tok.line !== lastLine || tok.fileName !== lastFile)
        sep = `
`;
      else if (tok.column === lastColEnd)
        sep = "";
      else
        sep = " ";
      parts.push(sep, tok.text);
      lastLine = tok.line;
      lastFile = tok.fileName;
      lastColEnd = tok.column + tok.text.length;
      this.lex.advance();
    }
    this.lex.advance();
    return { kind: "asm", pos, text: parts.join("").trimStart() };
  }
  parseReturn() {
    const pos = this.pos();
    this.lex.advance();
    let value = null;
    if (!this.lex.peekText(";"))
      value = this.parseExpressionWithComma();
    this.lex.needText(";");
    return { kind: "return", pos, value };
  }
  parseIf() {
    const pos = this.pos();
    this.lex.advance();
    this.lex.needText("(");
    const cond = this.parseExpressionWithComma();
    this.lex.needText(")");
    const then = this.parseStatement();
    let els = null;
    if (this.lex.peekIdent("else")) {
      this.lex.advance();
      els = this.parseStatement();
    }
    return { kind: "if", pos, cond, then, else: els };
  }
  parseWhile() {
    const pos = this.pos();
    this.lex.advance();
    this.lex.needText("(");
    const cond = this.parseExpressionWithComma();
    this.lex.needText(")");
    const body = this.parseStatement();
    return { kind: "while", pos, cond, body };
  }
  parseDoWhile() {
    const pos = this.pos();
    this.lex.advance();
    const body = this.parseStatement();
    if (!this.lex.peekIdent("while"))
      this.lex.throwUnexpected("expected 'while'");
    this.lex.advance();
    this.lex.needText("(");
    const cond = this.parseExpressionWithComma();
    this.lex.needText(")");
    this.lex.needText(";");
    return { kind: "do", pos, body, cond };
  }
  parseFor() {
    const pos = this.pos();
    this.lex.advance();
    this.lex.needText("(");
    let init = null;
    if (!this.lex.ifText(";")) {
      if (this.isDeclStart())
        init = this.parseLocalDecl();
      else {
        init = this.parseExpressionWithComma();
        this.lex.needText(";");
      }
    }
    let cond = null;
    if (!this.lex.ifText(";")) {
      cond = this.parseExpressionWithComma();
      this.lex.needText(";");
    }
    let step = null;
    if (!this.lex.peekText(")"))
      step = this.parseExpressionWithComma();
    this.lex.needText(")");
    const body = this.parseStatement();
    return { kind: "for", pos, init, cond, step, body };
  }
  parseExpressionWithComma() {
    let e = this.parseExpression();
    while (this.lex.peekText(",")) {
      const pos = this.pos();
      this.lex.advance();
      const rhs = this.parseExpression();
      e = { kind: "binary", pos, op: "comma", lhs: e, rhs };
    }
    return e;
  }
  parsePushPop() {
    const pos = this.pos();
    this.lex.advance();
    this.lex.needText("(");
    const regs = [];
    if (!this.lex.ifText(")")) {
      for (;; ) {
        regs.push(this.parseAssign());
        if (this.lex.ifText(")"))
          break;
        this.lex.needText(",");
      }
    }
    this.lex.needText("{");
    const body = this.parseBlock(pos);
    return { kind: "pushPop", pos, regs, body };
  }
  parseExpression() {
    return this.parseAssign();
  }
  parseAssign() {
    const pos = this.pos();
    const lhs = this.parseTernary();
    if (this.lex.ifText("=")) {
      const rhs = this.parseAssign();
      return { kind: "assign", pos, target: lhs, value: rhs };
    }
    for (const [op, bop] of COMPOUND_ASSIGN) {
      if (this.lex.ifText(op)) {
        const rhs = this.parseAssign();
        return { kind: "compound", pos, op: bop, target: lhs, value: rhs };
      }
    }
    return lhs;
  }
  parseTernary() {
    const pos = this.pos();
    const cond = this.parseLogicalOr();
    if (this.lex.ifText("?")) {
      const a = this.parseAssign();
      this.lex.needText(":");
      const b = this.parseAssign();
      return { kind: "ternary", pos, cond, then: a, else: b };
    }
    return cond;
  }
  parseLogicalOr() {
    return this.parseLeftAssoc("logor", ["||"], () => this.parseLogicalAnd());
  }
  parseLogicalAnd() {
    return this.parseLeftAssoc("logand", ["&&"], () => this.parseBitOr());
  }
  parseBitOr() {
    return this.parseLeftAssoc("or", ["|"], () => this.parseBitXor());
  }
  parseBitXor() {
    return this.parseLeftAssoc("xor", ["^"], () => this.parseBitAnd());
  }
  parseBitAnd() {
    return this.parseLeftAssoc("and", ["&"], () => this.parseEquality());
  }
  parseEquality() {
    return this.parseLeftAssocMap([["==", "eq"], ["!=", "ne"]], () => this.parseRelational());
  }
  parseRelational() {
    return this.parseLeftAssocMap([["<=", "le"], [">=", "ge"], ["<", "lt"], [">", "gt"]], () => this.parseShift());
  }
  parseShift() {
    return this.parseLeftAssocMap([["<<", "shl"], [">>", "shr"]], () => this.parseAdditive());
  }
  parseAdditive() {
    return this.parseLeftAssocMap([["+", "add"], ["-", "sub"]], () => this.parseMultiplicative());
  }
  parseMultiplicative() {
    return this.parseLeftAssocMap([["*", "mul"], ["/", "div"], ["%", "mod"]], () => this.parseUnary());
  }
  parseLeftAssoc(op, tokens, next) {
    let lhs = next();
    for (;; ) {
      const pos = this.pos();
      const match = tokens.find((t) => this.lex.peekText(t));
      if (match === undefined)
        break;
      this.lex.advance();
      const rhs = next();
      lhs = { kind: "binary", pos, op, lhs, rhs };
    }
    return lhs;
  }
  parseLeftAssocMap(map, next) {
    let lhs = next();
    outer:
      for (;; ) {
        const pos = this.pos();
        for (const [tok, op] of map) {
          if (this.lex.peekText(tok)) {
            this.lex.advance();
            const rhs = next();
            lhs = { kind: "binary", pos, op, lhs, rhs };
            continue outer;
          }
        }
        break;
      }
    return lhs;
  }
  parseUnary() {
    const pos = this.pos();
    if (this.lex.ifText("+")) {
      const arg = this.parseUnary();
      return { kind: "cast", pos, type: promote(exprType(arg)), arg };
    }
    for (const [tok, op] of UNARY_OPS) {
      if (this.lex.ifText(tok)) {
        const arg = this.parseUnary();
        return { kind: "unary", pos, op, arg };
      }
    }
    if (this.lex.peekText("(") && this.peekIsTypeAfterParen()) {
      this.lex.advance();
      const type = this.parseTypeName();
      this.lex.needText(")");
      return { kind: "cast", pos, type, arg: this.parseUnary() };
    }
    return this.parsePostfix();
  }
  peekIsTypeAfterParen() {
    const t1 = this.lex.at(1);
    if (t1.kind !== "ident")
      return false;
    const name = t1.text;
    if (BASE_TYPE_KEYWORDS.has(name))
      return true;
    if (TYPE_QUAL_KEYWORDS.has(name))
      return true;
    if (name === "struct" || name === "union" || name === "enum")
      return true;
    if (this.symbols.hasTypedef(name))
      return true;
    return false;
  }
  parsePostfix() {
    let node = this.parsePrimary();
    for (;; ) {
      const pos = this.pos();
      if (this.lex.ifText("(")) {
        const args = [];
        if (!this.lex.ifText(")")) {
          for (;; ) {
            args.push(this.parseAssign());
            if (!this.lex.ifText(","))
              break;
          }
          this.lex.needText(")");
        }
        node = { kind: "call", pos, target: node, args };
        continue;
      }
      if (this.lex.ifText("[")) {
        const index = this.parseExpressionWithComma();
        this.lex.needText("]");
        const plus = { kind: "binary", pos, op: "add", lhs: node, rhs: index };
        node = { kind: "unary", pos, op: "deref", arg: plus };
        continue;
      }
      if (this.lex.peekText(".") || this.lex.peekText("->")) {
        const arrow = this.lex.peekText("->");
        this.lex.advance();
        const field = this.lex.needIdent();
        node = { kind: "member", pos, object: node, field, arrow };
        continue;
      }
      if (this.lex.ifText("++")) {
        node = { kind: "unary", pos, op: "postinc", arg: node };
        continue;
      }
      if (this.lex.ifText("--")) {
        node = { kind: "unary", pos, op: "postdec", arg: node };
        continue;
      }
      break;
    }
    return node;
  }
  parsePrimary() {
    const pos = this.pos();
    if (this.lex.kind === "integer") {
      const { text, integer = 0n, suffix = "" } = this.lex.token;
      const literal = integerLiteral(text, integer, suffix);
      if (literal === null)
        this.lex.throwHere(`invalid suffix "${suffix}" on integer constant`);
      this.lex.advance();
      return { kind: "const", pos, ...literal };
    }
    if (this.lex.kind === "string2") {
      let value = "";
      while (this.lex.kind === "string2") {
        value += decodeEscapes(this.lex.text);
        this.lex.advance();
      }
      return { kind: "const", pos, type: { kind: "pointer", to: CHAR }, value };
    }
    if (this.lex.kind === "string1") {
      const value = BigInt(decodeEscapes(this.lex.text).charCodeAt(0) || 0);
      this.lex.advance();
      return { kind: "const", pos, type: INT, value };
    }
    if (this.lex.ifText("(")) {
      const e = this.parseExpressionWithComma();
      this.lex.needText(")");
      return e;
    }
    if (this.lex.peekIdent("sizeof")) {
      this.lex.advance();
      let size;
      if (this.lex.peekText("(") && this.peekIsTypeAfterParen()) {
        this.lex.advance();
        size = Math.max(sizeOf(this.parseTypeName()), 1);
        this.lex.needText(")");
      } else {
        size = sizeOfExpr(this.parseUnary());
      }
      return { kind: "const", pos, type: UINT, value: BigInt(size) };
    }
    if (this.lex.kind === "ident") {
      const name = this.lex.text;
      this.lex.advance();
      const enumValue = this.symbols.lookupEnumConstant(name);
      if (enumValue !== null) {
        return { kind: "const", pos, type: INT, value: enumValue };
      }
      const resolved = this.symbols.lookupVariable(name) ?? this.undeclaredBuiltin(name, pos);
      return { kind: "var", pos, name: resolved?.name ?? name, resolved };
    }
    this.lex.throwUnexpected("expected expression");
  }
  undeclaredBuiltin(name, pos) {
    const type = this.lex.peekText("(") ? null : builtinFunctionType(name);
    return type && { name, type, pos, storage: "extern", address: null, linkFile: null, initializer: null };
  }
  pos() {
    return { file: this.lex.fileName, line: this.lex.line, column: this.lex.column };
  }
}
function arrayOf(base, dims) {
  return dims.reduceRight((of, length) => ({ kind: "array", of, length }), base);
}
var COMPOUND_ASSIGN = [
  ["+=", "add"],
  ["-=", "sub"],
  ["*=", "mul"],
  ["/=", "div"],
  ["%=", "mod"],
  ["<<=", "shl"],
  [">>=", "shr"],
  ["&=", "and"],
  ["|=", "or"],
  ["^=", "xor"]
];
var UNARY_OPS = [
  ["++", "preinc"],
  ["--", "predec"],
  ["-", "neg"],
  ["!", "not"],
  ["~", "bnot"],
  ["*", "deref"],
  ["&", "addr"]
];
var SIMPLE_ESCAPES = {
  a: "\x07",
  b: "\b",
  e: "\x1B",
  f: "\f",
  n: `
`,
  r: "\r",
  t: "\t",
  v: "\v"
};
function decodeEscapes(text) {
  return text.slice(1, -1).replace(/\\(?:x([0-9a-fA-F]+)|([0-7]{1,3})|([^]))/g, (_, hex, octal, char) => {
    if (hex !== undefined)
      return String.fromCharCode(parseInt(hex, 16));
    if (octal !== undefined)
      return String.fromCharCode(parseInt(octal, 8));
    return SIMPLE_ESCAPES[char] ?? char;
  });
}

// src/runtime/printf.ts
var VA_ARGS_WORDS = 16;
var PRINTF_FEATURES = ["I", "UNSIGNED", "HEX", "LONG", "WIDTH", "RESULT"];
function printfSource(features) {
  return [...features].map((f) => `#define __PRINTF_${f}
`).join("") + PRINTF_SOURCE;
}
var PRINTF_SOURCE = `
// Auto-generated by c8080-js: mini printf/sprintf runtime.
int __va_args[${VA_ARGS_WORDS}];
char *__printf_out_ptr;
#ifdef __PRINTF_RESULT
int __printf_count;
#endif

int __printf_putchar(int c) {
#ifdef __PRINTF_RESULT
    __printf_count = __printf_count + 1;
#endif
    if (__printf_out_ptr == (char*)0) { putchar(c); return 0; }
    *__printf_out_ptr = c;
    __printf_out_ptr = __printf_out_ptr + 1;
    return 0;
}

#if defined(__PRINTF_UNSIGNED) || defined(__PRINTF_HEX) || defined(__PRINTF_LONG) || defined(__PRINTF_WIDTH)
#ifdef __PRINTF_HEX
unsigned char __printf_base;
char __printf_letter; // what to add to 10 to get the digit A
#define __BASE __printf_base
#define __DIGIT(D) ((D) < 10 ? '0' + (D) : __printf_letter + (D))
#else
#define __BASE 10
#define __DIGIT(D) ('0' + (D))
#endif

#ifdef __PRINTF_WIDTH
int __printf_width;
char __printf_fill; // ' ', '0', or '-' for spaces on the right

int __printf_repeat(char c, int count) {
    while (count > 0) { __printf_putchar(c); count = count - 1; }
    return 0;
}
#endif

// Print the text in a field; sign is '-' or 0.
int __printf_field(char *text, char sign, int count) {
#ifdef __PRINTF_WIDTH
    int pad;
    pad = __printf_width - count;
    if (sign) pad = pad - 1;
    if (__printf_fill == ' ') pad = __printf_repeat(' ', pad);
#endif
    if (sign) __printf_putchar(sign);
#ifdef __PRINTF_WIDTH
    if (__printf_fill == '0') pad = __printf_repeat('0', pad);
#endif
    while (count > 0) {
        __printf_putchar(*text);
        text = text + 1;
        count = count - 1;
    }
#ifdef __PRINTF_WIDTH
    __printf_repeat(' ', pad);
#endif
    return 0;
}

int __printf_putunsigned(char sign, unsigned rest) {
    char buf[5];
    char *text;
    int digit;
    text = buf + 5;
    do {
        digit = rest % __BASE;
        text = text - 1;
        *text = __DIGIT(digit);
        rest = rest / __BASE;
    } while (rest != 0);
    __printf_field(text, sign, buf + 5 - text);
    return 0;
}

int __printf_putint(int val) {
    if (val < 0) __printf_putunsigned('-', -val);
    else __printf_putunsigned(0, val);
    return 0;
}

#ifdef __PRINTF_LONG
int __printf_putulong(char sign, unsigned long rest) {
    char buf[10];
    char *text;
    int digit;
    text = buf + 10;
    do {
        digit = rest % __BASE;
        text = text - 1;
        *text = __DIGIT(digit);
        rest = rest / __BASE;
    } while (rest != 0);
    __printf_field(text, sign, buf + 10 - text);
    return 0;
}

int __printf_putlong(long val) {
    if (val < 0) __printf_putulong('-', -val);
    else __printf_putulong(0, val);
    return 0;
}
#endif
#else
int __printf_putint(int val) {
    char buf[6];
    int j;
    unsigned rest;
    rest = val;
    if (val < 0) { __printf_putchar('-'); rest = -val; }
    if (rest == 0) { __printf_putchar('0'); return 0; }
    j = 0;
    while (rest != 0) {
        buf[j] = '0' + (rest % 10);
        j = j + 1;
        rest = rest / 10;
    }
    while (j > 0) {
        j = j - 1;
        __printf_putchar(buf[j]);
    }
    return 0;
}
#endif

#ifdef __PRINTF_I
#define __IS_SIGNED(C) ((C) == 'd' || (C) == 'i')
#else
#define __IS_SIGNED(C) ((C) == 'd')
#endif
#ifdef __PRINTF_HEX
#define __IS_UNSIGNED(C) ((C) == 'u' || (C) == 'x' || (C) == 'X')
#else
#define __IS_UNSIGNED(C) ((C) == 'u')
#endif

#ifdef __PRINTF_HEX
int __printf_setbase(int c) {
    __printf_base = 10;
    if (c == 'x' || c == 'X') {
        __printf_base = 16;
        __printf_letter = c - ('x' - 'a') - 10;
    }
    return 0;
}
#endif

int __printf_core(char *fmt) {
    int i;
    int c;
    char *s;
    i = 0;
    while (*fmt != 0) {
        c = *fmt;
        fmt = fmt + 1;
        if (c != '%') {
            __printf_putchar(c);
            continue;
        }
        c = *fmt;
#ifdef __PRINTF_WIDTH
        __printf_width = 0;
        __printf_fill = ' ';
        while (c == '-' || c == '0') {
            if (__printf_fill != '-') __printf_fill = c;
            fmt = fmt + 1;
            c = *fmt;
        }
        while (c >= '0' && c <= '9') {
            __printf_width = __printf_width * 10 + c - '0';
            fmt = fmt + 1;
            c = *fmt;
        }
#endif
        if (c == 0) break;
        fmt = fmt + 1;
#ifdef __PRINTF_HEX
        __printf_setbase(c);
#endif
        if (__IS_SIGNED(c)) { __printf_putint(__va_args[i]); i = i + 1; }
        else if (c == 's') {
            s = (char*)__va_args[i];
            i = i + 1;
#ifdef __PRINTF_WIDTH
            c = 0;
            while (s[c] != 0) c = c + 1;
            __printf_field(s, 0, c);
#else
            while (*s != 0) { __printf_putchar(*s); s = s + 1; }
#endif
        }
#ifdef __PRINTF_WIDTH
        else if (c == 'c') { __printf_field((char*)&__va_args[i], 0, 1); i = i + 1; }
#else
        else if (c == 'c') { __printf_putchar(__va_args[i]); i = i + 1; }
#endif
#if defined(__PRINTF_UNSIGNED) || defined(__PRINTF_HEX)
        else if (__IS_UNSIGNED(c)) { __printf_putunsigned(0, __va_args[i]); i = i + 1; }
#endif
#ifdef __PRINTF_LONG
        else if (c == 'l' && (__IS_SIGNED(*fmt) || __IS_UNSIGNED(*fmt))) {
#ifdef __PRINTF_HEX
            __printf_setbase(*fmt);
#endif
            if (__IS_SIGNED(*fmt)) __printf_putlong(*(long*)&__va_args[i]);
            else __printf_putulong(0, *(long*)&__va_args[i]);
            fmt = fmt + 1;
            i = i + 2;
        }
#endif
        else if (c == '%') { __printf_putchar('%'); }
        else { __printf_putchar('%'); __printf_putchar(c); }
    }
    return 0;
}

int printf(char *fmt, ...) {
    __printf_out_ptr = (char*)0;
#ifdef __PRINTF_RESULT
    __printf_count = 0;
    __printf_core(fmt);
    return __printf_count;
#else
    __printf_core(fmt);
    return 0;
#endif
}

int sprintf(char *buf, char *fmt, ...) {
    char *start;
    start = buf;
    __printf_out_ptr = buf;
    __printf_core(fmt);
    *__printf_out_ptr = 0;
    return __printf_out_ptr - start;
}
`;

// src/runtime/printf-format.ts
var FORMAT_INDEX = { printf: 0, sprintf: 1 };
function printfUse(program, builtin) {
  const features = new Set;
  const warnings = [];
  const visitCall = (name, call) => {
    const index = FORMAT_INDEX[name];
    const format = call.args[index];
    const texts = format ? literals(format) : null;
    if (texts === null) {
      PRINTF_FEATURES.filter((f) => f !== "RESULT").forEach((f) => features.add(f));
      return;
    }
    for (const text of texts) {
      const specs = parseFormat(text);
      for (const spec of specs)
        spec.features?.forEach((f) => features.add(f));
      const problem = findProblem(specs, call.args.slice(index + 1));
      if (problem)
        warnings.push(`${call.pos.file}:${call.pos.line}:${call.pos.column}: ${name}: ${problem}`);
    }
  };
  const visit = (n, unused = false) => {
    if (n.kind === "var" && builtin.has(n.name) && n.name in FORMAT_INDEX)
      PRINTF_FEATURES.forEach((f) => features.add(f));
    const name = n.kind === "call" ? calledName(n) : null;
    if (n.kind !== "call" || name === null || !builtin.has(name) || !(name in FORMAT_INDEX)) {
      for (const child of childNodes(n))
        visit(child, valueIsUnused(n, child, unused));
      return;
    }
    if (name === "printf" && !unused)
      features.add("RESULT");
    visitCall(name, n);
    for (const arg of n.args)
      visit(arg);
  };
  for (const f of program.functions)
    if (f.body)
      visit(f.body, true);
  for (const g of program.globals)
    if (g.initializer)
      for (const e of initializerExprs(g.initializer))
        visit(e);
  return { features, warnings };
}
function literals(n) {
  if (n.kind === "const")
    return typeof n.value === "string" ? [n.value] : null;
  if (n.kind === "cast")
    return literals(n.arg);
  if (n.kind !== "ternary")
    return null;
  const then = literals(n.then);
  const otherwise = literals(n.else);
  return then && otherwise && [...then, ...otherwise];
}
function parseFormat(format) {
  const specs = [];
  for (const [text, flags, width, modifier, letter] of format.matchAll(/%([-+ #0]*)([\d.*]*)([hlLqjzt]*)([^]?)/g)) {
    if (text === "%%")
      continue;
    const long = modifier === "l";
    const supported = /^[-0]*$/.test(flags) && /^\d*$/.test(width) && (modifier === "" ? /^[diuxXsc]$/ : /^l[diuxX]$/).test(modifier + letter);
    const features = [];
    if (letter === "i")
      features.push("I");
    if (letter === "u" && !long)
      features.push("UNSIGNED");
    if (letter === "x" || letter === "X")
      features.push("HEX");
    if (long)
      features.push("LONG");
    if (flags || width)
      features.push("WIDTH");
    specs.push({ text, long, features: supported ? features : null });
  }
  return specs;
}
function findProblem(specs, args) {
  const unsupported = specs.find(({ features }) => features === null);
  if (unsupported)
    return `'${unsupported.text}' is not supported and is printed as it is`;
  if (specs.length !== args.length) {
    return `the format takes ${specs.length} argument${specs.length === 1 ? "" : "s"}, but ${args.length} given`;
  }
  for (const [i, { text, long }] of specs.entries()) {
    const type = exprType(args[i]);
    const size = isWideType(type) ? sizeOf(type) : 2;
    if (size !== (long ? 4 : 2))
      return `'${text}' takes ${long ? 4 : 2} bytes, but argument ${i + 1} has ${size}`;
  }
  return null;
}

// src/runtime/link.ts
var PRINTF_NAMES = ["printf", "sprintf", "__printf_core", "__printf_putchar", "__printf_putint"];
function linkBuiltins(program) {
  const defined = new Set(program.functions.filter((f) => f.body !== null).map((f) => f.name));
  const called = collectReferencedNames(program);
  const missing = new Set(PRINTF_NAMES.filter((name) => called.has(name) && !defined.has(name)));
  if (missing.size === 0)
    return { program, warnings: [] };
  const { features, warnings } = printfUse(program, missing);
  const runtime = parseEmbedded(printfSource(features));
  return {
    program: {
      ...program,
      functions: [...program.functions, ...runtime.functions.filter((f) => !defined.has(f.name))],
      globals: [...program.globals, ...runtime.globals]
    },
    warnings
  };
}
function parseEmbedded(source) {
  const fs = new MemoryFileSystem({ "/__builtin.c": source });
  const pp = new Preprocessor({ fs });
  pp.openFile("/__builtin.c");
  return new Parser(new Lex(pp)).parseProgram();
}

// src/codegen/i8080/long.ts
var RAL = ["E", "D"].map((r) => `
    MOV   A,${r}
    RAL
    MOV   ${r},A`).join("");
var RAR = ["D", "E", "H", "L"].map((r) => `
    MOV   A,${r}
    RAR
    MOV   ${r},A`).join("");
function bytewise(name, low, high = low) {
  return `
${name}:
    MOV   B,H
    MOV   C,L
    POP   H
    XTHL
    MOV   A,L
    ${low}   C
    MOV   C,A
    MOV   A,H
    ${high}   B
    MOV   B,A
    POP   H
    XTHL
    MOV   A,L
    ${high}   E
    MOV   E,A
    MOV   A,H
    ${high}   D
    MOV   D,A
    MOV   H,B
    MOV   L,C
    RET
`;
}
function less(name, signed) {
  return `
${name}:
    MOV   B,H
    MOV   C,L
    POP   H
    XTHL
    MOV   A,L
    SUB   C
    MOV   A,H
    SBB   B
    POP   H
    XTHL
    MOV   A,L
    SBB   E
    MOV   A,H
    SBB   D${signed ? `
    RAR
    XRA   H
    XRA   D
    RAL` : ""}
    RET
`;
}
function shift(name, step) {
  return `
${name}:
    MOV   A,L
    POP   B
    POP   H
    POP   D
    PUSH  B
    ANI   31
    RZ
    MOV   B,A
.L32shift:${step}
    DCR   B
    JNZ   .L32shift
    RET
`;
}
var LONG_HELPERS = {
  __o_load_32: `
__o_load_32:
    MOV   E,M
    INX   H
    MOV   D,M
    INX   H
    MOV   A,M
    INX   H
    MOV   H,M
    MOV   L,A
    XCHG
    RET
`,
  __o_store_32: `
__o_store_32:
    MOV   B,H
    MOV   C,L
    POP   H
    XTHL
    MOV   M,C
    INX   H
    MOV   M,B
    INX   H
    MOV   M,E
    INX   H
    MOV   M,D
    MOV   H,B
    MOV   L,C
    RET
`,
  __o_store_64: `
__o_store_64:
    MOV   B,H
    MOV   C,L
    POP   H
    XTHL
    MOV   M,C
    INX   H
    MOV   M,B
    INX   H
    MOV   M,E
    INX   H
    MOV   M,D
    INX   H
    MOV   M,A
    INX   H
    MOV   M,A
    INX   H
    MOV   M,A
    INX   H
    MOV   M,A
    MOV   H,B
    MOV   L,C
    RET
`,
  __o_add_32: bytewise("__o_add_32", "ADD", "ADC"),
  __o_sub_32: bytewise("__o_sub_32", "SUB", "SBB"),
  __o_and_32: bytewise("__o_and_32", "ANA"),
  __o_or_32: bytewise("__o_or_32", "ORA"),
  __o_xor_32: bytewise("__o_xor_32", "XRA"),
  __o_less_u32: less("__o_less_u32", false),
  __o_less_i32: less("__o_less_i32", true),
  __o_equal_32: `
__o_equal_32:
    MOV   B,H
    MOV   C,L
    POP   H
    XTHL
    MOV   A,L
    XRA   C
    MOV   C,A
    MOV   A,H
    XRA   B
    ORA   C
    MOV   C,A
    POP   H
    XTHL
    MOV   A,L
    XRA   E
    ORA   C
    MOV   C,A
    MOV   A,H
    XRA   D
    ORA   C
    RET
`,
  __o_shl_32: shift("__o_shl_32", `
    DAD   H${RAL}`),
  __o_shr_u32: shift("__o_shr_u32", `
    ORA   A${RAR}`),
  __o_shr_i32: shift("__o_shr_i32", `
    MOV   A,D
    RAL${RAR}`),
  __o_inc_32: `
__o_inc_32:
    INX   H
    MOV   A,H
    ORA   L
    RNZ
    INX   D
    RET
`,
  __o_dec_32: `
__o_dec_32:
    MOV   A,H
    ORA   L
    DCX   H
    RNZ
    DCX   D
    RET
`,
  __o_not_32: `
__o_not_32:${["L", "H", "E", "D"].map((r) => `
    MOV   A,${r}
    CMA
    MOV   ${r},A`).join("")}
    RET
`,
  __o_neg_32: `
__o_neg_32:
    CALL  __o_not_32
    CALL  __o_inc_32
    RET
`,
  __o_right_32: `
__o_right_32:
    DS    4
`,
  __o_left_32: `
__o_left_32:
    DS    4
`,
  __o_rest_32: `
__o_rest_32:
    DS    4
`,
  __o_operands_32: `
__o_operands_32:
    SHLD  __o_right_32
    XCHG
    SHLD  __o_right_32+2
    POP   D
    POP   B
    POP   H
    SHLD  __o_left_32
    POP   H
    SHLD  __o_left_32+2
    PUSH  B
    PUSH  D
    RET
`,
  __o_next_bit_32: `
__o_next_bit_32:
    LHLD  __o_left_32
    DAD   H
    SHLD  __o_left_32
    LHLD  __o_left_32+2
    MOV   A,L
    RAL
    MOV   L,A
    MOV   A,H
    RAL
    MOV   H,A
    SHLD  __o_left_32+2
    RET
`,
  __o_mul_32: `
__o_mul_32:
    CALL  __o_operands_32
    LXI   H,0
    LXI   D,0
    MVI   B,32
.L32mul:
    DAD   H${RAL}
    PUSH  H
    CALL  __o_next_bit_32
    POP   H
    JNC   .L32mulskip
    PUSH  D
    XCHG
    LHLD  __o_right_32
    DAD   D
    POP   D
    LDA   __o_right_32+2
    ADC   E
    MOV   E,A
    LDA   __o_right_32+3
    ADC   D
    MOV   D,A
.L32mulskip:
    DCR   B
    JNZ   .L32mul
    RET
`,
  __o_divide_32: `
__o_divide_32:
    LXI   H,0
    LXI   D,0
    MVI   B,32
.L32div:
    PUSH  H
    CALL  __o_next_bit_32
    POP   H${["L", "H"].map((r) => `
    MOV   A,${r}
    RAL
    MOV   ${r},A`).join("")}${RAL}
    PUSH  D
    PUSH  H${["L", "H", "E", "D"].map((r, i) => `
    LDA   __o_right_32+${i}
    MOV   C,A
    MOV   A,${r}
    ${i === 0 ? "SUB" : "SBB"}   C
    MOV   ${r},A`).join("")}
    JC    .L32divless
    INX   SP
    INX   SP
    INX   SP
    INX   SP
    LDA   __o_left_32
    ORI   1
    STA   __o_left_32
    JMP   .L32divnext
.L32divless:
    POP   H
    POP   D
.L32divnext:
    DCR   B
    JNZ   .L32div
    SHLD  __o_rest_32
    XCHG
    SHLD  __o_rest_32+2
    LHLD  __o_left_32+2
    XCHG
    LHLD  __o_left_32
    RET
`,
  __o_div_u32: `
__o_div_u32:
    CALL  __o_operands_32
    CALL  __o_divide_32
    RET
`,
  __o_mod_u32: `
__o_mod_u32:
    CALL  __o_operands_32
    CALL  __o_divide_32
    LHLD  __o_rest_32+2
    XCHG
    LHLD  __o_rest_32
    RET
`,
  __o_abs_32: `
__o_abs_32:${["__o_right_32", "__o_left_32"].map((operand) => `
    LHLD  ${operand}+2
    XCHG
    LHLD  ${operand}
    MOV   A,D
    ORA   A
    CM    __o_neg_32
    SHLD  ${operand}
    XCHG
    SHLD  ${operand}+2`).join("")}
    RET
`,
  __o_div_i32: `
__o_div_i32:
    CALL  __o_operands_32
    LDA   __o_right_32+3
    MOV   C,A
    LDA   __o_left_32+3
    XRA   C
    PUSH  PSW
    CALL  __o_abs_32
    CALL  __o_divide_32
    POP   PSW
    CM    __o_neg_32
    RET
`,
  __o_mod_i32: `
__o_mod_i32:
    CALL  __o_operands_32
    LDA   __o_left_32+3
    ORA   A
    PUSH  PSW
    CALL  __o_abs_32
    CALL  __o_divide_32
    LHLD  __o_rest_32+2
    XCHG
    LHLD  __o_rest_32
    POP   PSW
    CM    __o_neg_32
    RET
`,
  __o_call_bc: `
__o_call_bc:
    PUSH  B
    RET
`
};

// src/codegen/i8080/compile.ts
function compileProgram(p, options = {}) {
  const warnings = [...checkProgram(p), ...longLongWarnings(p)];
  const linked = linkBuiltins(p);
  p = linked.program;
  warnings.push(...linked.warnings);
  const out = new Emitter(new SymbolNames(programNames(p)));
  const org = options.org ?? 256;
  const rk86 = options.target === "rk86";
  out.directive(`ORG ${toHex(org)}`);
  out.blank();
  const hasMain = p.functions.some((f) => f.name === "main" && f.body !== null);
  if (hasMain) {
    if (rk86) {
      out.instruction("CALL", "main");
      out.instruction("JMP", "0F86Ch");
    } else {
      out.instruction("JMP", "main");
    }
    out.blank();
  }
  for (const f of p.functions)
    out.recordFunction(f);
  for (const g of p.globals)
    out.declareGlobal(g);
  for (const f of addressTakenFunctions(p)) {
    if (f.storage === "stack" && frameLayout(f).size > 0)
      out.usePointerEntry(f.name);
  }
  const userFuncNames = new Set(p.functions.filter((f) => f.body !== null).map((f) => f.name));
  for (const f of p.functions) {
    if (f.body === null)
      continue;
    compileFunction(out, f, warnings);
    if (out.hasPointerEntry(f.name))
      emitPointerEntry(out, f);
    out.blank();
  }
  for (const name of collectReferencedNames({ functions: [], globals: p.globals }))
    out.noteReference(name);
  const helpers = rk86 ? { ...RUNTIME_HELPERS, ...RK86_CONSOLE_HELPERS } : RUNTIME_HELPERS;
  out.emitRuntimeHelpers(userFuncNames, helpers);
  out.emitStaticStack();
  out.emitGlobalsStorage(warnings);
  out.directive("END");
  return { asm: out.render(), warnings };
}
function compileFunction(out, f, warnings) {
  out.beginFunction(f);
  out.label(out.names.label(f.name));
  const lastParam = findLastIntParam(f);
  if (lastParam !== null) {
    const { type } = f.params[lastParam - 1];
    storeAt(out, paramAddr(out.names.unique(f.name), lastParam), isWideType(type) ? type : INT);
  }
  compileNode(out, f.body, warnings);
  if (!out.lastWasReturn())
    out.instruction("RET");
  out.endFunction();
}
function emitPointerEntry(out, f) {
  const words = frameWords(out, f);
  out.blank();
  out.label(out.functionPointer(f.name));
  const save = () => {
    for (const addr of words) {
      out.instruction("LHLD", addr);
      out.instruction("PUSH", "H");
    }
  };
  const argument = f.params.at(-1);
  if (argument)
    keepingValue(out, argument.type, save);
  else
    save();
  out.instruction("CALL", out.names.label(f.name));
  restoreFrame(out, f.type.kind === "function" ? f.type.ret : f.type, words);
  out.instruction("RET");
}
function frameWords(out, f) {
  const frame = frameAddr(out.names.unique(f.name));
  return Array.from({ length: frameLayout(f).size / 2 }, (_, i) => `${frame}+${i * 2}`);
}
function restoreFrame(out, returned, words) {
  keepingValue(out, returned, () => {
    for (const addr of [...words].reverse()) {
      out.instruction("POP", "H");
      out.instruction("SHLD", addr);
    }
  });
}
function findLastIntParam(f) {
  for (let i = f.params.length - 1;i >= 0; i--) {
    if (isIntLike(f.params[i].type) || isWideType(f.params[i].type))
      return i + 1;
  }
  return null;
}

class SymbolNames {
  spellings = new Map;
  constructor(names) {
    for (const name of names) {
      const key = name.toLowerCase();
      const known = this.spellings.get(key);
      if (!known)
        this.spellings.set(key, [name]);
      else if (!known.includes(name))
        known.push(name);
    }
  }
  unique(name) {
    const index = this.spellings.get(name.toLowerCase())?.indexOf(name) ?? 0;
    return index > 0 ? `__n${index}_${name}` : name;
  }
  label(name) {
    const unique = this.unique(name);
    return /^(high|low)$/i.test(unique) ? `__n_${unique}` : unique;
  }
}
function programNames(p) {
  const defined = [...p.functions, ...p.globals].map(({ name }) => name);
  const external = [...collectReferencedNames(p)].filter((name) => !defined.includes(name));
  return ["main", ...external, ...defined];
}
function paramAddr(func, n) {
  return `__a_${n}_${func.toLowerCase()}`;
}
function frameAddr(func) {
  return `__s_${func.toLowerCase()}`;
}
function compileNode(out, n, warnings) {
  switch (n.kind) {
    case "block":
      for (const s of n.stmts)
        compileNode(out, s, warnings);
      return;
    case "return":
      if (n.value !== null) {
        compileAs(out, n.value, out.currentReturnType(), warnings);
      }
      out.instruction("RET");
      return;
    case "asm":
      out.raw(indentAsmBlock(n.text));
      return;
    case "assign":
    case "compound":
      compileAssign(out, n, false, warnings);
      return;
    case "init":
      compileLocalInit(out, n.variable, n.value, warnings);
      return;
    case "if": {
      compileCondition(out, n.cond, warnings);
      const elseLabel = out.freshLabel("else");
      const endLabel = out.freshLabel("endif");
      out.instruction("JZ", n.else ? elseLabel : endLabel);
      compileNode(out, n.then, warnings);
      if (n.else) {
        out.instruction("JMP", endLabel);
        out.label(elseLabel);
        compileNode(out, n.else, warnings);
      }
      out.label(endLabel);
      return;
    }
    case "while": {
      const loopLabel = out.freshLabel("while");
      const endLabel = out.freshLabel("endwhile");
      out.beginLoop(loopLabel, endLabel);
      out.label(loopLabel);
      compileCondition(out, n.cond, warnings);
      out.instruction("JZ", endLabel);
      compileNode(out, n.body, warnings);
      out.instruction("JMP", loopLabel);
      out.label(endLabel);
      out.endLoop();
      return;
    }
    case "do": {
      const loopLabel = out.freshLabel("do");
      const contLabel = out.freshLabel("docont");
      const endLabel = out.freshLabel("enddo");
      out.beginLoop(contLabel, endLabel);
      out.label(loopLabel);
      compileNode(out, n.body, warnings);
      out.label(contLabel);
      compileCondition(out, n.cond, warnings);
      out.instruction("JNZ", loopLabel);
      out.label(endLabel);
      out.endLoop();
      return;
    }
    case "for": {
      const loopLabel = out.freshLabel("for");
      const contLabel = out.freshLabel("forcont");
      const endLabel = out.freshLabel("endfor");
      if (n.init)
        compileNode(out, n.init, warnings);
      out.beginLoop(contLabel, endLabel);
      out.label(loopLabel);
      if (n.cond) {
        compileCondition(out, n.cond, warnings);
        out.instruction("JZ", endLabel);
      }
      compileNode(out, n.body, warnings);
      out.label(contLabel);
      if (n.step)
        compileNode(out, n.step, warnings);
      out.instruction("JMP", loopLabel);
      out.label(endLabel);
      out.endLoop();
      return;
    }
    case "break": {
      const l = out.currentLoopEnd();
      if (l === null) {
        warnings.push("break outside loop");
        return;
      }
      out.instruction("JMP", l);
      return;
    }
    case "continue": {
      const l = out.currentLoopCont();
      if (l === null) {
        warnings.push("continue outside loop");
        return;
      }
      out.instruction("JMP", l);
      return;
    }
    case "switch":
      compileSwitch(out, n, warnings);
      return;
    case "label":
      out.label(out.gotoLabel(n.name));
      return;
    case "goto":
      out.instruction("JMP", out.gotoLabel(n.label));
      return;
    case "case":
    case "default":
      warnings.push(`${n.kind} outside of a switch`);
      return;
    default:
      if (isExpressionKind(n.kind)) {
        compileExpression(out, n, warnings);
        return;
      }
      warnings.push(`unhandled statement kind '${n.kind}'`);
      return;
  }
}
function formatOperands(operands) {
  return operands.replace(/,\s*/g, ", ");
}
function indentAsmBlock(text) {
  return text.split(`
`).map((line) => {
    const trimmed = line.trimStart();
    if (trimmed === "")
      return "";
    if (/^[A-Za-z_.][A-Za-z_.0-9]*:\s*$/.test(trimmed))
      return trimmed;
    return "    " + trimmed;
  }).join(`
`);
}
function isExpressionKind(k) {
  return k === "const" || k === "var" || k === "binary" || k === "unary" || k === "call" || k === "load" || k === "assign" || k === "compound" || k === "member" || k === "ternary" || k === "cast";
}
function compileExpression(out, n, warnings) {
  const folded = foldConst(n);
  if (folded !== null) {
    if (isWideType(exprType(n)))
      loadWideConst(out, folded);
    else
      out.instruction("LXI", `H,${toWord(folded)}`);
    return;
  }
  switch (n.kind) {
    case "const":
      if (typeof n.value === "string")
        out.instruction("LXI", `H,${out.internString(n.value)}`);
      return;
    case "var": {
      const addr = variableAddress(out, n.name, n.resolved);
      const type = exprType(n);
      if (type.kind === "array" || type.kind === "function") {
        out.instruction("LXI", `H,${addr}`);
        return;
      }
      if (isByteType(type)) {
        out.instruction("LDA", addr);
        extendA(out, type);
        return;
      }
      if (isWideType(type)) {
        loadWideAt(out, addr);
        return;
      }
      out.instruction("LHLD", addr);
      return;
    }
    case "binary":
      if (n.op === "logand" || n.op === "logor") {
        compileShortCircuit(out, n.op, n.lhs, n.rhs, warnings);
        return;
      }
      compileBinary(out, n.op, n.lhs, n.rhs, warnings);
      return;
    case "unary":
      compileUnary(out, n.op, n.arg, warnings);
      return;
    case "cast":
      compileAs(out, n.arg, n.type, warnings);
      return;
    case "call":
      compileCall(out, n, warnings);
      return;
    case "member":
      compileMemberRead(out, n, warnings);
      return;
    case "ternary": {
      const elseLabel = out.freshLabel("telse");
      const endLabel = out.freshLabel("tend");
      compileCondition(out, n.cond, warnings);
      out.instruction("JZ", elseLabel);
      compileAs(out, n.then, exprType(n), warnings);
      out.instruction("JMP", endLabel);
      out.label(elseLabel);
      compileAs(out, n.else, exprType(n), warnings);
      out.label(endLabel);
      return;
    }
    case "assign":
    case "compound":
      compileAssign(out, n, true, warnings);
      return;
    default:
      warnings.push(`unhandled expression kind '${n.kind}'`);
      out.instruction("LXI", "H,0");
      return;
  }
}
function compileAssign(out, n, used, warnings) {
  const { target } = n;
  const type = exprType(target);
  const value = n.kind === "assign" ? n.value : { kind: "binary", pos: n.pos, op: n.op, lhs: target, rhs: n.value };
  const structSize = assignedStructSize(target, value);
  if (structSize !== null) {
    compileStructCopy(out, target, value, structSize, warnings);
    return;
  }
  if (target.kind === "var") {
    const addr = variableAddress(out, target.name, target.resolved);
    compileForStore(out, value, type, warnings);
    storeAt(out, addr, type);
    if (!used)
      return;
    if (isWideType(type))
      loadWideAt(out, addr);
    else
      convertHL(out, exprType(value), type);
    return;
  }
  if (target.kind !== "member" && !(target.kind === "unary" && target.op === "deref")) {
    warnings.push(`unsupported assignment target: ${target.kind}`);
    return;
  }
  compileAddrOf(out, target, warnings);
  out.instruction("PUSH", "H");
  if (n.kind === "compound") {
    loadFromHL(out, type);
    const lowBits = !isWideType(type) && !isBoolType(type) && keepsLowBits(n.op, n.value, 16);
    const operands = lowBits ? UINT : operandType(n.op, target, n.value);
    convertValue(out, type, operands);
    compileOperation(out, n.op, target, n.value, operands, warnings);
    if (isBoolType(type))
      convertToBool(out, operands);
    else if (!isWideType(operands))
      convertValue(out, operands, type);
  } else {
    compileForStore(out, value, type, warnings);
  }
  if (isWideType(type)) {
    storeWide(out, type);
    return;
  }
  out.instruction("POP", "D");
  out.instruction("XCHG");
  out.instruction("MOV", "M,E");
  if (!isByteType(type)) {
    out.instruction("INX", "H");
    out.instruction("MOV", "M,D");
  }
  if (used) {
    out.instruction("XCHG");
    convertHL(out, exprType(value), type);
  }
}
function compileForStore(out, n, type, warnings) {
  if (isWideType(type) || isBoolType(type))
    compileAs(out, n, type, warnings);
  else
    compileWord(out, n, warnings);
}
function storeAt(out, addr, type) {
  if (isByteType(type)) {
    out.instruction("MOV", "A,L");
    out.instruction("STA", addr);
    return;
  }
  out.instruction("SHLD", addr);
  if (!isWideType(type))
    return;
  out.instruction("XCHG");
  out.instruction("SHLD", `${addr}+2`);
  storeUpperHalf(out, addr, type);
}
function storeUpperHalf(out, addr, type) {
  if (sizeOf(type) !== 8)
    return;
  fillFromSign(out, "H", isUnsignedType(type));
  out.instruction("MOV", "H,A");
  out.instruction("MOV", "L,A");
  out.instruction("SHLD", `${addr}+4`);
  out.instruction("SHLD", `${addr}+6`);
}
function storeWide(out, type) {
  if (sizeOf(type) === 8) {
    fillFromSign(out, "D", isUnsignedType(type));
    callHelper(out, "__o_store_64");
  } else {
    callHelper(out, "__o_store_32");
  }
}
function fillFromSign(out, topByte, unsigned) {
  if (unsigned) {
    out.instruction("XRA", "A");
    return;
  }
  out.instruction("MOV", `A,${topByte}`);
  out.instruction("RAL");
  out.instruction("SBB", "A");
}
function loadWideAt(out, addr) {
  out.instruction("LHLD", `${addr}+2`);
  out.instruction("XCHG");
  out.instruction("LHLD", addr);
}
function loadWideConst(out, value) {
  out.instruction("LXI", `H,${BigInt.asUintN(16, value)}`);
  out.instruction("LXI", `D,${BigInt.asUintN(16, value >> 16n)}`);
}
function compileAs(out, n, type, warnings) {
  const from = exprType(n);
  if (isBoolType(type)) {
    const value = foldConst(n);
    if (value !== null) {
      out.instruction("LXI", `H,${value === 0n ? 0 : 1}`);
      return;
    }
    compileExpression(out, n, warnings);
    if (!isZeroOrOne(n))
      convertToBool(out, from);
    return;
  }
  if (!isWideType(type)) {
    compileWord(out, n, warnings);
    convertHL(out, from, type);
    return;
  }
  const folded = foldConst(n);
  if (folded !== null) {
    loadWideConst(out, folded);
    return;
  }
  compileExpression(out, n, warnings);
  convertValue(out, from, type);
}
function compileWord(out, n, warnings) {
  if (!isWideType(exprType(n))) {
    compileExpression(out, n, warnings);
    return;
  }
  const folded = foldConst(n);
  if (folded !== null) {
    out.instruction("LXI", `H,${BigInt.asUintN(16, folded)}`);
  } else if (n.kind === "var") {
    out.instruction("LHLD", variableAddress(out, n.name, n.resolved));
  } else if (n.kind === "cast") {
    compileWord(out, n.arg, warnings);
  } else if (n.kind === "unary" && (n.op === "neg" || n.op === "bnot")) {
    compileWord(out, n.arg, warnings);
    negateHL(out, n.op);
  } else if (n.kind === "binary" && keepsLowBits(n.op, n.rhs, 16)) {
    compileBinary(out, n.op, n.lhs, n.rhs, warnings, UINT);
  } else if (n.kind === "member" || n.kind === "unary" && n.op === "deref") {
    compileAddrOf(out, n, warnings);
    loadFromHL(out, UINT);
  } else {
    compileExpression(out, n, warnings);
  }
}
function convertValue(out, from, to) {
  if (!isWideType(to)) {
    convertHL(out, from, to);
    return;
  }
  if (isWideType(from))
    return;
  if (isUnsignedType(from)) {
    out.instruction("LXI", "D,0");
    return;
  }
  fillFromSign(out, "H", false);
  out.instruction("MOV", "D,A");
  out.instruction("MOV", "E,A");
}
function compileCondition(out, n, warnings) {
  compileExpression(out, n, warnings);
  testValue(out, exprType(n));
}
function testValue(out, type) {
  out.instruction("MOV", "A,H");
  out.instruction("ORA", "L");
  if (isWideType(type)) {
    out.instruction("ORA", "D");
    out.instruction("ORA", "E");
  }
}
function convertToBool(out, from) {
  testValue(out, from);
  setBoolFromFlag(out, "JNZ");
}
function isZeroOrOne(n) {
  if (isBoolType(exprType(n)))
    return true;
  if (n.kind === "unary")
    return n.op === "not";
  return n.kind === "binary" && (isCompare(n.op) || n.op === "logand" || n.op === "logor");
}
function loadFromHL(out, type) {
  if (type.kind === "array" || type.kind === "struct" || type.kind === "function")
    return;
  if (isByteType(type)) {
    out.instruction("MOV", "A,M");
    extendA(out, type);
    return;
  }
  if (isWideType(type)) {
    callHelper(out, "__o_load_32");
    return;
  }
  out.instruction("MOV", "E,M");
  out.instruction("INX", "H");
  out.instruction("MOV", "D,M");
  out.instruction("XCHG");
}
function compileBinary(out, op, lhs, rhs, warnings, type = operandType(op, lhs, rhs)) {
  if (op === "comma") {
    compileExpression(out, lhs, warnings);
    compileExpression(out, rhs, warnings);
    return;
  }
  if (op === "add" && !pointee(exprType(lhs)) && pointee(exprType(rhs)))
    [lhs, rhs] = [rhs, lhs];
  if (isWideType(type)) {
    if (op === "gt" || op === "le") {
      [lhs, rhs] = [rhs, lhs];
      op = op === "gt" ? "lt" : "ge";
    }
    if ((op === "eq" || op === "ne") && foldConst(rhs) === 0n) {
      compileCondition(out, lhs, warnings);
      setBoolFromFlag(out, op === "eq" ? "JZ" : "JNZ");
      return;
    }
  }
  compileAs(out, lhs, type, warnings);
  compileOperation(out, op, lhs, rhs, type, warnings);
}
function compileOperation(out, op, lhs, rhs, type, warnings) {
  if (isWideType(type)) {
    compileWideOperation(out, op, rhs, type, warnings);
    return;
  }
  const elementSize = sizeOf(pointee(exprType(lhs)) ?? { kind: "base", base: "void" });
  const isPointerDifference = op === "sub" && pointee(exprType(rhs)) !== null;
  out.instruction("PUSH", "H");
  compileWord(out, rhs, warnings);
  if ((op === "add" || op === "sub") && elementSize > 1 && !isPointerDifference)
    scaleHL(out, elementSize);
  out.instruction("POP", "D");
  const signed = !isUnsignedType(type);
  switch (op) {
    case "add":
      out.instruction("DAD", "D");
      return;
    case "sub": {
      out.instruction("MOV", "A,H");
      out.instruction("CMA");
      out.instruction("MOV", "H,A");
      out.instruction("MOV", "A,L");
      out.instruction("CMA");
      out.instruction("MOV", "L,A");
      out.instruction("INX", "H");
      out.instruction("DAD", "D");
      if (isPointerDifference && elementSize > 1) {
        out.instruction("LXI", `D,${elementSize}`);
        callHelper(out, "__o_div_i16");
      }
      return;
    }
    case "mul":
      callHelper(out, "__o_mul_u16");
      return;
    case "div":
    case "mod":
      out.instruction("XCHG");
      callHelper(out, signed ? "__o_div_i16" : "__o_div_u16");
      if (op === "mod")
        out.instruction("XCHG");
      return;
    case "shl":
      callHelper(out, "__o_shl_u16");
      return;
    case "shr":
      callHelper(out, signed ? "__o_shr_i16" : "__o_shr_u16");
      return;
    case "eq":
    case "ne":
    case "lt":
    case "le":
    case "gt":
    case "ge":
      compileCompare(out, op, signed);
      return;
    case "and":
    case "or":
    case "xor":
      compileBitwise16(out, op);
      return;
    default:
      warnings.push(`unhandled binary op '${op}'`);
      out.instruction("LXI", "H,0");
      return;
  }
}
function compileWideOperation(out, op, rhs, type, warnings) {
  out.instruction("PUSH", "D");
  out.instruction("PUSH", "H");
  if (op === "shl" || op === "shr")
    compileWord(out, rhs, warnings);
  else
    compileAs(out, rhs, type, warnings);
  const sign = isUnsignedType(type) ? "u" : "i";
  switch (op) {
    case "add":
    case "sub":
    case "mul":
    case "and":
    case "or":
    case "xor":
    case "shl":
      callHelper(out, `__o_${op}_32`);
      return;
    case "div":
    case "mod":
    case "shr":
      callHelper(out, `__o_${op}_${sign}32`);
      return;
    case "eq":
    case "ne":
      callHelper(out, "__o_equal_32");
      setBoolFromFlag(out, op === "eq" ? "JZ" : "JNZ");
      return;
    case "lt":
    case "ge":
      callHelper(out, `__o_less_${sign}32`);
      setBoolFromFlag(out, op === "lt" ? "JC" : "JNC");
      return;
    default:
      warnings.push(`unhandled binary op '${op}'`);
  }
}
function compileShortCircuit(out, op, lhs, rhs, warnings) {
  const falseLabel = out.freshLabel(op === "logand" ? "land0" : "lor0");
  const trueLabel = out.freshLabel(op === "logand" ? "land1" : "lor1");
  const endLabel = out.freshLabel("lend");
  compileCondition(out, lhs, warnings);
  if (op === "logand") {
    out.instruction("JZ", falseLabel);
  } else {
    out.instruction("JNZ", trueLabel);
  }
  compileCondition(out, rhs, warnings);
  if (op === "logand") {
    out.instruction("JZ", falseLabel);
    out.instruction("LXI", "H,1");
    out.instruction("JMP", endLabel);
    out.label(falseLabel);
    out.instruction("LXI", "H,0");
  } else {
    out.instruction("JNZ", trueLabel);
    out.instruction("LXI", "H,0");
    out.instruction("JMP", endLabel);
    out.label(trueLabel);
    out.instruction("LXI", "H,1");
  }
  out.label(endLabel);
}
function compileCompare(out, op, signed) {
  if (signed && op !== "eq" && op !== "ne") {
    out.instruction("LXI", "B,32768");
    out.instruction("DAD", "B");
    out.instruction("XCHG");
    out.instruction("DAD", "B");
    out.instruction("XCHG");
  }
  switch (op) {
    case "eq":
    case "ne": {
      out.instruction("MOV", "A,E");
      out.instruction("XRA", "L");
      out.instruction("MOV", "L,A");
      out.instruction("MOV", "A,D");
      out.instruction("XRA", "H");
      out.instruction("ORA", "L");
      setBoolFromFlag(out, op === "eq" ? "JZ" : "JNZ");
      return;
    }
    case "lt":
    case "ge": {
      out.instruction("MOV", "A,E");
      out.instruction("SUB", "L");
      out.instruction("MOV", "A,D");
      out.instruction("SBB", "H");
      setBoolFromFlag(out, op === "lt" ? "JC" : "JNC");
      return;
    }
    case "le":
    case "gt": {
      out.instruction("MOV", "A,L");
      out.instruction("SUB", "E");
      out.instruction("MOV", "A,H");
      out.instruction("SBB", "D");
      setBoolFromFlag(out, op === "gt" ? "JC" : "JNC");
      return;
    }
  }
}
function setBoolFromFlag(out, jumpWhenTrue) {
  const t = out.freshLabel("cmpT");
  const e = out.freshLabel("cmpE");
  out.instruction(jumpWhenTrue, t);
  out.instruction("LXI", "H,0");
  out.instruction("JMP", e);
  out.label(t);
  out.instruction("LXI", "H,1");
  out.label(e);
}
function compileBitwise16(out, op) {
  const byteOp = op === "and" ? "ANA" : op === "or" ? "ORA" : "XRA";
  out.instruction("MOV", "A,L");
  out.instruction(byteOp, "E");
  out.instruction("MOV", "L,A");
  out.instruction("MOV", "A,H");
  out.instruction(byteOp, "D");
  out.instruction("MOV", "H,A");
}
function compileUnary(out, op, arg, warnings) {
  if (op === "deref") {
    compileDeref(out, arg, warnings);
    return;
  }
  if (op === "addr") {
    compileAddrOf(out, arg, warnings);
    return;
  }
  if (op === "preinc" || op === "predec" || op === "postinc" || op === "postdec") {
    compileIncDec(out, op, arg, warnings);
    return;
  }
  switch (op) {
    case "neg":
    case "bnot":
      compileExpression(out, arg, warnings);
      if (isWideType(exprType(arg)))
        callHelper(out, op === "neg" ? "__o_neg_32" : "__o_not_32");
      else
        negateHL(out, op);
      return;
    case "not":
      compileCondition(out, arg, warnings);
      setBoolFromFlag(out, "JZ");
      return;
    default:
      warnings.push(`unhandled unary op '${op}'`);
      out.instruction("LXI", "H,0");
      return;
  }
}
function negateHL(out, op) {
  out.instruction("MOV", "A,H");
  out.instruction("CMA");
  out.instruction("MOV", "H,A");
  out.instruction("MOV", "A,L");
  out.instruction("CMA");
  out.instruction("MOV", "L,A");
  if (op === "neg")
    out.instruction("INX", "H");
}
function computeMemberAddress(out, n, warnings) {
  const struct = memberStruct(n);
  const field = struct && findField(struct, n.field);
  if (!field) {
    warnings.push(`cannot resolve field '${n.field}'`);
    out.instruction("LXI", "H,0");
    return null;
  }
  if (n.arrow) {
    compileExpression(out, n.object, warnings);
  } else {
    compileAddrOf(out, n.object, warnings);
  }
  if (field.offset > 0) {
    out.instruction("LXI", `D,${field.offset}`);
    out.instruction("DAD", "D");
  }
  return field;
}
function compileMemberRead(out, n, warnings) {
  const field = computeMemberAddress(out, n, warnings);
  if (field)
    loadFromHL(out, field.type);
}
function compileAddrOf(out, n, warnings) {
  if (n.kind === "var") {
    const addr = variableAddress(out, n.name, n.resolved);
    out.instruction("LXI", `H,${addr}`);
    return;
  }
  if (n.kind === "unary" && n.op === "deref") {
    compileExpression(out, n.arg, warnings);
    return;
  }
  if (n.kind === "member") {
    computeMemberAddress(out, n, warnings);
    return;
  }
  if (n.kind === "unary" && n.op === "addr" && exprType(n.arg).kind === "function") {
    compileAddrOf(out, n.arg, warnings);
    return;
  }
  warnings.push(`cannot take address of ${n.kind}`);
  out.instruction("LXI", "H,0");
}
function assignedStructSize(target, value) {
  const t = exprType(target);
  const v = exprType(value);
  if (t.kind !== "struct" || v.kind !== "struct" || t.size === 0)
    return null;
  return t.size;
}
function compileStructCopy(out, target, value, size, warnings) {
  compileAddrOf(out, value, warnings);
  out.instruction("PUSH", "H");
  compileAddrOf(out, target, warnings);
  out.instruction("XCHG");
  out.instruction("POP", "H");
  copyBytes(out, size);
}
function copyBytes(out, size) {
  repeat(out, "scpy", size, () => {
    out.instruction("MOV", "A,M");
    out.instruction("STAX", "D");
    out.instruction("INX", "H");
    out.instruction("INX", "D");
  });
}
function repeat(out, label, count, body) {
  const wide = count > 256;
  if (wide)
    out.instruction("LXI", `B,${count}`);
  else
    out.instruction("MVI", `B,${count & 255}`);
  const loop = out.freshLabel(label);
  out.label(loop);
  body();
  if (wide) {
    out.instruction("DCX", "B");
    out.instruction("MOV", "A,B");
    out.instruction("ORA", "C");
  } else {
    out.instruction("DCR", "B");
  }
  out.instruction("JNZ", loop);
}
function compileLocalInit(out, v, init, warnings) {
  const size = sizeOf(v.type);
  const addr = variableAddress(out, v.name, v);
  const leaves = initializerLeaves(v.type, init);
  const isConstant = ({ expr }) => foldConst(expr) !== null || expr.kind === "const" && typeof expr.value === "string";
  const image = leaves.filter((leaf) => isConstant(leaf) && foldConst(leaf.expr) !== 0n);
  const last = image.at(-1);
  const copied = last ? last.offset + sizeOf(last.type) : 0;
  if (copied > 0) {
    out.instruction("LXI", `H,${out.internImage(image)}`);
    out.instruction("LXI", `D,${addr}`);
    copyBytes(out, copied);
  }
  if (size > copied) {
    out.instruction("LXI", `H,${addr}+${copied}`);
    repeat(out, "zero", size - copied, () => {
      out.instruction("MVI", "M,0");
      out.instruction("INX", "H");
    });
  }
  for (const leaf of leaves) {
    if (isConstant(leaf))
      continue;
    const place = `${addr}+${leaf.offset}`;
    if (leaf.type.kind === "struct") {
      compileAddrOf(out, leaf.expr, warnings);
      out.instruction("LXI", `D,${place}`);
      copyBytes(out, leaf.type.size);
      continue;
    }
    compileForStore(out, leaf.expr, leaf.type, warnings);
    storeAt(out, place, leaf.type);
  }
}
function compileIncDec(out, op, arg, warnings) {
  const isPre = op === "preinc" || op === "predec";
  const isInc = op === "preinc" || op === "postinc";
  const type = exprType(arg);
  const step = type.kind === "pointer" ? Math.max(sizeOf(type.to), 1) : 1;
  if (isWideType(type)) {
    compileAddrOf(out, arg, warnings);
    out.instruction("PUSH", "H");
    loadFromHL(out, type);
    callHelper(out, isInc ? "__o_inc_32" : "__o_dec_32");
    storeWide(out, type);
    if (!isPre)
      callHelper(out, isInc ? "__o_dec_32" : "__o_inc_32");
    return;
  }
  const changeByte = () => {
    if (!isBoolType(type))
      out.instruction(isInc ? "INR" : "DCR", "A");
    else if (isInc)
      out.instruction("MVI", "A,1");
    else
      out.instruction("XRI", "1");
  };
  if (arg.kind === "var") {
    const addr = variableAddress(out, arg.name, arg.resolved);
    if (isByteType(type)) {
      out.instruction("LDA", addr);
      if (!isPre)
        extendA(out, type);
      if (!isPre && !isUnsignedType(type))
        out.instruction("LDA", addr);
      changeByte();
      out.instruction("STA", addr);
      if (isPre)
        extendA(out, type);
      return;
    }
    out.instruction("LHLD", addr);
    if (!isPre)
      out.instruction("PUSH", "H");
    for (let i = 0;i < step; i++)
      out.instruction(isInc ? "INX" : "DCX", "H");
    out.instruction("SHLD", addr);
    if (!isPre)
      out.instruction("POP", "H");
    return;
  }
  compileAddrOf(out, arg, warnings);
  if (isByteType(type)) {
    out.instruction("MOV", "A,M");
    if (!isPre)
      out.instruction("PUSH", "PSW");
    changeByte();
    out.instruction("MOV", "M,A");
    if (!isPre)
      out.instruction("POP", "PSW");
    extendA(out, type);
    return;
  }
  out.instruction("MOV", "E,M");
  out.instruction("INX", "H");
  out.instruction("MOV", "D,M");
  if (!isPre)
    out.instruction("PUSH", "D");
  for (let i = 0;i < step; i++)
    out.instruction(isInc ? "INX" : "DCX", "D");
  out.instruction("MOV", "M,D");
  out.instruction("DCX", "H");
  out.instruction("MOV", "M,E");
  if (isPre)
    out.instruction("XCHG");
  else
    out.instruction("POP", "H");
}
function compileDeref(out, arg, warnings) {
  compileExpression(out, arg, warnings);
  loadFromHL(out, pointee(exprType(arg)) ?? INT);
}
function extendA(out, type) {
  out.instruction("MOV", "L,A");
  if (isUnsignedType(type)) {
    out.instruction("MVI", "H,0");
    return;
  }
  out.instruction("RAL");
  out.instruction("SBB", "A");
  out.instruction("MOV", "H,A");
}
function convertHL(out, from, to) {
  if (isBoolType(to))
    return;
  if (!isByteType(to))
    return;
  if (isByteType(from) && isUnsignedType(from) === isUnsignedType(to))
    return;
  out.instruction("MOV", "A,L");
  extendA(out, to);
}
function callHelper(out, name) {
  out.instruction("CALL", name);
  out.noteReference(name);
}
function scaleHL(out, size) {
  let log = 0;
  let s = size;
  while (s > 1 && (s & 1) === 0) {
    log++;
    s >>= 1;
  }
  if (s === 1) {
    for (let i = 0;i < log; i++)
      out.instruction("DAD", "H");
    return;
  }
  out.instruction("LXI", `D,${size}`);
  callHelper(out, "__o_mul_u16");
}
function compileSwitch(out, n, warnings) {
  const stmts = n.body.kind === "block" ? n.body.stmts : [n.body];
  const cases = [];
  let defaultIdx = -1;
  let defaultLabel = null;
  for (let i = 0;i < stmts.length; i++) {
    const s = stmts[i];
    if (s.kind === "case") {
      const v = foldConst(s.value);
      if (v === null) {
        warnings.push(`non-constant case value`);
        continue;
      }
      cases.push({ value: v, label: out.freshLabel(`case`), idx: i });
    } else if (s.kind === "default") {
      defaultIdx = i;
      defaultLabel = out.freshLabel("default");
    }
  }
  const endLabel = out.freshLabel("endsw");
  compileExpression(out, n.expr, warnings);
  const registers = isWideType(exprType(n.expr)) ? ["L", "H", "E", "D"] : ["L", "H"];
  for (const c of cases) {
    const skip = out.freshLabel("swskip");
    registers.forEach((register, i) => {
      out.instruction("MOV", `A,${register}`);
      out.instruction("CPI", `${c.value >> BigInt(i * 8) & 0xffn}`);
      if (i < registers.length - 1)
        out.instruction("JNZ", skip);
      else
        out.instruction("JZ", c.label);
    });
    out.label(skip);
  }
  out.instruction("JMP", defaultLabel ?? endLabel);
  out.beginLoop(endLabel, endLabel);
  for (let i = 0;i < stmts.length; i++) {
    const s = stmts[i];
    if (s.kind === "case") {
      const c = cases.find((cc) => cc.idx === i);
      if (c)
        out.label(c.label);
      continue;
    }
    if (s.kind === "default") {
      if (defaultLabel)
        out.label(defaultLabel);
      continue;
    }
    compileNode(out, s, warnings);
  }
  out.endLoop();
  out.label(endLabel);
}
function compileCall(out, n, warnings) {
  const name = calledName(n);
  if (name === null) {
    compileIndirectCall(out, n, warnings);
    return;
  }
  out.noteReference(name);
  const callee = out.findFunction(name);
  const savedWords = callee?.storage === "stack" ? frameWords(out, callee) : [];
  for (const addr of savedWords) {
    out.instruction("LHLD", addr);
    out.instruction("PUSH", "H");
  }
  const paramTypes = callee?.params.map((p) => p.type) ?? calledFunctionType(n.target)?.params ?? [];
  compileArguments(out, name, callee?.variadic ?? false, paramTypes, n.args, warnings);
  out.instruction("CALL", out.names.label(name));
  if (savedWords.length > 0)
    restoreFrame(out, exprType(n), savedWords);
}
function keepingValue(out, type, body) {
  const wide = isWideType(type);
  if (wide) {
    out.instruction("MOV", "B,D");
    out.instruction("MOV", "C,E");
  }
  out.instruction("XCHG");
  body();
  out.instruction("XCHG");
  if (wide) {
    out.instruction("MOV", "D,B");
    out.instruction("MOV", "E,C");
  }
}
function compileArguments(out, name, variadic, paramTypes, args, warnings) {
  const declared = variadic ? paramTypes.length : args.length;
  const slotType = (t) => isWideType(t) || isBoolType(t) ? t : INT;
  const fixed = args.slice(0, declared).map((arg, i) => ({
    arg,
    slot: paramAddr(out.names.unique(name), i + 1),
    type: slotType(paramTypes[i] ?? exprType(arg))
  }));
  let extraSize = 0;
  const extras = args.slice(declared).map((arg) => {
    const type = slotType(promote(exprType(arg)));
    const slot = `__va_args+${extraSize}`;
    extraSize += sizeOf(type);
    return { arg, slot, type };
  });
  if (extraSize > VA_ARGS_WORDS * 2)
    warnings.push(`too many variadic arguments for ${name}`);
  const stored = [...extras, ...fixed.slice(0, -1)];
  const last = fixed.at(-1);
  const later = [...stored.slice(1), ...last ? [last] : []];
  const conflicts = later.length > 0 && stored.length > 0 && (out.isCurrentFunction(name) || later.some(({ arg }) => someNode(arg, (c) => c.kind === "call")));
  for (const { arg, slot, type } of stored) {
    compileForStore(out, arg, type, warnings);
    if (!conflicts) {
      storeAt(out, slot, type);
      continue;
    }
    if (isWideType(type))
      out.instruction("PUSH", "D");
    out.instruction("PUSH", "H");
  }
  if (last)
    compileForStore(out, last.arg, last.type, warnings);
  if (!conflicts)
    return;
  keepingValue(out, last?.type ?? INT, () => {
    for (const { slot, type } of stored.reverse()) {
      out.instruction("POP", "H");
      out.instruction("SHLD", slot);
      if (!isWideType(type))
        continue;
      out.instruction("POP", "H");
      out.instruction("SHLD", `${slot}+2`);
      storeUpperHalf(out, slot, type);
    }
  });
}
function compileIndirectCall(out, n, warnings) {
  if (calledFunctionType(n.target) === null)
    warnings.push("called object is not a function or function pointer");
  if (n.args.length > 1) {
    warnings.push("calls by pointer support at most one argument");
    out.instruction("LXI", "H,0");
    return;
  }
  compileExpression(out, n.target, warnings);
  const arg = n.args[0];
  const type = arg && (calledFunctionType(n.target)?.params[0] ?? exprType(arg));
  if (arg && type && isWideType(type)) {
    out.instruction("PUSH", "H");
    compileAs(out, arg, type, warnings);
    out.instruction("POP", "B");
    callHelper(out, "__o_call_bc");
    return;
  }
  if (arg) {
    out.instruction("PUSH", "H");
    compileForStore(out, arg, type ?? INT, warnings);
    out.instruction("POP", "D");
  } else {
    out.instruction("XCHG");
  }
  callHelper(out, "__o_call_de");
}
function variableAddress(out, name, v) {
  out.noteReference(name);
  if (v === null || v.type.kind === "function")
    return out.functionPointer(name);
  return out.findVariableStorage(name, v);
}
function isIntLike(t) {
  if (t.kind === "base") {
    return t.base === "int" || t.base === "uint" || t.base === "short" || t.base === "ushort" || t.base === "char" || t.base === "schar" || t.base === "uchar" || t.base === "bool";
  }
  if (t.kind === "pointer")
    return true;
  return false;
}
function toHex(n) {
  return `${n.toString(16).toUpperCase()}h`;
}
function toWord(n) {
  return (n >= -0x8000n && n <= 0xffffn ? n : BigInt.asUintN(16, n)).toString();
}
function frameLayout(f) {
  let size = 0;
  const place = (bytes) => {
    const offset = size;
    size += bytes;
    return offset;
  };
  const paramOffsets = f.params.map(({ type }) => place(isWideType(type) ? sizeOf(type) : 2));
  const localOffsets = f.locals.map((l) => place(Math.max(sizeOf(l.type), 1)));
  if (f.storage === "stack" && size % 2 !== 0)
    size++;
  return { paramOffsets, localOffsets, size };
}

class Emitter {
  names;
  constructor(names) {
    this.names = names;
  }
  lines = [];
  lastInstruction = "";
  labelCounter = 0;
  loopStack = [];
  strings = new Map;
  currentFunction = null;
  compiledFunctions = [];
  globalVars = new Map;
  directive(text) {
    this.lines.push(`    ${text}`);
    this.lastInstruction = "";
  }
  directiveRaw(text) {
    this.lines.push(`    ${text}`);
    this.lastInstruction = "";
  }
  blank() {
    this.lines.push("");
  }
  label(name) {
    this.lines.push(`${name}:`);
    this.lastInstruction = "";
  }
  instruction(op, operands) {
    const formatted = operands ? formatOperands(operands) : undefined;
    this.lines.push(formatted ? `    ${op.padEnd(6)}${formatted}` : `    ${op}`);
    this.lastInstruction = op.toUpperCase();
  }
  raw(text) {
    this.lines.push(text);
    this.lastInstruction = "";
  }
  lastWasReturn() {
    return this.lastInstruction === "RET";
  }
  render() {
    return this.lines.join(`
`) + `
`;
  }
  freshLabel(prefix) {
    this.labelCounter++;
    return `.L${prefix}${this.labelCounter}`;
  }
  gotoLabels = [];
  gotoLabel(name) {
    if (!this.gotoLabels.includes(name))
      this.gotoLabels.push(name);
    return `.Lu${this.gotoLabels.indexOf(name)}_${name}`;
  }
  beginLoop(cont, end) {
    this.loopStack.push({ cont, end });
  }
  endLoop() {
    this.loopStack.pop();
  }
  currentLoopEnd() {
    return this.loopStack[this.loopStack.length - 1]?.end ?? null;
  }
  currentLoopCont() {
    return this.loopStack[this.loopStack.length - 1]?.cont ?? null;
  }
  beginFunction(f) {
    this.currentFunction = f;
    this.compiledFunctions.push(f);
  }
  endFunction() {
    this.currentFunction = null;
  }
  isCurrentFunction(name) {
    return this.currentFunction?.name === name;
  }
  currentReturnType() {
    const t = this.currentFunction.type;
    return t.kind === "function" ? t.ret : t;
  }
  references = new Set;
  noteReference(name) {
    this.references.add(name);
  }
  declaredFunctions = new Map;
  pointerEntries = new Set;
  recordFunction(f) {
    const existing = this.declaredFunctions.get(f.name);
    if (!existing || f.body !== null && existing.body === null) {
      this.declaredFunctions.set(f.name, f);
    }
  }
  usePointerEntry(name) {
    this.pointerEntries.add(name);
  }
  hasPointerEntry(name) {
    return this.pointerEntries.has(name);
  }
  functionPointer(name) {
    return this.hasPointerEntry(name) ? `__p_${this.names.unique(name)}` : this.names.label(name);
  }
  findFunction(name) {
    return this.declaredFunctions.get(name);
  }
  emitRuntimeHelpers(userDefined, helpers) {
    for (const name of this.references) {
      if (userDefined.has(name))
        continue;
      const helper = helpers[name];
      if (!helper)
        continue;
      for (const [used] of helper.matchAll(/\b__o_\w+/g))
        this.noteReference(used);
      this.blank();
      this.raw(helper.trimEnd());
    }
  }
  findVariableStorage(name, v) {
    const f = this.currentFunction;
    if (f !== null) {
      const paramIdx = f.params.indexOf(v);
      if (paramIdx >= 0)
        return paramAddr(this.names.unique(f.name), paramIdx + 1);
      const localIdx = f.locals.indexOf(v);
      if (localIdx >= 0)
        return localAddr(this.names.unique(f.name), localIdx);
    }
    if (!this.globalVars.has(name))
      this.globalVars.set(name, v);
    return this.names.label(name);
  }
  declareGlobal(v) {
    if (this.globalVars.has(v.name) && isExternDeclaration(v))
      return;
    this.globalVars.set(v.name, v);
  }
  internString(s) {
    const existing = this.strings.get(s);
    if (existing !== undefined)
      return existing;
    const label = `__str${this.strings.size}`;
    this.strings.set(s, label);
    return label;
  }
  images = [];
  internImage(leaves) {
    this.images.push(leaves);
    return imageLabel(this.images.length - 1);
  }
  emitStaticStack() {
    if (this.compiledFunctions.length === 0 && this.strings.size === 0)
      return;
    this.blank();
    this.label("__static_stack");
    let offset = 0;
    for (const f of this.compiledFunctions) {
      const { paramOffsets, localOffsets, size } = frameLayout(f);
      const name = this.names.unique(f.name);
      if (size > 0)
        this.directive(`DS   ${size}  ; ${f.name}`);
      this.lines.push(`${frameAddr(name)}: EQU __static_stack+${offset}`);
      paramOffsets.forEach((o, i) => this.lines.push(`${paramAddr(name, i + 1)}: EQU ${frameAddr(name)}+${o}`));
      localOffsets.forEach((o, i) => this.lines.push(`${localAddr(name, i)}: EQU ${frameAddr(name)}+${o}`));
      offset += size;
    }
  }
  emitFixedAddress(name, address) {
    if (this.references.has(name))
      this.lines.push(`${this.names.label(name)}: EQU ${address}`);
  }
  emitGlobalsStorage(warnings) {
    this.blank();
    for (const f of this.declaredFunctions.values()) {
      if (f.body === null && f.address !== null)
        this.emitFixedAddress(f.name, f.address);
    }
    for (const [name, v] of this.globalVars) {
      if (v.address !== null) {
        this.emitFixedAddress(name, v.address);
        continue;
      }
      this.label(this.names.label(name));
      if (v.initializer !== null) {
        if (initializerLeaves(v.type, v.initializer).some(({ type, expr }) => !isStaticValue(type, expr))) {
          warnings.push(`${v.pos.file}:${v.pos.line}: initializer element is not constant`);
        }
        emitInitializerData(this, v.type, v.initializer);
      } else {
        const size = Math.max(sizeOf(v.type), 1);
        this.directive(`DS   ${size}`);
      }
    }
    this.images.forEach((leaves, i) => {
      this.label(imageLabel(i));
      emitLeaves(this, leaves, 0);
    });
    for (const [text, label] of this.strings) {
      this.label(label);
      this.directive(`DB   ${encodeDbString(text)}, 0`);
    }
  }
}
function imageLabel(idx) {
  return `__init${idx}`;
}
function localAddr(func, idx) {
  return `__l_${idx}_${func.toLowerCase()}`;
}
var RUNTIME_HELPERS = {
  ...LONG_HELPERS,
  __o_mul_u16: `
__o_mul_u16:
    MOV   B,H
    MOV   C,L
    LXI   H,0
    MVI   A,16
.Lmulloop:
    DAD   H
    XCHG
    DAD   H
    XCHG
    JNC   .Lmulskip
    DAD   B
.Lmulskip:
    DCR   A
    JNZ   .Lmulloop
    RET
`,
  __o_div_u16: `
__o_div_u16:
    MOV   B,D
    MOV   C,E
    LXI   D,0
    MVI   A,16
    STA   __o_div_cnt
.Ldivloop:
    DAD   H
    MOV   A,E
    RAL
    MOV   E,A
    MOV   A,D
    RAL
    MOV   D,A
    MOV   A,E
    SUB   C
    MOV   E,A
    MOV   A,D
    SBB   B
    MOV   D,A
    JC    .Ldivrestore
    INR   L
    JMP   .Ldivnext
.Ldivrestore:
    MOV   A,E
    ADD   C
    MOV   E,A
    MOV   A,D
    ADC   B
    MOV   D,A
.Ldivnext:
    LDA   __o_div_cnt
    DCR   A
    STA   __o_div_cnt
    JNZ   .Ldivloop
    RET

__o_div_cnt:
    DS    1
`,
  __o_shl_u16: `
__o_shl_u16:
    MOV   A,L
    ANI   0Fh
    XCHG
    RZ
    MOV   B,A
.Lshlloop:
    DAD   H
    DCR   B
    JNZ   .Lshlloop
    RET
`,
  __o_shr_u16: `
__o_shr_u16:
    MOV   A,L
    ANI   0Fh
    XCHG
    RZ
    MOV   B,A
.Lshrloop:
    MOV   A,H
    ORA   A
    RAR
    MOV   H,A
    MOV   A,L
    RAR
    MOV   L,A
    DCR   B
    JNZ   .Lshrloop
    RET
`,
  __o_shr_i16: `
__o_shr_i16:
    MOV   A,L
    ANI   0Fh
    XCHG
    RZ
    MOV   B,A
.Lsarloop:
    MOV   A,H
    RAL
    MOV   A,H
    RAR
    MOV   H,A
    MOV   A,L
    RAR
    MOV   L,A
    DCR   B
    JNZ   .Lsarloop
    RET
`,
  __o_div_i16: `
__o_div_i16:
    MOV   A,H
    XRA   D
    PUSH  PSW
    MOV   A,H
    ORA   A
    PUSH  PSW
    CM    __o_neg_i16
    XCHG
    MOV   A,H
    ORA   A
    CM    __o_neg_i16
    XCHG
    CALL  __o_div_u16
    XCHG
    POP   PSW
    CM    __o_neg_i16
    XCHG
    POP   PSW
    CM    __o_neg_i16
    RET

__o_neg_i16:
    MOV   A,H
    CMA
    MOV   H,A
    MOV   A,L
    CMA
    MOV   L,A
    INX   H
    RET
`,
  __o_call_de: `
__o_call_de:
    PUSH  D
    RET
`,
  putchar: `
putchar:
    MOV   E,L
    MVI   C,2
    CALL  5
    RET
`,
  puts: `
puts:
    SHLD  __rt_puts_p
.Lputsloop:
    LHLD  __rt_puts_p
    MOV   A,M
    ORA   A
    JZ    .Lputsdone
    MOV   E,A
    MVI   C,2
    PUSH  H
    CALL  5
    POP   H
    INX   H
    SHLD  __rt_puts_p
    JMP   .Lputsloop
.Lputsdone:
    RET

__rt_puts_p:
    DS    2
`
};
var RK86_CONSOLE_HELPERS = {
  __o_rk86_putc: `
__o_rk86_putc:
    PUSH  H
    CPI   10
    JNZ   .Lrk86putc
    MVI   C,13
    CALL  0F809h
    MVI   A,10
.Lrk86putc:
    MOV   C,A
    CALL  0F809h
    POP   H
    RET
`,
  putchar: `
putchar:
    MOV   A,L
    CALL  __o_rk86_putc
    RET
`,
  puts: `
puts:
    MOV   A,M
    ORA   A
    RZ
    CALL  __o_rk86_putc
    INX   H
    JMP   puts
`
};
function emitInitializerData(out, type, init) {
  if (init.kind === "expr") {
    let e = init.expr;
    while (e.kind === "cast" && !isByteType(e.type))
      e = e.arg;
    if (isBoolType(type) && (e.kind === "const" && typeof e.value === "string" || pointerValue(e) !== null)) {
      emitScalarBytes(out, type, 1n);
      return;
    }
    if (e.kind === "const" && typeof e.value === "string") {
      if (type.kind === "pointer") {
        const label = out.internString(e.value);
        out.directiveRaw(`DW   ${label}`);
        return;
      }
      const declared = sizeOf(type);
      const data = `${e.value}\x00`.slice(0, declared);
      out.directiveRaw(`DB   ${encodeDbString(data)}`);
      if (declared > data.length)
        out.directiveRaw(`DS   ${declared - data.length}`);
      return;
    }
    const symbol = addressConstant(out, e);
    if (symbol !== null && sizeOf(type) === 2) {
      out.directiveRaw(`DW   ${symbol}`);
      return;
    }
    const v = foldConst(init.expr);
    if (v === null) {
      out.directiveRaw(`DS   ${Math.max(sizeOf(type), 1)}   ; non-constant initializer dropped`);
      return;
    }
    emitScalarBytes(out, type, wrapToType(v, type));
    return;
  }
  emitLeaves(out, initializerLeaves(type, init), Math.max(sizeOf(type), 1));
}
function emitLeaves(out, leaves, size) {
  let emitted = 0;
  for (const { offset, type, expr } of leaves) {
    if (offset > emitted)
      out.directiveRaw(`DS   ${offset - emitted}`);
    emitInitializerData(out, type, { kind: "expr", expr });
    emitted = offset + Math.max(sizeOf(type), 1);
  }
  if (size > emitted)
    out.directiveRaw(`DS   ${size - emitted}`);
}
function isStaticValue(type, e) {
  while (e.kind === "cast" && !isByteType(e.type))
    e = e.arg;
  return foldConst(e) !== null || e.kind === "const" && typeof e.value === "string" || (sizeOf(type) === 2 || isBoolType(type)) && pointerValue(e) !== null;
}
function addressConstant(out, n) {
  const a = pointerValue(n);
  if (a === null)
    return null;
  const symbol = out.functionPointer(a.name);
  return a.offset === 0 ? symbol : `${symbol}${a.offset > 0 ? "+" : ""}${a.offset}`;
}
function pointerValue(n) {
  if (n.kind === "unary" && n.op === "addr")
    return lvalueAddress(n.arg);
  if (n.kind === "cast")
    return isByteType(n.type) ? null : pointerValue(n.arg);
  if (n.kind === "binary" && (n.op === "add" || n.op === "sub")) {
    const swapped = n.op === "add" && !pointee(exprType(n.lhs));
    const [pointer, index] = swapped ? [n.rhs, n.lhs] : [n.lhs, n.rhs];
    const element = pointee(exprType(pointer));
    const base = pointerValue(pointer);
    const count = foldConst(index);
    if (!element || !base || count === null)
      return null;
    return { ...base, offset: base.offset + Number(count) * sizeOf(element) * (n.op === "sub" ? -1 : 1) };
  }
  const kind = exprType(n).kind;
  return kind === "function" || kind === "array" ? lvalueAddress(n) : null;
}
function lvalueAddress(n) {
  if (n.kind === "var")
    return { name: n.name, offset: 0 };
  if (n.kind === "unary" && n.op === "deref")
    return pointerValue(n.arg);
  if (n.kind === "unary" && n.op === "addr")
    return lvalueAddress(n.arg);
  if (n.kind !== "member")
    return null;
  const struct = memberStruct(n);
  const field = struct && findField(struct, n.field);
  const base = n.arrow ? pointerValue(n.object) : lvalueAddress(n.object);
  return field && base && { ...base, offset: base.offset + field.offset };
}
function emitScalarBytes(out, type, value) {
  const size = Math.max(sizeOf(type), 1);
  if (size === 1)
    out.directiveRaw(`DB   ${Number(value) & 255}`);
  else if (size === 2)
    out.directiveRaw(`DW   ${Number(value) & 65535}`);
  else {
    const parts = [];
    let v = value;
    for (let i = 0;i < size; i++) {
      parts.push(String(Number(v & 0xffn)));
      v = v >> 8n;
    }
    out.directiveRaw(`DB   ${parts.join(", ")}`);
  }
}
function encodeDbString(s) {
  const parts = [];
  let buf = "";
  for (const ch of s) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code === 34 || code > 126) {
      if (buf.length > 0) {
        parts.push(`"${buf}"`);
        buf = "";
      }
      parts.push(code.toString());
    } else {
      buf += ch;
    }
  }
  if (buf.length > 0)
    parts.push(`"${buf}"`);
  if (parts.length === 0)
    parts.push("0");
  return parts.join(", ");
}

// node_modules/asm8080/dist/asm8.js
var {readFileSync, writeFileSync, mkdirSync} = (() => ({}));
class AsmError extends Error {
  line;
  column;
  source;
  constructor(message, line, source, column = 1) {
    super(message);
    this.name = "AsmError";
    this.line = line;
    this.source = source;
    this.column = column;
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
function popsAndRet(regs, orig) {
  const out = [];
  for (let k = regs.length - 1;k >= 0; k--) {
    out.push({ text: `	POP ${regs[k]}`, orig });
  }
  out.push({ text: `	RET`, orig });
  return out;
}
function preprocess(source) {
  const lines = source.split(`
`);
  const out = [];
  const stack = [];
  let counter = 0;
  let procCounter = 0;
  let proc = null;
  for (let i = 0;i < lines.length; i++) {
    const line = lines[i];
    const orig = i + 1;
    const bare = stripComment(line).trim();
    const ifMatch = bare.match(/^\.?if\s+(\S+)\s*$/i);
    if (ifMatch) {
      const cond = ifMatch[1].toUpperCase();
      const jmp = INVERT_JUMP[cond];
      if (!jmp) {
        throw new AsmError(`unknown .if condition: ${ifMatch[1]}`, orig, line, firstNonSpaceCol(line));
      }
      const id = counter++;
      stack.push({ id, sawElse: false, line: orig, source: line });
      out.push({ text: `	${jmp} @_if_${id}_else`, orig });
      continue;
    }
    if (/^\.?else\s*$/i.test(bare)) {
      const top = stack[stack.length - 1];
      if (!top) {
        throw new AsmError(".else without .if", orig, line, firstNonSpaceCol(line));
      }
      if (top.sawElse) {
        throw new AsmError("duplicate .else", orig, line, firstNonSpaceCol(line));
      }
      top.sawElse = true;
      out.push({ text: `	JMP @_if_${top.id}_exit`, orig });
      out.push({ text: `@_if_${top.id}_else:`, orig });
      continue;
    }
    if (/^\.?endif\s*$/i.test(bare)) {
      const top = stack.pop();
      if (!top) {
        throw new AsmError(".endif without .if", orig, line, firstNonSpaceCol(line));
      }
      const suffix = top.sawElse ? "exit" : "else";
      out.push({ text: `@_if_${top.id}_${suffix}:`, orig });
      continue;
    }
    const procMatch = bare.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);
    if (procMatch && !ALL_MNEMONICS.has(procMatch[1].toUpperCase())) {
      if (proc) {
        throw new AsmError("nested .proc not allowed", orig, line, firstNonSpaceCol(line));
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
            throw new AsmError(`invalid .proc register: ${r} (expected PSW, B, D, or H)`, orig, line, firstNonSpaceCol(line));
          }
          regs.push(up);
        }
      }
      const id = procCounter++;
      proc = {
        regs,
        line: orig,
        source: line,
        exitLabel: `__proc_${id}_exit`,
        returnUsed: false
      };
      out.push({ text: `${name}:`, orig });
      for (const r of regs) {
        out.push({ text: `	PUSH ${r}`, orig });
      }
      continue;
    }
    if (/^\.proc(\s|$)/i.test(bare) || /^proc\s+\S/i.test(bare)) {
      throw new AsmError(".proc requires a label", orig, line, firstNonSpaceCol(line));
    }
    if (/^\.?endp\s*$/i.test(bare)) {
      if (!proc) {
        throw new AsmError(".endp without .proc", orig, line, firstNonSpaceCol(line));
      }
      if (proc.returnUsed) {
        out.push({ text: `${proc.exitLabel}:`, orig });
      }
      out.push(...popsAndRet(proc.regs, orig));
      proc = null;
      continue;
    }
    if (/^\.?return\s*$/i.test(bare)) {
      if (!proc) {
        throw new AsmError(".return outside .proc", orig, line, firstNonSpaceCol(line));
      }
      if (proc.regs.length === 0) {
        out.push({ text: `	RET`, orig });
      } else {
        proc.returnUsed = true;
        out.push({ text: `	JMP ${proc.exitLabel}`, orig });
      }
      continue;
    }
    out.push({ text: line, orig });
  }
  if (stack.length) {
    const top = stack[stack.length - 1];
    throw new AsmError(".if without .endif", top.line, top.source, firstNonSpaceCol(top.source));
  }
  if (proc) {
    throw new AsmError(".proc without .endp", proc.line, proc.source, firstNonSpaceCol(proc.source));
  }
  return out;
}
var MAX_STATEMENTS_PER_LINE = 10;
function splitStatements(line) {
  const src = stripComment(line);
  const out = [];
  let start = 0;
  let inQ = false;
  let qc = "";
  for (let i = 0;i + 2 < src.length; i++) {
    const c = src[i];
    if (inQ) {
      if (c === qc)
        inQ = false;
      continue;
    }
    if (c === '"' || c === "'") {
      inQ = true;
      qc = c;
      continue;
    }
    if (c !== " " || src[i + 1] !== "/" || src[i + 2] !== " ")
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
  if (out.length > MAX_STATEMENTS_PER_LINE) {
    throw new Error(`too many statements on one line (max ${MAX_STATEMENTS_PER_LINE})`);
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
function stripComment(line) {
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
      return line.slice(0, i);
  }
  return line;
}
function splitOperands(s) {
  const r = [];
  let current = "";
  let inQ = false;
  let qc = "";
  for (const c of s) {
    if (inQ) {
      current += c;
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
var DIRECTIVES = new Set(["ORG", "SECTION", "END", "DB", "DW", "DS", "EQU"]);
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
      if (j === i + 1)
        throw new Error("expected identifier after '.'");
      tokens.push({ kind: "id", val: expr.slice(i, j) });
      i = j;
      continue;
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < expr.length && /[0-9A-Fa-f]/.test(expr[j]))
        j++;
      if (j < expr.length && /[hH]/.test(expr[j])) {
        tokens.push({ kind: "num", val: parseInt(expr.slice(i, j), 16) });
        j++;
      } else {
        tokens.push({ kind: "num", val: parseInt(expr.slice(i, j), 10) });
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
function encode(m, ops, symbols, pc = 0, lastLabel = "") {
  if (m in IMPLIED)
    return [IMPLIED[m]];
  if (m in ALU_REG)
    return [ALU_REG[m] | REG8[ops[0].toUpperCase()]];
  if (m in ALU_IMM)
    return [ALU_IMM[m], evalExpr(ops[0], symbols, pc, lastLabel) & 255];
  if (m in ADDR16) {
    const v = evalExpr(ops[0], symbols, pc, lastLabel);
    return [ADDR16[m], v & 255, v >> 8 & 255];
  }
  if (m === "MOV")
    return [
      64 | REG8[ops[0].toUpperCase()] << 3 | REG8[ops[1].toUpperCase()]
    ];
  if (m === "MVI") {
    const v = evalExpr(ops[1], symbols, pc, lastLabel);
    return [6 | REG8[ops[0].toUpperCase()] << 3, v & 255];
  }
  if (m === "INR")
    return [4 | REG8[ops[0].toUpperCase()] << 3];
  if (m === "DCR")
    return [5 | REG8[ops[0].toUpperCase()] << 3];
  if (m === "LXI") {
    const v = evalExpr(ops[1], symbols, pc, lastLabel);
    return [
      1 | REG_PAIR[ops[0].toUpperCase()] << 4,
      v & 255,
      v >> 8 & 255
    ];
  }
  if (m === "DAD")
    return [9 | REG_PAIR[ops[0].toUpperCase()] << 4];
  if (m === "INX")
    return [3 | REG_PAIR[ops[0].toUpperCase()] << 4];
  if (m === "DCX")
    return [11 | REG_PAIR[ops[0].toUpperCase()] << 4];
  if (m === "PUSH")
    return [197 | REG_PAIR_PUSH[ops[0].toUpperCase()] << 4];
  if (m === "POP")
    return [193 | REG_PAIR_PUSH[ops[0].toUpperCase()] << 4];
  if (m === "LDAX")
    return [10 | REG_PAIR[ops[0].toUpperCase()] << 4];
  if (m === "STAX")
    return [2 | REG_PAIR[ops[0].toUpperCase()] << 4];
  if (m === "IN")
    return [219, evalExpr(ops[0], symbols, pc, lastLabel) & 255];
  if (m === "OUT")
    return [211, evalExpr(ops[0], symbols, pc, lastLabel) & 255];
  if (m === "RST") {
    const n = evalExpr(ops[0], symbols, pc, lastLabel);
    return [199 | n << 3];
  }
  throw new Error(`cannot encode: ${m} ${ops.join(", ")}`);
}
function dbBytes(operands, symbols, pc = 0, lastLabel = "") {
  const out = [];
  for (const op of operands) {
    if (op.startsWith('"') && op.endsWith('"') || op.startsWith("'") && op.endsWith("'")) {
      for (const ch of op.slice(1, -1))
        out.push(ch.charCodeAt(0));
    } else {
      out.push(evalExpr(op, symbols, pc, lastLabel) & 255);
    }
  }
  return out;
}
function dwBytes(operands, symbols, pc = 0, lastLabel = "") {
  const out = [];
  for (const op of operands) {
    const v = evalExpr(op, symbols, pc, lastLabel) & 65535;
    out.push(v & 255, v >> 8 & 255);
  }
  return out;
}
function parseDs(operands) {
  if (operands.length !== 1)
    throw new Error("DS takes one operand: count [(fill)]");
  const m = operands[0].match(/^(.+?)\s+\((.+)\)\s*$/);
  if (m)
    return { count: m[1], fill: m[2] };
  return { count: operands[0], fill: "0" };
}
function dsBytes(operands, symbols, pc = 0, lastLabel = "") {
  const { count, fill } = parseDs(operands);
  const n = evalExpr(count, symbols, pc, lastLabel);
  const f = evalExpr(fill, symbols, pc, lastLabel) & 255;
  return new Array(n).fill(f);
}
function countDs(operands, symbols, pc = 0, lastLabel = "") {
  const { count } = parseDs(operands);
  return evalExpr(count, symbols, pc, lastLabel);
}
function countDb(operands) {
  let n = 0;
  for (const op of operands) {
    if (op.startsWith('"') && op.endsWith('"') || op.startsWith("'") && op.endsWith("'"))
      n += op.length - 2;
    else
      n++;
  }
  return n;
}
function asm(source) {
  const pp = preprocess(source);
  const symbols = new Map;
  const pending = [];
  let pc = 0;
  let lastLabel = "";
  let ended = false;
  for (let idx = 0;idx < pp.length && !ended; idx++) {
    const { text: line, orig } = pp[idx];
    try {
      for (const stmt of splitStatements(line)) {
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
            tryDefineEqu(symbols, pending, labelName, parts.operands[0], pc, lastLabel, orig, line);
            continue;
          }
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
        if (m === "DS") {
          pc += countDs(parts.operands, symbols, pc, lastLabel);
          continue;
        }
        pc += instrSize(m);
      }
    } catch (e) {
      if (e instanceof AsmError)
        throw e;
      throw new AsmError(e.message, orig, line, firstNonSpaceCol(line));
    }
  }
  resolvePendingEqus(symbols, pending);
  const sections = [];
  let current = null;
  const sectionNames = new Set;
  let lastLabel2 = "";
  let endedPass2 = false;
  for (let idx = 0;idx < pp.length && !endedPass2; idx++) {
    const { text: line, orig } = pp[idx];
    try {
      for (const stmt of splitStatements(line)) {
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
        const bytes = m === "DB" ? dbBytes(parts.operands, symbols, curPc, lastLabel2) : m === "DW" ? dwBytes(parts.operands, symbols, curPc, lastLabel2) : m === "DS" ? dsBytes(parts.operands, symbols, curPc, lastLabel2) : encode(m, parts.operands, symbols, curPc, lastLabel2);
        current.data.push(...bytes);
      }
    } catch (e) {
      if (e instanceof AsmError)
        throw e;
      throw new AsmError(e.message, orig, line, firstNonSpaceCol(line));
    }
  }
  if (current && current.data.length) {
    current.end = current.start + current.data.length - 1;
    sections.push(current);
  }
  return sections;
}
function isUnknownSymbolErr(e) {
  return e instanceof Error && /^unknown symbol:/.test(e.message);
}
function tryDefineEqu(symbols, pending, name, expr, pc, lastLabel, orig, line) {
  try {
    symbols.set(name.toUpperCase(), evalExpr(expr, symbols, pc, lastLabel));
  } catch (e) {
    if (isUnknownSymbolErr(e)) {
      pending.push({ name, expr, pc, lastLabel, orig, line });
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
          throw new AsmError(e.message, p.orig, p.line, firstNonSpaceCol(p.line));
        }
      }
    }
    if (!progress) {
      const p = next[0];
      try {
        evalExpr(p.expr, symbols, p.pc, p.lastLabel);
      } catch (e) {
        throw new AsmError(e.message, p.orig, p.line, firstNonSpaceCol(p.line));
      }
      return;
    }
    pending.length = 0;
    pending.push(...next);
  }
}
var DATA_DIRECTIVES = new Set(["DB", "DW", "DS"]);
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

// src/formats/rks.ts
function wrapRks(payload) {
  if (payload.length === 0)
    return new Uint8Array(0);
  const end = payload.length - 1;
  let sum = 0;
  for (let i = 0;i < payload.length - 1; i++)
    sum = sum + payload[i] * 257 & 65535;
  const crc = (sum & 65280) + (sum + payload[payload.length - 1] & 255) & 65535;
  const out = new Uint8Array(payload.length + 6);
  out[0] = 0;
  out[1] = 0;
  out[2] = end & 255;
  out[3] = end >> 8 & 255;
  out.set(payload, 4);
  out[out.length - 2] = crc & 255;
  out[out.length - 1] = crc >> 8 & 255;
  return out;
}

// docs/error-line.ts
var code = (source) => source.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, (s) => s.replace(/[^\n]/g, " "));
function lineOfName(source, name) {
  const word = new RegExp(`(?<![A-Za-z0-9_])${name}(?![A-Za-z0-9_])`);
  const i = code(source).split(`
`).findIndex((s) => word.test(s));
  return i < 0 ? null : i + 1;
}
function lineOfAsm(source, asm) {
  const squeeze = (s) => s.replace(/(;|\/\/).*/, "").replace(/\s+/g, "").toLowerCase();
  const wanted = squeeze(asm);
  if (!wanted)
    return null;
  const i = source.split(`
`).findIndex((s) => squeeze(s.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/, "").replace(/[})]\s*;?\s*$/, "")) === wanted);
  return i < 0 ? null : i + 1;
}
function clampLine(source, line) {
  const last = source.trimEnd().split(`
`).length;
  return Math.min(Math.max(line, 1), last);
}
function lineOfUndeclared(program, file, name) {
  let line = null;
  const visit = (n) => {
    if (n.kind === "var" && n.name === name && n.resolved === null && n.pos.file === file)
      line = Math.min(line ?? Infinity, n.pos.line);
    childNodes(n).forEach(visit);
  };
  const visitInitializer = (init) => {
    if (init.kind === "expr")
      visit(init.expr);
    else
      init.items.forEach(visitInitializer);
  };
  for (const f of program.functions)
    if (f.body)
      visit(f.body);
  for (const g of program.globals)
    if (g.initializer)
      visitInitializer(g.initializer);
  return line;
}
function assemblerErrorLine(source, file, program, e) {
  if (!(e instanceof AsmError))
    return null;
  const name = /^unknown symbol: (\w+)$/.exec(e.message)?.[1];
  return lineOfAsm(source, e.source) ?? (name ? lineOfUndeclared(program, file, name) ?? lineOfName(source, name) : null);
}
function compilerErrorLine(source, file, pp, e) {
  const at = e;
  if (at.fileName === undefined || at.line === undefined)
    return null;
  return clampLine(source, at.fileName === file ? at.line : pp.fileLine ?? Infinity);
}

// docs/highlight.ts
var escape = (s) => s.replace(/[&<>]/g, (c) => c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;");
var span = (cls, s) => `<span class="t-${cls}">${escape(s)}</span>`;
var words = (s) => new Set(s.split(" "));
var C_KEYWORDS = words("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at");
var C_TYPES = words("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list");
var C_TOKEN = /\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;
function highlightC(text) {
  let out = "";
  let at = 0;
  for (const m of text.matchAll(C_TOKEN)) {
    const s = m[0];
    out += escape(text.slice(at, m.index));
    at = m.index + s.length;
    const c = s[0];
    if (c === "/")
      out += span("com", s);
    else if (/^[ \t]*#/.test(s)) {
      const file = s.indexOf("<");
      out += file < 0 ? span("pp", s) : span("pp", s.slice(0, file)) + span("str", s.slice(file));
    } else if (c === '"' || c === "'")
      out += span("str", s);
    else if (/[0-9]/.test(c))
      out += span("num", s);
    else if (C_KEYWORDS.has(s))
      out += span("kw", s);
    else if (C_TYPES.has(s))
      out += span("type", s);
    else if (/^\s*\(/.test(text.slice(at, at + 40)))
      out += span("fn", s);
    else
      out += escape(s);
  }
  return out + escape(text.slice(at));
}
var DIRECTIVES2 = words("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section");
var REGISTERS = words("a b c d e h l m sp psw");
function asmLine(line) {
  let out = "";
  let rest = line;
  const take = (re, cls) => {
    const m = re.exec(rest);
    if (!m)
      return false;
    out += cls ? span(cls, m[0]) : escape(m[0]);
    rest = rest.slice(m[0].length);
    return true;
  };
  if (!take(/^\s*[A-Za-z_.$?@][\w.$?@]*:/, "label"))
    take(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/, "label");
  take(/^\s+/);
  const op = /^[A-Za-z_.][\w.]*/.exec(rest);
  if (op) {
    out += span(DIRECTIVES2.has(op[0].toLowerCase()) ? "dir" : "op", op[0]);
    rest = rest.slice(op[0].length);
  }
  while (rest) {
    if (take(/^;.*/, "com"))
      break;
    if (take(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/, "str"))
      continue;
    if (take(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/, "num"))
      continue;
    const w = /^[A-Za-z_.$?@][\w.$?@]*/.exec(rest);
    if (w) {
      out += REGISTERS.has(w[0].toLowerCase()) ? span("reg", w[0]) : escape(w[0]);
      rest = rest.slice(w[0].length);
      continue;
    }
    take(/^[^;"'A-Za-z_.$?@0-9]+/) || take(/^./);
  }
  return out;
}
var highlightAsm = (text) => text.split(`
`).map(asmLine).join(`
`);

// docs/playground.ts
var FALLBACK_SOURCE = `int main(void) { puts("hello, c8080"); return 0; }
`;
async function fetchInitialSource() {
  try {
    const r = await fetch("initial.c", { cache: "no-store" });
    if (!r.ok)
      return FALLBACK_SOURCE;
    return await r.text();
  } catch {
    return FALLBACK_SOURCE;
  }
}
var PLAYGROUND_ORG = 0;
function compile(source) {
  const pp = new Preprocessor({ fs: new MemoryFileSystem({ "/a.c": source }) });
  try {
    pp.openFile("/a.c");
    const program = new Parser(new Lex(pp)).parseProgram();
    const { asm: asmSource, warnings: compileWarnings } = compileProgram(program, { org: PLAYGROUND_ORG, target: "rk86" });
    const warnings = [...pp.warnings, ...compileWarnings];
    let bytes = null;
    let rkStart = 0;
    let rkEnd = 0;
    try {
      const sections = asm(asmSource);
      if (sections.length > 0) {
        const sorted = [...sections].sort((a, b) => a.start - b.start);
        rkStart = sorted[0].start;
        rkEnd = sorted[sorted.length - 1].end;
        const buf = new Uint8Array(rkEnd - rkStart + 1);
        for (const s of sections)
          buf.set(s.data, s.start - rkStart);
        bytes = buf;
      }
    } catch (e) {
      const msg = e instanceof AsmError ? `asm8080 ${e.line}:${e.column}: ${e.message}` : e.message;
      return { asm: asmSource, warnings, bytes: null, rkStart: 0, rkEnd: 0, error: msg, errorLine: assemblerErrorLine(source, "/a.c", program, e) };
    }
    return { asm: asmSource, warnings, bytes, rkStart, rkEnd, error: null, errorLine: null };
  } catch (e) {
    return {
      asm: "",
      warnings: [],
      bytes: null,
      rkStart: 0,
      rkEnd: 0,
      error: e.message,
      errorLine: compilerErrorLine(source, "/a.c", pp, e)
    };
  }
}
function hex2(n) {
  return n.toString(16).padStart(2, "0").toUpperCase();
}
function hex4(n) {
  return n.toString(16).padStart(4, "0").toUpperCase();
}
function formatBytes(bytes, origin) {
  let firstNonZero = -1;
  let lastNonZero = -1;
  for (let i = 0;i < bytes.length; i++) {
    if (bytes[i] !== 0) {
      if (firstNonZero < 0)
        firstNonZero = i;
      lastNonZero = i;
    }
  }
  if (firstNonZero < 0)
    return "(all zero)";
  const start = firstNonZero & ~15;
  const end = Math.min(bytes.length, (lastNonZero & ~15) + 16);
  const lines = [];
  for (let i = start;i < end; i += 16) {
    const row = [...bytes.slice(i, i + 16)].map(hex2).join(" ");
    const ascii = [...bytes.slice(i, i + 16)].map((b) => b >= 32 && b < 127 ? String.fromCharCode(b) : ".").join("");
    lines.push(`${hex4(origin + i)}  ${row.padEnd(47)}  ${ascii}`);
  }
  return lines.join(`
`);
}
var STORAGE_KEY = "c8080-playground-source";
var THEME_KEY = "c8080-playground-theme";
function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}
function saveTheme(t) {
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {}
}
function applyTheme(t) {
  document.body.classList.toggle("theme-light", t === "light");
}
function debounce(fn, ms) {
  let handle = null;
  return (...args) => {
    if (handle !== null)
      clearTimeout(handle);
    handle = setTimeout(() => fn(...args), ms);
  };
}
function toBase64(bytes) {
  let s = "";
  for (let i = 0;i < bytes.length; i++)
    s += String.fromCharCode(bytes[i]);
  return btoa(s);
}
var EMULATOR_URL_DEFAULT = "https://rk86.ru/index.html";
var EMULATOR_URL = window.c8080EmulatorUrl ?? EMULATOR_URL_DEFAULT;
var HANDOFF_PREFIX = "c8080-handoff:";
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
        const parsed = JSON.parse(raw);
        if (!parsed.ts || now - parsed.ts > HANDOFF_TTL_MS)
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
async function init() {
  const srcEl = document.getElementById("source");
  const asmEl = document.getElementById("asm");
  const colorsElement = document.getElementById("source-colors").firstElementChild;
  const errorLineElement = document.getElementById("error-line");
  const follow = () => {
    colorsElement.style.transform = `translate(${-srcEl.scrollLeft}px, ${-srcEl.scrollTop}px)`;
    errorLineElement.style.transform = `translateY(${-srcEl.scrollTop}px)`;
  };
  const paint = () => {
    colorsElement.innerHTML = highlightC(srcEl.value) + `
`;
    follow();
  };
  srcEl.addEventListener("scroll", follow);
  const errEl = document.getElementById("error");
  const statusEl = document.getElementById("status");
  const bytesEl = document.getElementById("bytes");
  const runBtn = document.getElementById("run");
  const downloadBtn = document.getElementById("download");
  const downloadFmt = document.getElementById("download-format");
  const resetBtn = document.getElementById("reset");
  const themeBtn = document.getElementById("theme");
  const confirmModal = document.getElementById("confirm-modal");
  const confirmMessage = document.getElementById("confirm-message");
  const confirmOk = document.getElementById("confirm-ok");
  const confirmCancel = document.getElementById("confirm-cancel");
  let confirmResolver = null;
  const askConfirm = (message) => {
    confirmMessage.textContent = message;
    confirmModal.hidden = false;
    confirmOk.focus();
    return new Promise((resolve) => {
      confirmResolver = resolve;
    });
  };
  const closeConfirm = (result) => {
    confirmModal.hidden = true;
    const r = confirmResolver;
    confirmResolver = null;
    if (r)
      r(result);
  };
  confirmOk.addEventListener("click", () => closeConfirm(true));
  confirmCancel.addEventListener("click", () => closeConfirm(false));
  confirmModal.addEventListener("click", (e) => {
    if (e.target === confirmModal)
      closeConfirm(false);
  });
  window.addEventListener("keydown", (e) => {
    if (confirmModal.hidden)
      return;
    if (e.key === "Escape")
      closeConfirm(false);
    if (e.key === "Enter")
      closeConfirm(true);
  });
  applyTheme(loadTheme());
  themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("theme-light") ? "dark" : "light";
    applyTheme(next);
    saveTheme(next);
  });
  resetBtn.addEventListener("click", async () => {
    const ok = await askConfirm("Reset the editor to the starter example? Your current edits will be lost.");
    if (!ok)
      return;
    const fresh = await fetchInitialSource();
    srcEl.value = fresh;
    localStorage.setItem(STORAGE_KEY, fresh);
    paint();
    run();
    srcEl.focus();
  });
  let latest = null;
  const triggerDownload = (filename, blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  downloadBtn.addEventListener("click", () => {
    const fmt = downloadFmt.value;
    const name = "c8080-playground";
    if (fmt === "c") {
      triggerDownload(`${name}.c`, new Blob([srcEl.value], { type: "text/plain" }));
      return;
    }
    if (!latest)
      return;
    if (fmt === "asm") {
      triggerDownload(`${name}.asm`, new Blob([latest.asm], { type: "text/plain" }));
      return;
    }
    if (!latest.bytes || latest.error)
      return;
    const { bytes, rkStart, rkEnd } = latest;
    let out;
    switch (fmt) {
      case "bin":
        out = bytes;
        break;
      case "rks":
        out = wrapRks(bytes);
        break;
      case "rk":
      case "rkr":
      case "pki":
      case "gam":
        out = wrapRk86File(bytes, rkStart, rkEnd, fmt);
        break;
      default:
        return;
    }
    triggerDownload(`${name}.${fmt}`, new Blob([out], { type: "application/octet-stream" }));
  });
  const saved = localStorage.getItem(STORAGE_KEY);
  srcEl.value = saved ?? await fetchInitialSource();
  runBtn.addEventListener("click", () => {
    if (!latest || !latest.bytes || latest.error)
      return;
    const rk = wrapRk86File(latest.bytes, latest.rkStart, latest.rkEnd, "rk");
    const dataUrl = `data:;name=c8080-playground.rk;base64,${toBase64(rk)}`;
    const target = new URL(EMULATOR_URL, location.href);
    if (target.origin === location.origin) {
      sweepStaleHandoffs();
      const id = newHandoffId();
      try {
        localStorage.setItem(HANDOFF_PREFIX + id, JSON.stringify({ ts: Date.now(), url: dataUrl }));
      } catch (e) {
        alert(`localStorage unavailable, cannot hand off to emulator: ${e.message}`);
        return;
      }
      target.searchParams.set("handoff", id);
    } else {
      target.searchParams.set("run", dataUrl);
    }
    window.open(target.toString(), "_blank", "noopener");
  });
  const run = () => {
    const t0 = performance.now();
    const result = compile(srcEl.value);
    const t1 = performance.now();
    latest = result;
    if (result.asm)
      asmEl.innerHTML = highlightAsm(result.asm);
    else
      asmEl.textContent = "(no output)";
    errorLineElement.hidden = result.errorLine === null;
    errorLineElement.style.setProperty("--line", String(result.errorLine ?? 1));
    if (result.error) {
      errEl.textContent = result.error;
      errEl.hidden = false;
    } else {
      errEl.textContent = "";
      errEl.hidden = true;
    }
    const parts = [];
    parts.push(`${(t1 - t0).toFixed(1)} ms`);
    if (result.bytes)
      parts.push(`${result.bytes.length} bytes @ ${result.rkStart.toString(16).toUpperCase()}h–${result.rkEnd.toString(16).toUpperCase()}h`);
    if (result.warnings.length > 0)
      parts.push(`${result.warnings.length} warning${result.warnings.length === 1 ? "" : "s"}`);
    statusEl.textContent = parts.join(" · ");
    if (result.bytes) {
      bytesEl.textContent = formatBytes(result.bytes, result.rkStart);
      bytesEl.hidden = false;
    } else {
      bytesEl.textContent = "";
      bytesEl.hidden = true;
    }
    runBtn.disabled = !result.bytes || result.error !== null;
    localStorage.setItem(STORAGE_KEY, srcEl.value);
  };
  const debouncedRun = debounce(run, 150);
  srcEl.addEventListener("input", () => {
    paint();
    debouncedRun();
  });
  paint();
  run();
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    init();
  });
} else {
  init();
}
