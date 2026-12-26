var{readFileSync:ro,writeFileSync:io,mkdirSync:oo}=(()=>({}));function Wt(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function $s(t,e){var s="",n=0,r=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(r===a-1||i===1);else if(r!==a-1&&i===2){if(s.length<2||n!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var c=s.lastIndexOf("/");if(c!==s.length-1){if(c===-1)s="",n=0;else s=s.slice(0,c),n=s.length-1-s.lastIndexOf("/");r=a,i=0;continue}}else if(s.length===2||s.length===1){s="",n=0,r=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";n=2}}else{if(s.length>0)s+="/"+t.slice(r+1,a);else s=t.slice(r+1,a);n=a-r-1}r=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function kr(t,e){var s=e.dir||e.root,n=e.base||(e.name||"")+(e.ext||"");if(!s)return n;if(s===e.root)return s+n;return s+t+n}function Me(){var t="",e=!1,s;for(var n=arguments.length-1;n>=-1&&!e;n--){var r;if(n>=0)r=arguments[n];else{if(s===void 0)s=process.cwd();r=s}if(Wt(r),r.length===0)continue;t=r+"/"+t,e=r.charCodeAt(0)===47}if(t=$s(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function Fs(t){if(Wt(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=$s(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function Os(t){return Wt(t),t.length>0&&t.charCodeAt(0)===47}function Is(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(Wt(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return Fs(t)}function br(t,e){if(Wt(t),Wt(e),t===e)return"";if(t=Me(t),e=Me(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var n=t.length,r=n-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,c=r<a?r:a,l=-1,u=0;for(;u<=c;++u){if(u===c){if(a>c){if(e.charCodeAt(i+u)===47)return e.slice(i+u+1);else if(u===0)return e.slice(i+u)}else if(r>c){if(t.charCodeAt(s+u)===47)l=u;else if(u===0)l=0}break}var f=t.charCodeAt(s+u),p=e.charCodeAt(i+u);if(f!==p)break;else if(f===47)l=u}var h="";for(u=s+l+1;u<=n;++u)if(u===n||t.charCodeAt(u)===47)if(h.length===0)h+="..";else h+="/..";if(h.length>0)return h+e.slice(i+l);else{if(i+=l,e.charCodeAt(i)===47)++i;return e.slice(i)}}function _r(t){return t}function Ms(t){if(Wt(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,n=-1,r=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!r){n=i;break}}else r=!1;if(n===-1)return s?"/":".";if(s&&n===1)return"//";return t.slice(0,n)}function Rs(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');Wt(t);var s=0,n=-1,r=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var c=t.charCodeAt(i);if(c===47){if(!r){s=i+1;break}}else{if(a===-1)r=!1,a=i+1;if(o>=0)if(c===e.charCodeAt(o)){if(--o===-1)n=i}else o=-1,n=a}}if(s===n)n=a;else if(n===-1)n=t.length;return t.slice(s,n)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!r){s=i+1;break}}else if(n===-1)r=!1,n=i+1;if(n===-1)return"";return t.slice(s,n)}}function xr(t){Wt(t);var e=-1,s=0,n=-1,r=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!r){s=o+1;break}continue}if(n===-1)r=!1,n=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||n===-1||i===0||i===1&&e===n-1&&e===s+1)return"";return t.slice(e,n)}function vr(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return kr("/",t)}function yr(t){Wt(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),n=s===47,r;if(n)e.root="/",r=1;else r=0;var i=-1,o=0,a=-1,c=!0,l=t.length-1,u=0;for(;l>=r;--l){if(s=t.charCodeAt(l),s===47){if(!c){o=l+1;break}continue}if(a===-1)c=!1,a=l+1;if(s===46){if(i===-1)i=l;else if(u!==1)u=1}else if(i!==-1)u=-1}if(i===-1||a===-1||u===0||u===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&n)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&n)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(n)e.dir="/";return e}var wr="/",Er=":",eo=((t)=>(t.posix=t,t))({resolve:Me,normalize:Fs,isAbsolute:Os,join:Is,relative:br,_makeLong:_r,dirname:Ms,basename:Rs,extname:xr,format:vr,parse:yr,sep:wr,delimiter:Er,win32:null,posix:null});class tt extends Error{line;column;source;file;constructor(t,e,s,n=1,r){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=n,this.file=r}}function lt(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var Sr={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},Re={B:0,D:1,H:2,SP:3},Ds={B:0,D:1,H:2,PSW:3},Ne={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},He={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},je={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},Pe={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},os=new Set([...Object.keys(Ne),...Object.keys(He),...Object.keys(je),...Object.keys(Pe),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),Tr={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},Lr=new Set(["PSW","B","D","H"]);function Cr(t,e,s){let n=[];for(let r=t.length-1;r>=0;r--)n.push({text:`	POP ${t[r]}`,orig:e,file:s});return n.push({text:"\tRET",orig:e,file:s}),n}function qs(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return Ws(t,e?.file,s)}function Ws(t,e,s){let n=t.split(`
`),r=[],i=[],o=null;for(let a=0;a<n.length;a++){let c=n[a],l=a+1,u=as(c).trim(),f=u.match(/^\.?include\s+(.+)$/i);if(f){let d=f[1].trim(),g=d.match(/^"([^"]*)"$/),b=d.match(/^'([^']*)'$/),S=g?.[1]??b?.[1];if(S===void 0)throw new tt('include requires a quoted filename, e.g. include "foo.inc"',l,c,lt(c),e);if(!s.readInclude)throw new tt("include is not supported in this environment",l,c,lt(c),e);let _;try{_=s.readInclude(S,e)}catch(C){throw new tt(`cannot read include "${S}": ${C.message}`,l,c,lt(c),e)}if(s.includeStack.includes(_.resolvedFile)){let C=[...s.includeStack,_.resolvedFile].join(" -> ");throw new tt(`circular include: ${C}`,l,c,lt(c),e)}s.includeStack.push(_.resolvedFile);let y=Ws(_.source,_.resolvedFile,s);s.includeStack.pop(),r.push(...y);continue}let p=u.match(/^\.?if\s+(\S+)\s*$/i);if(p){let d=p[1].toUpperCase(),g=Tr[d];if(!g)throw new tt(`unknown .if condition: ${p[1]}`,l,c,lt(c),e);let b=s.counter.n++;i.push({id:b,sawElse:!1,line:l,source:c}),r.push({text:`	${g} @_if_${b}_else`,orig:l,file:e});continue}if(/^\.?else\s*$/i.test(u)){let d=i[i.length-1];if(!d)throw new tt(".else without .if",l,c,lt(c),e);if(d.sawElse)throw new tt("duplicate .else",l,c,lt(c),e);d.sawElse=!0,r.push({text:`	JMP @_if_${d.id}_exit`,orig:l,file:e}),r.push({text:`@_if_${d.id}_else:`,orig:l,file:e});continue}if(/^\.?endif\s*$/i.test(u)){let d=i.pop();if(!d)throw new tt(".endif without .if",l,c,lt(c),e);let g=d.sawElse?"exit":"else";r.push({text:`@_if_${d.id}_${g}:`,orig:l,file:e});continue}let h=u.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(h&&!os.has(h[1].toUpperCase())){if(o)throw new tt("nested .proc not allowed",l,c,lt(c),e);let d=h[1],g=h[2].trim(),b=[];if(g)for(let _ of g.split(/[,\s]+/)){if(!_)continue;let y=_.toUpperCase();if(!Lr.has(y))throw new tt(`invalid .proc register: ${_} (expected PSW, B, D, or H)`,l,c,lt(c),e);b.push(y)}let S=s.procCounter.n++;o={regs:b,line:l,source:c,exitLabel:`__proc_${S}_exit`,returnUsed:!1},r.push({text:`${d}:`,orig:l,file:e});for(let _ of b)r.push({text:`	PUSH ${_}`,orig:l,file:e});continue}if(/^\.proc(\s|$)/i.test(u)||/^proc\s+\S/i.test(u))throw new tt(".proc requires a label",l,c,lt(c),e);if(/^\.?endp\s*$/i.test(u)){if(!o)throw new tt(".endp without .proc",l,c,lt(c),e);if(o.returnUsed)r.push({text:`${o.exitLabel}:`,orig:l,file:e});r.push(...Cr(o.regs,l,e)),o=null;continue}if(/^\.?return\s*$/i.test(u)){if(!o)throw new tt(".return outside .proc",l,c,lt(c),e);if(o.regs.length===0)r.push({text:"\tRET",orig:l,file:e});else o.returnUsed=!0,r.push({text:`	JMP ${o.exitLabel}`,orig:l,file:e});continue}r.push({text:c,orig:l,file:e})}if(i.length){let a=i[i.length-1];throw new tt(".if without .endif",a.line,a.source,lt(a.source),e)}if(o)throw new tt(".proc without .endp",o.line,o.source,lt(o.source),e);return r}var Ns=10;function Ue(t){let e=as(t),s=[],n=0,r=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(r){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)r=!1;continue}if(a==='"'||a==="'"){r=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let c=o+3;while(c<e.length&&e[c]===" ")c++;let l=c;if(e[c]===".")c++;let u=c;while(u<e.length&&/\w/.test(e[u]))u++;if(u===c)continue;let f=e.slice(l,u).toUpperCase();if(f.startsWith("."))f=f.slice(1);if(!os.has(f))continue;s.push(e.slice(n,o)),n=o+2,o+=2}if(s.push(e.slice(n)),s.length>Ns)throw Error(`too many statements on one line (max ${Ns})`);return s}function Ks(t){if(t in Ne)return 1;if(t in He)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in je)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in Pe)return 3;throw Error(`unknown mnemonic: ${t}`)}var Be={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Ys(t){let e=t.slice(1,-1),s=[];for(let n=0;n<e.length;n++){let r=e[n];if(r==="\\"){if(n+1>=e.length)throw Error("dangling '\\' in string");let i=e[n+1];if(!(i in Be))throw Error(`unknown escape sequence '\\${i}'`);s.push(Be[i]),n++}else s.push(r.charCodeAt(0))}return s}function as(t){let e=!1,s="";for(let n=0;n<t.length;n++){let r=t[n];if(e){if(r==="\\"&&n+1<t.length){n++;continue}if(r===s)e=!1}else if(r==='"'||r==="'")e=!0,s=r;else if(r===";")return t.slice(0,n)}return t}function zr(t){let e=[],s="",n=!1,r="";for(let i=0;i<t.length;i++){let o=t[i];if(n){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===r)n=!1}else if(o==='"'||o==="'")n=!0,r=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var Ar=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function Xs(t){if(t.startsWith(".")&&Ar.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Hs=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function js(t){return os.has(Xs(t).toUpperCase())}function qe(t){let e=as(t).trim();if(!e)return{operands:[]};let s,n=e.indexOf(":");if(n>0&&Hs.test(e.slice(0,n).trim()))s=e.slice(0,n).trim(),e=e.slice(n+1).trim();if(!e)return{label:s,operands:[]};let r=e.search(/\s/),i=r<0?e:e.slice(0,r),o=r<0?"":e.slice(r).trim();if(!s&&o&&Hs.test(i)&&!js(i)){let c=o.match(/^\S+/)?.[0]??"";if(js(c))s=i,r=o.search(/\s/),i=r<0?o:o.slice(0,r),o=r<0?"":o.slice(r).trim()}let a=Xs(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?zr(o):[]}}function $r(t){let e=[],s=0;while(s<t.length){let n=t[s];if(/\s/.test(n)){s++;continue}if(n==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let r=t[s+2];if(!(r in Be))throw Error(`unknown escape sequence '\\${r}'`);e.push({kind:"num",val:Be[r]}),s+=4;continue}if(n==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(n==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(n==="@"){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="."){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(/[0-9]/.test(n)){let r=s;while(r<t.length&&/[0-9A-Za-z_]/.test(t[r]))r++;let i=t.slice(s,r);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=r;continue}if(/[A-Za-z_]/.test(n)){let r=s;while(r<t.length&&/\w/.test(t[r]))r++;e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(n===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(n)){e.push({kind:"op",val:n}),s++;continue}throw Error(`unexpected character in expression: '${n}'`)}return e}function pt(t,e,s=0,n=""){let r=$r(t),i=0;function o(){return r[i]}function a(){return r[i++]}function c(_){let y=o();return y!==void 0&&y.kind==="op"&&y.val===_}function l(){let _=o();if(!_)throw Error("unexpected end of expression");if(_.kind==="num")return a(),_.val;if(_.kind==="id"){a();let y=_.val;if(y==="$")return s;let C=y.toUpperCase();if(C==="LOW"||C==="HIGH"){if(!c("("))throw Error(`${C} requires parentheses`);a();let A=b();if(!c(")"))throw Error("expected ')'");return a(),C==="LOW"?A&255:A>>8&255}let R=y;if(R.startsWith("@")||R.startsWith(".")){if(!n)throw Error(`local label without scope: ${y}`);R=n+R}let x=R.toUpperCase();if(e.has(x))return e.get(x);throw Error(`unknown symbol: ${y}`)}if(_.kind==="op"&&_.val==="("){a();let y=b();if(!c(")"))throw Error("expected ')'");return a(),y}throw Error(`unexpected token: ${_.val}`)}function u(){if(c("-"))return a(),-u()&65535;if(c("+"))return a(),u();if(c("~"))return a(),~u()&65535;return l()}function f(){let _=u();while(c("*")||c("/")||c("%")){let y=a().val,C=u();if(y==="*")_=_*C&65535;else if(y==="/")_=Math.trunc(_/C)&65535;else _=_%C&65535}return _}function p(){let _=f();while(c("+")||c("-")){let y=a().val,C=f();_=y==="+"?_+C&65535:_-C&65535}return _}function h(){let _=p();while(c("<<")||c(">>")){let y=a().val,C=p();_=y==="<<"?_<<C&65535:_>>>C&65535}return _}function d(){let _=h();while(c("&"))a(),_=_&h();return _}function g(){let _=d();while(c("^"))a(),_=(_^d())&65535;return _}function b(){let _=g();while(c("|"))a(),_=(_|g())&65535;return _}let S=b();if(i<r.length)throw Error(`unexpected token: ${r[i].val}`);return S}function gt(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function he(t,e){let s=Sr[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function Vt(t,e,s){let n=Object.keys(s).join(" "),r=s[e.toUpperCase()];if(r===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${n})`);return r}function De(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function Ps(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var Us={B:0,D:1};function Gs(t,e,s,n=0,r=""){if(t in Ne)return gt(t,e,0),[Ne[t]];if(t in He)return gt(t,e,1),[He[t]|he(t,e[0])];if(t in je)return gt(t,e,1),[je[t],De(t,pt(e[0],s,n,r))];if(t in Pe){gt(t,e,1);let[i,o]=Ps(t,pt(e[0],s,n,r));return[Pe[t],i,o]}if(t==="MOV"){gt(t,e,2);let i=he(t,e[0]),o=he(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return gt(t,e,2),[6|he(t,e[0])<<3,De(t,pt(e[1],s,n,r))];if(t==="INR")return gt(t,e,1),[4|he(t,e[0])<<3];if(t==="DCR")return gt(t,e,1),[5|he(t,e[0])<<3];if(t==="LXI"){gt(t,e,2);let[i,o]=Ps(t,pt(e[1],s,n,r));return[1|Vt(t,e[0],Re)<<4,i,o]}if(t==="DAD")return gt(t,e,1),[9|Vt(t,e[0],Re)<<4];if(t==="INX")return gt(t,e,1),[3|Vt(t,e[0],Re)<<4];if(t==="DCX")return gt(t,e,1),[11|Vt(t,e[0],Re)<<4];if(t==="PUSH")return gt(t,e,1),[197|Vt(t,e[0],Ds)<<4];if(t==="POP")return gt(t,e,1),[193|Vt(t,e[0],Ds)<<4];if(t==="LDAX")return gt(t,e,1),[10|Vt(t,e[0],Us)<<4];if(t==="STAX")return gt(t,e,1),[2|Vt(t,e[0],Us)<<4];if(t==="IN")return gt(t,e,1),[219,De(t,pt(e[0],s,n,r))];if(t==="OUT")return gt(t,e,1),[211,De(t,pt(e[0],s,n,r))];if(t==="RST"){gt(t,e,1);let i=pt(e[0],s,n,r);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function Zs(t,e,s=0,n=""){let r=[];for(let i of t){let o=s+r.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Ys(i))r.push(a);else r.push(pt(i,e,o,n)&255)}return r}function Js(t,e,s=0,n=""){let r=[];for(let i of t){let o=pt(i,e,s+r.length,n)&65535;r.push(o&255,o>>8&255)}return r}function Vs(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Fr(t,e,s=0,n=""){let{count:r,fill:i}=Vs(t),o=pt(r,e,s,n),a=pt(i,e,s,n)&255;return Array(o).fill(a)}function cs(t,e,s=0,n=""){let{count:r}=Vs(t);return pt(r,e,s,n)}function Qs(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Ys(s).length;else e++;return e}function tn(t,e){let s=qs(t,e),n=new Map,r=[],i=0,o="",a=!1;for(let h=0;h<s.length&&!a;h++){let{text:d,orig:g,file:b}=s[h];try{for(let S of Ue(d)){let _=qe(S);if(_.label){let C=_.label;if(C.startsWith("@")||C.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${C}`);C=o+C}else if(!_.isEqu)o=_.label;if(_.isEqu){sn(n,r,C,_.operands[0],i,o,g,d,b);continue}ls(n,r,C,g,d,b),n.set(C.toUpperCase(),i)}if(!_.mnemonic)continue;let y=_.mnemonic.toUpperCase();if(y==="EQU")continue;if(y==="ORG"){i=pt(_.operands[0],n,i,o);continue}if(y==="SECTION")continue;if(y==="END"){a=!0;break}if(y==="DB"){i+=Qs(_.operands);continue}if(y==="DW"){i+=_.operands.length*2;continue}if(y==="DS"){i+=cs(_.operands,n,i,o);continue}i+=Ks(y)}}catch(S){if(S instanceof tt)throw S;throw new tt(S.message,g,d,lt(d),b)}}nn(n,r);let c=[],l=null,u=new Set,f="",p=!1;for(let h=0;h<s.length&&!p;h++){let{text:d,orig:g,file:b}=s[h];try{for(let S of Ue(d)){let _=qe(S);if(_.label&&!_.label.startsWith("@")&&!_.label.startsWith(".")&&!_.isEqu)f=_.label;if(_.isEqu||!_.mnemonic)continue;let y=_.mnemonic.toUpperCase();if(y==="EQU")continue;let C=l?l.start+l.data.length:0;if(y==="ORG"){if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);let x=pt(_.operands[0],n,C,f);l={start:x,end:x,data:[]};continue}if(y==="SECTION"){if(!l)throw Error("SECTION before ORG");let x=_.operands[0];if(!x)throw Error("SECTION requires a name");if(u.has(x.toUpperCase()))throw Error(`duplicate section name: ${x}`);u.add(x.toUpperCase()),l.name=x;continue}if(y==="END"){p=!0;break}if(!l)throw Error("code before ORG");let R=y==="DB"?Zs(_.operands,n,C,f):y==="DW"?Js(_.operands,n,C,f):y==="DS"?Fr(_.operands,n,C,f):Gs(y,_.operands,n,C,f);l.data.push(...R)}}catch(S){if(S instanceof tt)throw S;throw new tt(S.message,g,d,lt(d),b)}}if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);return c}var Bs=20;function pe(t){return t.toString(16).toUpperCase().padStart(4,"0")}function Or(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Ir(t,e){return((t?t.padEnd(Math.max(Bs,t.length+1)):"".padEnd(Bs))+e).trimEnd()}function en(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function ls(t,e,s,n,r,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new tt(`duplicate symbol: ${s}`,n,r,lt(r),i)}function sn(t,e,s,n,r,i,o,a,c){ls(t,e,s,o,a,c);try{t.set(s.toUpperCase(),pt(n,t,r,i))}catch(l){if(en(l))e.push({name:s,expr:n,pc:r,lastLabel:i,orig:o,line:a,file:c});else throw l}}function nn(t,e){while(e.length>0){let s=!1,n=[];for(let r of e)try{t.set(r.name.toUpperCase(),pt(r.expr,t,r.pc,r.lastLabel)),s=!0}catch(i){if(en(i))n.push(r);else throw new tt(i.message,r.orig,r.line,lt(r.line),r.file)}if(!s){let r=n[0];try{pt(r.expr,t,r.pc,r.lastLabel)}catch(i){throw new tt(i.message,r.orig,r.line,lt(r.line),r.file)}return}e.length=0,e.push(...n)}}function Mr(t){let e=new Map,s=[],n=0,r="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:c,file:l}=t[o];try{for(let u of Ue(a)){let f=qe(u);if(f.label){let h=f.label;if(h.startsWith("@")||h.startsWith(".")){if(!r)throw Error(`local label without preceding normal label: ${h}`);h=r+h}else if(!f.isEqu)r=f.label;if(f.isEqu){sn(e,s,h,f.operands[0],n,r,c,a,l);continue}ls(e,s,h,c,a,l),e.set(h.toUpperCase(),n)}if(!f.mnemonic)continue;let p=f.mnemonic.toUpperCase();if(p==="EQU")continue;if(p==="ORG"){n=pt(f.operands[0],e,n,r);continue}if(p==="SECTION")continue;if(p==="END"){i=!0;break}if(p==="DB"){n+=Qs(f.operands);continue}if(p==="DW"){n+=f.operands.length*2;continue}if(p==="DS"){n+=cs(f.operands,e,n,r);continue}n+=Ks(p)}}catch(u){if(u instanceof tt)throw u;throw new tt(u.message,c,a,lt(a),l)}}return nn(e,s),e}function Rr(t,e){let s=qs(t,e),n=Mr(s),r=[],i=0,o="",a=!1;for(let c=0;c<s.length;c++){let{text:l,orig:u,file:f}=s[c];if(a){r.push({orig:u,file:f,prefix:"",display:l,bytes:[]});continue}try{let p=Ue(l);for(let h=0;h<p.length;h++){let d=p[h],g=h===0?l:"",b=qe(d);if(b.label&&!b.label.startsWith("@")&&!b.label.startsWith(".")&&!b.isEqu)o=b.label;if(b.isEqu){let y=pt(b.operands[0],n,i,o);r.push({orig:u,file:f,prefix:"="+pe(y),display:g,bytes:[]});continue}if(!b.mnemonic){if(b.label)r.push({orig:u,file:f,prefix:pe(i)+":",display:g,addr:i,bytes:[]});else if(h===0)r.push({orig:u,file:f,prefix:"",display:g,bytes:[]});continue}let S=b.mnemonic.toUpperCase();if(S==="ORG"){i=pt(b.operands[0],n,i,o),r.push({orig:u,file:f,prefix:pe(i)+":",display:g,addr:i,bytes:[]});continue}if(S==="SECTION"){r.push({orig:u,file:f,prefix:"",display:g,bytes:[]});continue}if(S==="END"){r.push({orig:u,file:f,prefix:"",display:g,bytes:[]}),a=!0;break}if(S==="DS"){let y=cs(b.operands,n,i,o);r.push({orig:u,file:f,prefix:pe(i)+":",display:g,addr:i,bytes:[]}),i+=y;continue}let _=S==="DB"?Zs(b.operands,n,i,o):S==="DW"?Js(b.operands,n,i,o):Gs(S,b.operands,n,i,o);for(let y=0;y<_.length;y+=4){let C=_.slice(y,y+4),R=pe(i+y)+": "+C.map(Or).join(" ");r.push({orig:u,file:f,prefix:R,display:y===0?g:"",addr:i+y,bytes:C})}if(_.length===0)r.push({orig:u,file:f,prefix:pe(i)+":",display:g,addr:i,bytes:[]});i+=_.length}}catch(p){if(p instanceof tt)throw p;throw new tt(p.message,u,l,lt(l),f)}}return r}function fs(t,e){return Rr(t,e).map((s)=>Ir(s.prefix,s.display)).join(`
`)}function Dr(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let n=e&65280,r=e&255;return n|r+t[s]&255}function rn(t,e,s,n,r=0){if(n==="bin")return t;let i=n==="pki"||n==="gam",o=new Uint8Array((i?5:4)+t.length+r+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+r;let c=Dr(t);return o[a++]=230,o[a++]=c>>8&255,o[a++]=c&255,o}var dt={k:"void"},Z={k:"int",size:1,signed:!1},Ke={k:"int",size:1,signed:!0},U={k:"int",size:2,signed:!0},v={k:"int",size:2,signed:!1},Qt={k:"int",size:4,signed:!0},Xt={k:"int",size:4,signed:!1},Ye={k:"int",size:1,signed:!1,bool:!0},yt=(t)=>({k:"ptr",to:t});function L(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return L(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var wt=(t)=>t.k==="int"||t.k==="ptr",j=(t)=>t.k==="int"&&t.size===4,_t=(t)=>t.k==="int"&&t.signed;function W(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return W(t.to)+"*";case"arr":return`${W(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${W(t.ret)}(${t.params.map((e)=>W(e.t)).join(", ")})`}}function Xe(t,e){if(j(e))return _t(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(_t(e))return(t&65535^32768)-32768;return t&65535}var w=(t,e=U)=>({k:"num",t:e,v:Xe(t,e)}),Ee=(t)=>t.narrow!==void 0?1:L(t.t),on=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||L(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function O(t){let e=t.t,s=e.k==="int"?e.bool?[0,1]:e.size===4?e.signed?[-2147483648,2147483647]:[0,4294967295]:e.size===1?e.signed?[-128,127]:[0,255]:e.signed?[-32768,32767]:[0,65535]:[0,65535],n=(r,i)=>r>=s[0]&&i<=s[1]?[r,i]:s;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:s;case"cast":return n(...O(t.e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return n(...O(t.r));case"sel":{let[r,i]=O(t.a),[o,a]=O(t.b);return n(Math.min(r,o),Math.max(i,a))}case"neg":{let[r,i]=O(t.e);return n(-i,-r)}case"lcmp":return[-1,1];case"bin":{let[r,i]=O(t.l),[o,a]=O(t.r);switch(t.op){case"+":return n(r+o,i+a);case"-":return n(r-a,i-o);case"*":{let c=[r*o,r*a,i*o,i*a];return n(Math.min(...c),Math.max(...c))}case"&":if(o>=0&&r>=0)return[0,Math.min(i,a)];if(o>=0)return[0,a];if(r>=0)return[0,i];return s;case"|":case"^":{if(r<0||o<0)return s;let c=1;while(c<=Math.max(i,a))c*=2;return n(0,c-1)}case"<<":return o===a&&o>=0&&o<32&&r>=0?n(r*2**o,i*2**o):s;case">>":return r>=0?o===a&&o>=0&&o<32?[Math.floor(r/2**o),Math.floor(i/2**o)]:[0,i]:s;case"/":return r>=0&&o>0?[Math.floor(r/a),Math.floor(i/o)]:s;case"%":return r>=0&&o>0?[0,Math.min(i,a-1)]:s}}}return s}function At(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var Se=(t,e)=>e(Te(t,(s)=>Se(s,e)));function Te(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function Gt(t,e){e(t);for(let s of At(t))Gt(s,e)}function ft(t,e,s){if(!t)return;s?.(t);let n=(r)=>r&&Gt(r,e);switch(t.k){case"expr":n(t.e);break;case"if":n(t.c),ft(t.a,e,s),ft(t.b,e,s);break;case"while":case"do":n(t.c),ft(t.body,e,s);break;case"for":ft(t.init,e,s),n(t.c),n(t.step),ft(t.body,e,s);break;case"block":t.list.forEach((r)=>ft(r,e,s));break;case"return":n(t.e);break;case"switch":n(t.e),ft(t.body,e,s);break;case"asm":t.args.forEach(n);break}}function jt(t,e){let s=(r)=>Se(r,e),n=(r)=>jt(r,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:n(t.a),b:t.b&&n(t.b)};case"while":case"do":return{...t,c:s(t.c),body:n(t.body)};case"for":return{...t,init:t.init&&n(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:n(t.body)};case"block":return{...t,list:t.list.map(n)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:n(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var Nr=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function nt(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&wt(t.s.t)))return!0;return Nr.has(t.k)||!!(t.t.vol&&t.k==="deref")||At(t).some(nt)}function T(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:kt("!=",t,w(0,t.t.k==="ptr"?v:t.t))};if(t.k==="num")return w(t.v,e);if(t.k==="addr"&&L(e)===2)return{...t,t:e};if(L(t.t)===2&&L(e)===2&&t.k==="cast"&&L(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(j(t.t)){if(t.k==="cast"&&j(e))return T(t.e,e);if(!j(e)){if(t.k==="cast"&&wt(t.e.t))return T(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return T(H(t.op,T(t.l,v),T(t.r,v),v),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return T(t.r.v>15&&!nt(t.l)?w(0,v):H("<<",T(t.l,v),t.r,v),e);if(t.k==="neg"||t.k==="not")return T({...t,e:T(t.e,v),t:v},e);if(t.k==="sel")return{...t,a:T(t.a,e),b:T(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function an(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return v;if(t.every(([e,s])=>e>=-32768&&s<=32767))return U}function de(t,e,s,n){let r=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let c=e.v,l=s.v,u=r?l&255:0;switch(t){case"+":return w(c+l,n);case"-":return w(c-l,n);case"*":return w(Math.imul(c,l),n);case"&":return w(c&l,n);case"|":return w(c|l,n);case"^":return w(c^l,n);case"<<":return w(u>31?0:c<<u,n);case">>":return w(Math.floor(c/2**Math.min(u,40)),n);case"/":if(l)return w(Math.trunc(c/l),n);break;case"%":if(l)return w(c%l,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:n},o=s.k==="num"&&s.v>=0&&s.v<16;if(!r||o){let c=an(O(e),O(i),...r?[]:[O(s)]);if(c&&(c===v||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return T(H(t,T(e,c),r?s:T(s,c),c),n)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return de("+",e,w(-a,n),n);if(t==="+"||t==="|"||t==="^"||r){if(a===0)return T(e,n)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return de("+",e.l,w(e.r.v+a,n),n);if(t==="*"&&a===0&&!nt(e))return w(0,n);if((t==="*"||t==="/")&&a===1)return T(e,n);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return de("<<",e,w(Math.log2(a)),n);if(O(e)[0]>=0||!_t(n)){if(t==="/")return de(">>",e,w(Math.log2(a)),n);if(t==="%")return de("&",e,w(a-1,n),n)}}if(t==="&"&&a===0&&!nt(e))return w(0,n);if(t==="&"&&(a|0)===-1)return T(e,n);return i}function H(t,e,s,n){if(j(n))return de(t,e,s,n);if(e.k==="num"&&s.k==="num"){let r=e.v,i=s.v,o=i&65535;switch(t){case"+":return w(r+i,n);case"-":return w(r-i,n);case"*":return w(Math.imul(r,i),n);case"&":return w(r&i,n);case"|":return w(r|i,n);case"^":return w(r^i,n);case"<<":return w(o>15?0:r<<o,n);case">>":return w(o>15?r<0?-1:0:r>>o,n);case"/":if(i)return w(Math.trunc(r/i),n);break;case"%":if(i)return w(r%i,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return H("+",e,w(-s.v,U),n);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return T(e,n);if(e.k==="addr")return{...e,t:n,off:e.off+s.v};let r=We(e);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return H("+",r.l,w(r.r.v+s.v),n)}else{let r=We(e),i=We(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return H("+",H("+",e,i.l,n),i.r,n);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return H("+",H("+",r.l,s,n),r.r,n)}if(s.k==="num"){let r=s.v&65535;if(t==="*"){if(r===0)return nt(e)?{k:"comma",l:e,r:w(0,n),t:n}:w(0,n);if(r===1)return T(e,n);let i=We(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return H("+",H("*",i.l,s,n),w(i.r.v*s.v),n);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return H("*",i.l,w(Math.imul(i.r.v,s.v)),n);if((r&r-1)===0)return H("<<",e,w(Math.log2(r)),n)}if(t==="<<"||t===">>"){if(r===0)return T(e,n);if(t==="<<"&&r>15&&!nt(e))return w(0,n)}if((t==="/"||t==="%")&&s.v>0&&(O(e)[0]>=0||!_t(n))&&(r&r-1)===0)return t==="/"?H(">>",e,w(Math.log2(r)),n):H("&",e,w(r-1),n);if(t==="&"){if(r===0&&!nt(e))return w(0,n);let[i,o]=O(e);if(r===65535||i>=0&&(r+1&r)===0&&o<=r)return T(e,n)}if((t==="|"||t==="^")&&r===0)return T(e,n);if(t==="/"&&s.v===1)return T(e,n)}return{k:"bin",op:t,l:e,r:s,t:n}}function We(t){while(t.k==="cast"&&L(t.t)===2&&L(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var Hr={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},us={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function kt(t,e,s){if(e.k==="num"&&s.k!=="num")return kt(Hr[t],s,e);let[n,r]=O(e),[i,o]=O(s);if(!nt(e)&&!nt(s)){let a=w(1),c=w(0);if(r<i)return t==="<"||t==="<="||t==="!="?a:c;if(n>o)return t===">"||t===">="||t==="!="?a:c;if(r<=i&&t==="<=")return a;if(r<=i&&t===">")return c;if(n>=o&&t===">=")return a;if(n>=o&&t==="<")return c;if(n===r&&i===o&&n===i)return t==="=="||t==="<="||t===">="?a:c}if(j(e.t)){let a=an([n,r],[i,o]);if(a)return kt(t,T(e,a),T(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return kt(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return kt("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&n>=0)return kt("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&n>=0)return kt("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:Le(a)}return{k:"cmp",op:t,l:e,r:s,t:U}}function Le(t){if(t.k==="num")return w(t.v?0:1);if(t.k==="cmp")return{...t,op:us[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:U}}var B=1;var ms=8,Dt=16;var re=256,me=512,$t=6,K=24,P=96,Q=384,Kt=511,Ut={a:1,b:2,c:4,d:8,e:16,h:32,l:64},Pt={b:6,d:24,h:96,sp:0,psw:385},rt={...Ut,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},mt=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function Ge(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return mt(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var Ze="m",un=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),gs=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),ds={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},ks={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},Mt=(t)=>t.op[0]==="j"&&t.op!=="jmp",Je=(t)=>t.op[0]==="r"&&t.op.slice(1)in ds;var Ce=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",hs=(t)=>t===void 0?0:t===Ze?96:Ut[t]??0,ps=(t)=>t===void 0||t===Ze?0:Ut[t]??0,cn=new WeakMap;function Lt(t){let e=cn.get(t);if(!e)cn.set(t,e=jr(t));return e}function jr(t){let{op:e,a:s,b:n}=t,r=(i,o)=>({uses:i,defs:o});if(e==="nop")return r(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return r(0,0);if(e==="save")return r(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return r(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return r(hs(n)|(s===Ze?96:0),ps(s));if(e==="mvi")return r(s===Ze?96:0,ps(s));if(e==="lxi")return r(0,Pt[s]);if(e==="lda")return r(0,1);if(e==="sta")return r(1,0);if(e==="lhld")return r(0,96);if(e==="shld")return r(96,0);if(e==="ldax")return r(Pt[s],1);if(e==="stax")return r(1|Pt[s],0);if(e==="xchg")return r(120,120);if(e==="xthl")return r(96,96);if(un.has(e)){let i=1|hs(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return r(i,(e==="cmp"?0:1)|384)}if(gs.has(e))return r(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return r(hs(s),ps(s)|128);if(e==="inx"||e==="dcx")return r(Pt[s],Pt[s]);if(e==="dad")return r(96|Pt[s],352);if(e==="rlc"||e==="rrc")return r(1,257);if(e==="ral"||e==="rar")return r(257,257);if(e==="cma")return r(1,1);if(e==="daa")return r(385,385);if(e==="stc")return r(0,256);if(e==="cmc")return r(256,256);if(e==="push")return r(s==="psw"&&t.asm===void 0?1:Pt[s],0);if(e==="pop")return r(0,Pt[s]);if(e==="sphl")return r(96,0);if(e==="pchl")return r(t.targets?96:511,0);if(e==="in")return r(0,1);if(e==="out")return r(1,0);if(e==="jmp")return r(t.uses??0,t.defs??0);if(e==="ret")return r(t.uses??0,0);if(e==="call")return r(t.uses??511,t.defs??511);if(Mt(t))return r(ds[e.slice(1)]??384,0);if(Je(t))return r((ds[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return r(0,0);return r(511,511)}var ln={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function bs(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in ln)return ln[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(un.has(t.op))return t.a==="m"?7:4;if(gs.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(Mt(t))return 10;if(Je(t))return 8;return 4}var Pr=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function ge(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(Pr.has(t.op)||Mt(t))return 3;if(t.op==="mvi"||gs.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var Ur=3,Ve=(t)=>t.reduce((e,s)=>e+bs(s)+Ur*ge(s),0);function _s(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=Lt(t);return e&~s.defs|s.uses}var fn=new WeakMap;function hn(t){let e=fn.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,n=0;for(let r=t.length-1;r>=0;r--){let i=t[r],o=Lt(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,n);else if(Ce(i))n=s.get(i.to??"")??0;else if(Mt(i))n|=s.get(i.to)??0;n=_s(i,n)}e.exposed=n,fn.set(t,e)}return e}var te=(t)=>hn(t).defs,Qe=(t)=>hn(t).exposed;function pn(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(Ge(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(Ge(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var m=(t,e,s)=>({op:t,a:e,b:s}),k=(t,e)=>({op:"mov",a:t,b:e}),q=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),X=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),et=(t,e)=>({op:t,imm:{n:e&255}}),ot=(t)=>({op:"label",to:t}),J=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var ke=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{ke.set(t,96+e),ke.set(t.toLowerCase(),96+e)});ke.set("Ё",101);ke.set("ё",101);var Br={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Br))ke.set(t,e);function dn(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return ke.get(t)}class Et extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var qr=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],Wr={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63};function ie(t,e,s={}){let n=[],r=0,i=1,o=!0,a=!1,c=(f)=>{throw new Et(f,e,i)},l=(f,p=i)=>{n.push({...f,file:e,line:p,first:o,space:a}),o=!1,a=!1},u=(f)=>{let p=[];r++;while(t[r]!==f){if(r>=t.length||t[r]===`
`)c(`missing ${f}`);if(t[r]==="\\"){if(r++,t[r]===`
`)r++,i++;else if(t[r]==="x"){let g=/^[0-9a-fA-F]+/.exec(t.slice(r+1,r+3));if(!g)return c("bad \\x escape");p.push(parseInt(g[0],16)),r+=1+g[0].length}else if(/[0-7]/.test(t[r])){let g=/^[0-7]{1,3}/.exec(t.slice(r,r+3));p.push(parseInt(g[0],8)&255),r+=g[0].length}else{let g=Wr[t[r]];if(g===void 0)c(`unknown escape \\${t[r]}`);p.push(g),r++}continue}let h=String.fromCodePoint(t.codePointAt(r)),d=dn(h,!!s.upper);if(d===void 0)c(`character "${h}" is not in the RK86 character set`);p.push(d),r+=h.length}return r++,p};while(r<t.length){let f=t[r];if(f===`
`){r++,i++,o=!0,a=!1;continue}if(f===" "||f==="\t"||f==="\r"||f==="\f"||f==="\uFEFF"){r++,a=!0;continue}if(f==="\\"&&/^\\\r?\n/.test(t.slice(r,r+3))){r=t.indexOf(`
`,r)+1,i++,a=!0;continue}if(t.startsWith("//",r)){while(r<t.length&&t[r]!==`
`)r++;continue}if(t.startsWith("/*",r)){let d=t.indexOf("*/",r+2);if(d<0)c("comment is not closed");for(;r<d;r++)if(t[r]===`
`)i++;r=d+2,a=!0;continue}let p=/^[A-Za-z_]\w*/.exec(t.slice(r,r+128));if(p){let d=p[0];r+=d.length;let g=n.at(-1)?.s==="#"&&n.at(-1)?.first;if((d==="asm"||d==="__asm")&&!g){let b=/^\s*\{/.exec(t.slice(r));if(b){let S=i,_=r+b[0].length,y=_,C=1,R="";for(;_<t.length;_++){let x=t[_];if(R){if(x===`
`)R="";else if(x==="\\")_++;else if(x===R)R=""}else if(x===";"||t.startsWith("//",_)){while(_<t.length&&t[_]!==`
`)_++;_--}else if(x==="'"||x==='"')R=x;else if(x==="{")C++;else if(x==="}"&&--C===0)break}if(C)c("asm block is not closed");for(let x=r;x<_;x++)if(t[x]===`
`)i++;l({k:"asm",s:t.slice(y,_)},S+(b[0].match(/\n/g)?.length??0)),r=_+1;continue}}l({k:"id",s:d});continue}if(p=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)/.exec(t.slice(r,r+64)),p){let d=t[r+p[0].length];if(d&&/[\w.]/.test(d))c(d==="."?"floating point is not supported":`bad number ${p[0]}${d}`);let g=p[1],b=/^0[xXbB]/.test(g)?Number(g):g.length>1&&g[0]==="0"?parseInt(g,8):parseInt(g,10);if(b>4294967295)c(`${g} does not fit in 32 bits`);if(/ll/i.test(p[2]))c("long long is not supported");let S=/u/i.test(p[2]),_=g[0]!=="0"&&!S,y=/l/i.test(p[2])||b>65535||_&&b>32767;r+=p[0].length,l({k:"num",s:p[0],v:b,uns:S||b>(y?2147483647:32767),long:y});continue}if(f==='"'){let d=r,g=i,b=u('"');l({k:"str",s:t.slice(d,r),data:b},g);continue}if(f==="'"){let d=r,g=u("'");if(g.length!==1)c("a character constant must hold one character");l({k:"chr",s:t.slice(d,r),v:g[0]});continue}let h=qr.find((d)=>t.startsWith(d,r))??f;if(!/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(h))c(`unexpected character "${f}"`);r+=h.length,l({k:"op",s:h})}return n}class ee extends Error{}var Kr=["a","e","c","l","d","b"],Yr=["hl","de","bc"];function mn(t,e){let s=0;for(let n of t.params)if(n.reg)s|=rt[n.reg];return t.params.map((n,r)=>{if(n.reg)return{r:n.reg};let i=(L(n.t)===1?Kr.slice(0,3):Yr).find((o)=>!(rt[o]&s));if(!i)return{slot:e?.def?.params[r]};return s|=rt[i],{r:i}})}function ts(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(L(t.ret)===1?"a":"hl")}var be={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},Xr={__mul:{uses:P|K,defs:B|P|Q,extra:500},__mul8:{uses:B|K,defs:B|K|P|Q,extra:300},__udiv:{uses:P|K,defs:B|K|P|Q,extra:750},__sdiv:{uses:P|K,defs:B|K|P|Q,extra:850},__smod:{uses:P|K,defs:B|K|P|Q,extra:850},__sdivmod:{uses:P|K,defs:B|K|P|Q,extra:900},__div8:{uses:B|Dt,defs:B|ms|Q,extra:400},__shl:{uses:P|B,defs:B|P|Q,extra:80},__shr:{uses:P|B,defs:B|P|Dt|Q,extra:200},__sar:{uses:P|B,defs:B|P|Dt|Q,extra:220},__shl8:{uses:B|Dt,defs:B|Dt|Q,extra:80},__shr8:{uses:B|Dt,defs:B|Dt|Q,extra:100},__scmp:{uses:P|K,defs:B|Q,extra:40},__copy:{uses:P|K|$t,defs:B|$t|K|P|Q,extra:500},__mulw:{uses:P|K,defs:B|K|P|Q,extra:900},__mulsw:{uses:P|K,defs:B|K|P|Q,extra:1050}},Gr={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},St=(t)=>({op:"call",to:t,pure:t!=="__copy",...Xr[t]}),gn=~$t,it=(t)=>{let[e,s]=O(t);return e>=0&&s<=255},kn=(...t)=>t.every(it)||t.every((e)=>O(e)[0]>=-128&&O(e)[1]<=127),xs=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,Bt=(t)=>{while(t.k==="cast"&&!xs(t)&&t.t.k!=="void")t=t.e;return t},Ft=(t)=>{while(t.k==="cast"&&L(t.t)===2&&L(t.e.t)===2)t=t.e;return t},Ct=(t)=>t.k==="sym"?t.s.narrow!==void 0||L(t.t)===1:L(t.t)===1,bn=0,bt=()=>"l_"+ ++bn,_n=()=>void(bn=0);class vs{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,n){this.prog=t;this.info=e;this.alloc=s;this.compiled=n;this.def=e.def,this.ft=e.sym.t;for(let r of s.values())this.allocMask|=rt[r];for(let r of this.def.locals)if(!r.escaped&&!s.has(r))this.slots.set(r.asm,Ee(r))}fail(t){throw new Et(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let n of t){if(!n)continue;let r=Ve(n);if(r<s)e=n,s=r}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(te(t)&Qe(e)&gn)===0}keeps(t,e){return(te(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=on(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=Bt(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[q("a",t.v)];case"addr":return[q("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[k("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:re},m("sbb","a"),et("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),k("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:B}]:[k("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),m("cma"),m("inr","a")];case"not":return[...this.g8(t.e),m("cma")];case"cast":if(xs(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return[...this.call(t),...this.result(t,1)];case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",P|K,80)];case"sign":return[...this.high(t.e),m("ral"),m("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=Ft(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let n=(r)=>Array.from({length:Math.abs(s.d)},()=>m(s.d>0?"inx":"dcx",r));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...n("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{...k("a","m"),vol:e},...n("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{...k("a","m"),vol:e}]}high(t){if(t=Ft(t),this.home(t)==="bc")return[k("a","b")];if(t.k==="sym"&&!Ct(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),k("a","h")]}operand(t,e,s){let n=be[t],r=Bt(s),i=[];if(r.k==="num"){let c=r.v&255;if(t==="+"&&c===1&&e.length)i.push([...e,m("inr","a")]);if(t==="+"&&c===255&&e.length)i.push([...e,m("dcr","a")]);return i.push([...e,et(n.imm,c)]),i}let o=this.home(r);if(o)return[[...e,m(n.reg,o==="bc"?"c":o)]];if(r.k==="reg"&&r.r!=="cy"&&r.r!=="zf"&&r.r!=="sp"){let c=r.r.at(-1);if(c!=="a"&&this.keeps(e,Ut[c]))return[[...e,m(n.reg,c)]]}if(r.k==="sym")i.push([...e,X("h",this.addrImm(r)),{...m(n.reg,"m"),mem:this.mem(r,1),vol:this.mem(r).vol}]);if(r.k==="deref"){let c=this.g16(r.p);i.push(this.keeps(c,B)&&this.after(e,c)&&[...e,...c,{...m(n.reg,"m"),vol:r.t.vol}])}let a=this.g8(r);if(this.after(a,e))i.push(this.keeps(e,Dt)&&[...a,k("e","a"),...e,m(n.reg,"e")]),i.push(this.keeps(e,ms)&&[...a,k("d","a"),...e,m(n.reg,"d")]),i.push([...a,m("push","psw"),...e,m("pop","d"),m(n.reg,"d")]);if(this.after(e,a))i.push([...e,m("push","psw"),...a,k("e","a"),m("pop","psw"),m(n.reg,"e")]);return i}alu(t,e,s){let n=this.operand(t,this.g8(e),s);if(be[t].comm&&Bt(s).k!=="num")n.push(...this.operand(t,this.g8(s),e));return this.best(n)}byteWise({op:t,l:e,r:s}){if(t in be||t==="<<")return!0;if(t===">>")return it(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||O(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return it(e)&&it(s)}byteBin(t){let{op:e,l:s,r:n}=t,r=()=>[...this.g16(t),k("a","l")];if(e in be)return this.alu(e,s,n);if(e==="<<"||e===">>"){if(n.k!=="num"){if(e===">>"&&!it(s))return r();return[...this.pairAE(s,n),St(e==="<<"?"__shl8":"__shr8")]}let i=n.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),q("a",0)]:[...o,...Array.from({length:i},()=>m("add","a"))];if(it(s))return i>7?[...this.void(s),q("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||O(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return r()}if(e==="*"){let i=[];if(n.k==="num"){let o=n.v&255,a=[...this.g8(s)],c=o.toString(2).slice(1);if(c.includes("1"))a.push(k("e","a"));for(let l of c)if(a.push(m("add","a")),l==="1")a.push(m("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(r());return this.best(i)}if(it(s)&&it(n))return[...this.pairAE(s,n),St("__div8"),...e==="%"?[k("a","d")]:[]];return r()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>m(e?"rlc":"rrc")),et("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),n=this.g8(e),r=Bt(e),i=r.k==="num"?[q("e",r.v)]:this.home(r)?[k("e",this.home(r).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,Dt)&&this.after(n,s)&&[...n,k("e","a"),...s],this.after(s,n)&&[...s,m("push","psw"),...n,k("e","a"),m("pop","psw")]])}select(t,e){let s=bt(),n=bt();return[...this.cond(t.c,s,!1),...e(t.a),J("",n),ot(s),...e(t.b),ot(n)]}materialize(t){let e=bt(),s=this.cond(t,e,!0),n=s.at(-1);if(n&&Mt(n)&&n.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(n.op==="jc")return[...i,m("sbb","a"),et("ani",1)];if(n.op==="jnc")return[...i,m("sbb","a"),m("inr","a")];return[...i,q("a",1),n,m("dcr","a"),ot(e)]}let r=bt();return[...s,m("xra","a"),J("",r),ot(e),q("a",1),ot(r)]}g16(t){t=Ft(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(O(t)[0]>=0)return[k("l","a"),q("h",0)];return[k("l","a"),m("ral"),m("sbb","a"),k("h","a")]}word(t){if(Ct(t)){let e=this.home(t);if(e&&O(t)[0]>=0)return[k("l",e),q("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&O(t)[0]>=0)s.push([...this.g16(t.p),{...k("l","m"),vol:t.t.vol},q("h",0)]);return this.best(s)}switch(t.k){case"num":return[X("h",t.v)];case"addr":return[X("h",this.addrImm(t))];case"sym":return this.home(t)?[k("h","b"),k("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol;return[...this.g16(t.p),{...k("a","m"),vol:e},m("inx","h"),{...k("h","m"),vol:e},k("l","a")]}case"reg":{if(t.r==="hl")return[{op:"nop",uses:P}];if(t.r==="sp")return[X("h",0),m("dad","sp")];return[k("h",t.r[0]),k("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),m("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return[...this.call(t),...this.result(t,2)];case"sign":return[...this.g8(t),k("l","a"),k("h","a")];case"bin":{let e=this.wordBin(t);if(it(t)&&this.byteWise(t))e.push([...this.g8(t),k("l","a"),q("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[k("a","h"),m("cma"),k("h","a"),k("a","l"),m("cma"),k("l","a")]}inDE(t){if(t=Ft(t),t.k==="cast"&&L(t.t)===2){let n=t;while(n.k==="cast"&&L(n.t)===2)n=n.e;if(L(n.t)===1)t=n}if(t.k==="num")return[[X("d",t.v)]];if(t.k==="addr")return[[X("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:K}]];let e=this.home(t);if(e==="bc")return[[k("d","b"),k("e","c")]];if(e&&O(t)[0]>=0)return[[k("e",e),q("d",0)]];let s=[[...this.g16(t),m("xchg")]];if(Ct(t)&&O(t)[0]>=0)s.push([...this.g8(t),k("e","a"),q("d",0)]);else if(Ct(t))s.push([...this.g8(t),k("e","a"),m("ral"),m("sbb","a"),k("d","a")]);else if(it(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),k("e","a"),q("d",0)]);if(t.k==="deref"&&!Ct(t)){let n=t.t.vol;s.push([...this.g16(t.p),{...k("e","m"),vol:n},m("inx","h"),{...k("d","m"),vol:n}])}return s}two(t,e,s=!1){let n=[],r=(i,o)=>{let a=this.g16(i),c=this.g16(o);for(let l of this.inDE(o))n.push(this.keeps(a,K)&&this.after(l,a)&&[...l,...a]),n.push(this.keeps(l,P)&&this.after(a,l)&&[...a,...l]);n.push(this.after(a,c)&&[...a,m("push","h"),...c,m("xchg"),m("pop","h")]),n.push(this.after(c,a)&&[...c,m("push","h"),...a,m("pop","d")]),n.push(this.keeps(c,K)&&this.after(a,c)&&[...a,m("xchg"),...c,m("xchg")])};if(r(t,e),s)r(e,t);return this.best(n)}wordBin(t){let{op:e,l:s,r:n}=t,r=[],i=n.k==="num"?n.v&65535:-1,o=(a,c=a)=>[k("a","l"),m(a,"e"),k("l","a"),k("a","h"),m(c,"d"),k("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),c=(i^32768)-32768;if(Math.abs(c)<=4)r.push([...a,...Array.from({length:Math.abs(c)},()=>m(c>0?"inx":"dcx","h"))]);if((i&255)===0)r.push([...a,k("a","h"),et("adi",i>>8),k("h","a")]);return r.push([...a,X("d",i),m("dad","d")]),r}if(this.home(Ft(n))==="bc")r.push([...this.g16(s),m("dad","b")]);if(this.home(Ft(s))==="bc")r.push([...this.g16(n),m("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&L(s.s.t)<=256&&it(n)){let a=this.home(Bt(n));r.push([...a?[k("l",a.at(-1))]:[...this.g8(n),k("l","a")],q("h",{...this.addrImm(s),part:"hi"})])}return r.push([...this.two(s,n,!0),m("dad","d")]),r}case"-":return[[...this.two(s,n),...o("sub","sbb")]];case"&":case"|":case"^":{let a=be[e];if(i<0){if(it(n)||it(s)){let[l,u]=it(n)?[s,n]:[n,s],f=[k("a","l"),m(a.reg,"e"),k("l","a")];if(e!=="&")r.push([...this.two(l,u),...f])}return r.push([...this.two(s,n,!0),...o(a.reg)]),r}let c=(l,u)=>{if(e==="&"?u===255:u===0)return[];if(e==="&"&&u===0)return[q(l,0)];if(e==="|"&&u===255)return[q(l,255)];return[k("a",l),et(a.imm,u),k(l,"a")]};return[[...this.g16(s),...c("l",i&255),...c("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,n),St("__shl")]];if(i>15)return[[...this.void(s),X("h",0)]];if(i>=8)r.push([...this.g8({k:"bin",op:"<<",l:s,r:w(i-8),t:v}),k("h","a"),q("l",0)]);return r.push([...this.g16(s),...Array.from({length:i},()=>m("dad","h"))]),r}case">>":{let a=O(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,n),St(a?"__sar":"__shr")]];let c=this.g16(s);if(i>15&&!a)return[[...this.void(s),X("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),k("l","a"),q("h",0)]];if(i===7)r.push([...c,m("dad","h"),k("l","h"),m("sbb","a"),et("ani",1),k("h","a")]);let l=[k("a","h"),m("ora","a"),m("rar"),k("h","a"),k("a","l"),m("rar"),k("l","a")];if(i<=3)r.push([...c,...Array.from({length:i},()=>l).flat()])}else{if(i===8)r.push([...this.high(s),k("l","a"),m("ral"),m("sbb","a"),k("h","a")]);if(i>=15)r.push([...this.high(s),m("ral"),m("sbb","a"),k("l","a"),k("h","a")]);let l=[k("a","h"),m("ral"),k("a","h"),m("rar"),k("h","a"),k("a","l"),m("rar"),k("l","a")];if(i<=2)r.push([...c,...Array.from({length:i},()=>l).flat()])}return r.push([...c,q("a",Math.min(i,15)),St(a?"__sar":"__shr")]),r}case"*":{if(i>0){let l=i.toString(2).slice(1),u=[...this.g16(s)];if(l.includes("1"))u.push(k("d","h"),k("e","l"));for(let f of l)if(u.push(m("dad","h")),f==="1")u.push(m("dad","d"));r.push(u)}let[a,c]=it(s)?[s,n]:[n,s];if(it(a)){let l=this.g8(a);for(let u of this.inDE(c)){if(this.keeps(l,K)&&this.after(u,l))r.push([...u,...l,St("__mul8")]);if(this.keeps(u,B)&&this.after(l,u))r.push([...l,...u,St("__mul8")])}if(this.after(l,this.g16(c)))r.push([...l,m("push","psw"),...this.g16(c),m("xchg"),m("pop","psw"),St("__mul8")])}return r.push([...this.two(s,n,!0),St("__mul")]),r}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(O(s)[0]<0||O(n)[0]<0),c=this.two(s,n);if(a)return[[...c,St(e==="/"?"__sdiv":"__smod")]];return[[...c,St("__udiv"),...e==="%"?[m("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),n=this.g8(e);return this.best([this.keeps(s,B)&&this.after(n,s)&&[...n,...s],this.keeps(n,P)&&this.after(s,n)&&[...s,...n],this.after(s,n)&&[...s,m("push","h"),...n,m("pop","h")]])}cond(t,e,s){let n=(r)=>[...r,J(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[J("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let r=bt();return[...this.cond(t.l,r,!s),...this.cond(t.r,e,s),ot(r)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(xs(t)||L(t.t)>=L(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:us[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:re},J(s?"c":"nc",e)];if(t.r==="zf")return[J(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&Ct(t.l))return n(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return n([...this.inc(t,0),k("a","b"),m("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return n([...this.high(t.l),et("ani",t.r.v>>8&255)]);break}return n(this.test(t))}test(t){if(t=Ft(t),this.home(t)==="bc")return[k("a","b"),m("ora","c")];if(kn(t)||Ct(t))return[...this.g8(t),m("ora","a")];return[...this.g16(t),k("a","h"),m("ora","l")]}compare(t,e,s,n){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,n);if(t==="=="||t==="!="){let f=J(t==="=="?"z":"nz",n);if(s.k==="num"&&s.v===0)return[...this.test(e),f];if(kn(e,s))return[...this.best([this.alu("cmp",e,s),Bt(s).k!=="num"&&this.alu("cmp",s,e)]),f];let p=[];if(s.k==="num"){let h=this.g16(e),d=s.v&65535;if(d<256)p.push([...h,k("a","l"),et("xri",d),m("ora","h")]);if(d===65535)p.push([...h,k("a","h"),m("ana","l"),m("inr","a")]);if(65536-d<=3)p.push([...h,...Array.from({length:65536-d},()=>m("inx","h")),k("a","h"),m("ora","l")]);p.push([...h,X("d",-d),m("dad","d"),k("a","h"),m("ora","l")])}else p.push([...this.two(e,s,!0),k("a","l"),m("xra","e"),k("l","a"),k("a","h"),m("xra","d"),m("ora","l")]);return[...this.best(p),f]}if(s.k==="num"&&(t===">"||t==="<=")){let f=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===f)return t===">"?this.void(e):[...this.void(e),J("",n)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let r=e.t.k==="int"&&e.t.signed&&(O(e)[0]<0||O(s)[0]<0);if(it(e)&&it(s)){let f=[];if(t==="<"||t===">=")f.push([...this.alu("cmp",e,s),J(t==="<"?"c":"nc",n)]);else f.push([...this.alu("cmp",s,e),J(t===">"?"c":"nc",n)]);return this.best(f)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,n);if(s.k==="num"){if(r&&s.v===0)return[...Ct(Bt(e))&&O(Bt(e))[0]<0&&O(e)[0]>=-128&&O(e)[1]<=127?this.g8(e):this.high(e),m("ora","a"),J(t==="<"?"m":"p",n)];let f=this.g16(e),p=r?[k("a","h"),et("xri",128),k("h","a")]:[],h=(s.v^(r?32768:0))&65535;if(h===0)return t==="<"?this.void(e):[...this.void(e),J("",n)];let d=[[...f,...p,X("d",-h),m("dad","d"),J(t==="<"?"nc":"c",n)]],g=J(t==="<"?"c":"nc",n);if(d.push([...f,...p,k("a","l"),et("sui",h),k("a","h"),et("sbi",h>>8),g]),(h&255)===0)d.push([...this.high(e),...r?[et("xri",128)]:[],et("cpi",h>>8),g]);return this.best(d)}let i=this.two(e,s),o=J(t==="<"?"c":"nc",n),a=(f,p,h=this.two(f,p))=>[...h,k("a","l"),m("sub","e"),k("a","h"),m("sbb","d"),o];if(!r)return a(e,s,i);let c=-Math.min(O(e)[0],O(s)[0]),l=c<=3&&Math.max(O(e)[1],O(s)[1])+c<=65535,u=(f)=>H("+",T(f,v),w(c,v),v);return this.best([[...i,St("__scmp"),o],l&&a(u(e),u(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!nt(t))return[];let e=bt();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),ot(e)]}}if(!nt(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return Ct(t)?this.g8(t):this.g16(t);return At(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:B|K|P|Q,extra:s}}longOp({op:t,l:e,r:s}){let{name:n,r,extra:i}=Gr[t];if(!s)return[...this.g16(e),this.longCall(n,P,i)];if(r==="count")return[...this.shiftArgs(e,s),this.longCall(n,P|B,i)];return[...this.two(e,s),this.longCall(n,P|K,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let n=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[k("b","h"),k("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),St(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...n(e),m("xchg"),...n(s)]}divmod(t){let e=(s,n)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let r=this.home(s);if(Ct(s))return[...n?[]:[k("a","l")],r?k(r,"a"):{op:"sta",mem:this.mem(s)}];if(r)return n?[k("c","a"),q("b",0)]:[k("b","h"),k("c","l")];return[...n?[k("l","a"),q("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&it(t.l)&&it(t.r))return[...this.pairAE(t.l,t.r),St("__div8"),...e(t.q,!0),k("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),St(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...Ct(t.m)?[k("a","e"),...e(t.m,!0)]:[m("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r:n}=t,r=Ct(s),i=()=>e===0?[]:r?e===1?[]:this.extend(s):e===1?[k("a","l")]:[];if(s.k==="reg")return[...this.toReg(n,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=Bt(n);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[q(o,a.v)];return[...this.g8(n),k(o,"a"),...i()]}if(o==="bc"){let p=Ft(n);if(e===0&&p.k==="num")return[X("b",p.v)];if(e===0&&p.k==="addr")return[X("b",this.addrImm(p))];if(e===0&&Ct(Ft(n.k==="cast"?n.e:n))&&it(n))return[...this.g8(n),k("c","a"),q("b",0)];if(e===0&&p.k==="deref"&&!Ct(p))return[...this.g16(p.p),{...k("c","m"),vol:p.t.vol},m("inx","h"),{...k("b","m"),vol:p.t.vol}];return[...this.g16(n),k("b","h"),k("c","l"),...i()]}if(s.k==="sym"){let p=this.mem(s);return r?[...this.g8(n),{op:"sta",mem:p},...i()]:[...this.g16(n),{op:"shld",mem:p},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let c=s.t.vol,l=Ft(s.p),u=(p)=>({...k("m",p),vol:c});if(r){let p=this.g8(n),h=[],d=this.g16(l);if(this.home(l)==="bc")h.push([...p,{op:"stax",a:"b",vol:c}]);if(l.k==="inc"&&l.post&&Math.abs(l.d)===1){let g=l.d>0?"inx":"dcx";if(this.home(l.l)==="bc")h.push([...p,{op:"stax",a:"b",vol:c},m(g,"b")]);else if(l.l.k==="sym")h.push([...p,{op:"lhld",mem:this.mem(l.l)},u("a"),m(g,"h"),{op:"shld",mem:this.mem(l.l)}])}if(e===0&&a.k==="num")h.push([...d,{...q("m",a.v),vol:c}]);if(e===0&&this.home(a)&&!h.length)h.push([...d,u(this.home(a).at(-1))]);return h.push(this.keeps(p,P)&&this.after(d,p)&&[...d,...p,u("a")]),h.push(this.keeps(d,B)&&this.after(p,d)&&[...p,...d,u("a")]),h.push(this.keeps(d,Dt)&&this.after(p,d)&&[...p,k("e","a"),...d,u("e"),...e?[k("a","e")]:[]]),h.push(this.keeps(p,K)&&this.after(d,p)&&[...d,m("xchg"),...p,{op:"stax",a:"d",vol:c}]),h.push(this.after(p,d)&&[...p,m("push","psw"),...d,m("pop","psw"),u("a")]),h.push(this.after(d,p)&&[...d,m("push","h"),...p,m("pop","h"),u("a")]),[...this.best(h),...i()]}let f=Ft(n);if(e===0&&f.k==="num")return[...this.g16(l),{...q("m",f.v),vol:c},m("inx","h"),{...q("m",f.v>>8),vol:c}];if(e===0&&f.k==="addr"){let p=this.addrImm(f);return[...this.g16(l),{...q("m",{...p,part:"lo"}),vol:c},m("inx","h"),{...q("m",{...p,part:"hi"}),vol:c}]}if(e===0&&this.home(f)==="bc")return[...this.g16(l),u("c"),m("inx","h"),u("b")];return[...this.two(l,n),u("e"),m("inx","h"),u("d"),...e?[m("xchg")]:[],...i()]}inc(t,e){let{l:s,d:n,post:r}=t,i=Ct(s),o=Math.abs(n),a=(d,g,b={})=>Array.from({length:o},()=>({...m(d?n>0?"inr":"dcr":n>0?"inx":"dcx",g),...b})),c=(d)=>e===0?d:i?e===1?d:[...d,...this.extend(s)]:e===1?[...d,k("a","l")]:d,l=this.home(s),u=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let d=(S,_={})=>({...k("a",S),..._});if(l){if(o>2){if(e&&r)return c([k("e",l),k("a","e"),et("adi",n),k(l,"a"),k("a","e")]);return c([k("a",l),et("adi",n),k(l,"a")])}if(!e)return a(!0,l);return c(r?[d(l),...a(!0,l)]:[...a(!0,l),d(l)])}let g,b={vol:u};if(s.k==="sym"){let S=this.mem(s,1);if(b={vol:u,mem:S},o>2){if(e&&r)return c([{op:"lda",mem:S},k("e","a"),et("adi",n),{op:"sta",mem:S},k("a","e")]);return c([{op:"lda",mem:S},et("adi",n),{op:"sta",mem:S}])}g=[X("h",this.addrImm(s))]}else if(s.k==="deref")g=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[...g,...a(!0,"m",b)];return c(r?[...g,d("m",b),...a(!0,"m",b)]:[...g,...a(!0,"m",b),d("m",b)])}if(l){let d=[k("h","b"),k("l","c")],g=o<=4?a(!1,"b"):[k("a","c"),et("adi",n),k("c","a"),k("a","b"),et("aci",n>>8),k("b","a")];if(!e)return g;return c(r?[...d,...g]:[...g,...d])}if(s.k!=="sym")return this.fail("internal error: increment target");let f=this.mem(s),p=o<=4?a(!1,"h"):[X("d",n),m("dad","d")],h=[{op:"lhld",mem:f},...p,{op:"shld",mem:f}];if(!e||!r)return c(h);if(o<=2)return c([...h,...Array.from({length:o},()=>m(n>0?"dcx":"inx","h"))]);return c([...h,X("d",-n),m("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let n=e.t.vol,r=be[s],i=this.g16(e.p),o=Bt(t.r),a={...k("a","m"),vol:n},c={...k("m","a"),vol:n},l=[],u=o.k==="num"?et(r.imm,o.v):this.home(o)?m(r.reg,this.home(o).at(-1)):void 0;if(u){if(this.home(Ft(e.p))==="bc")l.push([{op:"ldax",a:"b",vol:n},u,{op:"stax",a:"b",vol:n}]);l.push([...i,a,u,c])}let f=this.g8(o);if(r.comm)l.push(this.keeps(i,B)&&this.after(f,i)&&[...f,...i,{...m(r.reg,"m"),vol:n},c]);return l.push(this.keeps(i,Dt)&&this.after(f,i)&&[...f,k("e","a"),...i,a,m(r.reg,"e"),c]),l.push(this.after(f,i)&&[...f,m("push","psw"),...i,m("pop","d"),a,m(r.reg,"d"),c]),this.best(l)}copy(t){let{l:e,r:s,n}=t,r=()=>{let a=(n>>8)+(n&255?1:0),c=[...this.two(e,s),X("b",a<<8|n&255),{...St("__copy"),extra:39*n}];if(!this.allocMask)return c;let l=++this.saveIds;return[{op:"save",id:l,list:["bc"]},...c,{op:"restore",id:l,list:["bc"],ret:0}]},i=()=>{if(n>8)return;let a=this.two(e,s);for(let c=0;c<n;c++)a.push(m("ldax","d"),k("m","a"),...c<n-1?[m("inx","h"),m("inx","d")]:[]);return a},o=()=>{if(n>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(l,u,f)=>({...this.addrImm(l,u),size:f}),c=[];for(let l=0;l+1<n;l+=2)c.push({op:"lhld",mem:a(s,l,2)},{op:"shld",mem:a(e,l,2)});if(n%2)c.push({op:"lda",mem:a(s,n-1,1)},{op:"sta",mem:a(e,n-1,1)});return c};return this.best([r(),i(),o()])}toReg(t,e){let s=rt[e];if(e.length===1){let r=Bt(t);if(e==="a")return this.g8(t);if(r.k==="num")return[q(e,r.v)];if(r.k==="reg"&&r.r===e)return[{op:"nop",uses:s}];if(this.home(r))return[k(e,this.home(r).at(-1))];return[...this.g8(t),k(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let n=Ft(t);if(n.k==="num")return[X("b",n.v)];if(n.k==="addr")return[X("b",this.addrImm(n))];if(this.home(n)==="bc"||n.k==="reg"&&n.r==="bc")return[{op:"nop",uses:$t}];if(it(t))return this.best([[...this.g8(t),k("c","a"),q("b",0)],[...this.g16(t),k("b","h"),k("c","l")]]);return[...this.g16(t),k("b","h"),k("c","l")]}result(t,e){let s=ts(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(L(t.ft.ret)===1){let r=s==="a"?[]:s==="cy"?[m("sbb","a"),et("ani",1)]:[k("a",s.at(-1))];return e===1?r:[...r,...this.extend(t)]}if(e===1)return[k("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[m("xchg")]:[k("h",s[0]),k("l",s[1])]}call(t){let{f:e,ft:s}=t,n=mn(s,e),r=e&&this.compiled.get(e),i=e?this.prog.byName.get(e)?.scc===this.info.scc:this.info.recursive,o=this.info.recursive&&i,a=s.params.length,c=t.args.slice(a).reverse().flatMap((z)=>[...this.g16(z),m("push","h")]),l=t.args.length-a,u=t.args.slice(0,a).map((z,M)=>{let G=n[M],Y=L(s.params[M].t)===1,Rt=Y?[...this.g8(z),m("push","psw")]:[...this.g16(z),m("push","h")];if("slot"in G){if(!G.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let E={sym:G.slot.asm,n:0,size:Y?1:2},I={op:Y?"sta":"shld",mem:E};return{code:[...Y?this.g8(z):this.g16(z),I],push:Rt,pop:[m("pop",Y?"psw":"h"),I],target:me,bc:!1}}let{r:Tt}=G,zt=Y?Tt==="a"?[m("pop","psw")]:(()=>{let E="bc".includes(Tt)?"b":"de".includes(Tt)?"d":"h";return Tt===E?[m("pop",E)]:[m("pop",E),k(Tt,E)]})():[m("pop",{hl:"h",de:"d",bc:"b"}[Tt])];return{code:this.toReg(z,Tt),push:Rt,pop:zt,target:rt[Tt],bc:(rt[Tt]&$t)!==0}});if(t.p){let z={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},M=this.g16(t.p);u.push({code:[...M,z],push:[...M,m("push","h")],pop:[m("pop","h"),z],target:me,bc:!1})}let f=(z)=>{let M=o?z.filter((Y)=>Y.target===me&&!t.p):[];if(M.length)M.push(...z.filter((Y)=>!M.includes(Y)));let G=z.filter((Y)=>!M.includes(Y));for(;;){let Y=[],Rt=G.slice();while(Rt.length){let zt=Rt.findIndex((E)=>[...Rt,...M].every((I)=>{if(I===E)return!0;let vt=M.includes(I)?I.pop:I.code;return(te(E.code)&I.target)===0&&(te(vt)&Qe(E.code))===0}));if(zt<0)break;Y.unshift(...Rt.splice(zt,1))}if(!Rt.length){let zt=[...M.filter((E)=>E.target===me),...M.filter((E)=>E.target!==me)];return[...[...zt].reverse().flatMap((E)=>E.push),...zt.flatMap((E)=>E.pop),...Y.flatMap((E)=>E.code)]}let Tt=Rt.reduce((zt,E)=>Ve(E.code)>Ve(zt.code)?E:zt);M.push(Tt),G=G.filter((zt)=>zt!==Tt)}},p=this.pins,h=[];n.forEach((z)=>{if("r"in z)p|=rt[z.r];else if(z.slot)h.push(z.slot.asm)});let d=e?.at,g=s.clobbers!==void 0?s.clobbers|Q:r&&!o?r.defs:Kt,b=ts(s);if(b)g|=rt[b];if(l)g|=K|(b?0:P);let S={op:"call",to:t.p?"__jump":d!==void 0?mt(d):e.asm,uses:p,defs:g,reenters:o,argSlots:h,extra:60,stackArgs:l>0},_=()=>{if(l>4&&(!b||b==="hl"||b==="a"))return[m("xchg"),X("h",l*2),m("dad","sp"),m("sphl"),m("xchg")];if(!b||b==="hl"||b==="a")return Array.from({length:l},()=>m("pop","d"));return Array.from({length:l*2},()=>m("inx","sp"))},y=o?[...this.slots.keys()]:[],C=f(u);if(l&&te(c)&Qe(C)&gn)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let R=[...c,...C],x=b?rt[b]&~$t:0,A=this.allocMask&&((te(R)|g)&this.allocMask)!==0;if(!A&&!y.length)return[...R,S,..._()];let D=++this.saveIds,N=(z,M,G)=>[...z,{op:"save",id:D,list:G},...M,S,..._(),{op:"restore",id:D,list:G,ret:x}],xt=t.args.some((z)=>this.changesBC(z))||t.p&&this.changesBC(t.p);if(!A)return N([],R,y);if(y.push("bc"),!xt)return N([],R,y);if(l)throw new ee;if(y.length>1)throw new ee;if(!u.filter((z)=>z.bc).length)return N(R,[],y);if(u.length===1&&!t.p){let z=L(s.params[0].t)===1,M=n[0].r;if(z)return N(this.g8(t.args[0]),[k(M,"a")],y);return N(this.g16(t.args[0]),[k("b","h"),k("c","l")],y)}throw new ee}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||At(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return At(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?rt[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((n,r)=>{if(n.k!=="expr"&&n.k!=="asm"){s=0,e.push(...this.stmt(n));return}let i=n.k==="expr"&&n.e.k==="assign"&&n.e.l.k==="reg"?rt[n.e.l.r]:0,o=n.k==="asm"||!i&&n.e.k==="call",a=i?s&~i:0;if(!o&&n.k==="expr"&&(i||this.regsRead(n.e)))for(let u=r+1;u<t.length;u++){let f=t[u];if(f.k!=="expr"||f.e.k!=="assign")break;let p=this.regsRead(f.e.r);if(!p)break;a|=p&~i}this.pins=o?s:0;let c=n.k==="expr"?this.void(n.e):this.stmt(n);this.pins=0;let l=te(c)&a&~Q;if(l){let u=[[B,"psw"],[P,"h"],[K,"d"],[$t,"b"]],f=u.filter(([p])=>l&p).map(([,p])=>p);if(u.some(([p])=>l&p&&i&p))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...f.map((p)=>m("push",p)),...c,...[...f].reverse().map((p)=>m("pop",p))]))}else e.push(...this.mark(c));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=bt());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=bt(),s=this.mark(this.cond(t.c,e,!1)),n=this.stmt(t.a);if(!t.b)return[...s,...n,ot(e)];let r=bt();return[...s,...n,...this.mark([J("",r)]),ot(e),...this.stmt(t.b),ot(r)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=bt(),s=bt(),n=bt();this.breaks.push(n),this.continues.push(s);let r=this.inLoop(()=>[ot(e),...this.stmt(t.body),ot(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...r,ot(n)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=ts(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[J("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([J("",this.breaks.at(-1))]);case"continue":return this.mark([J("",this.continues.at(-1))]);case"goto":return this.mark([J("",this.caseLabel(t.name))]);case"label":return[ot(this.caseLabel(t.name))];case"case":return[ot(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=ts(this.ft);return t?rt[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),m("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,n){let r=bt(),i=bt(),o=e?bt():i,a=bt();this.breaks.push(a),this.continues.push(o);let c=!t||t.k==="num"&&t.v!==0,l=this.inLoop(()=>[ot(r),...this.stmt(s),...e?[ot(o),...this.mark(this.void(e))]:[],ot(i),...this.mark(c?[J("",r)]:this.cond(t,r,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...n||c?[]:this.mark([J("",i)]),...l,ot(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=Ft(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let r=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":r<i,"<=":r<=i,">":r>i,">=":r>=i,"==":r===i,"!=":r!==i}[t.c.op]}switch(t){let e=bt();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let n=t.def?this.caseLabel(t.def):e,[r,i]=O(t.e),o=t.cases.filter((f)=>f.v>=r&&f.v<=i).map((f)=>({v:f.v,to:this.caseLabel(f.label)})),a=[],c=o.map((f)=>f.v),l=Math.min(...c),u=Math.max(...c);if(o.length>=7&&u-l<128&&o.length*2>=u-l+1){let f=bt(),p=Array.from({length:u-l+1},(h,d)=>o.find((g)=>g.v===l+d)?.to??n);if(this.tables.push({label:f,targets:p}),it(t.e)){if(a.push(...this.g8(t.e)),l)a.push(et("sui",l));if(!(r>=l&&i<=u))a.push(et("cpi",u-l+1),J("nc",n));a.push(k("l","a"),q("h",0))}else a.push(...this.g16(t.e),X("d",-l),m("dad","d"),k("a","h"),m("ora","a"),J("nz",n),k("a","l"),et("cpi",u-l+1),J("nc",n));a.push(m("dad","h"),X("d",{sym:f,n:0}),m("dad","d"),k("e","m"),m("inx","h"),k("d","m"),m("xchg"),{op:"pchl",targets:p})}else if(it(t.e)||r>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let f of o)a.push(et("cpi",f.v),J("z",f.to));a.push(J("",n))}else{a.push(...this.g16(t.e));let f=0;for(let p of o){let h=(f-p.v&65535^32768)-32768;if(Math.abs(h)<=4)for(let d=0;d<Math.abs(h);d++)a.push(m(h>0?"inx":"dcx","h"));else a.push(X("d",h),m("dad","d"));f=p.v,a.push(k("a","h"),m("ora","l"),J("z",p.to))}a.push(J("",n))}return[...this.mark(a),...s,ot(e)]}asm(t){let e=++this.asmBlocks,s=new Map,n=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let r=[];for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)r.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(h)=>s.get(h.toLowerCase())??h),i=i.replace(/\u0001(\d+)\u0002/g,(h,d)=>{let g=t.args[+d];return g.k==="num"?mt(g.v):Ge(this.addrImm(g))});let[,a,c]=/^(\S+)\s*(.*)$/.exec(i),l=a.toLowerCase(),u=c.split(",").map((h)=>h.trim()),f=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(l),p={op:f?l:"raw",asm:i};if(f){if(u[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(l))p.a=u[0].toLowerCase();if(l==="mvi"||l==="lxi")p.a=u[0].toLowerCase();if(l==="mov")p.b=u[1]?.toLowerCase();if(l==="jmp"||/^j/.test(l))p.to=u[0];if(l==="call"){p.to=u[0],p.uses=Kt;let h=[...this.compiled.values()].find((d)=>d.info.sym.asm.toLowerCase()===u[0].toLowerCase());p.defs=h?h.defs|Q:Kt}if(l==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(l))p.uses=Kt}r.push(p)}if(this.allocMask&&r.some((i)=>Lt(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...r,{op:"restore",id:i,list:["bc"],ret:Kt&~$t}]}return r}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],n=mn(this.ft,e.sym),r=n.reduce((u,f)=>u|("r"in f?rt[f.r]:0),0),i=(u)=>u==="a"?0:u.length===1?1:["hl","de","bc"].indexOf(u)+2,o=t.params.map((u,f)=>({s:u,p:n[f]})).filter((u)=>"r"in u.p).sort((u,f)=>i(u.p.r)-i(f.p.r));for(let{s:u,p:f}of o){let p=this.alloc.get(u),h={sym:u.asm,n:0,size:L(u.t)};if(p){if(p===f.r)continue;if(rt[p]&r)throw new ee;if(p==="bc")s.push(k("b",f.r[0]),k("c",f.r[1]));else s.push(k(p,f.r))}else if(f.r.length===1)s.push(...f.r==="a"?[]:[k("a",f.r)],{op:"sta",mem:h});else if(f.r==="hl")s.push({op:"shld",mem:h});else if(f.r==="de")s.push(m("xchg"),{op:"shld",mem:h});else s.push(k("h","b"),k("l","c"),{op:"shld",mem:h})}t.params.forEach((u,f)=>{let p=this.alloc.get(u);if(!p||"r"in n[f])return;if(rt[p]&r)throw new ee;let h={sym:u.asm,n:0,size:L(u.t)};if(p==="bc")s.push({op:"lhld",mem:h},k("b","h"),k("c","l"));else s.push({op:"lda",mem:h},k(p,"a"))});let{va:a}=t;if(a)if(s.push(X("h",2),m("dad","sp")),this.alloc.has(a))s.push(k("b","h"),k("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let c=e.frame;if(c)if(this.exit=bt(),s.push(X("h",-c.size),m("dad","sp"),m("sphl")),this.alloc.has(c.fp))s.push(k("b","h"),k("c","l"));else s.push({op:"shld",mem:{sym:c.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let l=this.retUses();if(c){let u=this.ft.wide,f=!u&&(l&P)!==0,p={sym:"__lret",n:0,size:2};if(u)s.push(ot(this.exit),{op:"shld",mem:p},X("h",c.size),m("dad","sp"),m("sphl"),{op:"lhld",mem:p});else s.push(ot(this.exit),...f?[m("xchg")]:[],X("h",c.size),m("dad","sp"),m("sphl"),...f?[m("xchg")]:[])}return s.push({op:"ret",uses:l}),s}}var ae=(t)=>j(t.t)||At(t).some(ae),xn=(t)=>t.k==="sym"||t.k==="deref",ys=(t)=>t.k==="num",wn={k:"cast",t:dt,e:w(0)},Yt=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):wn,Nt=(t,e)=>Yt([...t,e]),ut=(t,e)=>({k:"assign",t:t.t,l:t,r:T(e,t.t)}),_e=(t)=>O(t)[0]>=0&&O(t)[1]<=65535,vn=(t)=>O(t)[0]>=-32768&&O(t)[1]<=32767;function ws(t,e,s=v){let n=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:n}:{k:"deref",p:H("+",T(t.p,v),w(e),v),t:n}}var at=(t)=>ws(t,0),ct=(t,e)=>ws(t,2,e),oe=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:v}:T(t.p,v);function Zt(t,e){if(t.k==="cast"&&L(t.t)===2&&L(t.e.t)===2)return Zt(t.e,e);if(e.k==="cast"&&L(e.t)===2&&L(e.e.t)===2)return Zt(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return Zt(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&Zt(t.l,e.l)&&Zt(t.r,e.r)}function En(t){if(!j(t.ret)&&!t.params.some((e)=>j(e.t)))return t;return{...t,params:t.params.flatMap((e)=>j(e.t)?[{t:v},{t:v}]:[e]),...j(t.ret)?{ret:v,wide:!0}:{}}}var yn=new WeakMap,Zr={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class Sn{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let n=(r)=>void(r.k==="addr"&&this.taken.add(r.s));ft(t.body,n)}temp(t){let e=j(t)?"long":String(L(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;if(this.used.set(e,n+1),!s[n])this.own.add(s[n]=this.newTemp(t));return{k:"sym",s:s[n],off:0,t}}constant(t,e){let s=yn.get(this.unit);if(!s)yn.set(this.unit,s=new Map);let n=t>>>0,r=s.get(n);if(!r)r={name:"",asm:this.unit.asmName(`long_${n.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:n>>>i&65535}))},s.set(n,r),this.unit.globals.push(r),this.own.add(r);return this.own.add(r),{k:"sym",s:r,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!nt(r)||r.k==="cast"&&L(r.t)===2&&L(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(v);return{pre:[ut(n,e)],at:{...t,p:{...n}}}}mayAlias(t,e){for(let n of[t,e])if(n.k==="sym"&&this.own.has(n.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let r=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...r.pre],at:r.at}}if(t.k==="cast"&&j(t.e.t))return this.place(t.e,e,s);if(xn(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let n=this.temp(t.t);return{pre:this.into(n,t),at:n}}lop(t,e,s){return{k:"lop",op:t,l:oe(e),r:s,t:dt}}copy(t,e){return Zt(t,e)?[]:[ut(at(t),at(e)),ut(ct(t),ct(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),n=t.k==="assign"?t.r:t.k==="inc"?H("+",s,w(t.d,t.t),t.t):H(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,n)],at:s}}into(t,e){switch(e.k){case"num":return[ut(at(t),w(e.v&65535,v)),ut(ct(t),w(e.v>>>16,v))];case"sym":case"deref":{if(Zt(e,t))return[];let{pre:s,at:n}=this.stable(e);return[...s,...this.copy(t,n)]}case"cast":{if(j(e.e.t))return this.into(t,e.e);let s=T(this.value(e.e),v);if(O(e.e)[0]>=0)return[ut(at(t),s),ut(ct(t),w(0,v))];let n=t.t.vol?this.temp(v):at(t);return[ut(n,s),...t.t.vol?[ut(at(t),n)]:[],ut(ct(t),{k:"sign",e:{...n,t:U},t:v})]}case"assign":case"rmw":{let{pre:s,at:n}=this.store(e);return[...s,...this.copy(t,n)]}case"inc":{if(!e.post){let{pre:r,at:i}=this.store(e);return[...r,...this.copy(t,i)]}let{pre:s,at:n}=this.stable(e.l);return[...s,...this.copy(t,n),...this.store({...e,l:n,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:Yt(this.into(t,e.a)),b:Yt(this.into(t,e.b)),t:dt}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:at(t),hi:ct(t),t:dt}];let s=this.temp(t.t);return[{k:"lcall",e,lo:at(s),hi:ct(s),t:dt},...this.copy(t,s)]}operand(t,e,s){t=T(this.value(t),s);let n=!nt(t);if(Gt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||L(i.s.t)>2)))n=!1}),n)return{pre:[],v:t};let r=this.temp(s);return{pre:[ut(r,t)],v:{...r}}}shift(t,e){let{op:s,l:n,r}=e,i=_t(e.t),o=s===">>"&&!i?"u>>":s;if(r.k!=="num"){let u=this.operand(r,t,Z);return[...u.pre,...this.into(t,n),this.lop(o,t,u.v)]}let a=r.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(n),...this.into(t,w(0,e.t))];a=31}if(a<16)return[...this.into(t,n),...a?[this.lop(o,t,w(a,Z))]:[]];let{pre:c,at:l}=this.place(n,!0);if(s==="<<")return[...c,ut(ct(t),H("<<",at(l),w(a-16),v)),ut(at(t),w(0,v))];if(!i)return[...c,ut(at(t),H(">>",ct(l),w(a-16),v)),ut(ct(t),w(0,v))];return[...c,ut(at(t),H(">>",ct(l,U),w(a-16),U)),ut(ct(t),{k:"sign",e:ct(l,U),t:v})]}arith(t,e){let{op:s,t:n}=e,{l:r,r:i}=e,o=_t(n);if(s==="*"&&(_e(r)&&_e(i)||vn(r)&&vn(i))){let f=_e(r)&&_e(i),p=f?v:U;return this.fetch(t,{k:"mulw",l:this.value(T(r,p)),r:this.value(T(i,p)),signed:!f,t:v})}let a=(f)=>xn(f)||_e(f);if("+*&|^".includes(s)&&i.k!=="num"&&a(r)&&!a(i)&&!nt(r)&&!Zt(r,t))[r,i]=[i,r];if("&|^".includes(s)&&ys(i)){let f=i.v,p=(h,d)=>{if(d===(s==="&"?65535:0))return[];return[ut(h,s==="&"&&d===0?w(0,v):H(s,h,w(d,v),v))]};return[...this.into(t,r),...p(at(t),f&65535),...p(ct(t),f>>>16)]}if("+-".includes(s)&&ys(i)){let f=(s==="+"?i.v:-i.v)|0;if(Math.abs(f)<=65535){let p=this.into(t,r);if(Math.abs(f)===1)return[...p,this.lop(f>0?"++":"--",t)];return f?[...p,this.lop(f>0?"+w":"-w",t,w(Math.abs(f),v))]:p}}else if("+-&|^".includes(s)&&_e(i)){let f=this.operand(T(i,v),t,v),p=[...f.pre,...this.into(t,r)];if(s==="+"||s==="-")return[...p,this.lop(s+"w",t,f.v)];return[...p,ut(at(t),H(s,at(t),f.v,v)),...s==="&"?[ut(ct(t),w(0,v))]:[]]}if(s==="*"&&ys(i)){let f=i.v>>>0;if(f===0)return[...this.effects(r),...this.into(t,i)];let p=f.toString(2).slice(1),h=p.split("1").length-1;if(p.length+h<=5){let d=this.temp(t.t),g=[...this.into(t,r),...this.copy(d,t)];for(let b of p)if(g.push(this.lop("+",t,oe(t))),b==="1")g.push(this.lop("+",t,oe(d)));return g}}let c=this.place(i,!nt(r)),l="/%".includes(s)&&!o?"u"+s:s;if(Zt(r,t)||!this.mayAlias(c.at,t))return[...c.pre,...this.into(t,r),this.lop(l,t,oe(c.at))];let u=this.temp(t.t);return[...c.pre,...this.into(u,r),this.lop(l,u,oe(c.at)),...this.copy(t,u)]}compare(t,e,s){let n=_t(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let u=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(u===0)return Nt(this.effects(e),w(t==="=="?1:0));let{pre:f,at:p}=this.place(u===4294967295?e:e.l,!0),h=[u&65535?H("&",at(p),w(u&65535,v),v):void 0,u>>>16?H("&",ct(p),w(u>>>16,v),v):void 0],[d,g]=h.filter((b)=>b!==void 0);return Nt(f,kt(t,g?{k:"bin",op:"|",l:d,r:g,t:v}:d,w(0,v)))}let{pre:c,at:l}=this.place(e,!0);return Nt(c,{k:t==="=="?"land":"lor",l:kt(t,at(l),w(a,v)),r:kt(t,ct(l),w(o,v)),t:U})}if(a===0&&(t==="<"||t===">=")){let c=n?U:v,{pre:l,at:u}=this.place(e,!0);return Nt(l,kt(t,ct(u,c),w(o,c)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let r=this.place(e,!nt(s)),i=this.place(s,!0);return Nt([...r.pre,...i.pre],{k:"cmp",op:t,l:T({k:"lcmp",l:oe(r.at),r:oe(i.at),signed:n,t:Ke},U),r:w(0),t:U})}call(t){let e=[],s=t.args.flatMap((r,i)=>{if(!j(r.t))return[this.value(r)];let o=t.args.some((c,l)=>l!==i&&nt(c))||!!(t.p&&nt(t.p)),a=this.place(r,!o,!0);return e.push(...a.pre),[at(a.at),ct(a.at)]}),n=En(t.ft);return Nt(e,{...t,ft:n,p:t.p&&this.value(t.p),args:s,t:n.ret})}cond(t){if(!ae(t))return t;if(j(t.t))return this.compare("!=",t,w(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return T(at(t),e);if(t.k==="deref")return T({...t,p:this.value(t.p),t:t.t.vol?{...v,vol:!0}:v},e);if(t.k==="cast")return j(t.e.t)?this.low(t.e,e):T(this.value(t.e),e);if(t.k==="call"){let r=this.call(t);return T(r,e)}if(t.k==="comma")return Nt(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let r=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(r>=16){let a=_t(t.t)?U:v;return Nt(i,T(H(">>",ct(o,a),w(r-16),a),e))}if(r===8)return Nt(i,T(ws(o,1),e))}let{pre:s,at:n}=this.place(t,!0);return Nt(s,T(at(n),e))}value(t){if(!ae(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return Yt([...this.effects(t.e),wn]);return j(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return j(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return Le(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:Yt(this.effects(t.a)),b:Yt(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return Nt(this.effects(t.l),t.t.k==="void"?Yt(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!j(t.ct))break;let{pre:s,at:n}=this.stable(t.l);return Nt(s,ut(n,e(T(H(t.op,T(n,t.ct),t.r,t.ct),t.l.t))))}}return Te(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),n=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(n<0)throw Error("internal error: long divmod");let r=s[n];return s[n]={...r,op:r.op+"r"},[...s,...this.into(t.m,{k:"sym",s:Zr,off:0,t:t.m.t})]}effects(t){if(!ae(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!j(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:Yt(this.effects(t.a)),b:Yt(this.effects(t.b)),t:dt}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return nt(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.cond(r)),n=(r)=>(this.used.clear(),ae(r)?Yt(this.effects(r)):r);switch(t.k){case"expr":return ae(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&n(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!ae(t.e))return t;if(!j(t.e.t))return{...t,e:this.value(t.e)};let{pre:r,at:i}=this.place(t.e,!0);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:at(i),r:ct(i),t:v}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!j(t.e.t)){let c=this.value(t.e);return{...t,e:c,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),n=e.map((c)=>({k:"expr",e:c})),r=[...new Set(t.cases.map((c)=>c.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((c)=>({...c,v:c.v&65535}));if(r.length===1){n.push({k:"if",c:kt("!=",ct(s),w(r[0],v)),a:o});let c=at(s);n.push({...t,e:c,cases:a,body:this.stmt(t.body)})}else{for(let c of r){let l=t.cases.filter((u)=>u.v>>>16===c).map((u)=>({k:"if",c:kt("==",at(s),w(u.v&65535,v)),a:{k:"goto",name:u.label}}));n.push({k:"if",c:kt("==",ct(s),w(c,v)),a:{k:"block",list:[...l,o]}})}n.push({...t,e:w(0),cases:[],body:this.stmt(t.body)})}if(!t.def)n.push({k:"label",name:i});return{k:"block",list:n}}}function Tn(t,e,s){let n=t.sym.t,r=En(n),i=r!==n||t.locals.some((h)=>j(h.t)),o=!1;if(ft(t.body,(h)=>void(i||=j(h.t)||h.k==="rmw"&&j(h.ct)),(h)=>void(o||=h.k==="asm")),!i)return;t.body=new Sn(t,e,s).stmt(t.body),t.sym.t=r;let a=new Set;ft(t.body,(h)=>{if(h.k==="addr"||h.k==="sym"&&(h.off!==0&&h.off!==2||j(h.t)))a.add(h.s)});let c=new Map,l=[],u=(h,d)=>({...h,asm:e.asmName(`${h.asm}_${d}`),t:h.t.vol?{...v,vol:!0}:v}),f=[];for(let h of t.locals){let d=j(h.t)&&!a.has(h)&&!o;if(!j(h.t)){f.push(h);continue}if(d||h.param){let g=[u(h,"lo"),u(h,"hi")];if(f.push(...g),d)c.set(h,g);if(h.param)t.params=t.params.flatMap((b)=>b===h?g:[b]);if(!d)h.param=!1,g.forEach((b,S)=>l.push({k:"expr",e:ut({k:"sym",s:h,off:S*2,t:v},{k:"sym",s:b,off:0,t:v})}))}if(!d)h.escaped=!0,f.push(h)}t.locals=f;let p=(h)=>{let d=h.k==="sym"?c.get(h.s):void 0;return d?{...h,s:d[h.off/2],off:0}:h};if(t.body=jt(t.body,p),l.length)t.body={k:"block",list:[...l,t.body]}}var Ot=(t)=>t.k==="struct",se=(t)=>Ot(t)&&L(t)<=2,xe=(t)=>{let e=L(t)===1?Z:v;return t.vol?{...e,vol:!0}:e},ze=(t)=>Ot(t.t)||t.k==="call"&&Ot(t.ft.ret)||At(t).some(ze),Cn={k:"cast",t:dt,e:w(0)},ce=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):Cn,Ln=(t,e)=>ce([...t,e]),Jr=(t,e)=>{let s=!1;return Gt(t,(n)=>void((n.k==="sym"||n.k==="addr")&&n.s===e&&(s=!0))),s};function zn(t){if(!Ot(t.ret)&&!t.params.some((n)=>Ot(n.t)))return t;let e=Ot(t.ret)&&!se(t.ret),s=t.params.map((n)=>!Ot(n.t)?n:{...n,t:se(n.t)?xe(n.t):yt(n.t)});if(!Ot(t.ret))return{...t,params:s};if(!e)return{...t,params:s,ret:xe(t.ret),returns:void 0};return{...t,params:[{t:yt(t.ret)},...s],ret:dt,returns:void 0}}var An=new WeakSet,Es=new WeakMap;function Vr(t){let e=Es.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;Es.set(t,!1);let n=$n(t.def);return Es.set(t,n),n}function $n(t,e){let s=!0,n=(i)=>i.k==="sym"&&!!i.s.local,r=(i)=>i.k==="cast"?r(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&An.has(i.s);return ft(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!n(i.l))s=!1;break;case"copy":case"lop":if(!r(i.l))s=!1;break;case"lcall":if(!n(i.lo)||!n(i.hi))s=!1;break;case"divmod":if(!n(i.q)||!n(i.m))s=!1;break;case"call":if(!i.f||!Vr(i.f))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}class Fn{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;ft(t.body,(n)=>void(n.k==="addr"&&this.taken.add(n.s)))}temp(t){let e=t.k==="struct"?t.tag:L(t),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;return this.used.set(e,n+1),s[n]??=this.newTemp(t),{k:"sym",s:s[n],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!nt(r)||r.k==="cast"&&L(r.t)===2&&L(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(v);return{pre:[{k:"assign",t:v,l:n,r:T(e,v)}],at:{...t,p:{...n}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:yt(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:dt,l:s,r:e,n:L(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;return s.k==="sym"&&s.s===this.ret}return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!Jr(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(se(e.t))return[{k:"assign",t:xe(e.t),l:{...t,t:xe(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:n}=this.assign(e);return[...s,...this.copy(t,this.address(n))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:ce(this.store(t,e.a)),b:ce(this.store(t,e.b)),t:dt}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:n,at:r}=this.stable(s);return{pre:[...n,...this.store(r,t.r)],at:r}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:n}=this.assign(t);return{pre:s,p:this.address(n)}}case"sel":{let s=this.addressOf(t.a),n=this.addressOf(t.b);if(!s.pre.length&&!n.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:n.p,t:yt(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=xe(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let n=this.bits(t.r);return{pre:[...this.effects(t.l),...n.pre],e:n.e}}case"assign":{let{pre:n,at:r}=this.assign(t);return{pre:n,e:{...r,t:e}}}}let s=this.temp(t.t);return{pre:this.store(s,t),e:{...s,t:e}}}call(t,e){let s=[],n=t.args.map((i)=>{if(!Ot(i.t))return this.value(i);if(se(i.t)){let a=this.bits(i);return s.push(...a.pre),a.e}let o=this.addressOf(i);return s.push(...o.pre),o.p});if(Ot(t.ft.ret)&&!se(t.ft.ret))n.unshift(e??this.address(this.temp(t.t)));let r=zn(t.ft);return Ln(s,{...t,ft:r,p:t.p&&this.value(t.p),args:n,t:r.ret})}value(t){if(!ze(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return Ln(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return ce([...this.effects(t.e),Cn])}return Te(t,(e)=>this.value(e))}effects(t){if(!ze(t))return[t];if(!Ot(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:ce(this.effects(t.a)),b:ce(this.effects(t.b)),t:dt}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.value(n));switch(t.k){case"expr":return ze(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),ce(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!Ot(t.e.t))return{...t,e:this.value(t.e)};if(se(t.e.t)){let{pre:r,e:i}=this.bits(t.e);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let n={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(n,t.e).map((r)=>({k:"expr",e:r})),{k:"return"}]}}default:return t}}}function On(t,e,s){let n=t.sym.t,r=zn(n),i=r!==n;if(ft(t.body,(u)=>void(i||=ze(u))),!i)return;let o;if(Ot(n.ret)&&!se(n.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:yt(n.ret),local:!0,param:!0,scope:[0,1/0]},An.add(o),t.locals.push(o);let a=new Fn(t,o,s);t.body=a.stmt(t.body),t.sym.t=r;let c=[],l=o?[o]:[];for(let u of t.params){if(!Ot(u.t)){l.push(u);continue}if(se(u.t)){let d=xe(u.t),g={name:u.name,asm:e.asmName(`${u.asm}_w`),kind:"var",t:d,local:!0,param:!0,scope:u.scope};l.push(g),t.locals.push(g),u.param=!1,c.push({k:"expr",e:{k:"assign",t:d,l:{k:"sym",s:u,off:0,t:d},r:{k:"sym",s:g,off:0,t:d}}});continue}let f={name:u.name,asm:e.asmName(`${u.asm}_p`),kind:"var",t:yt(u.t),local:!0,param:!0,scope:u.scope};l.push(f),t.locals.push(f),u.param=!1;let p={k:"sym",s:f,off:0,t:f.t};if(!(!u.t.vol&&!a.written.has(u)&&$n(t,(d)=>!(d.k==="assign"||d.k==="inc"||d.k==="rmw"?d.l.k==="sym"&&d.l.s===u:!1))&&Qr(t.body,u))){c.push({k:"expr",e:{k:"copy",t:dt,l:{k:"addr",s:u,off:0,t:f.t},r:p,n:L(u.t)}});continue}t.locals=t.locals.filter((d)=>d!==u),t.body=jt(t.body,(d)=>{if(d.k!=="sym"&&d.k!=="addr"||d.s!==u)return d;let g=H("+",T({...p},v),w(d.off),v);return d.k==="addr"?T(g,d.t):{k:"deref",p:g,t:d.t}})}if(t.params=l,c.length)t.body={k:"block",list:[...c,t.body]}}function Qr(t,e){let s=!0,n=(r,i)=>{if(r.k==="addr"&&r.s===e&&!i)s=!1;if(r.k==="copy"){n(r.l,!1),n(r.r,!0);return}if(r.k==="call"){if(r.p)n(r.p,!1);for(let o of r.args)n(o,!0);return}for(let o of At(r))n(o,!1)};return ft(t,()=>{},(r)=>{let i=(o)=>o&&n(o,!1);switch(r.k){case"expr":i(r.e);break;case"if":case"while":case"do":i(r.c);break;case"for":i(r.c),i(r.step);break;case"return":i(r.e);break;case"switch":i(r.e);break;case"asm":r.args.forEach(i);break}}),s}class Ae extends Error{}var ti={k:"int",size:1,signed:!1},ei=(t)=>t.k==="call"?t.f:void 0;function Ss(t,e){if(!t)return!1;let s=!1,n=(r)=>{if((r.k==="sym"||r.k==="addr")&&r.s===e)s=!0};if("t"in t)Gt(t,n);else ft(t,n);return s}var Rn=(t)=>t?.k==="block"&&t.list.length===1?Rn(t.list[0]):t;function si(t){let e=Rn(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var es=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Dn(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=es(t.step.l);if(!e||L(e.t)>2||es(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function ni(t){if(t.k!=="for")return t;let e=si(t.init),s=Dn(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let n=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||Ss(t.body,n))return t;let r=s.limit-e.v;if(L(n.t)===1&&r>256)return t;let i=n.t;if(r<=256&&L(i)===2)n.narrow=255;let o={k:"sym",s:n,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:w(r<=256?r&255:r,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function ri(t){let e=new Map,s=new Map,n=new Set;ft(t.body,()=>{},(r)=>{if(r.k!=="for")return;let i=Dn(r);if(i&&i.limit<=254&&r.c?.k==="cmp"&&r.c.op==="<")e.set(r.step,i.limit);if(r.step?.k==="inc"&&r.step.d===-1&&r.c?.k==="cmp"&&r.c.r.k==="num"){let o=es(r.step.l);if(o&&es(r.c.l)===o&&(r.c.op===">="&&r.c.r.v>=1||r.c.op==="!="&&r.c.r.v===0))e.set(r.step,0)}}),ft(t.body,(r)=>{if(r.k==="addr")n.add(r.s);if(r.k==="lcall"){for(let a of[r.lo,r.hi])if(a.k==="sym")n.add(a.s)}if(r.k!=="assign"&&r.k!=="inc"&&r.k!=="rmw")return;if(r.l.k!=="sym")return;let i=r.l.s,o;if(r.k==="assign"&&r.r.k==="num"&&r.r.v>=0&&r.r.v<=254)o=r.r.v;else if(r.k==="inc")o=e.get(r);if(o===void 0)n.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[r,i]of s)if(r.local&&!r.param&&r.narrow===void 0&&!n.has(r)&&r.t.k==="int"&&r.t.size===2&&!r.t.vol)r.narrow=i}function ve(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:ve(t.l,!0),r:ve(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:ve(t.e,!0)}}return t}function le(t){switch(t.k){case"expr":return{...t,e:ve(t.e,!0)};case"if":return{...t,a:le(t.a),b:t.b&&le(t.b)};case"while":case"do":case"switch":return{...t,body:le(t.body)};case"for":return ni({...t,init:t.init&&le(t.init),step:t.step&&ve(t.step,!0),body:le(t.body)});case"block":return{...t,list:t.list.map(le)};default:return t}}var In=(t)=>Se(t,(e)=>e),Nn=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||At(t).some(Nn);function ii(t,e){if(!Ss(t,e.longFormat.s))return t;let s=(n)=>{switch(n.k){case"if":if(n.c.k==="land"&&n.c.l.k==="num")return s({...n,c:n.c.l.v?n.c.r:n.c.l});return n.c.k==="num"?s(n.c.v?n.a:n.b??{k:"block",list:[]}):{...n,a:s(n.a),b:n.b&&s(n.b)};case"while":case"do":case"for":case"switch":return{...n,body:s(n.body)};case"block":return{...n,list:n.list.map(s)};default:return n}};return s(jt(t,(n)=>n.k==="sym"&&n.s===e.longFormat.s?w(e.longFormat.used?1:0,n.t):n))}function fe(t,e,s){let n={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(n),n}function Hn(t,e){if(t.k==="comma")return t={...t,l:ve(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,n=t.l,r;if(n.k==="deref"&&(nt(n.p)||t.k==="rmw"&&nt(t.r)||Nn(n.p)&&L(n.t)===2)){let a={k:"sym",s:e(v),off:0,t:v};r={k:"assign",t:v,l:a,r:T(n.p,v)},n={...n,p:{...a}}}let i=(o)=>r?{k:"comma",l:r,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(n.k==="sym"||o&&L(n.t)===1))return i({...t,l:n});let a=T(H("+",T(In(n),v),w(t.d),v),n.t),c={k:"assign",t:n.t,l:n,r:a};return i(t.post?T(H("+",T(c,v),w(-t.d),v),t.t):c)}if(n.k==="deref"&&L(n.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:n});return i({k:"assign",t:n.t,l:n,r:T(H(t.op,T(In(n),t.ct),t.r,t.ct),n.t)})}function Mn(t,e,s=!1){let n=(l)=>{while(l.k==="cast"&&l.t.k==="int"&&!l.t.bool&&O(l.e)[0]>=O(l)[0]&&O(l.e)[1]<=O(l)[1])l=l.e;return l},r=new Set;if(s)ft(t.def.body,(l)=>void(l.k==="addr"&&r.add(l.s)));let i=(l)=>l.k==="sym"&&l.off===0&&!!l.s.local&&!l.s.escaped&&!r.has(l.s)&&!l.s.t.vol&&l.s.t.k==="int"&&!l.s.t.bool,o=(l,u)=>l.k==="num"&&u.k==="num"?l.v===u.v:l.k==="sym"&&u.k==="sym"&&l.s===u.s,a=(l,u,f)=>{if(l.k!=="expr"||u.k!=="expr"&&(u.k!=="return"||!f)||!u.e)return;let p=s&&l.e.k==="rmw"&&l.e.op==="/";if(l.e.k!=="assign"&&!p)return;let h=l.e.l,d=p?{k:"bin",op:"/",l:h,r:l.e.r,t:l.e.ct}:l.e.r;while(!s&&d.k==="cast"&&d.t.k==="int"&&!d.t.bool)d=d.e;if(!i(h)||h.k!=="sym"||h.s.narrow!==void 0||d.k!=="bin"||d.op!=="/")return;if(s&&!(j(d.t)&&j(h.t)&&_t(h.t)===_t(d.t)))return;let{l:g,r:b}=d,S=d.t.k==="int"&&d.t.signed&&d.t.size===(s?4:2)&&(O(g)[0]<0||O(b)[0]<0);if(!S&&(O(g)[0]<0&&!(g.t.k==="int"&&!g.t.signed)))return;if(!S&&O(b)[0]<0||!i(n(g))||b.k!=="num"&&!i(n(b)))return;let _=n(g),y=n(b);if(f&&(o(h,_)||o(h,y)))return;let C=!s&&!S&&O(b)[1]<=255,R,x=Se(u.e,(N)=>{if(N.k!=="bin"||N.op!=="%"||!o(n(N.l),_)||!o(n(N.r),y))return N;if(s!==j(N.t))return N;if(S?!(N.t.k==="int"&&N.t.signed&&N.t.size===(s?4:2)):O(N.l)[0]<0||O(N.r)[0]<0)return N;return R??=fe(t,e,s?S?Qt:Xt:S?U:C?ti:v),T({k:"sym",s:R,off:0,t:R.t},N.t)});if(!R)return;let A=(N)=>{let xt=!1;return Gt(x,(F)=>{if((F.k==="assign"||F.k==="inc"||F.k==="rmw")&&F.l.k==="sym"&&F.l.s===N)xt=!0;if(F.k==="lcall"&&[F.lo,F.hi].some((z)=>z.k==="sym"&&z.s===N))xt=!0}),xt};if(Ss(x,h.s)||_.k==="sym"&&A(_.s)||y.k==="sym"&&A(y.s)){t.def.locals=t.def.locals.filter((N)=>N!==R);return}let D={k:"sym",s:R,off:0,t:R.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:g,r:b,q:h,m:D,signed:S,t:v}},{...u,e:x}]}},c=(l)=>{switch(l.k){case"if":return{...l,a:c(l.a),b:l.b&&c(l.b)};case"while":case"do":case"for":case"switch":return{...l,body:c(l.body)};case"block":{let u=[];for(let f of l.list){let p=u.at(-1),h=p&&(a(f,p,!1)??a(p,f,!0));if(h)u[u.length-1]=h;else u.push(c(f))}return{...l,list:u}}default:return l}};t.def.body=c(t.def.body)}function jn(t,e="main"){let s=t.names.get(e);if(s?.kind!=="func"||!s.def)throw new Ae(`${e}() is not defined`);let n=new Map;for(let b of t.globals)n.set(b.asm.toLowerCase(),b);let r=new Map,i=new Set,o=new Set,a=[s],c=(b)=>{if(b.kind==="func"){o.add(b),a.push(b);return}if(i.has(b))return;i.add(b);for(let S of b.init??[])if(S.sym)c(S.sym)};while(a.length){let b=a.pop();if(r.has(b)||b.at!==void 0)continue;if(!b.def)throw new Ae(`${b.name}() is declared but not defined`);let S=b.def,_={sym:b,def:S,calls:new Set,indirect:!1,scc:0,recursive:!1};r.set(b,_),S.body=le(ii(S.body,t)),On(S,t,(y)=>fe(_,t,y)),Mn(_,t,!0),Tn(S,t,(y)=>fe(_,t,y)),ri(S),S.body=jt(S.body,(y)=>Hn(y,(C)=>fe(_,t,C))),ft(S.body,(y)=>{let C=ei(y);if(C)_.calls.add(C),a.push(C);else if(y.k==="call")_.indirect=!0;if(y.k==="addr"||y.k==="sym"){if(!y.s.local)c(y.s);if(y.k==="addr")y.s.escaped=!0}},(y)=>{if(y.k!=="asm")return;for(let C of y.text.match(/\b_\w+/g)??[]){let R=n.get(C.toLowerCase());if(!R)continue;if(R.kind==="func")_.calls.add(R),a.push(R);else c(R)}for(let C of y.args)if(C.k==="addr"&&C.s.kind==="func")o.delete(C.s),_.calls.add(C.s),a.push(C.s)})}for(let b of r.values()){Mn(b,t);for(let S of[...b.calls])if(!r.has(S))b.calls.delete(S);if(b.indirect){for(let S of o)if(r.has(S))b.calls.add(S)}}for(let b of o)b.addressTaken=!0;let l=[],u=new Map,f=new Map,p=[],h=0,d=0,g=(b)=>{u.set(b,h),f.set(b,h++),p.push(b);for(let _ of b.calls){let y=r.get(_);if(!u.has(y))g(y),f.set(b,Math.min(f.get(b),f.get(y)));else if(p.includes(y))f.set(b,Math.min(f.get(b),u.get(y)))}if(f.get(b)!==u.get(b))return;d++;let S=p.splice(p.indexOf(b));for(let _ of S)_.scc=d,_.recursive=S.length>1||_.calls.has(_.sym),l.push(_)};for(let b of r.values())if(!u.has(b))g(b);for(let b of l){if(!b.recursive)continue;oi(b,t),ai(b,t)}return{funcs:l,byName:r,unit:t}}function oi(t,e){let s=(n)=>(n.k==="assign"||n.k==="inc"||n.k==="rmw")&&n.l.k==="sym"&&!!n.l.s.local||n.k==="lcall"||At(n).some(s);t.def.body=jt(t.def.body,(n)=>{if(n.k!=="call"||!n.args.some(s))return n;let r=[],i=n.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let c={k:"sym",s:fe(t,e,o.t),off:0,t:o.t};return r.push({k:"assign",t:o.t,l:c,r:o}),{...c}});return r.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...n,args:i})})}function ai(t,e){let{def:s}=t,n=s.locals.filter((l)=>l.escaped||l.t.k==="arr"||l.t.k==="struct");if(!n.length)return;let r={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:v,local:!0,scope:[0,1/0]};s.locals.push(r);let i=0,o=[],a=new Map;for(let l of n)a.set(l,i),i+=L(l.t);let c={k:"sym",s:r,off:0,t:v};s.body=jt(s.body,(l)=>{if(l.k!=="sym"&&l.k!=="addr"||!a.has(l.s))return l;let u=H("+",{...c},w(a.get(l.s)+l.off),l.k==="addr"?l.t:v);return l.k==="addr"?u:{k:"deref",p:u,t:l.t}}),s.body=jt(s.body,(l)=>{if(l.k!=="lcall"||l.lo.k!=="deref")return Hn(l,(h)=>fe(t,e,h));let[u,f]=[0,1].map(()=>({k:"sym",s:fe(t,e,v),off:0,t:v})),p=(h,d)=>({k:"assign",t:h.t,l:h,r:{...d}});return{k:"comma",l:{...l,lo:u,hi:f},r:{k:"comma",l:p(l.lo,u),r:p(l.hi,f),t:l.t},t:l.t}});for(let l of n){if(l.onStack={fp:r,off:a.get(l)},l.narrow=void 0,!l.param)continue;l.escaped=!1,o.push({k:"expr",e:{k:"assign",t:l.t,l:{k:"deref",p:H("+",{...c},w(a.get(l)),v),t:l.t},r:{k:"sym",s:l,off:0,t:l.t}}})}s.locals=s.locals.filter((l)=>!a.has(l)||l.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:r,size:i}}var ci=(t)=>t.a==="m"||t.b==="m";function Ts(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,c)=>a.op==="label"&&s.set(a.to,c));let n=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},r=[],i=!1;for(let a=0;a<t.length;a++){let c=t[a];if(c.op==="label")i=!1;else if(i&&c.asm===void 0){e=!0;continue}if(c.asm!==void 0){i=!1,r.push(c);continue}if((c.op==="jmp"||Mt(c))&&s.has(c.to)){let l=n(s.get(c.to)),u=t[l];if(l===n(a+1)||u===c){if(u!==c){e=!0;continue}}else if(u&&u.asm===void 0){if(u.op==="jmp"&&u.to!==c.to)c={...c,to:u.to,uses:u.uses,defs:u.defs},e=!0;else if(u.op==="ret")c=c.op==="jmp"?{...u}:{op:"r"+c.op.slice(1),uses:u.uses},e=!0}let f=t[a+1];if(Mt(c)&&f?.op==="jmp"&&f.asm===void 0&&!f.defs&&n(a+2)===n(s.get(c.to)??-1)&&s.has(c.to))c={...c,op:"j"+ks[c.op.slice(1)],to:f.to},a++,e=!0;else if(Mt(c)&&f?.op==="ret"&&f.asm===void 0&&n(a+2)===n(s.get(c.to)??-1)&&s.has(c.to))c={op:"r"+ks[c.op.slice(1)],uses:f.uses},a++,e=!0}if(r.push(c),Ce(c))i=!0}let o=new Set;for(let a of r){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((c)=>o.add(c))}t=r.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class Ie{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let r of e.slots.keys())this.bit.set(r,1n<<BigInt(s++));let n=!0;while(n){n=!1;let r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(r=this.out(o,r),this.after[i]=r,r=this.before(o,r),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==r.regs||a.slots!==r.slots)this.labels.set(o.to,r),n=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let n of t.targets??[]){let r=this.target(n);s={regs:s.regs|r.regs,slots:s.slots|r.slots}}return s}if(Mt(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let n of t.list)if(n==="bc")s|=$t;else e|=this.bit.get(n)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:n}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~Lt(t).defs|(t.ret??0),slots:n&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:n|a.slots&o.slots}}s=_s(t,s);let r=t.mem,i=r?.sym!==void 0?this.bit.get(r.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))n|=i;else if(r.n===0&&r.size>=this.ctx.slots.get(r.sym))n&=~i}for(let o of t.argSlots??[])n|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=Kt;return{regs:s,slots:n}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var Wn=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function Pn(t,e){let s=new Ie(t,e),n=[],r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,r);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let c=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",l=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,u=Lt(o);if(c?l&&(u.defs&a.regs)===0&&o.op!=="call":Wn.has(o.op)&&(u.defs&a.regs)===0){r=a;continue}if(o.op==="mov"&&o.a===o.b){r=a;continue}}n.push(o),r=s.before(o,a)}return n.reverse()}var li=0,V=()=>"v"+ ++li,ue=["a","b","c","d","e","h","l"],qt={b:["b","c"],d:["d","e"],h:["h","l"]},$e=()=>({r:Object.fromEntries(ue.map((t)=>[t,V()])),mem:new Map,stack:[],cy0:!1}),Un=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function Bn(t,e){let s={};for(let i of ue)s[i]=t.r[i]===e.r[i]?t.r[i]:V();let n=new Map;for(let[i,o]of t.mem)if(e.mem.get(i)===o)n.set(i,o);let r=[];if(t.stack.length===e.stack.length)t.stack.forEach((i,o)=>r.push([i[0]===e.stack[o][0]?i[0]:V(),i[1]===e.stack[o][1]?i[1]:V()]));return{r:s,mem:n,stack:r,z:t.z===e.z?t.z:void 0,cy0:t.cy0&&e.cy0}}var Oe=(t)=>"#"+(t&255);function qn(t){return t.sym===void 0?[Oe(t.n>>8),Oe(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function fi(t){if(t.sym===void 0)return Oe(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function Fe(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,n]=e.slice(1).split("|");return{sym:s,n:+n}}}var ye=(t,e=0)=>`${t.sym??""}|${t.n+e}`;function ui(t,e){let s=new Ie(t,e),n=new Map;t.forEach((u,f)=>u.op==="label"&&n.set(u.to,f));let r=new Set;t.forEach((u,f)=>{if(u.op==="label")return;if(u.to!==void 0&&n.has(u.to)&&n.get(u.to)<=f)r.add(u.to);if(u.asm!==void 0&&u.to!==void 0)r.add(u.to);u.targets?.forEach((p)=>r.add(p))});let i=new Map,o=new Map,a=$e(),c=[],l=(u)=>e.slots.has(u.slice(0,u.indexOf("|")));for(let u=0;u<t.length;u++){let f=t[u];if(f.op==="label"){let x=i.get(f.to);if(f.asm!==void 0||r.has(f.to))a=$e();else if(x)a=a?Bn(a,x):x;else if(!a)a=$e();c.push(f);continue}if(!a)a=$e();let p=a,h=p.r,d=s.after[u].regs,g=(x)=>(d&x)===0,b=(x,A=!1)=>{p.z=x,p.cy0=A},S=()=>{for(let x of[...p.mem.keys()])if(!l(x))p.mem.delete(x)},_=(x,A)=>{if(!x)return S();if(x.sym===void 0)S();A.forEach((D,N)=>x.vol?p.mem.delete(ye(x,N)):p.mem.set(ye(x,N),D))},y=(x,A=0)=>{if(!x||x.vol)return V();let D=ye(x,A),N=p.mem.get(D);if(N===void 0)p.mem.set(D,N=V());return N},C=()=>f.mem??(()=>{let x=Fe(h.h,h.l);return x&&x.sym!==void 0?{sym:x.sym,n:x.n,size:1,vol:f.vol}:void 0})(),R=(x,A)=>ue.find((D)=>D!==A&&h[D]===x);if(f.asm!==void 0||f.op==="raw"){let x=Lt(f);for(let A of ue)if(x.defs&Ut[A])h[A]=V();if(b(void 0),S(),p.stack=[],f.to!==void 0&&n.has(f.to))i.set(f.to,$e());if(c.push(f),Ce(f))a=null;continue}switch(f.op){case"mov":{if(f.a==="m"){_(C(),[h[f.b]]);break}let x=f.b==="m"?y(C()):h[f.b];if(h[f.a]===x&&!f.vol)continue;if(f.b==="m"&&!f.vol){let A=R(x);if(A){h[f.a]=x,c.push(k(f.a,A));continue}}h[f.a]=x;break}case"mvi":{let x=fi(f.imm);if(f.a==="m"){_(C(),[x]);let D=R(x);if(D&&!f.vol){c.push({...k("m",D),mem:f.mem});continue}break}if(h[f.a]===x)continue;let A=R(x);if(h[f.a]=x,A){c.push(k(f.a,A));continue}break}case"lxi":{if(f.a==="sp")break;let[x,A]=qn(f.imm),[D,N]=qt[f.a],xt=Fe(h[D],h[N]),F=[h[D],h[N]];if(h[D]=x,h[N]=A,F[0]===x&&F[1]===A)continue;if(xt&&xt.sym===f.imm.sym){let z=f.imm.n-xt.n<<16>>16;if(z!==0&&Math.abs(z)<=2){for(let M=0;M<Math.abs(z);M++)c.push(m(z>0?"inx":"dcx",f.a));continue}}if(F[0]===x||A[0]==="#"&&x[0]==="#"&&F[1]===A){let[z,M,G]=F[0]===x?[N,A,"lo"]:[D,x,"hi"];h[z]="";let Y=R(M);h[z]=M,c.push(Y?k(z,Y):f.imm.sym===void 0?q(z,+M.slice(1)):q(z,{...f.imm,part:G}));continue}break}case"lda":{let x=y(f.mem);if(h.a===x)continue;let A=R(x);if(h.a=x,A){c.push(k("a",A));continue}let D=Fe(h.h,h.l);if(D&&D.sym===f.mem.sym&&D.n===f.mem.n){c.push({...k("a","m"),mem:f.mem,vol:f.mem.vol});continue}break}case"sta":{if(!f.mem.vol&&p.mem.get(ye(f.mem))===h.a)continue;_(f.mem,[h.a]);break}case"lhld":{let x=y(f.mem),A=y(f.mem,1);if(h.l===x&&h.h===A)continue;if(h.d===A&&h.e===x){if(g(K)||h.h===h.d&&h.l===h.e)[h.d,h.e,h.h,h.l]=[h.h,h.l,A,x],c.push(m("xchg"));else h.h=A,h.l=x,c.push(k("h","d"),k("l","e"));continue}if(h.b===A&&h.c===x){h.h=A,h.l=x,c.push(k("h","b"),k("l","c"));continue}let D=Fe(A,x);if(h.h=A,h.l=x,D){c.push(X("h",D));continue}break}case"shld":{if(!f.mem.vol&&p.mem.get(ye(f.mem))===h.l&&p.mem.get(ye(f.mem,1))===h.h)continue;_(f.mem,[h.l,h.h]);break}case"ldax":h.a=V();break;case"stax":S();break;case"xchg":if([h.d,h.e,h.h,h.l]=[h.h,h.l,h.d,h.e],h.d===h.h&&h.e===h.l)continue;break;case"xra":case"sub":if(f.a==="a"){if(h.a==="#0"&&g(Q))continue;h.a="#0",b("#0",!0)}else{if(f.a==="m")y(C());h.a=V(),b(h.a,f.op==="xra")}break;case"ora":case"ana":if(f.a==="a"){if(p.z===h.a&&(g(re)||p.cy0))continue;b(h.a,!0)}else h.a=V(),b(h.a,!0);break;case"ani":case"ori":case"xri":h.a=V(),b(h.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":h.a=V(),b(h.a);break;case"cmp":case"cpi":b(void 0);break;case"inr":case"dcr":{let x=p.cy0,A=V();if(f.a==="m")_(C(),[A]);else{let D=f.op==="inr"?1:-1;h[f.a]=h[f.a][0]==="#"?Oe(+h[f.a].slice(1)+D):A}b(f.a==="m"?A:h[f.a],x);break}case"inx":case"dcx":{if(f.a==="sp"){p.stack=[];break}let[x,A]=qt[f.a],D=Fe(h[x],h[A]);if(D)[h[x],h[A]]=qn({...D,n:D.n+(f.op==="inx"?1:-1)});else h[x]=V(),h[A]=V();break}case"dad":h.h=V(),h.l=V(),p.cy0=!1;break;case"rlc":case"rrc":case"ral":case"rar":h.a=V(),p.cy0=!1;break;case"cma":h.a=h.a[0]==="#"?Oe(~+h.a.slice(1)):V();break;case"push":p.stack.push(f.a==="psw"?[h.a,V()]:[h[qt[f.a][0]],h[qt[f.a][1]]]);break;case"pop":{let x=p.stack.pop()??[V(),V()];if(f.a==="psw")h.a=x[0],b(void 0);else h[qt[f.a][0]]=x[0],h[qt[f.a][1]]=x[1];break}case"save":if(o.set(f.id,Un(p)),f.list.some((x)=>x!=="bc"))h.h=V(),h.l=V();break;case"restore":{let x=o.get(f.id),A=Lt(f).defs;for(let D of ue)if(A&Ut[D])h[D]=V();for(let D of f.list)if(D==="bc")h.b=x?.r.b??V(),h.c=x?.r.c??V();else for(let N of[0,1]){let xt=x?.mem.get(`${D}|${N}`);if(xt)p.mem.set(`${D}|${N}`,xt);else p.mem.delete(`${D}|${N}`)}p.stack=x?.stack.slice()??[];break}case"call":{let x=Lt(f).defs;for(let A of ue)if(x&Ut[A])h[A]=V();if(b(void 0),f.stackArgs)p.stack=[];if(!f.pure)S();if(f.reenters)p.mem.clear();break}default:{if(Mt(f)||Je(f))break;let x=Lt(f).defs;for(let A of ue)if(x&Ut[A])h[A]=V();if(x&Q)b(void 0);if(f.op==="sphl"||f.op==="xthl")p.stack=[]}}if(c.push(f),f.to!==void 0&&(f.op==="jmp"||Mt(f))&&!r.has(f.to)){let x=i.get(f.to);i.set(f.to,x?Bn(x,p):Un(p))}if(Ce(f))a=null}return c}function hi(t,e){let s=new Ie(t,e),n=[],r=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!r(o)){n.push(o);continue}let a=t[i+1],c=t[i+2],l=(u,f)=>(s.after[i+u].regs&f)===0;if(r(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&l(1,K))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&l(1,P)){n.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&l(1,P)){n.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let u=Object.entries(qt).find(([,f])=>f[0]===o.a&&f[1]===a.a||f[1]===o.a&&f[0]===a.a);if(u){let[f,p]=u[1][0]===o.a?[o,a]:[a,o];n.push(X(u[0],(f.imm.n&255)<<8|p.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&r(c)&&c.op==="mov"&&c.a===o.b&&c.b==="a"){if(n.push(m(a.op,o.b)),!l(2,B))n.push(k("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="a"&&c.b==="m"&&o.a==="h"&&a.a==="l"&&l(2,P)){let u=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(u){n.push({op:"ldax",a:u,vol:c.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="m"&&c.b==="a"&&o.a==="h"&&a.a==="l"&&l(2,P)){let u=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(u){n.push({op:"stax",a:u,vol:c.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&ci(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(r(c)&&c.op==="xchg"){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(l(1,K|P)){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&l(1,B)&&!o.mem?.vol){n.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&l(1,B)){n.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&l(1,Ut[o.a])){n.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[u,f]=qt[o.a],[p,h]=qt[a.a];n.push(k(p,u),k(h,f))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let u=i+1,f=0,p=0;while(u<t.length&&r(t[u])&&t[u].op!=="push"&&t[u].op!=="pop"&&Wn.has(t[u].op)&&u-i<12)f|=Lt(t[u]).defs,p|=Lt(t[u]).uses,u++;let h=t[u];if(r(h)&&h.op==="pop"&&h.a!=="psw"){let d=Pt[h.a];if(h.a===o.a&&(f&d)===0){t[u]=m("nop");continue}if(h.a!==o.a&&((f|p)&d)===0){let[g,b]=qt[o.a],[S,_]=qt[h.a];if((o.a==="h"&&h.a==="d"||o.a==="d"&&h.a==="h")&&(s.after[i].regs&Pt[o.a])===0)n.push(m("xchg"));else n.push(k(S,g),k(_,b));t[u]=m("nop");continue}}}if(o.op==="nop")continue;if(o.op==="cpi"&&o.imm.n===0){n.push(m("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&o.imm.n===0&&!o.imm.sym&&l(0,Q)){n.push(m("xra","a"));continue}if(o.op==="adi"&&o.imm.n===1||o.op==="sui"&&o.imm.n===1){if(l(0,re)){n.push(m(o.op==="adi"?"inr":"dcr","a"));continue}}if(o.op==="adi"&&o.imm.n===255||o.op==="sui"&&o.imm.n===255){if(l(0,re)){n.push(m(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&o.imm.n===255||(o.op==="ori"||o.op==="xri")&&o.imm.n===0)&&l(0,Q))continue;n.push(o)}return n}var pi=(t)=>t.reduce((e,s)=>e+ge(s),0),di=(t)=>t.length*1e5+pi(t);function Ls(t,e){t=t.map((n)=>({...n}));let s=-1;for(let n=0;n<12;n++){t=Ts(t),t=ui(t,e),t=Pn(t,e),t=hi(t,e);let r=di(t);if(r===s)break;s=r}return Ts(Pn(t,e))}function Cs(t,e,s){let n=new Ie(t,e),r=new Map;for(let o of t){if(o.op!=="restore")continue;let a=n.restores.get(o.id);r.set(o.id,o.list.filter((c)=>c==="bc"?(a.regs&$t)!==0:(a.slots&(n.bit.get(c)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of r.get(o.id)??[])if(a==="bc")i.push(m("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},m("push","h"));else if(o.op==="restore"){let a=[...r.get(o.id)].reverse(),l=a.some((p)=>p!=="bc")&&((o.ret??0)&P)!==0,u=l&&((o.ret??0)&K)!==0,f=(p,h)=>({op:p,mem:{sym:"__lret",n:h,size:2}});if(u)i.push(f("shld",0),m("xchg"),f("shld",2));else if(l)i.push(m("xchg"));for(let p of a)if(p==="bc")i.push(m("pop","b"));else i.push(m("pop","h"),{op:"shld",mem:{sym:p,n:0,size:2}});if(u)i.push(f("lhld",2),m("xchg"),f("lhld",0));else if(l)i.push(m("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return Ts(i)}var Kn=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),Yn=new Set(["const","volatile","restrict","register","auto","inline","__inline"]),mi=new Set(["typedef","static","extern"]),Xn=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),gi={A:Z,B:Z,C:Z,D:Z,E:Z,H:Z,L:Z,BC:v,DE:v,HL:v,SP:v,CY:Ye,ZF:Ye},ki={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},bi=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class zs{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:Z},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Et(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Kn.has(e.s)||Yn.has(e.s)||mi.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:U},s=[],n,r=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")r=!0;else if(a.s==="const")i=!0;else if(Yn.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,n=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,n=this.enumType();continue}else if(Kn.has(a.s))s.push(a.s);else{let c=this.find(a.s);if(c?.kind!=="typedef"||n||s.length)break;n=c.t}this.p++}if(s.length){if(n)this.fail("conflicting types",o);let a=(c)=>s.includes(c);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((c)=>c==="long").length>1)this.fail("long long is not supported",o);if(a("void"))n=dt;else if(a("_Bool"))n=Ye;else if(a("char"))n=a("signed")?Ke:Z;else if(a("long"))n=a("unsigned")?Xt:Qt;else n=a("unsigned")?v:U}if(!n){if(!t&&!e.static&&!e.extern&&!e.typedef&&!r&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);n=U}return e.t=r||i?{...n,vol:r||n.vol,konst:i||n.konst}:n,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),n=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!n){if(n={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,n)}if(this.is("{")){if(n.fields)this.fail(`${e} is already defined`);this.p++;let r=[],i=0,o=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let a=this.specifiers();do{let c=(l,u)=>{if(u.k==="func"||u.k==="void"||u.k==="arr"&&u.n<0||u.k==="struct"&&!u.tag.fields)this.fail(`field ${l} has an incomplete type`);if(r.some((f)=>f.name===l))this.fail(`duplicate field ${l}`);r.push({name:l,t:u,off:t?0:i}),i+=L(u),o=t?Math.max(o,L(u)):i};if(this.is(";")&&a.t.k==="struct"&&a.t.tag.fields){let l=t?0:i;for(let u of a.t.tag.fields)r.push({...u,off:l+u.off});i+=L(a.t),o=t?Math.max(o,L(a.t)):i}else{let l=this.declarator(a.t);if(this.is(":"))this.fail("bit-fields are not supported");c(l.name,l.t)}}while(this.accept(","));this.expect(";")}n.fields=r,n.size=o}return{k:"struct",tag:n}}enumType(){if(this.tok.k==="id")this.p++;if(this.accept("{")){let t=0;while(!this.accept("}")){let e=this.tok,s=this.ident();if(this.accept("="))t=this.constant();if(this.declare({name:s,asm:"",kind:"enum",t:U,v:Xe(t,U)},e),t++,!this.is("}"))this.expect(",")}}return U}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in rt))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&Xn.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=rt.psw&-2;while(!this.is(")"))if(t.clobbers|=rt[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,n="",r=()=>{if(this.accept("*")){let u=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))u=this.toks[this.p++].s==="volatile"||u;let f=r();return(p)=>f(u?{k:"ptr",to:p,vol:u}:yt(p))}let a=(u)=>u;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=r(),this.expect(")");else if(this.tok.k==="id"&&!Xn.has(this.tok.s))n=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let c=()=>{if(this.accept("[")){let u=this.is("]")?-1:this.constant();if(u===0)this.fail("an array cannot be empty");this.expect("]");let f=c();return(p)=>{let h=f(p);if(h.k==="func"||h.k==="void")this.fail(`array of ${W(h)}`,s);return{k:"arr",of:h,n:u,vol:h.vol,konst:h.konst}}}if(this.accept("(")){let u=this.params(),f=c();return(p)=>{let h=f(p);if(h.k==="arr"||h.k==="func")this.fail(`a function cannot return ${W(h)}`,s);return{k:"func",ret:h,...u}}}return(u)=>u},l=c();return(u)=>a(l(u))},i=r()(t),o=this.attributes();if(i.k==="func"&&j(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:n,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:U});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let n=this.declarator(s.t),r=t.find((i)=>i.name===n.name)??this.fail(`${n.name} is not a parameter`,n.at);r.t=this.decay(n.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),n=this.declarator(s.t,!0),r=this.decay(n.t);if(r.k==="struct"&&n.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",n.at);if(r.k==="void")this.fail("a parameter cannot be void",n.at);if(j(r)&&n.attrs.reg)this.fail("a long does not fit in one register pair",n.at);t.push({name:n.name||void 0,t:r,reg:n.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return yt(t.of);if(t.k==="func")return yt(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let n=this.declareFunction(s);if(this.is("{"))return this.functionBody(n,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],n=s.names.get(t.name);if(n){if(n.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=n.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>L(o.t)!==L(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);return n.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},n.naked||=t.attrs.naked,n.format||=t.attrs.format,n.at=n.t.at,n}let r={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,r),this.globals.push(r),r}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let n={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=n,t.defined=!0,this.fn=n,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,n.params.push(o)}this.expect("{"),n.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let r=++this.clock;for(let i of n.params)i.scope=[0,r];this.fn=void 0}local(t,e,s){let n={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(n),this.declare(n,s)}globalVar(t,e,s=!1){let n=this.scopes.at(-1),r=n.names.get(e.name);if(r){if(r.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(L(r.t)!==L(e.t)&&r.t.k==="arr"&&r.t.n<0)r.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;r={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},n.names.set(e.name,r),this.globals.push(r)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(r.align&&(r.align&r.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(r.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(r.init)this.fail(`${e.name} is already initialized`,e.at);let i=[],o=this.initializer(r.t,(a,c,l,u)=>i.push(...this.dataItem(a,c,l,u)));if(r.t.k==="arr"&&r.t.n<0)r.t={...r.t,n:o};r.init=i,r.defined=!0}else if(!t.extern)r.defined=!0;if(r.defined&&r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return r}dataItem(t,e,s,n){let r=T(s,e),i=L(e);if(r.k==="num"&&j(e))return[{off:t,size:2,n:r.v&65535},{off:t+2,size:2,n:r.v>>>16&65535}];if(r.k==="num")return[{off:t,size:i,n:r.v}];let o=r;while(o.k==="cast")o=o.e;if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",n);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",n)}initializer(t,e){let s,n=(a,c)=>{let l=s?.at??this.tok;if(a.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){s??={e:this.assignment(),at:l};let p=s.e;if(p.t.k==="struct"&&p.t.tag===a.tag)return s=void 0,e(c,a,p,l),1}if(a.k==="arr"&&!s){let p=this.is("{")&&this.toks[this.p+1].k==="str"&&a.of.k==="int"&&a.of.size===1;if(p)this.p++;if(this.tok.k==="str"&&a.of.k==="int"&&a.of.size===1){let h=this.stringBytes();if(p)this.accept(","),this.expect("}");let d=a.n<0?h.length+1:a.n;if(h.length>d)this.fail("the string is longer than the array",l);for(let g=0;g<Math.min(d,h.length+1);g++)e(c+g,a.of,w(h[g]??0,Z),l);return d}}if(a.k==="arr"||a.k==="struct"){let p=!s&&this.accept("{");if(!p&&c===0&&this.depthOfInit===0)this.fail("expected { in the initializer");this.depthOfInit++;let h=r(a,c,p);return this.depthOfInit--,h}let u=!s&&this.accept("{"),f=this.value(s?.e??this.assignment());if(s=void 0,u)this.accept(","),this.expect("}");return this.checkAssign(a,f,l),e(c,a,f,l),1},r=(a,c,l)=>{let u=a.k==="struct"?a.tag.fields:void 0,f=u?a.k==="struct"&&a.tag.union?1:u.length:a.n,p=0,h=0;while(s||!this.is("}")){if(s);else if(l&&this.is("[")&&!u)this.p++,p=this.constant(),this.expect("]"),this.expect("=");else if(l&&this.is(".")&&u){this.p++;let d=this.ident();if(p=u.findIndex((g)=>g.name===d),p<0)this.fail(`no field ${d}`);this.expect("=")}else if(f>=0&&p>=f){if(!l)return h;this.fail("too many initializers")}if(u)n(u[p].t,c+u[p].off);else{let d=a.of;n(d,c+p*L(d))}if(p++,h=Math.max(h,p),!l&&f>=0&&p>=f)return h;if(!s&&!this.is("}"))this.expect(",")}if(l)this.expect("}");return h},i=this.depthOfInit;this.depthOfInit=0;let o=n(t,0);return this.depthOfInit=i,o}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:Z,n:t.length+1},defined:!0,init:[...t,0].map((n,r)=>({off:r,size:1,n}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&this.scopes[0].names.has(s.name))this.scopes.at(-1).names.set(s.name,this.scopes[0].names.get(s.name));else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let n=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(n).map((r)=>({k:"expr",e:r})))}while(this.accept(","));this.expect(";")}initialize(t){if(wt(t.t)){let a=this.accept("{"),c=this.tok,l=this.value(this.assignment());if(a)this.accept(","),this.expect("}");return this.checkAssign(t.t,l,c),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:T(l,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let a=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),a)]}let e=[],s=[],n=[],r=new Set,i=this.initializer(t.t,(a,c,l,u)=>{if(c.k==="struct"){n.push(this.assignTo({k:"sym",s:t,off:a,t:c},l,u));for(let p=0;p<L(c);p++)r.add(a+p);return}let f=T(l,c);if(f.k==="num"||f.k==="addr"&&!f.s.local)s.push(...this.dataItem(a,c,f,u));else{n.push({k:"assign",t:c,l:{k:"sym",s:t,off:a,t:c},r:f});for(let p=0;p<L(c);p++)r.add(a+p)}});if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let o=L(t.t);if(s.length===0&&r.size>=o);else if(o<=2)for(let a=0;a<o;a++){let c=s.find((l)=>l.off===a&&l.size===1);if(c)e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:w(c.n,Z)});else if(!s.some((l)=>l.off===a)&&!r.has(a)&&!s.some((l)=>l.off===a-1&&l.size===2))e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:w(0,Z)});else s.filter((l)=>l.off===a).forEach((l)=>e.push({k:"assign",t:v,l:{k:"sym",s:t,off:a,t:v},r:l.sym?{k:"addr",s:l.sym,off:l.n,t:v}:w(l.n,v)}))}else{let a={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(a),e.push({k:"copy",t:dt,l:{k:"addr",s:t,off:0,t:v},r:{k:"addr",s:a,off:0,t:v},n:o})}return[...e,...n]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),n=this.statement(),r=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:n,b:r}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let n=this.condition();return this.expect(";"),{k:"do",c:n,body:s}}case"for":{this.p++,this.expect("("),this.push();let s;if(this.startsType()){let o=[];this.localDecl(o),s={k:"block",list:o}}else if(!this.accept(";"))s={k:"expr",e:this.expression()},this.expect(";");let n=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let r=this.is(")")?void 0:this.expression();this.expect(")");let i=this.loopBody();return this.pop(),{k:"for",init:s,c:n,step:r,body:i}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let n={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(n),n.body=this.statement(),this.switches.pop(),n}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let n=[],r=this.newLabel();if(t.s==="case"){let i=Xe(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:r})}else{if(s.def)this.fail("default is repeated",t);s.def=r}if(this.expect(":"),n.push({k:"case",label:r}),!this.is("}"))this.item(n);return{k:"block",list:n}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let n=this.fn.sym.t.ret;if(n.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(n,s,t),{k:"return",e:this.convert(s,n)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((n)=>n.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(r,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(n,r)=>{let i=this.expandMacros(ie(r,e.file).map((c)=>({...c,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${r}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:v};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${r}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=yt(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:T(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),n={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(n);let r=this.lvalueOf(n);return{k:"comma",l:{k:"assign",t:t.t,l:r,r:t},r:{...r},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!wt(t.t))this.fail(`${W(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${W(t.t)}`);return t.t.size===1?T(t,U):t}count(t){return t=this.promote(t),j(t.t)?T(t,v):t}common(t,e){t=this.promote(t),e=this.promote(e);let n=j(t.t)||j(e.t)?[t,e].some((r)=>j(r.t)&&!_t(r.t))?Xt:Qt:_t(t.t)&&_t(e.t)?U:v;return[T(t,n),T(e,n),n]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let n=this.value(e).t;if(n.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||n.k==="struct"){if(t.k!=="struct"||n.k!=="struct"||t.tag!==n.tag)this.fail(`${W(n)} cannot be converted to ${W(t)}`,s)}if(t.k==="ptr"&&n.k==="int"&&e.k!=="num")this.warn(`${W(n)} used as ${W(t)} without a cast`,s);if(t.k==="int"&&n.k==="ptr")this.warn(`${W(n)} used as ${W(t)} without a cast`,s);if(t.k==="ptr"&&n.k==="ptr"&&t.to.k!=="void"&&n.to.k!=="void"&&t.to.k!=="func"&&W(t.to).replace("signed ","")!==W(n.to).replace("signed ",""))this.warn(`${W(n)} used as ${W(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.assignTo(n,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:T(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(rt[t.toLowerCase()]&$t)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!bi.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let n=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.compoundAssign(n,r,s,e));return this.compoundAssign(n,t,s,e)}compoundAssign(t,e,s,n){if(!this.isLvalue(e)||!wt(e.t))this.fail("this cannot be assigned to",n);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",n);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,n),n);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${n.s}`,n);let a=H("*",T(this.promote(s),U),w(L(e.t.to)),U);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:v,t:e.t}}let r=t==="<<"||t===">>",[,i,o]=r?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let n=this.value(this.ternary()),r=this.truth(t),i;if(s.t.k==="int"&&n.t.k==="int")[s,n,i]=this.common(s,n);else if(s.t.k==="ptr")i=s.t,n=T(n,i);else if(n.t.k==="ptr")i=n.t,s=T(s,i);else if(s.t.k==="void"&&n.t.k==="void")i=dt;else if(s.t.k==="struct"&&n.t.k==="struct"&&s.t.tag===n.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(r.k==="num")return r.v?s:n;return{k:"sel",c:r,a:s,b:n,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,n=s.k==="op"?ki[s.s]:void 0;if(!n||n<t)return e;this.p++;let r=this.binaryExpr(n+1);e=this.binaryOp(s.s,e,r,s)}}binaryOp(t,e,s,n){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return w(t==="&&"?0:1);return kt("!=",s,w(0,s.t.k==="ptr"?v:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:U}}e=this.value(e),s=this.value(s);let r=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(r){if(!wt(e.t)||!wt(s.t))this.fail(`bad operands of ${t}`,n);return kt(t,T(e,v),T(s,v))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return w((e.off-s.off)/L(e.t.to));let c=H("-",T(e,v),T(s,v),U);return H("/",c,w(L(e.t.to)),U)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${W(e.t.to)} is incomplete`,n);let c=H("*",T(this.promote(s),U),w(L(e.t.to)),U);return H(t,e,c,e.t)}this.fail(`bad operands of ${t}: ${W(e.t)} and ${W(s.t)}`,n)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${W(e.t)} and ${W(s.t)}`,n);if(t==="<<"||t===">>")return e=this.promote(e),H(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",n);return r?kt(t,i,o):H(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:yt(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:yt(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${W(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?w(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?w(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,Le(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!wt(e)||!wt(s.t))this.fail(`${W(s.t)} cannot be converted to ${W(e)}`,t);return T(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${W(e)} is not known`,t);return w(L(e),v)}return this.postfix()}increment(t,e,s,n){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,n));if(!this.isLvalue(t)||!wt(t.t))this.fail("this cannot be incremented",n);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",n);let r=e*(t.t.k==="ptr"?L(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,n);return this.assignTo(t,H("+",T(t,L(t.t)===1?U:v),w(r),v),n)}return{k:"inc",l:t,d:r,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${W(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},o=[],a=this.initializer(t,(c,l,u,f)=>o.push(...this.dataItem(c,l,u,f)));if(t.k==="arr"&&t.n<0)i.t={...t,n:a};return i.init=o,this.globals.push(i),this.lvalueOf(i)}let n={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(n),this.literals.add(n),{k:"comma",l:this.initialize(n).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(n),t:n.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${W(t.t)} has no fields`,e);let n=t.t.tag.fields?.find((o)=>o.name===s);if(!n)return this.fail(`${W(t.t)} has no field ${s}`,e);let r=t.t.vol?{...n.t,vol:!0}:n.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+n.off,t:r};if(o.k==="deref")return{k:"deref",p:H("+",o.p,w(n.off),o.p.t),t:r};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:r};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],n=[];if(!this.accept(")")){do n.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let r=this.value(t),i=r.t.k==="ptr"&&r.t.to.k==="func"?r.t.to:r.t.k==="func"?r.t:void 0;if(!i)return this.fail(`${W(t.t)} is not a function`,e);let o=r.k==="addr"&&r.s.kind==="func"?r.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:r,ft:{...i,params:s.map((c)=>({t:c.t.k==="int"?this.promote(c).t:c.t}))},args:s.map((c)=>c.t.k==="int"?this.promote(c):c),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((c,l)=>{if(l>=i.params.length){if(!wt(c.t))this.fail(`${W(c.t)} cannot be a variable argument`,n[l]);return c.t.k==="int"?this.promote(c):c}return this.checkAssign(i.params[l].t,c,n[l]),this.convert(c,i.params[l].t)});return{k:"call",f:o,p:o?void 0:r,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],n=[];for(let r=0;r<t.length;r++){if(t[r]!==37){n.push(t[r]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(r+1,r+24)))??this.fail("bad printf format",e);if(r+=i[0].length,i[5]==="%"){n.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(n,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),n=[]}return[...s,n]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((n)=>n.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,n){let r=e.params.findIndex((l)=>l.name==="format"),i=this.literal(s[r]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,n).filter((l)=>!Array.isArray(l));if(o.some((l)=>l.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,c=(l,u,f)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,n);if(!u(s[a]))this.fail(`${l} does not fit ${W(s[a].t)}`,n);if(f)s[a]=T(s[a],f);a++};for(let l of o){for(let f of[l.width,l.precision])if(f==="*")c("*",(p)=>p.t.k==="int",U);let u="di".includes(l.kind);if(l.kind==="s")c("%s",(f)=>f.t.k==="ptr");else{let f=s[a];if(f&&j(f.t)&&!l.long&&f.k!=="num")this.warn(`%${l.kind} prints only the low 16 bits of a long: use %l${l.kind}`,n);c("%"+l.kind,(p)=>wt(p.t),l.long?u?Qt:Xt:u||l.kind==="c"?U:v)}}if(a<s.length)this.fail(`${t} has too many arguments`,n)}printf(t,e){let s=this.literal(t[0]),n=s&&this.conversions(s,e),r=(u)=>!/[-+ ]/.test(u.flags)&&u.width!=="*"&&+u.width<256&&u.precision===void 0&&u.kind!=="p"&&u.kind!=="o"&&!(u.kind==="c"&&u.width)&&!(u.kind==="x"&&!u.long&&!["","2","4"].includes(u.width)),i=(u)=>this.scopes[0].names.get(u)??this.fail(`${u} is missing: include <stdio.h>`,e);if(!n||!n.every((u)=>Array.isArray(u)||r(u))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let u=i("__pf_printf"),f=u.t;this.format("printf",f,t,e);let p=t.slice(1).map((h)=>{if(!wt(h.t))this.fail(`${W(h.t)} cannot be a variable argument`,e);return h.t.k==="int"?this.promote(h):h});return{k:"call",f:u,ft:f,args:[T(t[0],f.params[0].t),...p],t:f.ret}}t.shift();let o=[],a=(u,...f)=>{let p=i(u),h=p.t;o.push({k:"call",f:p,ft:h,args:f.map((d,g)=>T(d,h.params[g].t)),t:h.ret})},c=[],l=()=>{if(c.length===1)a("__pf_chr",w(c[0],Z));else if(c.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(c))));c=[]};for(let u of n){if(Array.isArray(u)){for(let _ of u)_===10?c.push(13,10):c.push(_);continue}let{kind:f}=u,p=t.shift()??this.fail("printf has too few arguments",e),h=+u.width,d=w(u.flags.includes("0")?48:32,Z),g=w(h,Z);if("diux".includes(f)&&p.t.k!=="int"&&p.t.k!=="ptr")this.fail(`%${f} needs an integer`,e);let b=p.t.k==="int"?this.promote(p):p,S="di".includes(f);if(j(b.t)&&!u.long&&b.k!=="num"&&"dixu".includes(f))this.warn(`%${f} prints only the low 16 bits of a long: use %l${f}`,e);if(u.long)if(l(),f==="x")a("__pf_hexl",T(b,Xt),g,d);else if(S&&!(_t(b.t)&&O(b)[0]>=0))a("__pf_long",T(b,Qt),g,d);else a("__pf_ulong",T(b,Xt),g,d,w(0,Z));else if("diu".includes(f)){l();let _=S&&_t(b.t)&&O(b)[0]>=0;if(S&&!_)h?a("__pf_intw",T(b,U),g,d):a("__pf_int",T(b,U));else h?a("__pf_unsw",T(b,v),g,d):a("__pf_uns",T(b,v))}else if(f==="x")if(l(),h===2)a("__pf_hex2",T(b,Z));else if(h===4)a("__pf_hex4",T(b,v));else a("__pf_hex",T(b,v));else if(f==="c"){if(p.t.k!=="int")this.fail("%c needs a character",e);if(p.k==="num")c.push(p.v&255);else l(),a("__pf_chr",T(p,Z))}else{if(p.t.k!=="ptr")this.fail("%s needs a string",e);l(),h?a("__pf_strw",p,g):a("__pf_str",p)}}if(l(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:dt,e:w(0)};return o.reduce((u,f)=>({k:"comma",l:u,r:f,t:dt}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,w(t.v,t.long?t.uns?Xt:Qt:t.uns?v:U);if(t.k==="chr")return this.p++,w(t.v,U);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__va_start"){let n=this.fn;if(!n||!n.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(n.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!n.va)n.va={name:"",asm:this.asmName(`_${n.sym.name}__va`),kind:"var",t:yt(Z),local:!0,scope:[0,1/0]},n.locals.push(n.va);return this.lvalueOf(n.va)}let s=gi[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return w(e.v,U);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:yt(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}class As{reader;opts;macros=new Map;once=new Set;depth=0;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:ie(e,"<command line>",this.opts)})}run(t,e){if(++this.depth>40)throw new Et("includes are nested too deeply",e,1);let s=ie(t,e,this.opts),n=[],r=[],i=()=>r.every((l)=>l.on),o=0,a=[],c=()=>{n.push(...this.expand(a)),a=[]};while(o<s.length){let l=s[o];if(!(l.first&&l.k==="op"&&l.s==="#")){if(i())a.push(l);o++;continue}o++;let u=[];while(o<s.length&&!s[o].first)u.push(s[o++]);let f=u.shift();if(!f)continue;let p=(h)=>{throw new Et(h,f.file,f.line)};switch(f.s){case"ifdef":case"ifndef":{let d=this.macros.has(u[0]?.s??p("macro name expected"))===(f.s==="ifdef");r.push({on:d,taken:d,parent:i(),at:f});continue}case"if":{let h=i(),d=h&&this.evaluate(u,f)!==0;r.push({on:d,taken:d,parent:h,at:f});continue}case"elif":case"else":{let h=r.at(-1)??p(`#${f.s} without #if`);if(h.taken)h.on=!1;else h.on=h.parent&&(f.s==="else"||this.evaluate(u,f)!==0),h.taken=h.on;continue}case"endif":if(!r.pop())p("#endif without #if");continue}if(!i())continue;switch(c(),f.s){case"define":this.defineMacro(u,p);break;case"undef":this.macros.delete(u[0]?.s);break;case"include":{let h="",d=!1;if(u[0]?.k==="id")u.splice(0,u.length,...this.expand(u));let g=u[0];if(g?.k==="str")h=g.s.slice(1,-1);else if(g?.s==="<"){d=!0;for(let S of u.slice(1)){if(S.s===">")break;h+=S.s}}else p("file name expected after #include");let b=this.reader.read(h,f.file,d)??p(`cannot find ${h}`);if(!this.once.has(b.file))n.push(...this.run(b.text,b.file));break}case"pragma":if(u[0]?.s==="once")this.once.add(f.file);break;case"error":p("#error "+u.map((h)=>h.s).join(" "));break;case"warning":case"line":break;default:p(`unknown directive #${f.s}`)}}if(r.length)throw new Et("#if is not closed",r.at(-1).at.file,r.at(-1).at.line);return c(),this.depth--,n}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let n={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),n.params=[];while(t.length&&t[0].s!==")"){let r=t.shift();if(r.s==="...")n.variadic=!0;else if(r.k==="id")n.params.push(r.s);else if(r.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(n.variadic)n.params.push("__VA_ARGS__")}this.macros.set(s.s,n)}expand(t){let e=[],s=t.slice().reverse();while(s.length){let n=s.pop(),r=n.k==="id"?this.macros.get(n.s):void 0;if(n.k==="id"&&n.s==="__LINE__"){e.push({...n,k:"num",s:String(n.line),v:n.line});continue}if(n.k==="id"&&n.s==="__FILE__"){e.push({...n,k:"str",s:JSON.stringify(n.file),data:[...n.file].map((c)=>c.charCodeAt(0)&127)});continue}if(!r||n.hide?.has(n.s)){e.push(n);continue}let i=new Set(n.hide);if(i.add(n.s),!r.params){this.pushBody(s,this.substitute(r,[],n),n,i);continue}if(s.at(-1)?.s!=="("){e.push(n);continue}s.pop();let o=[[]],a=0;for(;;){let c=s.pop();if(!c)throw new Et(`missing ) in the call of macro ${n.s}`,n.file,n.line);if(c.k==="op"&&(c.s==="("||c.s==="["||c.s==="{"))a++;if(c.k==="op"&&c.s===")"&&a===0)break;if(c.k==="op"&&(c.s===")"||c.s==="]"||c.s==="}"))a--;if(c.k==="op"&&c.s===","&&a===0&&!(r.variadic&&o.length>=r.params.length))o.push([]);else o.at(-1).push(c)}if(r.params.length===0&&o.length===1&&o[0].length===0)o.pop();if(r.variadic&&o.length===r.params.length-1)o.push([]);if(o.length!==r.params.length)throw new Et(`macro ${n.s} takes ${r.params.length} arguments, got ${o.length}`,n.file,n.line);this.pushBody(s,this.substitute(r,o,n),n,i)}return e}pushBody(t,e,s,n){for(let r=e.length-1;r>=0;r--){let i=e[r],o=i.hide?new Set([...i.hide,...n]):n;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let n=[],r=(o)=>o?.k==="id"&&t.params?t.params.indexOf(o.s):-1,i=(o,a)=>{if(!o)return a?[a]:[];if(!a)return[o];return ie(o.s+a.s,s.file,this.opts).map((c)=>({...c,line:s.line,first:!1}))};for(let o=0;o<t.body.length;o++){let a=t.body[o];if(a.s==="#"&&t.params&&r(t.body[o+1])>=0){let l=e[r(t.body[++o])].map((u,f)=>(f&&u.space?" ":"")+u.s).join("");n.push(...ie(JSON.stringify(l),s.file,this.opts));continue}if(a.s==="##"&&a.k==="op"&&o>0&&o+1<t.body.length){let l=t.body[++o],u=r(l),f=u>=0?e[u].slice():[l];n.push(...i(n.pop(),f.shift()),...f);continue}let c=r(a);if(c<0)n.push(a);else if(t.body[o+1]?.s==="##")n.push(...e[c]);else n.push(...this.expand(e[c]))}return n}evaluate(t,e){let s=[];for(let f=0;f<t.length;f++)if(t[f].s==="defined"){let p=t[f+1]?.s==="(",h=t[f+(p?2:1)];s.push({...t[f],k:"num",v:this.macros.has(h?.s)?1:0}),f+=p?3:1}else s.push(t[f]);let n=this.expand(s),r=0,i=()=>{throw new Et("bad #if expression",e.file,e.line)},o={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},a=()=>{let f=n[r++]??i();if(f.k==="num"||f.k==="chr")return f.v;if(f.k==="id")return 0;if(f.s==="!")return a()?0:1;if(f.s==="-")return-a();if(f.s==="+")return a();if(f.s==="~")return~a();if(f.s==="("){let p=l();if(n[r++]?.s!==")")i();return p}return i()},c=(f)=>{let p=a();for(;;){let h=n[r]?.s,d=n[r]?.k==="op"?o[h]:void 0;if(!d||d<f)return p;r++;let g=c(d+1);p={"||":()=>+(!!p||!!g),"&&":()=>+(!!p&&!!g),"|":()=>p|g,"^":()=>p^g,"&":()=>p&g,"==":()=>+(p===g),"!=":()=>+(p!==g),"<":()=>+(p<g),">":()=>+(p>g),"<=":()=>+(p<=g),">=":()=>+(p>=g),"<<":()=>p<<g,">>":()=>p>>g,"+":()=>p+g,"-":()=>p-g,"*":()=>p*g,"/":()=>g?Math.trunc(p/g):i(),"%":()=>g?p%g:i()}[h]()}},l=()=>{let f=c(1);if(n[r]?.s!=="?")return f;r++;let p=l();if(n[r++]?.s!==":")i();let h=l();return f?p:h},u=l();if(r!==n.length)i();return u}}var ss={__mul:{code:`
    push b
    mov  b, h
    mov  c, l
    lxi  h, 0
    mov  a, b
    ora  a
    cnz  __mul_byte
    mov  a, c
    call __mul_byte
    pop  b
    ret
__mul_byte:
    mvi  b, 8
@next:
    dad  h
    add  a
    jnc  @skip
    dad  d
@skip:
    dcr  b
    jnz  @next
    ret`},__mul8:{code:`
    lxi  h, 0
@next:
    ora  a
    rar
    jnc  @skip
    dad  d
@skip:
    rz
    xchg
    dad  h
    xchg
    jmp  @next`},__udiv:{code:`
    push b
    mov  a, d
    ora  a
    jnz  @wide
    ; a divisor below 256: the remainder fits in A
    mov  c, e
    mov  a, h
    cmp  c
    mvi  b, 8
    jc   @short     ; the high byte of the quotient is 0
    mvi  b, 16
    xra  a
    jmp  @next
@short:
    mov  h, l
    mov  l, d
@next:
    dad  h
    ral
    jc   @fits
    cmp  c
    jc   @skip
@fits:
    sub  c
    inr  l
@skip:
    dcr  b
    jnz  @next
    mov  e, a
    pop  b
    ret
    ; a divisor from 256: the quotient fits in 8 bits
@wide:
    xra  a
    sub  e
    mov  c, a
    mvi  a, 0
    sbb  d
    mov  b, a
    mov  a, l
    mov  l, h
    mvi  h, 0
    call @four
    call @four
    xchg
    mov  l, a
    mvi  h, 0
    pop  b
    ret
@four:
    call @two
@two:
    call @one
@one:
    dad  h          ; HL is the remainder, A the dividend and the quotient
    add  a
    jnc  @even
    inx  h
@even:
    mov  d, h
    mov  e, l
    dad  b
    jc   @one1
    xchg
    ret
@one1:
    inr  a
    ret`},__sdiv:{needs:["__udiv","__sabs"],code:`
    mov  a, h
    xra  d
    push psw
    call __sabs
    call __udiv
    pop  psw
    rp
    jmp  __neg`},__smod:{needs:["__udiv","__sabs"],code:`
    mov  a, h
    ora  a
    push psw
    call __sabs
    call __udiv
    xchg
    pop  psw
    rp
    jmp  __neg`},__sdivmod:{needs:["__udiv","__sabs"],code:`
    mov  a, h
    ora  a
    push psw        ; the sign of the remainder
    xra  d
    push psw        ; the sign of the quotient
    call __sabs
    call __udiv
    pop  psw
    cm   __neg
    pop  psw
    rp
    xchg
    call __neg
    xchg
    ret`},__sabs:{code:`
    mov  a, h
    ora  a
    cm   __neg
    mov  a, d
    ora  a
    rp
    xchg
    call __neg
    xchg
    ret
__neg:
    dcx  h
    mov  a, h
    cma
    mov  h, a
    mov  a, l
    cma
    mov  l, a
    ret`},__div8:{code:`
    push h
    mov  h, a
    mvi  l, 8
    mvi  d, 0
@next:
    mov  a, h
    add  a
    mov  h, a
    mov  a, d
    ral
    mov  d, a
    jc   @fits
    cmp  e
    jc   @skip
@fits:
    sub  e
    mov  d, a
    inr  h
@skip:
    dcr  l
    jnz  @next
    mov  a, h
    pop  h
    ret`},__shl:{code:`
    ora  a
    rz
@next:
    dad  h
    dcr  a
    jnz  @next
    ret`},__shr:{code:`
    ora  a
    rz
    mov  e, a
@next:
    ora  a
    mov  a, h
    rar
    mov  h, a
    mov  a, l
    rar
    mov  l, a
    dcr  e
    jnz  @next
    ret`},__sar:{code:`
    ora  a
    rz
    mov  e, a
@next:
    mov  a, h
    ral
    mov  a, h
    rar
    mov  h, a
    mov  a, l
    rar
    mov  l, a
    dcr  e
    jnz  @next
    ret`},__shl8:{code:`
    inr  e
@next:
    dcr  e
    rz
    add  a
    jmp  @next`},__shr8:{code:`
    inr  e
@next:
    dcr  e
    rz
    ora  a
    rar
    jmp  @next`},__scmp:{code:`
    mov  a, h
    xra  d
    jm   @differ
    mov  a, l
    sub  e
    mov  a, h
    sbb  d
    ret
@differ:
    mov  a, h
    ral
    ret`},__copy:{code:`
    ldax d
    mov  m, a
    inx  h
    inx  d
    dcr  c
    jnz  __copy
    dcr  b
    jnz  __copy
    ret`},__ladd:{code:`
    ldax d
    add  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    adc  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    adc  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    adc  m
    mov  m, a
    ret`},__lsub:{code:`
    xchg
    ldax d
    sub  m
    stax d
    inx  h
    inx  d
    ldax d
    sbb  m
    stax d
    inx  h
    inx  d
    ldax d
    sbb  m
    stax d
    inx  h
    inx  d
    ldax d
    sbb  m
    stax d
    ret`},__land:{code:`
    ldax d
    ana  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    ana  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    ana  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    ana  m
    mov  m, a
    ret`},__lor:{code:`
    ldax d
    ora  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    ora  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    ora  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    ora  m
    mov  m, a
    ret`},__lxor:{code:`
    ldax d
    xra  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    xra  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    xra  m
    mov  m, a
    inx  h
    inx  d
    ldax d
    xra  m
    mov  m, a
    ret`},__laddw:{code:`
    mov  a, m
    add  e
    mov  m, a
    inx  h
    mov  a, m
    adc  d
    mov  m, a
    rnc
    inx  h
    inr  m
    rnz
    inx  h
    inr  m
    ret`},__lsubw:{code:`
    mov  a, m
    sub  e
    mov  m, a
    inx  h
    mov  a, m
    sbb  d
    mov  m, a
    rnc
    inx  h
    mov  a, m
    sui  1
    mov  m, a
    rnc
    inx  h
    dcr  m
    ret`},__linc:{code:`
    inr  m
    rnz
    inx  h
    inr  m
    rnz
    inx  h
    inr  m
    rnz
    inx  h
    inr  m
    ret`},__ldec:{code:`
    mov  a, m
    sui  1
    mov  m, a
    rnc
    inx  h
    mov  a, m
    sui  1
    mov  m, a
    rnc
    inx  h
    mov  a, m
    sui  1
    mov  m, a
    rnc
    inx  h
    dcr  m
    ret`},__lneg:{code:`
    xra  a
    sub  m
    mov  m, a
    inx  h
    mvi  a, 0
    sbb  m
    mov  m, a
    inx  h
    mvi  a, 0
    sbb  m
    mov  m, a
    inx  h
    mvi  a, 0
    sbb  m
    mov  m, a
    ret`},__lnot:{code:`
    mov  a, m
    cma
    mov  m, a
    inx  h
    mov  a, m
    cma
    mov  m, a
    inx  h
    mov  a, m
    cma
    mov  m, a
    inx  h
    mov  a, m
    cma
    mov  m, a
    ret`},__lucmp:{code:`
    inx  h
    inx  h
    inx  h
    inx  d
    inx  d
    inx  d
__lucmp_top:
    ldax d
    cmp  m
    jnz  __ldiffer
    dcx  d
    dcx  h
    ldax d
    cmp  m
    jnz  __ldiffer
    dcx  d
    dcx  h
    ldax d
    cmp  m
    jnz  __ldiffer
    dcx  d
    dcx  h
    ldax d
    cmp  m
    jnz  __ldiffer
    xra  a
    ret
__ldiffer:
    sbb  a
    ani  2
    dcr  a
    ret`},__lscmp:{needs:["__lucmp"],code:`
    inx  h
    inx  h
    inx  h
    inx  d
    inx  d
    inx  d
    ldax d
    xra  m
    jp   __lucmp_top
    mov  a, m
    ral
    sbb  a
    ori  1
    ret`},__lload:{code:`
    mov  e, m
    inx  h
    mov  d, m
    inx  h
    mov  a, m
    inx  h
    mov  h, m
    mov  l, a
    xchg
    ret`},__lstore:{code:`
    mov  a, l
    stax b
    inx  b
    mov  a, h
    stax b
    inx  b
    mov  a, e
    stax b
    inx  b
    mov  a, d
    stax b
    ret`},__lshl:{needs:["__lload","__lstore"],code:`
    push b
    push h
    mov  c, a
    call __lload
@bytes:
    mov  a, c
    sui  8
    jc   @bits
    mov  c, a
    mov  d, e
    mov  e, h
    mov  h, l
    mvi  l, 0
    jmp  @bytes
@next:
    dad  h
    mov  a, e
    ral
    mov  e, a
    mov  a, d
    ral
    mov  d, a
@bits:
    dcr  c
    jp   @next
    pop  b
    call __lstore
    pop  b
    ret`},__lshr:{needs:["__lload","__lstore"],code:`
    push b
    push h
    mov  c, a
    call __lload
    mvi  b, 0
__lshr_by:          ; B fills the top: 0 or 0FFh
    mov  a, c
    sui  8
    jc   @bits
    mov  c, a
    mov  l, h
    mov  h, e
    mov  e, d
    mov  d, b
    jmp  __lshr_by
@next:
    mov  a, b
    ral
    mov  a, d
    rar
    mov  d, a
    mov  a, e
    rar
    mov  e, a
    mov  a, h
    rar
    mov  h, a
    mov  a, l
    rar
    mov  l, a
@bits:
    dcr  c
    jp   @next
    pop  b
    call __lstore
    pop  b
    ret`},__lsar:{needs:["__lshr"],code:`
    push b
    push h
    mov  c, a
    call __lload
    mov  a, d
    ral
    sbb  a
    mov  b, a
    jmp  __lshr_by`},__mulw:{code:`
    push b
    mov  b, d
    mov  c, e
    xchg
    mov  a, b
    call @byte
    mov  b, a
    push h
    mov  a, c
    call @byte
    pop  d
    mov  c, a
    mov  a, h
    add  e
    mov  h, a
    mov  a, c
    adc  d
    mov  e, a
    mov  a, b
    aci  0
    mov  d, a
    pop  b
    ret
@byte:              ; A:HL = A * DE
    lxi  h, 0
    call @four
@four:
    call @two
@two:
    call @one
@one:
    dad  h
    ral
    rnc
    dad  d
    aci  0
    ret`},__mulsw:{needs:["__mulw"],code:`
    push b
    mov  b, h
    mov  c, l
    push d
    call __mulw
    xthl
    xchg
    mov  a, b
    ora  a
    jp   @plus
    mov  a, l
    sub  e
    mov  l, a
    mov  a, h
    sbb  d
    mov  h, a
@plus:
    mov  a, d
    ora  a
    jp   @done
    mov  a, l
    sub  c
    mov  l, a
    mov  a, h
    sbb  b
    mov  h, a
@done:
    xchg
    pop  h
    pop  b
    ret`},__lmul:{needs:["__lload","__lstore","__mul","__mulw"],code:`
    push b
    push h
    push d
    call __lload
    mov  b, h
    mov  c, l
    pop  h
    push d
    call __lload    ; BC low a, HL low b, DE high b, the stack high a
    xchg
    xthl
    xchg            ; DE high a, HL low b, the stack high b
    push h
    call __mul
    pop  d
    xthl            ; HL high b, DE low b, the stack low b * high a
    push d
    mov  d, b
    mov  e, c
    call __mul
    pop  d
    xchg
    xthl
    dad  d
    xthl            ; HL low b, the stack both cross products
    mov  d, b
    mov  e, c
    call __mulw
    xthl
    dad  d
    xchg
    pop  h
    pop  b
    call __lstore
    pop  b
    ret`},__lget:{needs:["__lload","__ldivmod"],code:`
    push d
    call __lload
    shld __ln
    xchg
    shld __ln+2
    pop  h
    call __lload
    shld __ld
    xchg
    shld __ld+2
    ret`},__ldivmod:{needs:["__udiv"],code:`
    lhld __ld+2
    mov  a, h
    ora  l
    jnz  @long
    lhld __ld
    xchg
    lhld __ln+2
    mov  a, h
    ora  l
    jz   @short
    push d
    call __udiv     ; the high word first
    shld __ln+2
    xchg
    pop  d
    mov  a, d
    ora  a
    jnz  @word
    ; a divisor below 256: the remainder fits in A
    mov  c, e
    mov  a, l
    lhld __ln
    mvi  b, 16
@next:
    dad  h
    ral
    jc   @fits
    cmp  c
    jc   @skip
@fits:
    sub  c
    inr  l
@skip:
    dcr  b
    jnz  @next
    shld __ln
    mov  l, a
    mvi  h, 0
    lxi  d, 0
    ret
@short:
    lhld __ln
    call __udiv
    shld __ln
    xchg
    lxi  d, 0
    ret
@word:              ; HL the remainder, DE dividend and quotient, BC -divisor
    xra  a
    sub  e
    mov  c, a
    mvi  a, 0
    sbb  d
    mov  b, a
    xchg
    lhld __ln
    xchg
    call @w8
    call @w8
    xchg
    shld __ln
    xchg
    lxi  d, 0
    ret
@w8:
    call @w4
@w4:
    call @w2
@w2:
    call @w1
@w1:
    xchg
    dad  h
    xchg
    mov  a, l
    ral
    mov  l, a
    mov  a, h
    ral
    mov  h, a
    jc   @w0
    mov  a, l
    add  c
    mov  a, h
    adc  b
    rnc
@w0:
    dad  b
    inr  e
    ret
    ; a divisor from 65536: the quotient fits in 16 bits
@long:
    lda  __ld
    sta  __ld0+1
    lda  __ld+1
    sta  __ld1+1
    lda  __ld+2
    sta  __ld2+1
    lda  __ld+3
    sta  __ld3+1
    lhld __ln
    mov  b, h
    mov  c, l
    lhld __ln+2
    lxi  d, 0       ; DE:HL the remainder, BC dividend and quotient
    call __ld8
    call __ld8
    push h
    mov  h, b
    mov  l, c
    shld __ln
    lxi  h, 0
    shld __ln+2
    pop  h
    ret
__ld8:
    call __ld4x
__ld4x:
    call __ld2x
__ld2x:
    call __ld1x
__ld1x:
    mov  a, c
    add  a
    mov  c, a
    mov  a, b
    ral
    mov  b, a
    mov  a, l
    ral
    mov  l, a
    mov  a, h
    ral
    mov  h, a
    mov  a, e
    ral
    mov  e, a
    mov  a, d
    ral
    mov  d, a
    push d
    push h
    mov  a, l
__ld0:
    sui  0          ; the operands are filled in above
    mov  l, a
    mov  a, h
__ld1:
    sbi  0
    mov  h, a
    mov  a, e
__ld2:
    sbi  0
    mov  e, a
    mov  a, d
__ld3:
    sbi  0
    mov  d, a
    jc   __ldno
    inx  sp
    inx  sp
    inx  sp
    inx  sp
    inr  c
    ret
__ldno:
    pop  h
    pop  d
    ret
__ln:
    ds   4
__ld:
    ds   4`},__ludiv:{needs:["__lget","__ldivmod","__lstore"],code:`
    push b
    push h
    call __lget
    call __ldivmod
    lhld __ln+2
    xchg
    lhld __ln
    pop  b
    call __lstore
    pop  b
    ret`},__ludivr:{needs:["__lget","__ldivmod","__lstore"],code:`
    push b
    push h
    call __lget
    call __ldivmod
    shld __ld
    xchg
    shld __ld+2
    lhld __ln+2
    xchg
    lhld __ln
    pop  b
    call __lstore
    pop  b
    ret`},__lsdivr:{needs:["__lget","__ldivmod","__lsign","__lneg"],code:`
    push b
    push h
    call __lget
    lda  __ln+3
    lxi  h, __ld+3
    xra  m
    push psw        ; the sign of the quotient
    lda  __ln+3
    ora  a
    push psw        ; the sign of the remainder
    call __labs
    call __ldivmod
    shld __ld
    xchg
    shld __ld+2
    pop  psw
    lxi  h, __ld
    cm   __lneg
    lhld __ln+2
    xchg
    lhld __ln
    jmp  __lsign`},__lumod:{needs:["__lget","__ldivmod","__lstore"],code:`
    push b
    push h
    call __lget
    call __ldivmod
    pop  b
    call __lstore
    pop  b
    ret`},__lsdiv:{needs:["__lget","__ldivmod","__lsign"],code:`
    push b
    push h
    call __lget
    lda  __ln+3
    lxi  h, __ld+3
    xra  m
    push psw
    call __labs
    call __ldivmod
    lhld __ln+2
    xchg
    lhld __ln
    jmp  __lsign`},__lsmod:{needs:["__lget","__ldivmod","__lsign"],code:`
    push b
    push h
    call __lget
    lda  __ln+3
    ora  a
    push psw
    call __labs
    call __ldivmod
    jmp  __lsign`},__lsign:{needs:["__lneg","__lstore","__ldivmod"],code:`
    pop  psw
    pop  b
    push b
    call __lstore
    pop  h
    cm   __lneg
    pop  b
    ret
__labs:             ; makes both operands positive
    lda  __ln+3
    ora  a
    lxi  h, __ln
    cm   __lneg
    lda  __ld+3
    ora  a
    lxi  h, __ld
    cm   __lneg
    ret`},__lret:{code:`
    ds   4`},__jump:{code:`
    jmp  0`}};var _i=63596;function xi(t){let e=0,s=1;for(let n of t)s=n.weight??s,e+=s*bs(n)+4*ge(n);return e}function vi(t,e,s){let n=(l)=>{try{let u=new vs(t,e,l,s),f={slots:u.slots,retUses:u.retUses()},p=Ls(u.run(),f);if(e.sym.naked)return{code:p,cost:0,gen:u,ctx:f};return p=Ls(Cs(p,f,!1),f),{code:Cs(p,f,!0),cost:xi(p),gen:u,ctx:f}}catch(u){if(u instanceof ee)return;throw u}},r=n(new Map),i=new Map,{def:o}=e;if(!e.sym.naked&&!o.usesBC){let l=new Map;for(let d of r.code){let g=d.mem?.sym??(d.op==="lxi"?d.imm?.sym:void 0);if(g)l.set(g,(l.get(g)??0)+(d.weight??1))}let u=o.locals.filter((d)=>!d.escaped&&wt(d.t)&&L(d.t)<=2&&!d.t.vol&&!(d.onStack&&!d.param)&&l.has(d.asm)).sort((d,g)=>l.get(g.asm)-l.get(d.asm)).slice(0,8),f=(d,g)=>d.scope[0]<g.scope[1]&&g.scope[0]<d.scope[1],p=(d)=>{let g=new Map,b=h;for(let S of d)for(let _ of Ee(S)===1?["b","c"]:["bc"]){if([...g].some(([R,x])=>f(R,S)&&rt[x]&rt[_]))continue;if(g.has(S))continue;let y=new Map(g).set(S,_),C=n(y);if(C&&C.cost<b.cost)b=C,g=y}if(b.cost<r.cost)r=b,i=g},h=r;for(let d=0;d<Math.min(u.length,4);d++)p([u[d],...u.filter((g,b)=>b!==d)])}let a=0;for(let l of r.code)a|=Lt(l).defs|(l.op==="jmp"?l.defs??0:0);let c=e.sym.t;if(c.clobbers!==void 0)a=c.clobbers|Q;return{info:e,code:r.code,defs:a&Kt,slots:r.gen.slots,tables:r.gen.tables,alloc:i}}function yi(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),n=0,r=(i)=>{if(i>n)e.push(`    ds   ${i-n}`);n=Math.max(n,i)};for(let i=0;i<s.length;){let o=s[i];r(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===n&&a.length<(o.size===1?32:8))a.push(s[i++]),n+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((c)=>c.sym?c.n?`${c.sym.asm}+${c.n}`:c.sym.asm:mt(c.n)).join(", "));else{let c=[],l="",u=()=>{if(l.length>1)c.push(`"${l}"`);else if(l)c.push(mt(l.charCodeAt(0)));l=""};for(let f of a){let p=f.n&255;if(p>=32&&p<127&&p!==34&&p!==39&&p!==92&&p!==59&&p!==47)l+=String.fromCharCode(p);else u(),c.push(mt(p))}u(),e.push("    db   "+c.join(", "))}}return r(L(t.t)),e}function Gn(t,e,s={}){_n();let n=s.org??0,r=s.stack??30208,i=new As(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__");for(let[E,I]of Object.entries(s.defines??{}))i.define(E,I);let o=new zs(i.run(t,e),(E)=>i.expand(E)),a=o.parse(),c=jn(a),l=new Map;for(let E of c.funcs)l.set(E.sym,vi(c,E,l));let u=new Set,f=(E)=>{if(E.imm?.sym)u.add(E.imm.sym);if(E.mem?.sym)u.add(E.mem.sym);if(E.to&&E.op!=="label")u.add(E.to);if(E.argSlots?.forEach((I)=>u.add(I)),E.asm)for(let I of E.asm.match(/\b_\w+/g)??[])u.add(I)};for(let E of l.values())E.code.forEach(f);let p=new Set,h=(E)=>{if(p.has(E))return;p.add(E),ss[E].needs?.forEach(h)};for(let E of u)if(E in ss)h(E);let d=a.globals.filter((E)=>E.kind==="var"&&E.at===void 0),g=new Set([...u].map((E)=>E.toLowerCase())),b=new Set,S=(E)=>{if(b.has(E)||E.kind!=="var"||E.at!==void 0)return;b.add(E),E.init?.forEach((I)=>I.sym&&S(I.sym))};for(let E of d)if(g.has(E.asm.toLowerCase()))S(E);for(let E of b)if(!E.defined)throw new Ae(`${E.name} is declared extern but not defined`);let _=new Map,y=new Map,C=0,R=[...c.funcs].reverse();for(let E=0;E<R.length;){let I=R.filter((ht)=>ht.scc===R[E].scc);E+=I.length;let vt=Math.max(0,...I.map((ht)=>y.get(ht)??0));for(let ht of I)for(let It of ht.def.locals){if(!g.has(It.asm.toLowerCase())||_.has(It.asm))continue;_.set(It.asm,vt),vt+=ht.recursive?Math.max(2,L(It.t)):Ee(It)===1?1:L(It.t)}C=Math.max(C,vt);for(let ht of I)for(let It of ht.calls){let ne=c.byName.get(It);if(ne.scc!==ht.scc)y.set(ne,Math.max(y.get(ne)??0,vt))}}let x=[...b].filter((E)=>E.init),A=[...b].filter((E)=>!E.init).sort((E,I)=>(E.align??1)-(I.align??1)),D=l.get(a.names.get("main")),N=[D,...[...l.values()].filter((E)=>E!==D).reverse()],xt=(E)=>{let I=[],vt=[],ht=E;for(let st of A){let Jt=st.align??1;ht=Math.ceil(ht/Jt)*Jt,vt.push({name:st.asm,address:ht,size:L(st.t)}),ht+=L(st.t)}let It=ht,ne=vt.map((st)=>`${st.name}: equ ${mt(st.address)}`);for(let[st,Jt]of _)ne.push(`${st}: equ ${mt(It+Jt)}`);if(ne.push(`__heap: equ ${mt(It+C)}`),I.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${mt(n)}`,"","__start:"),r)I.push(`    lxi  sp, ${mt(r)}`);if(I.push(`    lxi  h, ${mt(s.exit??_i)}`,"    push h"),A.length){let st=It-E;if(st<=256)I.push(`    lxi  h, ${mt(E)}`,`    mvi  b, ${st&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else I.push(`    lxi  h, ${mt(E)}`,`    lxi  b, ${mt(st)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let st of N){I.push("",`${st.info.sym.asm}:`,...st.code.map(pn));for(let Jt of st.tables)if(u.has(Jt.label))I.push(`${Jt.label}:`,...Jt.targets.map((gr)=>`    dw   ${gr}`))}for(let st of p)I.push("",`${st}:${ss[st].code}`);if(x.length)I.push("");for(let st of x){if(st.align&&st.align>1)I.push(`    ds   (0-$)&${mt(st.align-1)}`);I.push(`${st.asm}:`,...yi(st))}return I.push("","; variables","__end:",...ne,""),{asm:I.join(`
`),end:It+C,bss:vt}},F=(E)=>{let I=tn(E).filter((ht)=>ht.data.length),vt=new Uint8Array(I.at(-1).end-n+1);for(let ht of I)vt.set(ht.data,ht.start-n);return vt},z=F(xt(16384).asm).length,M=xt(n+z),G=F(M.asm),Y=new Map;for(let E of fs(M.asm).split(`
`)){let I=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(E);if(I)Y.set(I[2],parseInt(I[1],16))}let Rt=[...o.warnings],Tt=r||30208;if(M.end>Tt-64)Rt.push(`${e}: warning: the program and its variables end at ${mt(M.end)}, too close to the stack at ${mt(Tt)}`);let zt={b:"B",c:"C",bc:"BC"};return{asm:M.asm,start:n,code:G,end:M.end,warnings:Rt,functions:N.map((E)=>({name:E.info.sym.name,size:E.code.reduce((I,vt)=>I+ge(vt),0),registers:[...E.alloc].map(([I,vt])=>`${I.name||"(temp)"}=${zt[vt]}`).join(" "),frame:E.info.recursive?"recursive":""})),map:[...[...Y].filter(([E])=>!/^l_\d+$/.test(E)).map(([E,I])=>({name:E,address:I,size:0})),...M.bss,...[..._].map(([E,I])=>({name:E,address:M.end-C+I,size:0}))].sort((E,I)=>E.address-I.address),file:(E)=>E==="bin"?G:rn(G,n,n+G.length-1,E),listing:()=>fs(M.asm)}}var we=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),Ht=(t,e)=>`<span class="t-${t}">${we(e)}</span>`,ns=(t)=>new Set(t.split(" ")),wi=ns("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),Ei=ns("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),Si=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function Zn(t){let e="",s=0;for(let n of t.matchAll(Si)){let r=n[0];e+=we(t.slice(s,n.index)),s=n.index+r.length;let i=r[0];if(i==="/")e+=Ht("com",r);else if(/^[ \t]*#/.test(r)){let o=r.indexOf("<");e+=o<0?Ht("pp",r):Ht("pp",r.slice(0,o))+Ht("str",r.slice(o))}else if(i==='"'||i==="'")e+=Ht("str",r);else if(/[0-9]/.test(i))e+=Ht("num",r);else if(wi.has(r))e+=Ht("kw",r);else if(Ei.has(r))e+=Ht("type",r);else if(/^\s*\(/.test(t.slice(s,s+40)))e+=Ht("fn",r);else e+=we(r)}return e+we(t.slice(s))}var Ti=ns("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),Li=ns("a b c d e h l m sp psw");function Ci(t){let e="",s=t,n=(i,o)=>{let a=i.exec(s);if(!a)return!1;return e+=o?Ht(o,a[0]):we(a[0]),s=s.slice(a[0].length),!0};if(!n(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))n(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");n(/^\s+/);let r=/^[A-Za-z_.][\w.]*/.exec(s);if(r)e+=Ht(Ti.has(r[0].toLowerCase())?"dir":"op",r[0]),s=s.slice(r[0].length);while(s){if(n(/^;.*/,"com"))break;if(n(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(n(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(s);if(i){e+=Li.has(i[0].toLowerCase())?Ht("reg",i[0]):we(i[0]),s=s.slice(i[0].length);continue}n(/^[^;"'A-Za-z_.$?@0-9]+/)||n(/^./)}return e}var Jn=(t)=>t.split(`
`).map(Ci).join(`
`);var Vn=`// The Radio-86RK: monitor calls, screen, keyboard.
//
// Monitor routines are called directly: __reg() names the register an
// argument travels in, __clobbers() what the ROM routine destroys (checked
// against the code of mon32.bin), so the compiler knows what survives.
#pragma once

char rk_getc(void) __at(0xF803) __clobbers(a);                      // waits for a key
char rk_tape_in(char sync __reg(a)) __at(0xF806) __clobbers(a);     // 0xFF: find the sync byte, 8: next byte
void rk_putc(char c __reg(c)) __at(0xF809) __clobbers();
void rk_tape_out(char c __reg(c)) __at(0xF80C) __clobbers();
char rk_kbhit(void) __at(0xF812) __clobbers(a);                     // 0xFF while a key is down, else 0
void rk_puthex(char c __reg(a)) __at(0xF815) __clobbers(a, c);
void rk_puts(const char *s __reg(hl)) __at(0xF818) __clobbers(a, c, hl);
char rk_inkey(void) __at(0xF81B) __clobbers(a);                     // key code, 0xFF none, 0xFE RUS/LAT
unsigned rk_getxy(void) __at(0xF81E) __clobbers(hl);                // y << 8 | x
char rk_screen_char(void) __at(0xF821) __clobbers(a);               // the character under the cursor
void rk_load(int offset __reg(hl)) __at(0xF824);                    // then: from = HL; to = DE; sum = BC;
void rk_save(void *from __reg(hl), void *to __reg(de), unsigned sum __reg(bc)) __at(0xF827);
unsigned rk_checksum(void *from __reg(hl), void *to __reg(de)) __at(0xF82A) __clobbers(a, bc, hl) __returns(bc);
void rk_video_init(void) __at(0xF82D) __clobbers(a);
unsigned rk_getlim(void) __at(0xF830) __clobbers(hl);
void rk_setlim(unsigned top __reg(hl)) __at(0xF833) __clobbers();
void rk_exit(void) __at(0xF86C);                                    // to the monitor prompt

// Screen memory: 30 rows of 78; the monitor writes in columns 8..71, rows 3..27.
#define SCREEN_WIDTH 78
#define SCREEN_HEIGHT 30
#define TEXT_LEFT 8
#define TEXT_TOP 3
#define TEXT_WIDTH 64
#define TEXT_HEIGHT 25
char SCREEN[SCREEN_HEIGHT][SCREEN_WIDTH] __at(0x76D0);

// Hardware registers.
char KBD_COLUMNS __at(0x8000);
char KBD_ROWS __at(0x8001);
char KBD_CONTROL __at(0x8002);
char CRT_DATA __at(0xC000);
char CRT_COMMAND __at(0xC001);

// Key codes.
#define KEY_LEFT 0x08
#define KEY_TAB 0x09
#define KEY_ENTER 0x0D
#define KEY_HOME 0x0C
#define KEY_RIGHT 0x18
#define KEY_UP 0x19
#define KEY_DOWN 0x1A
#define KEY_ESC 0x1B
#define KEY_CLEAR 0x1F
#define KEY_NONE 0xFF
#define KEY_RUSLAT 0xFE

#define clrscr() rk_putc(0x1F)
#define beep() rk_putc(7)

// Moves the monitor's cursor; the text window starts at 0, 0.
void gotoxy(char x, char y) {
    rk_putc(0x1B);
    rk_putc('Y');
    rk_putc(y + 0x20);
    rk_putc(x + 0x20);
}

// The interrupt enable output drives the speaker: EI is high, DI is low.
// The half period is about 15 * pitch + 20 T-states at 1.78 MHz.
void tone(char pitch, unsigned periods) __naked __clobbers(a, hl) {
    asm {
        ; A = pitch, HL = periods
        push b
        mov  b, a
    period:
        ei
        mov  a, b
    high:
        dcr  a
        jnz  high
        di
        mov  a, b
    low:
        dcr  a
        jnz  low
        dcx  h
        mov  a, h
        ora  l
        jnz  period
        pop  b
        ret
    }
}

// Waits about ms milliseconds.
void delay(unsigned ms) __naked __clobbers(a, hl) {
    asm {
        ; HL = ms, 1780 T-states each
    next:
        mov  a, h
        ora  l
        rz
        dcx  h
        mvi  a, 116
    wait:
        dcr  a
        jnz  wait
        jmp  next
    }
}
`;var Qn=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var tr=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var er=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var sr=`#pragma once
typedef signed char int8_t;
typedef unsigned char uint8_t;
typedef int int16_t;
typedef unsigned uint16_t;
typedef long int32_t;
typedef unsigned long uint32_t;
typedef int intptr_t;
typedef unsigned uintptr_t;
#define INT8_MIN (-128)
#define INT8_MAX 127
#define UINT8_MAX 255
#define INT16_MIN (-32767 - 1)
#define INT16_MAX 32767
#define UINT16_MAX 65535u
#define INT32_MIN (-2147483647L - 1)
#define INT32_MAX 2147483647L
#define UINT32_MAX 4294967295uL
`;var nr=`// Console output and input through the monitor. "\\n" becomes CR LF.
#pragma once
#include <stdarg.h>
#include <stddef.h>
#include <rk86.h>

// The compiler turns printf with a literal format into the calls below, so
// only the conversions a program uses take up memory. What they cannot do
// ("%-5d", "%.3s", "%*d", a format computed at run time) goes to __pf_format.
void printf(const char *format, ...) __printf;

void putchar(char c) {
    if (c == '\\n') rk_putc('\\r');
    rk_putc(c);
}
void puts(const char *s) {
    rk_puts(s);
    rk_puts("\\r\\n");
}
char getchar(void) { return rk_getc(); }

// Reads a line of at most size-1 characters, with backspace.
char *gets_s(char *to, char size) {
    char n = 0;
    for (;;) {
        char c = rk_getc();
        if (c == KEY_ENTER) break;
        if (c == KEY_LEFT) {
            if (n) {
                n--;
                rk_puts("\\b \\b");
            }
        } else if (c >= ' ' && n < size - 1) {
            to[n++] = c;
            rk_putc(c);
        }
    }
    to[n] = 0;
    rk_puts("\\r\\n");
    return to;
}

void __pf_str(const char *s __reg(hl)) __at(0xF818) __clobbers(a, c, hl);
void __pf_chr(char c __reg(c)) __at(0xF809) __clobbers();
void __pf_hex2(char c __reg(a)) __at(0xF815) __clobbers(a, c);

const unsigned __pf_powers[] = { 10000, 1000, 100, 10, 1 };

// Prints HL in decimal by subtracting powers of ten.
void __pf_unsw(unsigned n, char width, char pad) {
    const unsigned *p = __pf_powers;
    char left = 5;
    char seen = 0;
    while (width > 5) {
        rk_putc(pad);
        width--;
    }
    do {
        char digit = '0';
        unsigned power = *p++;
        while (n >= power) {
            n -= power;
            digit++;
        }
        if (digit != '0' || left == 1) seen = 1;
        if (seen) rk_putc(digit);
        else if (width >= left) rk_putc(pad);
    } while (--left);
}
void __pf_uns(unsigned n) { __pf_unsw(n, 0, 0); }
void __pf_int(int n) {
    if (n < 0) {
        rk_putc('-');
        n = -n;
    }
    __pf_uns(n);
}
void __pf_intw(int n, char width, char pad) {
    unsigned k = n;
    if (n >= 0) {
        __pf_unsw(n, width, pad);
        return;
    }
    n = -n;
    if (width) width--;
    if (pad == ' ') {
        // the sign goes right before the first digit
        char digits = 1;
        for (k = n; k >= 10; k /= 10) digits++;
        while (width > digits) {
            rk_putc(' ');
            width--;
        }
    }
    rk_putc('-');
    __pf_unsw(n, width, pad);
}
void __pf_hex4(unsigned n) {
    __pf_hex2(n >> 8);
    __pf_hex2(n);
}
void __pf_hex(unsigned n) {
    char shown = 0;
    char left = 4;
    do {
        char d = n >> 12;
        n <<= 4;
        if (d || shown || left == 1) {
            shown = 1;
            rk_putc(d < 10 ? d + '0' : d + ('A' - 10));
        }
    } while (--left);
}
void __pf_strw(const char *s, char width) {
    const char *p = s;
    while (*p) {
        p++;
        if (width) width--;
    }
    while (width) {
        rk_putc(' ');
        width--;
    }
    rk_puts(s);
}

// %ld, %lu and %lx
const unsigned long __pf_lpowers[] = { 1000000000, 100000000, 10000000, 1000000, 100000, 10000, 1000, 100, 10, 1 };

void __pf_ulong(unsigned long n, char width, char pad, char minus) {
    const unsigned long *p = __pf_lpowers;
    char text[11];
    char *to = text;
    char left = 10;
    do {
        char digit = '0';
        while (n >= *p) {
            n -= *p;
            digit++;
        }
        p++;
        if (digit != '0' || to != text || left == 1) *to++ = digit;
    } while (--left);
    *to = 0;
    left = to - text;
    if (minus) {
        left++;
        if (pad == '0') rk_putc('-');
    }
    while (width > left) {
        rk_putc(pad);
        width--;
    }
    if (minus && pad != '0') rk_putc('-');
    rk_puts(text);
}
void __pf_long(long n, char width, char pad) {
    char minus = 0;
    if (n < 0) {
        n = -n;
        minus = 1;
    }
    __pf_ulong(n, width, pad, minus);
}
void __pf_hexl(unsigned long n, char width, char pad) {
    char shown = 0;
    char left = 8;
    while (width > 8) {
        rk_putc(pad);
        width--;
    }
    do {
        char d = n >> 28;
        n <<= 4;
        if (d || shown || left == 1) {
            shown = 1;
            rk_putc(d < 10 ? d + '0' : d + ('A' - 10));
        } else if (width >= left) rk_putc(pad);
    } while (--left);
}

// The format interpreter: %d %i %u %x %X %o %c %s %p %%, the flags "-", "+",
// " " and "0", width, precision, * and l. The compiler leaves out the 32-bit
// part unless some format in the program can use it.
char __pf_console;  // where the characters go
char *__pf_to;
unsigned __pf_room; // how many still fit
unsigned __pf_count;

void __pf_put(char c) {
    __pf_count++;
    if (__pf_console) putchar(c);
    else if (__pf_room) {
        *__pf_to++ = c;
        __pf_room--;
    }
}
void __pf_fill(char c, unsigned n) {
    while (n) {
        __pf_put(c);
        n--;
    }
}
const char *__pf_from;
va_list __pf_ap;

char __pf_next(void) { return *__pf_from++; }
#define __pf_digit(d) ((d) < 10 ? (d) + '0' : (d) + ('A' - 10))
// *n /= base in place, a byte at a time from the top; returns the remainder.
char __pf_ldiv(unsigned long *n __reg(hl), char base __reg(e)) __naked __clobbers(a, bc, d, hl) {
    asm {
        lxi  b, 3
        dad  b          ; the high byte
        mvi  d, 0       ; the remainder
        mvi  b, 4
    byte:
        push h
        mov  l, m
        mov  h, d
        mvi  c, 8
    bit:
        dad  h          ; remainder:byte <<= 1
        jc   take
        mov  a, h
        cmp  e
        jc   skip
    take:
        mov  a, h
        sub  e
        mov  h, a
        inr  l          ; a bit of the quotient
    skip:
        dcr  c
        jnz  bit
        mov  d, h
        mov  a, l
        pop  h
        mov  m, a
        dcx  h
        dcr  b
        jnz  byte
        mov  a, d
        ret
    }
}
int __pf_arg(void) { return va_arg(__pf_ap, int); }

// A width or a precision that starts at the last character read.
int __pf_number(void) {
    int n = 0;
    char c;
    __pf_from--;
    if (*__pf_from == '*') {
        __pf_from++;
        return __pf_arg();
    }
    while ((c = *__pf_from - '0') < 10) {
        n = n * 10 + c;
        __pf_from++;
    }
    return n;
}

int __pf_format(const char *f, va_list ap) {
    char text[12];
    char c;
    __pf_from = f;
    __pf_ap = ap;
    __pf_count = 0;
    while ((c = __pf_next())) {
        char left = 0, zero = 0, sign = 0, big = 0, exact = 0, base = 0;
        unsigned precision = 1, size, zeros = 0, n;
        int width;
        const char *s;
        if (c != '%') {
            __pf_put(c);
            continue;
        }
        for (;;) {
            c = __pf_next();
            if (c == '-') left = 1;
            else if (c == '0') zero = 1;
            else if (c == '+') sign = c;
            else if (c == ' ') {
                if (!sign) sign = c;
            } else break;
        }
        width = __pf_number();
        if (width < 0) {
            left = 1;
            width = -width;
        }
        c = __pf_next();
        if (c == '.') {
            __pf_next();
            n = __pf_number();
            if ((int)n >= 0) {
                exact = 1;
                precision = n;
            }
            c = __pf_next();
        }
        if (c == 'l') big = 1;
        if (c == 'l' || c == 'h') c = __pf_next();
        if (!c) break;

        if (c == 'd' || c == 'i' || c == 'u') base = 10;
        else if (c == 'x' || c == 'X') base = 16;
        else if (c == 'o') base = 8;
        else if (c == 'p') {
            base = 16;
            exact = 1;
            precision = 4;
        }
        if (base) {
            char *to = text + sizeof(text);
            char is_signed = c == 'd' || c == 'i';
            if (__long_format) {
                // every number in 32 bits: no 16-bit division needed
                unsigned long l;
                if (big) l = va_arg(__pf_ap, unsigned long);
                else if (is_signed) l = (long)__pf_arg();
                else l = (unsigned)__pf_arg();
                if (is_signed && (long)l < 0) {
                    l = -l;
                    sign = '-';
                }
                while (l) {
                    char d = __pf_ldiv(&l, base);
                    *--to = __pf_digit(d);
                }
            } else {
                n = __pf_arg();
                if (is_signed && (int)n < 0) {
                    n = -n;
                    sign = '-';
                }
                while (n) {
                    char d = n % base;
                    n /= base;
                    *--to = __pf_digit(d);
                }
            }
            if (!is_signed) sign = 0;
            s = to;
            size = text + sizeof(text) - to;
            if (exact) zero = 0;
            if (precision > size) zeros = precision - size;
        } else {
            sign = 0;
            zero = 0;
            size = 1;
            s = text;
            if (c == 's') {
                s = (const char *)__pf_arg();
                size = 0;
                while ((!exact || size < precision) && s[size]) size++;
            } else text[0] = c == 'c' ? __pf_arg() : c;
        }
        n = size + zeros;
        if (sign) n++;
        width = (unsigned)width > n ? width - n : 0;
        if (zero && !left) {
            zeros += width;
            width = 0;
        }
        if (!left) __pf_fill(' ', width);
        if (sign) __pf_put(sign);
        __pf_fill('0', zeros);
        while (size) {
            __pf_put(*s++);
            size--;
        }
        if (left) __pf_fill(' ', width);
    }
    return __pf_count;
}
int __pf_print(const char *format, va_list ap) {
    __pf_console = 1;
    return __pf_format(format, ap);
}
int __pf_store(char *to, unsigned size, const char *format, va_list ap) {
    int n;
    __pf_console = 0;
    __pf_to = to;
    __pf_room = size ? size - 1 : 0;
    n = __pf_format(format, ap);
    if (size) *__pf_to = 0;
    return n;
}
void __pf_printf(const char *format, ...) { __pf_print(format, __va_start); }

int vprintf(const char *format, va_list ap) __format { return __pf_print(format, ap); }
int sprintf(char *to, const char *format, ...) __format { return __pf_store(to, 65535u, format, __va_start); }
int snprintf(char *to, unsigned size, const char *format, ...) __format { return __pf_store(to, size, format, __va_start); }
int vsprintf(char *to, const char *format, va_list ap) __format { return __pf_store(to, 65535u, format, ap); }
int vsnprintf(char *to, unsigned size, const char *format, va_list ap) __format { return __pf_store(to, size, format, ap); }
`;var rr=`#pragma once
#include <stddef.h>
#include <string.h>
#include <rk86.h>

#define RAND_MAX 0x7FFF
#define abs(x) __abs(x)
#define exit(code) rk_exit()

int __abs(int x) { return x < 0 ? -x : x; }

// A 16-bit xorshift generator: period 65535.
unsigned __rand_state = 1;
void srand(unsigned seed) { __rand_state = seed ? seed : 1; }
int rand(void) {
    unsigned x = __rand_state;
    x ^= x << 7;
    x ^= x >> 9;
    x ^= x << 8;
    __rand_state = x;
    return x & 0x7FFF;
}
// 0..n-1 for n up to 255: the high byte of a random byte times n.
char random(char n) {
    rand();
    return (char)(__rand_state >> 8) * n >> 8;
}

int atoi(const char *s) {
    int n = 0;
    char minus = 0;
    while (*s == ' ') s++;
    if (*s == '-') {
        minus = 1;
        s++;
    }
    while (*s >= '0' && *s <= '9') n = n * 10 + (*s++ - '0');
    return minus ? -n : n;
}
// Writes n in decimal and returns the string.
char *utoa(unsigned n, char *to) {
    char digits[5];
    char k = 0;
    char *p = to;
    do {
        digits[k++] = n % 10 + '0';
        n /= 10;
    } while (n);
    do *p++ = digits[--k];
    while (k);
    *p = 0;
    return to;
}
char *itoa(int n, char *to) {
    if (n < 0) {
        *to = '-';
        utoa(-n, to + 1);
    } else
        utoa(n, to);
    return to;
}

long strtol(const char *s, char **end, char base) {
    const char *p = s;
    unsigned long n = 0;
    char minus = 0;
    char any = 0;
    while (*p == ' ' || (*p >= 9 && *p <= 13)) p++;
    if (*p == '-' || *p == '+') minus = *p++ == '-';
    if ((base == 0 || base == 16) && *p == '0' && (p[1] == 'x' || p[1] == 'X')) {
        char c = p[2] | 0x20;
        if ((c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')) {
            p += 2;
            base = 16;
        }
    }
    if (base == 0) base = *p == '0' ? 8 : 10;
    // Wraps around instead of stopping at LONG_MAX.
    for (;; p++) {
        char d = *p;
        if (d >= '0' && d <= '9') d -= '0';
        else if ((d | 0x20) >= 'a' && (d | 0x20) <= 'z') d = (d | 0x20) - 'a' + 10;
        else break;
        if (d >= base) break;
        n = n * base + d;
        any = 1;
    }
    if (end) *end = (char *)(any ? p : s);
    return minus ? -(long)n : (long)n;
}
long atol(const char *s) { return strtol(s, NULL, 10); }

void __swap(char *p, char *q, size_t n) {
    for (; n; n--) {
        char t = *p;
        *p++ = *q;
        *q++ = t;
    }
}
// Shell sort with the gaps 1, 4, 13, 40...: small, and no recursion.
void qsort(void *base, size_t n, size_t size, int (*compare)(const void *, const void *)) {
    char *start = base;
    char *end = start + n * size;
    size_t gap = 1;
    while (gap < n / 3) gap = gap * 3 + 1;
    for (; gap; gap /= 3) {
        size_t step = gap * size;
        char *i;
        for (i = start + step; i < end; i += size) {
            char *j;
            for (j = i; j >= start + step; j -= step) {
                if (compare(j - step, j) <= 0) break;
                __swap(j - step, j, size);
            }
        }
    }
}

// ------------------------------------------------------------ memory
// The heap starts after the program's variables and grows towards the
// stack, up to MALLOC_RESERVE bytes below SP. Every block starts with its
// size, this word included; a free block then holds the address of the next
// free one. Free blocks are kept in address order and merged with their
// neighbours, and a free block at the top of the heap is given back.
#ifndef MALLOC_RESERVE
#define MALLOC_RESERVE 256
#endif

struct __block {
    unsigned size;
    struct __block *next;
};
#define __HEADER offsetof(struct __block, next)
#define __SMALLEST sizeof(struct __block)
struct __block *__free_list;
char *__heap_top;

char *__heap_start(void) __naked __clobbers(hl) {
    asm {
        lxi  h, __heap
        ret
    }
}
// The size of a block for n bytes, or 0 if there can be none.
unsigned __block_size(size_t n) {
    if (n > 0xFFF0) return 0;
    n = (n + __HEADER + 1) & ~1u;
    return n < __SMALLEST ? __SMALLEST : n;
}
// Can the heap reach from up to from + size?
char __heap_room(char *from, unsigned size) {
    unsigned top = SP - MALLOC_RESERVE;
    return top >= (unsigned)from && top - (unsigned)from >= size;
}

void *malloc(size_t n) {
    struct __block **link = &__free_list;
    struct __block *b;
    unsigned size = __block_size(n);
    if (!size) return NULL;
    for (; (b = *link) != NULL; link = &b->next) {
        if (b->size < size) continue;
        if (b->size - size >= __SMALLEST) {
            // the end of a larger block: the list stays as it is
            b->size -= size;
            b = (struct __block *)((char *)b + b->size);
            b->size = size;
        } else
            *link = b->next;
        return &b->next;
    }
    if (!__heap_top) __heap_top = __heap_start();
    if (!__heap_room(__heap_top, size)) return NULL;
    b = (struct __block *)__heap_top;
    b->size = size;
    __heap_top += size;
    return &b->next;
}

void free(void *p) {
    struct __block *b, *before = NULL, *prev = NULL, *next = __free_list;
    if (!p) return;
    b = (struct __block *)((char *)p - __HEADER);
    while (next && next < b) {
        before = prev;
        prev = next;
        next = next->next;
    }
    if (next && (char *)b + b->size == (char *)next) {
        b->size += next->size;
        next = next->next;
    }
    if (prev && (char *)prev + prev->size == (char *)b) {
        prev->size += b->size;
        b = prev;
        prev = before;
    }
    b->next = next;
    if (prev) prev->next = b;
    else __free_list = b;
    if ((char *)b + b->size == __heap_top) {
        __heap_top = (char *)b;
        if (prev) prev->next = NULL;
        else __free_list = NULL;
    }
}

void *calloc(size_t n, size_t size) {
    unsigned long total = (unsigned long)n * size;
    void *p;
    if (total > 0xFFF0) return NULL;
    p = malloc(total);
    if (p) memset(p, 0, total);
    return p;
}

void *realloc(void *p, size_t n) {
    struct __block *b;
    unsigned size;
    void *q;
    if (!p) return malloc(n);
    if (!n) {
        free(p);
        return NULL;
    }
    b = (struct __block *)((char *)p - __HEADER);
    if (b->size - __HEADER >= n) return p;
    size = __block_size(n);
    if (!size) return NULL;
    // the block at the top of the heap grows in place
    if ((char *)b + b->size == __heap_top && __heap_room((char *)b, size)) {
        b->size = size;
        __heap_top = (char *)b + size;
        return p;
    }
    q = malloc(n);
    if (q) {
        memcpy(q, p, b->size - __HEADER);
        free(p);
    }
    return q;
}
`;var ir=`#pragma once
#include <stddef.h>

void *memcpy(void *to, const void *from, unsigned n) __naked __clobbers(a, bc, de) {
    asm {
        ; HL = to, DE = from, BC = n
        push h
        mov  a, b
        ora  c
        jz   done
        mov  a, c       ; C bytes, then B passes of 256
        ora  a
        jz   next
        inr  b
    next:
        ldax d
        mov  m, a
        inx  d
        inx  h
        dcr  c
        jnz  next
        dcr  b
        jnz  next
    done:
        pop  h
        ret
    }
}
void *memmove(void *to, const void *from, unsigned n) __naked __clobbers(a, bc, de) {
    asm {
        mov  a, l       ; CY = to < from
        sub  e
        mov  a, h
        sbb  d
        jc   _memcpy
        push h
        dad  b          ; from the end backwards
        xchg
        dad  b
        xchg
        mov  a, b
        ora  c
        jz   done
        mov  a, c       ; C bytes, then B passes of 256
        ora  a
        jz   next
        inr  b
    next:
        dcx  d
        dcx  h
        ldax d
        mov  m, a
        dcr  c
        jnz  next
        dcr  b
        jnz  next
    done:
        pop  h
        ret
    }
}
void *memset(void *to, char value, unsigned n) __naked __clobbers(a, bc, de) {
    asm {
        ; HL = to, A = value, DE = n
        push h
        mov  c, a
        mov  a, d
        ora  e
        jz   done
        mov  b, e       ; E bytes, then D passes of 256
        mov  a, e
        ora  a
        jz   next
        inr  d
    next:
        mov  m, c
        inx  h
        dcr  b
        jnz  next
        dcr  d
        jnz  next
    done:
        pop  h
        ret
    }
}
int memcmp(const void *a, const void *b, unsigned n) {
    const char *p = a, *q = b;
    for (; n; n--, p++, q++)
        if (*p != *q) return *p - *q;
    return 0;
}
unsigned strlen(const char *s) __naked __clobbers(a, de, hl) {
    asm {
        lxi  d, -1
    next:
        mov  a, m
        inx  h
        inx  d
        ora  a
        jnz  next
        xchg
        ret
    }
}
char *strcpy(char *to, const char *from) __naked __clobbers(a, de) {
    asm {
        push h
    next:
        ldax d
        mov  m, a
        inx  d
        inx  h
        ora  a
        jnz  next
        pop  h
        ret
    }
}
int strcmp(const char *a, const char *b) __naked __clobbers(a, de, hl) {
    asm {
    next:
        ldax d
        cmp  m
        jnz  differ
        inx  h
        inx  d
        ora  a
        jnz  next
        lxi  h, 0
        ret
    differ:
        lxi  h, 1       ; CY = *b < *a
        rc
        dcx  h
        dcx  h
        ret
    }
}
char *strcat(char *to, const char *from) {
    char *p = to;
    while (*p) p++;
    strcpy(p, from);
    return to;
}
char *strchr(const char *s, char c) {
    for (;; s++) {
        if (*s == c) return (char *)s;
        if (!*s) return NULL;
    }
}
char *strncpy(char *to, const char *from, size_t n) {
    char *p = to;
    for (; n && *from; n--) *p++ = *from++;
    for (; n; n--) *p++ = 0;
    return to;
}
int strncmp(const char *a, const char *b, size_t n) {
    for (; n; n--, a++, b++) {
        if (*a != *b) return *a - *b;
        if (!*a) break;
    }
    return 0;
}
char *strrchr(const char *s, char c) {
    const char *found = NULL;
    for (;; s++) {
        if (*s == c) found = s;
        if (!*s) return (char *)found;
    }
}
char *strstr(const char *s, const char *word) {
    size_t n = strlen(word);
    for (;; s++) {
        if (!strncmp(s, word, n)) return (char *)s;
        if (!*s) return NULL;
    }
}
void *memchr(const void *s, char c, size_t n) {
    const char *p = s;
    for (; n; n--, p++)
        if (*p == c) return (void *)p;
    return NULL;
}
`;var or=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var ar=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
// Arrow keys move, ESC gives up. The lamp lights the corridors around you and
// burns down; oil (+) refills it. Moths (M) fly to the light, ghosts (G) drift
// through walls. D on the title screen lets the computer play.
//
// The same source builds with a host compiler (test/host/rk86.h), so the test
// can compare the two: it has its own random numbers and fixed-width types.
#include <rk86.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#ifndef DEMO_DELAY
#define DEMO_DELAY 40 // ms per move when the computer plays
#endif

typedef uint8_t u8;
typedef uint16_t u16;
typedef int16_t i16;
typedef int8_t i8;

#define WALL '#'
#define FLOOR ' '
#define KEY 'K'
#define OIL '+'
#define EXIT 'E'
#define SEEN 0x80 // in a maze cell once the lamp has lit it
#define FAR 255
#define SENSE 10 // how far moths notice the lamp
#define MAX_MONSTERS 8
#define LEVELS 9
#define TOP 1 // the text row of the maze
#define BOX 5 // the redrawn square around the player reaches this far
#define TABLE 5
#define DEMO_TURNS 1500

struct Pos {
    u8 x, y;
};
enum Kind { MOTH, GHOST };
struct Monster {
    struct Pos at;
    enum Kind kind;
};
struct Entry {
    unsigned long score;
    u8 level;
    char name[4];
};
enum Outcome { LOST, CLEARED, QUIT };

const i8 dx[4] = { 1, 0, -1, 0 };
const i8 dy[4] = { 0, 1, 0, -1 };
const u8 arrows[4] = { KEY_RIGHT, KEY_DOWN, KEY_LEFT, KEY_UP };

u16 seed;
u8 w, h;     // the maze, both odd
u16 size;    // w * h
u8 *maze;    // the cells, with SEEN
u8 *dist;    // steps from the player, up to SENSE; FAR beyond
u8 *goal;    // steps to what the computer goes for
u16 *queue;  // for flood() into goal
u16 *near;   // the cells the last flood into dist reached
u16 near_count;
i16 offset[4];
struct Pos player;
struct Monster monsters[MAX_MONSTERS];
u8 monster_count;
u8 level, lives, keys_left, radius, demo, goal_stale;
u16 fuel, turns;
unsigned long score;
struct Entry table[TABLE];
u8 entries;

// xorshift: the same numbers on every compiler.
u8 roll(u8 n) {
    seed ^= seed << 7;
    seed ^= seed >> 9;
    seed ^= seed << 8;
    return seed % n;
}

u16 at(struct Pos p) { return p.y * w + p.x; }
struct Pos step(struct Pos p, u8 d) {
    p.x += dx[d];
    p.y += dy[d];
    return p;
}
u8 same(struct Pos a, struct Pos b) { return a.x == b.x && a.y == b.y; }
u8 inside(struct Pos p) { return p.x > 0 && p.x < w - 1 && p.y > 0 && p.y < h - 1; }
u8 apart(struct Pos a, struct Pos b) {
    return (a.x > b.x ? a.x - b.x : b.x - a.x) + (a.y > b.y ? a.y - b.y : b.y - a.y);
}
#define what(i) (maze[i] & ~SEEN)

struct Monster *monster_at(struct Pos p) {
    struct Monster *m = monsters;
    for (u8 n = monster_count; n; n--, m++)
        if (same(m->at, p)) return m;
    return NULL;
}

// ------------------------------------------------------------ the maze

// A depth-first maze: every cell reachable in exactly one way.
void carve(void) {
    struct Pos *stack = malloc(sizeof(struct Pos) * (w / 2) * (h / 2));
    u16 top = 0;
    struct Pos p = { 1, 1 };
    memset(maze, WALL, size);
    maze[at(p)] = FLOOR;
    stack[top++] = p;
    while (top) {
        u8 choices[4], n = 0, d;
        p = stack[top - 1];
        for (d = 0; d < 4; d++) {
            struct Pos q = step(step(p, d), d);
            if (inside(q) && maze[at(q)] == WALL) choices[n++] = d;
        }
        if (!n) {
            top--;
            continue;
        }
        d = choices[roll(n)];
        maze[at(step(p, d))] = FLOOR;
        p = step(step(p, d), d);
        maze[at(p)] = FLOOR;
        stack[top++] = p;
    }
    free(stack);
}

// Knocks out n walls between two corridors, so there are loops to escape by.
void open_walls(u8 n) {
    while (n) {
        struct Pos p = { 1 + roll(w - 2), 1 + roll(h - 2) };
        u16 i = at(p);
        if (maze[i] != WALL) continue;
        u8 across = maze[i - 1] == FLOOR && maze[i + 1] == FLOOR && maze[i - w] == WALL && maze[i + w] == WALL;
        u8 down = maze[i - w] == FLOOR && maze[i + w] == FLOOR && maze[i - 1] == WALL && maze[i + 1] == WALL;
        if (across || down) {
            maze[i] = FLOOR;
            n--;
        }
    }
}

// Steps from the cells in queue[0..sources) through open cells, up to limit,
// into d, which holds FAR everywhere. Returns how many cells it reached.
u16 flood(u8 *d, u16 *queue, u16 sources, u8 limit) {
    u16 head, tail = sources;
    for (head = 0; head < sources; head++) d[queue[head]] = 0;
    for (head = 0; head < tail; head++) {
        u16 i = queue[head];
        u8 next = d[i] + 1;
        if (next > limit) break;
        for (u8 k = 0; k < 4; k++) {
            u16 j = i + offset[k];
            if (d[j] == FAR && what(j) != WALL) {
                d[j] = next;
                queue[tail++] = j;
            }
        }
    }
    return tail;
}

// dist depends only on where the player is: monsters and items do not block.
struct Pos flooded;
void flood_from_player(void) {
    if (same(flooded, player)) return;
    flooded = player;
    for (u16 k = 0; k < near_count; k++) dist[near[k]] = FAR;
    near[0] = at(player);
    near_count = flood(dist, near, 1, SENSE);
}

// An empty cell at least away steps (as the crow walks) from the player.
struct Pos somewhere(u8 away) {
    for (;;) {
        struct Pos p = { 1 + roll(w - 2), 1 + roll(h - 2) };
        if (maze[at(p)] == FLOOR && apart(p, player) >= away && !monster_at(p)) return p;
    }
}

void place(u8 what, u8 count, u8 away) {
    while (count--) maze[at(somewhere(away))] = what;
}

// ------------------------------------------------------------ the screen

u8 *cell(u8 x, u8 y) { return &SCREEN[TEXT_TOP + TOP + y][TEXT_LEFT + x]; }

// Walls are never lit themselves: flood() leaves them FAR.
#define lit(i) (dist[i] <= radius)

// The cell i at column x, or one beside it, is lit.
u8 lit_row(u16 i, u8 x) { return lit(i) || (x > 0 && lit(i - 1)) || (x < w - 1 && lit(i + 1)); }

// A wall shows when a lit cell is next to it, corners included.
u8 lit_wall(u16 i, u8 x, u8 y) { return (y > 0 && lit_row(i - w, x)) || lit_row(i, x) || (y < h - 1 && lit_row(i + w, x)); }

void draw(void) {
    u8 x0 = player.x > BOX ? player.x - BOX : 0, x1 = player.x + BOX < w - 1 ? player.x + BOX : w - 1;
    u8 y0 = player.y > BOX ? player.y - BOX : 0, y1 = player.y + BOX < h - 1 ? player.y + BOX : h - 1;
    for (u8 y = y0; y <= y1; y++) {
        u8 *to = cell(x0, y);
        u16 i = y * w + x0;
        for (u8 x = x0; x <= x1; x++, i++) {
            u8 c = what(i), light = c == WALL ? lit_wall(i, x, y) : lit(i), shown;
            if (light) maze[i] |= SEEN;
            if (!(maze[i] & SEEN)) shown = ' ';
            else if (light && c == FLOOR) shown = '.';
            else shown = c;
            *to++ = shown;
        }
    }
    struct Monster *m = monsters;
    for (u8 n = monster_count; n; n--, m++)
        if (lit(at(m->at))) *cell(m->at.x, m->at.y) = m->kind == MOTH ? 'M' : 'G';
    *cell(player.x, player.y) = '@';
}

void status(void) {
    gotoxy(0, 0);
    printf("LEVEL %u  SCORE %lu  KEYS %u  LAMP %u  LIVES %u    ", level, score, keys_left, fuel, lives);
}

void say(const char *text) {
    gotoxy(0, TOP + h + 1);
    printf("%-40s", text);
}

// ------------------------------------------------------------ the monsters

void wander(struct Monster *m, u8 through_walls) {
    struct Pos q = step(m->at, roll(4));
    if (inside(q) && (through_walls || what(at(q)) != WALL) && !monster_at(q)) m->at = q;
}

// Down the steps toward the lamp, when it is near enough to see; they rest
// every third turn, so a player who keeps moving gets away.
void moth(struct Monster *m) {
    if (turns % 3 == 0) return;
    u8 best = dist[at(m->at)], choice = 4;
    if (best == FAR) {
        wander(m, 0);
        return;
    }
    for (u8 d = 0; d < 4; d++) {
        struct Pos q = step(m->at, d);
        u8 there = dist[at(q)];
        if (there < best && !monster_at(q)) {
            best = there;
            choice = d;
        }
    }
    if (choice < 4) m->at = step(m->at, choice);
}

// Every other turn, mostly straight at the player.
void ghost(struct Monster *m) {
    if (turns & 1) return;
    if (!roll(3)) {
        wander(m, 1);
        return;
    }
    struct Pos q = m->at;
    u8 across = q.x > player.x ? q.x - player.x : player.x - q.x;
    u8 down = q.y > player.y ? q.y - player.y : player.y - q.y;
    if (across >= down) q.x += q.x > player.x ? -1 : 1;
    else q.y += q.y > player.y ? -1 : 1;
    if (inside(q) && !monster_at(q)) m->at = q;
}

void (*const behave[])(struct Monster *) = { moth, ghost };

void hurt(struct Monster *m) {
    lives--;
    tone(200, 60);
    say(m->kind == MOTH ? "A MOTH PUT OUT YOUR LAMP!" : "A GHOST WENT THROUGH YOU!");
    m->at = somewhere(SENSE);
}

// ------------------------------------------------------------ the levels

void new_level(void) {
    w = 21 + 8 * (level - 1);
    if (w > 63) w = 63;
    h = 13 + 2 * (level - 1);
    if (h > 21) h = 21;
    size = w * h;
    maze = malloc(size);
    dist = malloc(size);
    goal = malloc(size);
    queue = malloc(size * sizeof(u16));
    near = malloc(size * sizeof(u16));
    offset[0] = 1;
    offset[1] = w;
    offset[2] = -1;
    offset[3] = -w;
    carve();
    open_walls(size / 40);
    player.x = player.y = 1;
    flooded.x = 0; // not yet
    monster_count = 0;

    // The exit is as far as it can be.
    queue[0] = at(player);
    memset(dist, FAR, size);
    flood(dist, queue, 1, 250);
    u16 far = queue[0];
    for (u16 i = 0; i < size; i++)
        if (dist[i] != FAR && dist[i] > dist[far]) far = i;
    maze[far] = EXIT;
    memset(dist, FAR, size);
    near_count = 0;

    keys_left = 2 + level / 2;
    place(KEY, keys_left, 8);
    place(OIL, level + 1, 4);
    monster_count = level + 1 < MAX_MONSTERS ? level + 1 : MAX_MONSTERS;
    for (u8 k = 0; k < monster_count; k++) {
        struct Monster m = { somewhere(SENSE), k % 3 == 2 ? GHOST : MOTH };
        monsters[k] = m;
    }
    goal_stale = 1;

    clrscr();
    for (u8 y = 0; y < h; y++) memset(cell(0, y), ' ', w);
}

void end_level(void) {
    free(near);
    free(queue);
    free(goal);
    free(dist);
    free(maze);
}

// How many monsters could step onto p.
u8 danger(struct Pos p) {
    u8 n = 0;
    struct Monster *m = monsters;
    for (u8 k = monster_count; k; k--, m++) n += apart(m->at, p) <= 1;
    return n;
}

// The computer's move: down the steps to the nearest key, oil when the lamp
// is low, or the exit once the keys are found.
u8 think(void) {
    if (goal_stale) {
        u16 n = 0;
        for (u16 i = 0; i < size; i++) {
            u8 c = what(i);
            if (c == KEY || (c == OIL && fuel < 120) || (c == EXIT && !keys_left)) queue[n++] = i;
        }
        memset(goal, FAR, size);
        flood(goal, queue, n, 250);
        goal_stale = 0;
    }
    u16 best = 0xFFFF;
    u8 choice = roll(4); // if all else fails
    for (u8 d = 0; d < 4; d++) {
        struct Pos q = step(player, d);
        u8 steps = goal[at(q)];
        if (steps == FAR || monster_at(q)) continue;
        u16 cost = steps + 8 * danger(q);
        if (cost < best) {
            best = cost;
            choice = d;
        }
    }
    return arrows[choice];
}

enum Outcome play_level(void) {
    for (;;) {
        radius = fuel > 200 ? 4 : fuel > 100 ? 3 : fuel ? 2 : 1;
        flood_from_player();
        draw();
        status();
        if (!lives) return LOST;
        u8 key, d;
        if (demo) {
            if (turns >= DEMO_TURNS) return LOST;
            delay(DEMO_DELAY);
            key = think();
        } else key = rk_getc();
        switch (key) {
        case KEY_RIGHT: d = 0; break;
        case KEY_DOWN: d = 1; break;
        case KEY_LEFT: d = 2; break;
        case KEY_UP: d = 3; break;
        case KEY_ESC: return QUIT;
        default: continue;
        }
        struct Pos q = step(player, d);
        u16 i = at(q);
        u8 c = what(i);
        if (c == WALL) continue;
        struct Monster *m = monster_at(q);
        if (m) hurt(m);
        else {
            player = q;
            switch (c) {
            case KEY:
                maze[i] = FLOOR | SEEN;
                keys_left--;
                score += 100 * level;
                goal_stale = 1;
                tone(20, 80);
                say(keys_left ? "A KEY!" : "THE LAST KEY! NOW FIND THE EXIT.");
                break;
            case OIL:
                maze[i] = FLOOR | SEEN;
                fuel = fuel + 150 > 400 ? 400 : fuel + 150;
                goal_stale = 1;
                tone(40, 40);
                say("OIL FOR THE LAMP.");
                break;
            case EXIT:
                if (!keys_left) {
                    score += fuel + 500ul * level;
                    tone(15, 200);
                    return CLEARED;
                }
                say("THE DOOR IS LOCKED.");
                break;
            }
        }
        if (fuel) fuel--;
        if (fuel == 119) goal_stale = 1;
        turns++;

        flood_from_player();
        struct Monster *each = monsters;
        for (u8 n = monster_count; n; n--, each++) {
            behave[each->kind](each);
            if (same(each->at, player)) hurt(each);
        }
    }
}

// ------------------------------------------------------------ the game

int by_score(const void *a, const void *b) {
    const struct Entry *x = a, *y = b;
    if (x->score != y->score) return x->score < y->score ? 1 : -1;
    if (x->level != y->level) return y->level - x->level;
    return strcmp(x->name, y->name);
}

void record(struct Entry e) {
    if (entries < TABLE) table[entries++] = e;
    else if (by_score(&e, &table[TABLE - 1]) < 0) table[TABLE - 1] = e;
    else return;
    qsort(table, entries, sizeof(struct Entry), by_score);
}

struct Entry ask_name(void) {
    struct Entry e = { score, level, "CPU" };
    if (demo) return e;
    say("YOUR NAME (3 LETTERS): ");
    for (u8 n = 0; n < 3;) {
        char c = rk_getc();
        if (c >= 'A' && c <= 'Z') {
            rk_putc(c);
            e.name[n++] = c;
        }
    }
    return e;
}

// A fingerprint of what is on the screen, for comparing with the host.
u16 screen_sum(void) {
    u16 sum = 0;
    for (u8 y = 0; y < h; y++) {
        u8 *p = cell(0, y);
        for (u8 x = 0; x < w; x++) sum = (u16)(sum * 31 + *p++);
    }
    return sum;
}

void game(void) {
    enum Outcome outcome = CLEARED;
    level = 0;
    lives = 3;
    fuel = 300;
    score = 0;
    turns = 0;
    while (outcome == CLEARED && level < LEVELS) {
        level++;
        new_level();
        outcome = play_level();
        printf("\\n");
        say(outcome == CLEARED ? "THROUGH THE DOOR!" : outcome == QUIT ? "YOU GAVE UP." : "THE DARK HAS WON.");
        gotoxy(0, TOP + h + 2);
        printf("SCREEN %04X TURN %u\\n", screen_sum(), turns);
        end_level();
        if (outcome == CLEARED) delay(1000);
    }
    if (outcome == CLEARED) printf("YOU ESCAPED THE MAZE!\\n");
    record(ask_name());
}

void scores(void) {
    clrscr();
    printf("\\n     LANTERN: THE BRIGHTEST\\n\\n");
    for (u8 i = 0; i < entries; i++) printf("  %u. %s %7lu  LEVEL %u\\n", i + 1, table[i].name, table[i].score, table[i].level);
}

void main() {
    for (;;) {
        clrscr();
        printf("\\n\\n     L A N T E R N\\n\\n"
               "  FIND THE KEYS (K) IN THE DARK MAZE, THEN THE EXIT (E).\\n"
               "  OIL (+) KEEPS THE LAMP BURNING. MOTHS (M) FLY TO THE\\n"
               "  LIGHT, GHOSTS (G) GO THROUGH WALLS. ARROWS MOVE.\\n\\n"
               "  ANY KEY TO PLAY, D FOR A DEMO, ESC TO LEAVE.\\n");
        seed = 1;
        while (!rk_kbhit()) seed++;
        u8 key = rk_getc();
        if (key == KEY_ESC) return;
        demo = key == 'D';
        if (demo || !seed) seed = 1986;
        game();
        scores();
        printf("\\n  AGAIN? (Y/N) ");
        if (rk_getc() != 'Y') return;
    }
}
`;var cr=`// Register variables, inline assembler and functions with a register interface.
#include <stdio.h>

// Quotient in HL, remainder in DE: two results, no memory.
void divide(unsigned value, char by) __naked {
    asm {
        ; HL = value, A = by
        mov  c, a
        lxi  d, 0       ; D stays 0, E is the remainder
        mvi  b, 16
    next:
        dad  h
        mov  a, e
        ral
        mov  e, a
        sub  c
        jc   small
        mov  e, a
        inx  h
    small:
        dcr  b
        jnz  next
        ret
    }
}

// Swaps the halves of a word.
unsigned swab(unsigned x) __naked {
    asm {
        mov  a, h
        mov  h, l
        mov  l, a
        ret
    }
}

void main() {
    unsigned q, r;
    divide(50000, 77);
    q = HL;             // straight after the call: what it left in HL
    r = DE;
    printf("\\n50000 = 77 * %u + %u\\n", q, r);
    printf("SWAB %04X\\n", swab(0x1234));

    C = '*';            // load C for the next call
    asm { call 0F809h }
    printf("\\n");
}
`;var lr=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
#include <stdio.h>
#include <string.h>

#define SIZE 8190
char flags[SIZE + 1];

int sieve(void) {
    int count = 0;
    memset(flags, 1, sizeof flags);
    for (int i = 0; i <= SIZE; i++)
        if (flags[i]) {
            int prime = i + i + 3;
            for (int k = i + prime; k <= SIZE; k += prime) flags[k] = 0;
            count++;
        }
    return count;
}

void main() {
    printf("\\n%d PRIMES\\n", sieve());
}
`;var fr=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
#include <rk86.h>
#include <stdio.h>
#include <stdlib.h>

#define W 64
#define H 24
#define CELL(x, y) (&SCREEN[TEXT_TOP][TEXT_LEFT] + (y) * SCREEN_WIDTH + (x))

// The body is a ring of screen addresses; 256 entries make the index wrap by itself.
char *body[256];
char head, tail, alive;
unsigned score;

void frame(void) {
    char *top = CELL(0, 0), *bottom = CELL(0, H - 1);
    for (char x = 0; x < W; x++) *top++ = *bottom++ = '#';
    char *side = CELL(0, 0);
    for (char y = 0; y < H; y++) {
        side[0] = side[W - 1] = '#';
        side += SCREEN_WIDTH;
    }
}

void drop_food(void) {
    char *p;
    do p = CELL(random(W), random(H));
    while (*p != ' ' && *p != 0);
    *p = '*';
}

void main() {
    int step = 1;
    char *p = CELL(W / 2, H / 2);

    clrscr();
    frame();
    body[0] = p;
    *p = 'O';
    gotoxy(20, 0);
    rk_puts(" PRESS A KEY TO START ");
    unsigned seed = 1;
    while (rk_inkey() == KEY_NONE) seed++;
    srand(seed);
    frame();
    drop_food();
    alive = 1;
    while (alive) {
        // Watch the keyboard for the whole step, or short taps get lost.
        char key = KEY_NONE;
        for (char i = 0; i < 8; i++) {
            char k = rk_inkey();
            if (k != KEY_NONE) key = k;
            delay(10);
        }
        switch (key) {
        case KEY_LEFT: if (step != 1) step = -1; break;
        case KEY_RIGHT: if (step != -1) step = 1; break;
        case KEY_UP: if (step != SCREEN_WIDTH) step = -SCREEN_WIDTH; break;
        case KEY_DOWN: if (step != -SCREEN_WIDTH) step = SCREEN_WIDTH; break;
        case KEY_ESC: return;
        }
        p += step;
        char seen = *p;
        *p = 'O';
        body[++head] = p;
        if (seen == '*') {
            score++;
            tone(30, 20);
            drop_food();
        } else {
            *body[tail++] = ' ';
            if (seen != ' ' && seen != 0) alive = 0;
        }
    }
    tone(200, 100);
    gotoxy(24, 11);
    printf(" SCORE %u ", score);
    gotoxy(0, 23);
}
`;var Ui={"rk86.h":Vn,"stdarg.h":Qn,"stdbool.h":tr,"stddef.h":er,"stdint.h":sr,"stdio.h":nr,"stdlib.h":rr,"string.h":ir},rs={hello:or,snake:fr,lantern:ar,sieve:lr,registers:cr},Bi={read(t){let e=Ui[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function qi(t){let e=performance.now();try{return{output:Gn(t,"source.c",{reader:Bi}),error:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof Et?s.toString():s.message,ms:performance.now()-e}}}var Wi=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),is=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function Ki(t,e){let s=[];for(let n=0;n<t.length;n+=16){let r=[...t.slice(n,n+16)],i=r.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${is(e+n)}  ${r.map(Wi).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var ur="rk86cc-playground-source",dr="rk86cc-playground-theme";function Yi(){try{return localStorage.getItem(dr)==="light"?"light":"dark"}catch{return"dark"}}function Xi(t){try{localStorage.setItem(dr,t)}catch{}}var hr=(t)=>document.body.classList.toggle("theme-light",t==="light");function Gi(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function Zi(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var Ji=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",mr="rk86cc-handoff:",Vi=36e5;function Qi(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(mr))continue;try{let{ts:n}=JSON.parse(localStorage.getItem(s)??"{}");if(!n||t-n>Vi)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var to=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function pr(){let t=(F)=>document.getElementById(F),e=t("source"),s=t("source-colors").firstElementChild,n=t("asm"),r=t("error"),i=t("status"),o=t("bytes"),a=t("run"),c=t("download"),l=t("download-format"),u=t("example"),f=t("reset"),p=t("theme"),h=t("confirm-modal"),d=t("confirm-message"),g=t("confirm-ok"),b=t("confirm-cancel"),S=null,_=(F)=>(d.textContent=F,h.hidden=!1,g.focus(),new Promise((z)=>S=z)),y=(F)=>{h.hidden=!0;let z=S;S=null,z?.(F)};g.addEventListener("click",()=>y(!0)),b.addEventListener("click",()=>y(!1)),h.addEventListener("click",(F)=>F.target===h&&y(!1)),window.addEventListener("keydown",(F)=>{if(h.hidden)return;if(F.key==="Escape")y(!1);if(F.key==="Enter")y(!0)});let C=()=>{s.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`},R=()=>{s.innerHTML=Zn(e.value)+`
`,C()};e.addEventListener("scroll",C),hr(Yi()),p.addEventListener("click",()=>{let F=document.body.classList.contains("theme-light")?"dark":"light";hr(F),Xi(F)});let x=async(F,z)=>{if(e.value!==F&&!await _(`Replace the editor contents with ${z}? Your current edits will be lost.`))return;e.value=F,R(),N(),e.focus()};f.addEventListener("click",()=>void x(rs.hello,"the hello example"));for(let F of Object.keys(rs)){let z=document.createElement("option");z.value=F,z.textContent=`${F}.c`,u.append(z)}u.addEventListener("change",async()=>{let F=u.value;if(u.value="",F)await x(rs[F],`examples/${F}.c`)});let A=null,D=(F,z,M="application/octet-stream")=>{let G=URL.createObjectURL(new Blob([z],{type:M})),Y=document.createElement("a");Y.href=G,Y.download=F,document.body.appendChild(Y),Y.click(),Y.remove(),setTimeout(()=>URL.revokeObjectURL(G),1e3)};c.addEventListener("click",()=>{let F=l.value,z="rk86cc-playground";if(F==="c")return D("rk86cc-playground.c",e.value,"text/plain");let M=A?.output;if(!M)return;if(F==="asm")return D("rk86cc-playground.asm",M.asm,"text/plain");if(F==="lst")return D("rk86cc-playground.lst",M.listing(),"text/plain");if(F==="bin"||F==="rk"||F==="rkr"||F==="pki"||F==="gam")D(`rk86cc-playground.${F}`,M.file(F))}),e.value=localStorage.getItem(ur)??rs.hello,a.addEventListener("click",()=>{let F=A?.output;if(!F)return;let z=`data:;name=rk86cc-playground.rk;base64,${Zi(F.file("rk"))}`,M=new URL(Ji,location.href);if(M.origin===location.origin){Qi();let G=to();try{localStorage.setItem(mr+G,JSON.stringify({ts:Date.now(),url:z}))}catch(Y){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${Y.message}`);return}M.searchParams.set("handoff",G)}else M.searchParams.set("run",z);window.open(M.toString(),"_blank","noopener")});let N=()=>{let F=qi(e.value);A=F;let{output:z,error:M}=F;if(z)n.innerHTML=Jn(z.asm);else n.textContent="(no output)";let G=z?.warnings??[];r.textContent=M??G.join(`
`),r.hidden=!M&&G.length===0,r.classList.toggle("warning",!M);let Y=[`${F.ms.toFixed(1)} ms`];if(z)Y.push(`${z.code.length} bytes, ${is(z.start)}h–${is(z.start+z.code.length-1)}h, variables up to ${is(z.end-1)}h`);if(G.length)Y.push(`${G.length} warning${G.length===1?"":"s"}`);i.textContent=Y.join(" · "),o.textContent=z?Ki(z.code,z.start):"",o.hidden=!z,a.disabled=!z,localStorage.setItem(ur,e.value)},xt=Gi(N,()=>Math.max(150,A?.ms??0));e.addEventListener("input",()=>{R(),xt()}),R(),N()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",pr);else pr();
