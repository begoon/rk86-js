var{readFileSync:Wi,writeFileSync:Ki,mkdirSync:Yi}=(()=>({}));function qt(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function Ts(t,e){var s="",n=0,r=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(r===a-1||i===1);else if(r!==a-1&&i===2){if(s.length<2||n!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var c=s.lastIndexOf("/");if(c!==s.length-1){if(c===-1)s="",n=0;else s=s.slice(0,c),n=s.length-1-s.lastIndexOf("/");r=a,i=0;continue}}else if(s.length===2||s.length===1){s="",n=0,r=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";n=2}}else{if(s.length>0)s+="/"+t.slice(r+1,a);else s=t.slice(r+1,a);n=a-r-1}r=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function fr(t,e){var s=e.dir||e.root,n=e.base||(e.name||"")+(e.ext||"");if(!s)return n;if(s===e.root)return s+n;return s+t+n}function $e(){var t="",e=!1,s;for(var n=arguments.length-1;n>=-1&&!e;n--){var r;if(n>=0)r=arguments[n];else{if(s===void 0)s=process.cwd();r=s}if(qt(r),r.length===0)continue;t=r+"/"+t,e=r.charCodeAt(0)===47}if(t=Ts(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function Ls(t){if(qt(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=Ts(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function Cs(t){return qt(t),t.length>0&&t.charCodeAt(0)===47}function zs(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(qt(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return Ls(t)}function ur(t,e){if(qt(t),qt(e),t===e)return"";if(t=$e(t),e=$e(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var n=t.length,r=n-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,c=r<a?r:a,l=-1,u=0;for(;u<=c;++u){if(u===c){if(a>c){if(e.charCodeAt(i+u)===47)return e.slice(i+u+1);else if(u===0)return e.slice(i+u)}else if(r>c){if(t.charCodeAt(s+u)===47)l=u;else if(u===0)l=0}break}var f=t.charCodeAt(s+u),p=e.charCodeAt(i+u);if(f!==p)break;else if(f===47)l=u}var h="";for(u=s+l+1;u<=n;++u)if(u===n||t.charCodeAt(u)===47)if(h.length===0)h+="..";else h+="/..";if(h.length>0)return h+e.slice(i+l);else{if(i+=l,e.charCodeAt(i)===47)++i;return e.slice(i)}}function hr(t){return t}function As(t){if(qt(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,n=-1,r=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!r){n=i;break}}else r=!1;if(n===-1)return s?"/":".";if(s&&n===1)return"//";return t.slice(0,n)}function $s(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');qt(t);var s=0,n=-1,r=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var c=t.charCodeAt(i);if(c===47){if(!r){s=i+1;break}}else{if(a===-1)r=!1,a=i+1;if(o>=0)if(c===e.charCodeAt(o)){if(--o===-1)n=i}else o=-1,n=a}}if(s===n)n=a;else if(n===-1)n=t.length;return t.slice(s,n)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!r){s=i+1;break}}else if(n===-1)r=!1,n=i+1;if(n===-1)return"";return t.slice(s,n)}}function pr(t){qt(t);var e=-1,s=0,n=-1,r=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!r){s=o+1;break}continue}if(n===-1)r=!1,n=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||n===-1||i===0||i===1&&e===n-1&&e===s+1)return"";return t.slice(e,n)}function dr(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return fr("/",t)}function mr(t){qt(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),n=s===47,r;if(n)e.root="/",r=1;else r=0;var i=-1,o=0,a=-1,c=!0,l=t.length-1,u=0;for(;l>=r;--l){if(s=t.charCodeAt(l),s===47){if(!c){o=l+1;break}continue}if(a===-1)c=!1,a=l+1;if(s===46){if(i===-1)i=l;else if(u!==1)u=1}else if(i!==-1)u=-1}if(i===-1||a===-1||u===0||u===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&n)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&n)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(n)e.dir="/";return e}var gr="/",kr=":",Ui=((t)=>(t.posix=t,t))({resolve:$e,normalize:Ls,isAbsolute:Cs,join:zs,relative:ur,_makeLong:hr,dirname:As,basename:$s,extname:pr,format:dr,parse:mr,sep:gr,delimiter:kr,win32:null,posix:null});class Q extends Error{line;column;source;file;constructor(t,e,s,n=1,r){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=n,this.file=r}}function ct(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var br={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},Fe={B:0,D:1,H:2,SP:3},Fs={B:0,D:1,H:2,PSW:3},Ie={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},Me={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},Re={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},De={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},es=new Set([...Object.keys(Ie),...Object.keys(Me),...Object.keys(Re),...Object.keys(De),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),xr={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},_r=new Set(["PSW","B","D","H"]);function vr(t,e,s){let n=[];for(let r=t.length-1;r>=0;r--)n.push({text:`	POP ${t[r]}`,orig:e,file:s});return n.push({text:"\tRET",orig:e,file:s}),n}function Hs(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return js(t,e?.file,s)}function js(t,e,s){let n=t.split(`
`),r=[],i=[],o=null;for(let a=0;a<n.length;a++){let c=n[a],l=a+1,u=ss(c).trim(),f=u.match(/^\.?include\s+(.+)$/i);if(f){let d=f[1].trim(),b=d.match(/^"([^"]*)"$/),g=d.match(/^'([^']*)'$/),T=b?.[1]??g?.[1];if(T===void 0)throw new Q('include requires a quoted filename, e.g. include "foo.inc"',l,c,ct(c),e);if(!s.readInclude)throw new Q("include is not supported in this environment",l,c,ct(c),e);let x;try{x=s.readInclude(T,e)}catch(C){throw new Q(`cannot read include "${T}": ${C.message}`,l,c,ct(c),e)}if(s.includeStack.includes(x.resolvedFile)){let C=[...s.includeStack,x.resolvedFile].join(" -> ");throw new Q(`circular include: ${C}`,l,c,ct(c),e)}s.includeStack.push(x.resolvedFile);let y=js(x.source,x.resolvedFile,s);s.includeStack.pop(),r.push(...y);continue}let p=u.match(/^\.?if\s+(\S+)\s*$/i);if(p){let d=p[1].toUpperCase(),b=xr[d];if(!b)throw new Q(`unknown .if condition: ${p[1]}`,l,c,ct(c),e);let g=s.counter.n++;i.push({id:g,sawElse:!1,line:l,source:c}),r.push({text:`	${b} @_if_${g}_else`,orig:l,file:e});continue}if(/^\.?else\s*$/i.test(u)){let d=i[i.length-1];if(!d)throw new Q(".else without .if",l,c,ct(c),e);if(d.sawElse)throw new Q("duplicate .else",l,c,ct(c),e);d.sawElse=!0,r.push({text:`	JMP @_if_${d.id}_exit`,orig:l,file:e}),r.push({text:`@_if_${d.id}_else:`,orig:l,file:e});continue}if(/^\.?endif\s*$/i.test(u)){let d=i.pop();if(!d)throw new Q(".endif without .if",l,c,ct(c),e);let b=d.sawElse?"exit":"else";r.push({text:`@_if_${d.id}_${b}:`,orig:l,file:e});continue}let h=u.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(h&&!es.has(h[1].toUpperCase())){if(o)throw new Q("nested .proc not allowed",l,c,ct(c),e);let d=h[1],b=h[2].trim(),g=[];if(b)for(let x of b.split(/[,\s]+/)){if(!x)continue;let y=x.toUpperCase();if(!_r.has(y))throw new Q(`invalid .proc register: ${x} (expected PSW, B, D, or H)`,l,c,ct(c),e);g.push(y)}let T=s.procCounter.n++;o={regs:g,line:l,source:c,exitLabel:`__proc_${T}_exit`,returnUsed:!1},r.push({text:`${d}:`,orig:l,file:e});for(let x of g)r.push({text:`	PUSH ${x}`,orig:l,file:e});continue}if(/^\.proc(\s|$)/i.test(u)||/^proc\s+\S/i.test(u))throw new Q(".proc requires a label",l,c,ct(c),e);if(/^\.?endp\s*$/i.test(u)){if(!o)throw new Q(".endp without .proc",l,c,ct(c),e);if(o.returnUsed)r.push({text:`${o.exitLabel}:`,orig:l,file:e});r.push(...vr(o.regs,l,e)),o=null;continue}if(/^\.?return\s*$/i.test(u)){if(!o)throw new Q(".return outside .proc",l,c,ct(c),e);if(o.regs.length===0)r.push({text:"\tRET",orig:l,file:e});else o.returnUsed=!0,r.push({text:`	JMP ${o.exitLabel}`,orig:l,file:e});continue}r.push({text:c,orig:l,file:e})}if(i.length){let a=i[i.length-1];throw new Q(".if without .endif",a.line,a.source,ct(a.source),e)}if(o)throw new Q(".proc without .endp",o.line,o.source,ct(o.source),e);return r}var Os=10;function Ne(t){let e=ss(t),s=[],n=0,r=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(r){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)r=!1;continue}if(a==='"'||a==="'"){r=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let c=o+3;while(c<e.length&&e[c]===" ")c++;let l=c;if(e[c]===".")c++;let u=c;while(u<e.length&&/\w/.test(e[u]))u++;if(u===c)continue;let f=e.slice(l,u).toUpperCase();if(f.startsWith("."))f=f.slice(1);if(!es.has(f))continue;s.push(e.slice(n,o)),n=o+2,o+=2}if(s.push(e.slice(n)),s.length>Os)throw Error(`too many statements on one line (max ${Os})`);return s}function Ps(t){if(t in Ie)return 1;if(t in Me)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in Re)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in De)return 3;throw Error(`unknown mnemonic: ${t}`)}var He={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Us(t){let e=t.slice(1,-1),s=[];for(let n=0;n<e.length;n++){let r=e[n];if(r==="\\"){if(n+1>=e.length)throw Error("dangling '\\' in string");let i=e[n+1];if(!(i in He))throw Error(`unknown escape sequence '\\${i}'`);s.push(He[i]),n++}else s.push(r.charCodeAt(0))}return s}function ss(t){let e=!1,s="";for(let n=0;n<t.length;n++){let r=t[n];if(e){if(r==="\\"&&n+1<t.length){n++;continue}if(r===s)e=!1}else if(r==='"'||r==="'")e=!0,s=r;else if(r===";")return t.slice(0,n)}return t}function yr(t){let e=[],s="",n=!1,r="";for(let i=0;i<t.length;i++){let o=t[i];if(n){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===r)n=!1}else if(o==='"'||o==="'")n=!0,r=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var wr=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function Bs(t){if(t.startsWith(".")&&wr.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Is=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function Ms(t){return es.has(Bs(t).toUpperCase())}function je(t){let e=ss(t).trim();if(!e)return{operands:[]};let s,n=e.indexOf(":");if(n>0&&Is.test(e.slice(0,n).trim()))s=e.slice(0,n).trim(),e=e.slice(n+1).trim();if(!e)return{label:s,operands:[]};let r=e.search(/\s/),i=r<0?e:e.slice(0,r),o=r<0?"":e.slice(r).trim();if(!s&&o&&Is.test(i)&&!Ms(i)){let c=o.match(/^\S+/)?.[0]??"";if(Ms(c))s=i,r=o.search(/\s/),i=r<0?o:o.slice(0,r),o=r<0?"":o.slice(r).trim()}let a=Bs(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?yr(o):[]}}function Er(t){let e=[],s=0;while(s<t.length){let n=t[s];if(/\s/.test(n)){s++;continue}if(n==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let r=t[s+2];if(!(r in He))throw Error(`unknown escape sequence '\\${r}'`);e.push({kind:"num",val:He[r]}),s+=4;continue}if(n==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(n==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(n==="@"){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="."){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(/[0-9]/.test(n)){let r=s;while(r<t.length&&/[0-9A-Za-z_]/.test(t[r]))r++;let i=t.slice(s,r);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=r;continue}if(/[A-Za-z_]/.test(n)){let r=s;while(r<t.length&&/\w/.test(t[r]))r++;e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(n===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(n)){e.push({kind:"op",val:n}),s++;continue}throw Error(`unexpected character in expression: '${n}'`)}return e}function pt(t,e,s=0,n=""){let r=Er(t),i=0;function o(){return r[i]}function a(){return r[i++]}function c(x){let y=o();return y!==void 0&&y.kind==="op"&&y.val===x}function l(){let x=o();if(!x)throw Error("unexpected end of expression");if(x.kind==="num")return a(),x.val;if(x.kind==="id"){a();let y=x.val;if(y==="$")return s;let C=y.toUpperCase();if(C==="LOW"||C==="HIGH"){if(!c("("))throw Error(`${C} requires parentheses`);a();let E=g();if(!c(")"))throw Error("expected ')'");return a(),C==="LOW"?E&255:E>>8&255}let M=y;if(M.startsWith("@")||M.startsWith(".")){if(!n)throw Error(`local label without scope: ${y}`);M=n+M}let _=M.toUpperCase();if(e.has(_))return e.get(_);throw Error(`unknown symbol: ${y}`)}if(x.kind==="op"&&x.val==="("){a();let y=g();if(!c(")"))throw Error("expected ')'");return a(),y}throw Error(`unexpected token: ${x.val}`)}function u(){if(c("-"))return a(),-u()&65535;if(c("+"))return a(),u();if(c("~"))return a(),~u()&65535;return l()}function f(){let x=u();while(c("*")||c("/")||c("%")){let y=a().val,C=u();if(y==="*")x=x*C&65535;else if(y==="/")x=Math.trunc(x/C)&65535;else x=x%C&65535}return x}function p(){let x=f();while(c("+")||c("-")){let y=a().val,C=f();x=y==="+"?x+C&65535:x-C&65535}return x}function h(){let x=p();while(c("<<")||c(">>")){let y=a().val,C=p();x=y==="<<"?x<<C&65535:x>>>C&65535}return x}function d(){let x=h();while(c("&"))a(),x=x&h();return x}function b(){let x=d();while(c("^"))a(),x=(x^d())&65535;return x}function g(){let x=b();while(c("|"))a(),x=(x|b())&65535;return x}let T=g();if(i<r.length)throw Error(`unexpected token: ${r[i].val}`);return T}function gt(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function fe(t,e){let s=br[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function Jt(t,e,s){let n=Object.keys(s).join(" "),r=s[e.toUpperCase()];if(r===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${n})`);return r}function Oe(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function Rs(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var Ds={B:0,D:1};function qs(t,e,s,n=0,r=""){if(t in Ie)return gt(t,e,0),[Ie[t]];if(t in Me)return gt(t,e,1),[Me[t]|fe(t,e[0])];if(t in Re)return gt(t,e,1),[Re[t],Oe(t,pt(e[0],s,n,r))];if(t in De){gt(t,e,1);let[i,o]=Rs(t,pt(e[0],s,n,r));return[De[t],i,o]}if(t==="MOV"){gt(t,e,2);let i=fe(t,e[0]),o=fe(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return gt(t,e,2),[6|fe(t,e[0])<<3,Oe(t,pt(e[1],s,n,r))];if(t==="INR")return gt(t,e,1),[4|fe(t,e[0])<<3];if(t==="DCR")return gt(t,e,1),[5|fe(t,e[0])<<3];if(t==="LXI"){gt(t,e,2);let[i,o]=Rs(t,pt(e[1],s,n,r));return[1|Jt(t,e[0],Fe)<<4,i,o]}if(t==="DAD")return gt(t,e,1),[9|Jt(t,e[0],Fe)<<4];if(t==="INX")return gt(t,e,1),[3|Jt(t,e[0],Fe)<<4];if(t==="DCX")return gt(t,e,1),[11|Jt(t,e[0],Fe)<<4];if(t==="PUSH")return gt(t,e,1),[197|Jt(t,e[0],Fs)<<4];if(t==="POP")return gt(t,e,1),[193|Jt(t,e[0],Fs)<<4];if(t==="LDAX")return gt(t,e,1),[10|Jt(t,e[0],Ds)<<4];if(t==="STAX")return gt(t,e,1),[2|Jt(t,e[0],Ds)<<4];if(t==="IN")return gt(t,e,1),[219,Oe(t,pt(e[0],s,n,r))];if(t==="OUT")return gt(t,e,1),[211,Oe(t,pt(e[0],s,n,r))];if(t==="RST"){gt(t,e,1);let i=pt(e[0],s,n,r);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function Ws(t,e,s=0,n=""){let r=[];for(let i of t){let o=s+r.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Us(i))r.push(a);else r.push(pt(i,e,o,n)&255)}return r}function Ks(t,e,s=0,n=""){let r=[];for(let i of t){let o=pt(i,e,s+r.length,n)&65535;r.push(o&255,o>>8&255)}return r}function Ys(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Sr(t,e,s=0,n=""){let{count:r,fill:i}=Ys(t),o=pt(r,e,s,n),a=pt(i,e,s,n)&255;return Array(o).fill(a)}function ns(t,e,s=0,n=""){let{count:r}=Ys(t);return pt(r,e,s,n)}function Xs(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Us(s).length;else e++;return e}function Gs(t,e){let s=Hs(t,e),n=new Map,r=[],i=0,o="",a=!1;for(let h=0;h<s.length&&!a;h++){let{text:d,orig:b,file:g}=s[h];try{for(let T of Ne(d)){let x=je(T);if(x.label){let C=x.label;if(C.startsWith("@")||C.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${C}`);C=o+C}else if(!x.isEqu)o=x.label;if(x.isEqu){Js(n,r,C,x.operands[0],i,o,b,d,g);continue}rs(n,r,C,b,d,g),n.set(C.toUpperCase(),i)}if(!x.mnemonic)continue;let y=x.mnemonic.toUpperCase();if(y==="EQU")continue;if(y==="ORG"){i=pt(x.operands[0],n,i,o);continue}if(y==="SECTION")continue;if(y==="END"){a=!0;break}if(y==="DB"){i+=Xs(x.operands);continue}if(y==="DW"){i+=x.operands.length*2;continue}if(y==="DS"){i+=ns(x.operands,n,i,o);continue}i+=Ps(y)}}catch(T){if(T instanceof Q)throw T;throw new Q(T.message,b,d,ct(d),g)}}Vs(n,r);let c=[],l=null,u=new Set,f="",p=!1;for(let h=0;h<s.length&&!p;h++){let{text:d,orig:b,file:g}=s[h];try{for(let T of Ne(d)){let x=je(T);if(x.label&&!x.label.startsWith("@")&&!x.label.startsWith(".")&&!x.isEqu)f=x.label;if(x.isEqu||!x.mnemonic)continue;let y=x.mnemonic.toUpperCase();if(y==="EQU")continue;let C=l?l.start+l.data.length:0;if(y==="ORG"){if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);let _=pt(x.operands[0],n,C,f);l={start:_,end:_,data:[]};continue}if(y==="SECTION"){if(!l)throw Error("SECTION before ORG");let _=x.operands[0];if(!_)throw Error("SECTION requires a name");if(u.has(_.toUpperCase()))throw Error(`duplicate section name: ${_}`);u.add(_.toUpperCase()),l.name=_;continue}if(y==="END"){p=!0;break}if(!l)throw Error("code before ORG");let M=y==="DB"?Ws(x.operands,n,C,f):y==="DW"?Ks(x.operands,n,C,f):y==="DS"?Sr(x.operands,n,C,f):qs(y,x.operands,n,C,f);l.data.push(...M)}}catch(T){if(T instanceof Q)throw T;throw new Q(T.message,b,d,ct(d),g)}}if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);return c}var Ns=20;function ue(t){return t.toString(16).toUpperCase().padStart(4,"0")}function Tr(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Lr(t,e){return((t?t.padEnd(Math.max(Ns,t.length+1)):"".padEnd(Ns))+e).trimEnd()}function Zs(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function rs(t,e,s,n,r,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new Q(`duplicate symbol: ${s}`,n,r,ct(r),i)}function Js(t,e,s,n,r,i,o,a,c){rs(t,e,s,o,a,c);try{t.set(s.toUpperCase(),pt(n,t,r,i))}catch(l){if(Zs(l))e.push({name:s,expr:n,pc:r,lastLabel:i,orig:o,line:a,file:c});else throw l}}function Vs(t,e){while(e.length>0){let s=!1,n=[];for(let r of e)try{t.set(r.name.toUpperCase(),pt(r.expr,t,r.pc,r.lastLabel)),s=!0}catch(i){if(Zs(i))n.push(r);else throw new Q(i.message,r.orig,r.line,ct(r.line),r.file)}if(!s){let r=n[0];try{pt(r.expr,t,r.pc,r.lastLabel)}catch(i){throw new Q(i.message,r.orig,r.line,ct(r.line),r.file)}return}e.length=0,e.push(...n)}}function Cr(t){let e=new Map,s=[],n=0,r="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:c,file:l}=t[o];try{for(let u of Ne(a)){let f=je(u);if(f.label){let h=f.label;if(h.startsWith("@")||h.startsWith(".")){if(!r)throw Error(`local label without preceding normal label: ${h}`);h=r+h}else if(!f.isEqu)r=f.label;if(f.isEqu){Js(e,s,h,f.operands[0],n,r,c,a,l);continue}rs(e,s,h,c,a,l),e.set(h.toUpperCase(),n)}if(!f.mnemonic)continue;let p=f.mnemonic.toUpperCase();if(p==="EQU")continue;if(p==="ORG"){n=pt(f.operands[0],e,n,r);continue}if(p==="SECTION")continue;if(p==="END"){i=!0;break}if(p==="DB"){n+=Xs(f.operands);continue}if(p==="DW"){n+=f.operands.length*2;continue}if(p==="DS"){n+=ns(f.operands,e,n,r);continue}n+=Ps(p)}}catch(u){if(u instanceof Q)throw u;throw new Q(u.message,c,a,ct(a),l)}}return Vs(e,s),e}function zr(t,e){let s=Hs(t,e),n=Cr(s),r=[],i=0,o="",a=!1;for(let c=0;c<s.length;c++){let{text:l,orig:u,file:f}=s[c];if(a){r.push({orig:u,file:f,prefix:"",display:l,bytes:[]});continue}try{let p=Ne(l);for(let h=0;h<p.length;h++){let d=p[h],b=h===0?l:"",g=je(d);if(g.label&&!g.label.startsWith("@")&&!g.label.startsWith(".")&&!g.isEqu)o=g.label;if(g.isEqu){let y=pt(g.operands[0],n,i,o);r.push({orig:u,file:f,prefix:"="+ue(y),display:b,bytes:[]});continue}if(!g.mnemonic){if(g.label)r.push({orig:u,file:f,prefix:ue(i)+":",display:b,addr:i,bytes:[]});else if(h===0)r.push({orig:u,file:f,prefix:"",display:b,bytes:[]});continue}let T=g.mnemonic.toUpperCase();if(T==="ORG"){i=pt(g.operands[0],n,i,o),r.push({orig:u,file:f,prefix:ue(i)+":",display:b,addr:i,bytes:[]});continue}if(T==="SECTION"){r.push({orig:u,file:f,prefix:"",display:b,bytes:[]});continue}if(T==="END"){r.push({orig:u,file:f,prefix:"",display:b,bytes:[]}),a=!0;break}if(T==="DS"){let y=ns(g.operands,n,i,o);r.push({orig:u,file:f,prefix:ue(i)+":",display:b,addr:i,bytes:[]}),i+=y;continue}let x=T==="DB"?Ws(g.operands,n,i,o):T==="DW"?Ks(g.operands,n,i,o):qs(T,g.operands,n,i,o);for(let y=0;y<x.length;y+=4){let C=x.slice(y,y+4),M=ue(i+y)+": "+C.map(Tr).join(" ");r.push({orig:u,file:f,prefix:M,display:y===0?b:"",addr:i+y,bytes:C})}if(x.length===0)r.push({orig:u,file:f,prefix:ue(i)+":",display:b,addr:i,bytes:[]});i+=x.length}}catch(p){if(p instanceof Q)throw p;throw new Q(p.message,u,l,ct(l),f)}}return r}function is(t,e){return zr(t,e).map((s)=>Lr(s.prefix,s.display)).join(`
`)}function Ar(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let n=e&65280,r=e&255;return n|r+t[s]&255}function Qs(t,e,s,n,r=0){if(n==="bin")return t;let i=n==="pki"||n==="gam",o=new Uint8Array((i?5:4)+t.length+r+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+r;let c=Ar(t);return o[a++]=230,o[a++]=c>>8&255,o[a++]=c&255,o}var dt={k:"void"},Z={k:"int",size:1,signed:!1},Ue={k:"int",size:1,signed:!0},j={k:"int",size:2,signed:!0},v={k:"int",size:2,signed:!1},Vt={k:"int",size:4,signed:!0},Yt={k:"int",size:4,signed:!1},Be={k:"int",size:1,signed:!1,bool:!0},yt=(t)=>({k:"ptr",to:t});function z(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return z(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var wt=(t)=>t.k==="int"||t.k==="ptr",D=(t)=>t.k==="int"&&t.size===4,_t=(t)=>t.k==="int"&&t.signed;function q(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return q(t.to)+"*";case"arr":return`${q(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${q(t.ret)}(${t.params.map((e)=>q(e.t)).join(", ")})`}}function qe(t,e){if(D(e))return _t(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(_t(e))return(t&65535^32768)-32768;return t&65535}var w=(t,e=j)=>({k:"num",t:e,v:qe(t,e)}),_e=(t)=>t.narrow!==void 0?1:z(t.t),tn=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||z(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function O(t){let e=t.t,s=e.k==="int"?e.bool?[0,1]:e.size===4?e.signed?[-2147483648,2147483647]:[0,4294967295]:e.size===1?e.signed?[-128,127]:[0,255]:e.signed?[-32768,32767]:[0,65535]:[0,65535],n=(r,i)=>r>=s[0]&&i<=s[1]?[r,i]:s;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:s;case"cast":return n(...O(t.e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return n(...O(t.r));case"sel":{let[r,i]=O(t.a),[o,a]=O(t.b);return n(Math.min(r,o),Math.max(i,a))}case"neg":{let[r,i]=O(t.e);return n(-i,-r)}case"lcmp":return[-1,1];case"bin":{let[r,i]=O(t.l),[o,a]=O(t.r);switch(t.op){case"+":return n(r+o,i+a);case"-":return n(r-a,i-o);case"*":{let c=[r*o,r*a,i*o,i*a];return n(Math.min(...c),Math.max(...c))}case"&":if(o>=0&&r>=0)return[0,Math.min(i,a)];if(o>=0)return[0,a];if(r>=0)return[0,i];return s;case"|":case"^":{if(r<0||o<0)return s;let c=1;while(c<=Math.max(i,a))c*=2;return n(0,c-1)}case"<<":return o===a&&o>=0&&o<32&&r>=0?n(r*2**o,i*2**o):s;case">>":return r>=0?o===a&&o>=0&&o<32?[Math.floor(r/2**o),Math.floor(i/2**o)]:[0,i]:s;case"/":return r>=0&&o>0?[Math.floor(r/a),Math.floor(i/o)]:s;case"%":return r>=0&&o>0?[0,Math.min(i,a-1)]:s}}}return s}function At(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var ve=(t,e)=>e(ye(t,(s)=>ve(s,e)));function ye(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function Xt(t,e){e(t);for(let s of At(t))Xt(s,e)}function lt(t,e,s){if(!t)return;s?.(t);let n=(r)=>r&&Xt(r,e);switch(t.k){case"expr":n(t.e);break;case"if":n(t.c),lt(t.a,e,s),lt(t.b,e,s);break;case"while":case"do":n(t.c),lt(t.body,e,s);break;case"for":lt(t.init,e,s),n(t.c),n(t.step),lt(t.body,e,s);break;case"block":t.list.forEach((r)=>lt(r,e,s));break;case"return":n(t.e);break;case"switch":n(t.e),lt(t.body,e,s);break;case"asm":t.args.forEach(n);break}}function Nt(t,e){let s=(r)=>ve(r,e),n=(r)=>Nt(r,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:n(t.a),b:t.b&&n(t.b)};case"while":case"do":return{...t,c:s(t.c),body:n(t.body)};case"for":return{...t,init:t.init&&n(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:n(t.body)};case"block":return{...t,list:t.list.map(n)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:n(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var $r=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function st(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&wt(t.s.t)))return!0;return $r.has(t.k)||!!(t.t.vol&&t.k==="deref")||At(t).some(st)}function L(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:kt("!=",t,w(0,t.t.k==="ptr"?v:t.t))};if(t.k==="num")return w(t.v,e);if(t.k==="addr"&&z(e)===2)return{...t,t:e};if(z(t.t)===2&&z(e)===2&&t.k==="cast"&&z(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(D(t.t)){if(t.k==="cast"&&D(e))return L(t.e,e);if(!D(e)){if(t.k==="cast"&&wt(t.e.t))return L(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return L(R(t.op,L(t.l,v),L(t.r,v),v),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return L(t.r.v>15&&!st(t.l)?w(0,v):R("<<",L(t.l,v),t.r,v),e);if(t.k==="neg"||t.k==="not")return L({...t,e:L(t.e,v),t:v},e);if(t.k==="sel")return{...t,a:L(t.a,e),b:L(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function en(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return v;if(t.every(([e,s])=>e>=-32768&&s<=32767))return j}function he(t,e,s,n){let r=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let c=e.v,l=s.v,u=r?l&255:0;switch(t){case"+":return w(c+l,n);case"-":return w(c-l,n);case"*":return w(Math.imul(c,l),n);case"&":return w(c&l,n);case"|":return w(c|l,n);case"^":return w(c^l,n);case"<<":return w(u>31?0:c<<u,n);case">>":return w(Math.floor(c/2**Math.min(u,40)),n);case"/":if(l)return w(Math.trunc(c/l),n);break;case"%":if(l)return w(c%l,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:n},o=s.k==="num"&&s.v>=0&&s.v<16;if(!r||o){let c=en(O(e),O(i),...r?[]:[O(s)]);if(c&&(c===v||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return L(R(t,L(e,c),r?s:L(s,c),c),n)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return he("+",e,w(-a,n),n);if(t==="+"||t==="|"||t==="^"||r){if(a===0)return L(e,n)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return he("+",e.l,w(e.r.v+a,n),n);if(t==="*"&&a===0&&!st(e))return w(0,n);if((t==="*"||t==="/")&&a===1)return L(e,n);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return he("<<",e,w(Math.log2(a)),n);if(O(e)[0]>=0||!_t(n)){if(t==="/")return he(">>",e,w(Math.log2(a)),n);if(t==="%")return he("&",e,w(a-1,n),n)}}if(t==="&"&&a===0&&!st(e))return w(0,n);if(t==="&"&&(a|0)===-1)return L(e,n);return i}function R(t,e,s,n){if(D(n))return he(t,e,s,n);if(e.k==="num"&&s.k==="num"){let r=e.v,i=s.v,o=i&65535;switch(t){case"+":return w(r+i,n);case"-":return w(r-i,n);case"*":return w(Math.imul(r,i),n);case"&":return w(r&i,n);case"|":return w(r|i,n);case"^":return w(r^i,n);case"<<":return w(o>15?0:r<<o,n);case">>":return w(o>15?r<0?-1:0:r>>o,n);case"/":if(i)return w(Math.trunc(r/i),n);break;case"%":if(i)return w(r%i,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return R("+",e,w(-s.v,j),n);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return L(e,n);if(e.k==="addr")return{...e,t:n,off:e.off+s.v};let r=Pe(e);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return R("+",r.l,w(r.r.v+s.v),n)}else{let r=Pe(e),i=Pe(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return R("+",R("+",e,i.l,n),i.r,n);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return R("+",R("+",r.l,s,n),r.r,n)}if(s.k==="num"){let r=s.v&65535;if(t==="*"){if(r===0)return st(e)?{k:"comma",l:e,r:w(0,n),t:n}:w(0,n);if(r===1)return L(e,n);let i=Pe(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return R("+",R("*",i.l,s,n),w(i.r.v*s.v),n);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return R("*",i.l,w(Math.imul(i.r.v,s.v)),n);if((r&r-1)===0)return R("<<",e,w(Math.log2(r)),n)}if(t==="<<"||t===">>"){if(r===0)return L(e,n);if(t==="<<"&&r>15&&!st(e))return w(0,n)}if((t==="/"||t==="%")&&s.v>0&&(O(e)[0]>=0||!_t(n))&&(r&r-1)===0)return t==="/"?R(">>",e,w(Math.log2(r)),n):R("&",e,w(r-1),n);if(t==="&"){if(r===0&&!st(e))return w(0,n);let[i,o]=O(e);if(r===65535||i>=0&&(r+1&r)===0&&o<=r)return L(e,n)}if((t==="|"||t==="^")&&r===0)return L(e,n);if(t==="/"&&s.v===1)return L(e,n)}return{k:"bin",op:t,l:e,r:s,t:n}}function Pe(t){while(t.k==="cast"&&z(t.t)===2&&z(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var Fr={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},os={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function kt(t,e,s){if(e.k==="num"&&s.k!=="num")return kt(Fr[t],s,e);let[n,r]=O(e),[i,o]=O(s);if(!st(e)&&!st(s)){let a=w(1),c=w(0);if(r<i)return t==="<"||t==="<="||t==="!="?a:c;if(n>o)return t===">"||t===">="||t==="!="?a:c;if(r<=i&&t==="<=")return a;if(r<=i&&t===">")return c;if(n>=o&&t===">=")return a;if(n>=o&&t==="<")return c;if(n===r&&i===o&&n===i)return t==="=="||t==="<="||t===">="?a:c}if(D(e.t)){let a=en([n,r],[i,o]);if(a)return kt(t,L(e,a),L(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return kt(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return kt("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&n>=0)return kt("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&n>=0)return kt("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:we(a)}return{k:"cmp",op:t,l:e,r:s,t:j}}function we(t){if(t.k==="num")return w(t.v?0:1);if(t.k==="cmp")return{...t,op:os[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:j}}var P=1;var fs=8,Rt=16;var se=256,pe=512,$t=6,W=24,N=96,J=384,Wt=511,jt={a:1,b:2,c:4,d:8,e:16,h:32,l:64},Ht={b:6,d:24,h:96,sp:0,psw:385},nt={...jt,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},mt=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function We(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return mt(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var Ke="m",on=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),us=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),ls={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},hs={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},It=(t)=>t.op[0]==="j"&&t.op!=="jmp",Ye=(t)=>t.op[0]==="r"&&t.op.slice(1)in ls;var Ee=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",as=(t)=>t===void 0?0:t===Ke?96:jt[t]??0,cs=(t)=>t===void 0||t===Ke?0:jt[t]??0,sn=new WeakMap;function Lt(t){let e=sn.get(t);if(!e)sn.set(t,e=Or(t));return e}function Or(t){let{op:e,a:s,b:n}=t,r=(i,o)=>({uses:i,defs:o});if(e==="nop")return r(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return r(0,0);if(e==="save")return r(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return r(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return r(as(n)|(s===Ke?96:0),cs(s));if(e==="mvi")return r(s===Ke?96:0,cs(s));if(e==="lxi")return r(0,Ht[s]);if(e==="lda")return r(0,1);if(e==="sta")return r(1,0);if(e==="lhld")return r(0,96);if(e==="shld")return r(96,0);if(e==="ldax")return r(Ht[s],1);if(e==="stax")return r(1|Ht[s],0);if(e==="xchg")return r(120,120);if(e==="xthl")return r(96,96);if(on.has(e)){let i=1|as(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return r(i,(e==="cmp"?0:1)|384)}if(us.has(e))return r(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return r(as(s),cs(s)|128);if(e==="inx"||e==="dcx")return r(Ht[s],Ht[s]);if(e==="dad")return r(96|Ht[s],352);if(e==="rlc"||e==="rrc")return r(1,257);if(e==="ral"||e==="rar")return r(257,257);if(e==="cma")return r(1,1);if(e==="daa")return r(385,385);if(e==="stc")return r(0,256);if(e==="cmc")return r(256,256);if(e==="push")return r(s==="psw"&&t.asm===void 0?1:Ht[s],0);if(e==="pop")return r(0,Ht[s]);if(e==="sphl")return r(96,0);if(e==="pchl")return r(t.targets?96:511,0);if(e==="in")return r(0,1);if(e==="out")return r(1,0);if(e==="jmp")return r(t.uses??0,t.defs??0);if(e==="ret")return r(t.uses??0,0);if(e==="call")return r(t.uses??511,t.defs??511);if(It(t))return r(ls[e.slice(1)]??384,0);if(Ye(t))return r((ls[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return r(0,0);return r(511,511)}var nn={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function ps(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in nn)return nn[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(on.has(t.op))return t.a==="m"?7:4;if(us.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(It(t))return 10;if(Ye(t))return 8;return 4}var Ir=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function de(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(Ir.has(t.op)||It(t))return 3;if(t.op==="mvi"||us.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var Mr=3,Xe=(t)=>t.reduce((e,s)=>e+ps(s)+Mr*de(s),0);function ds(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=Lt(t);return e&~s.defs|s.uses}var rn=new WeakMap;function an(t){let e=rn.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,n=0;for(let r=t.length-1;r>=0;r--){let i=t[r],o=Lt(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,n);else if(Ee(i))n=s.get(i.to??"")??0;else if(It(i))n|=s.get(i.to)??0;n=ds(i,n)}e.exposed=n,rn.set(t,e)}return e}var Qt=(t)=>an(t).defs,Ge=(t)=>an(t).exposed;function cn(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(We(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(We(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var m=(t,e,s)=>({op:t,a:e,b:s}),k=(t,e)=>({op:"mov",a:t,b:e}),B=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),K=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),tt=(t,e)=>({op:t,imm:{n:e&255}}),it=(t)=>({op:"label",to:t}),X=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var me=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{me.set(t,96+e),me.set(t.toLowerCase(),96+e)});me.set("Ё",101);me.set("ё",101);var Rr={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Rr))me.set(t,e);function ln(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return me.get(t)}class Et extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var Dr=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],Nr={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63};function ne(t,e,s={}){let n=[],r=0,i=1,o=!0,a=!1,c=(f)=>{throw new Et(f,e,i)},l=(f,p=i)=>{n.push({...f,file:e,line:p,first:o,space:a}),o=!1,a=!1},u=(f)=>{let p=[];r++;while(t[r]!==f){if(r>=t.length||t[r]===`
`)c(`missing ${f}`);if(t[r]==="\\"){if(r++,t[r]===`
`)r++,i++;else if(t[r]==="x"){let b=/^[0-9a-fA-F]+/.exec(t.slice(r+1,r+3));if(!b)return c("bad \\x escape");p.push(parseInt(b[0],16)),r+=1+b[0].length}else if(/[0-7]/.test(t[r])){let b=/^[0-7]{1,3}/.exec(t.slice(r,r+3));p.push(parseInt(b[0],8)&255),r+=b[0].length}else{let b=Nr[t[r]];if(b===void 0)c(`unknown escape \\${t[r]}`);p.push(b),r++}continue}let h=String.fromCodePoint(t.codePointAt(r)),d=ln(h,!!s.upper);if(d===void 0)c(`character "${h}" is not in the RK86 character set`);p.push(d),r+=h.length}return r++,p};while(r<t.length){let f=t[r];if(f===`
`){r++,i++,o=!0,a=!1;continue}if(f===" "||f==="\t"||f==="\r"||f==="\f"||f==="\uFEFF"){r++,a=!0;continue}if(f==="\\"&&/^\\\r?\n/.test(t.slice(r,r+3))){r=t.indexOf(`
`,r)+1,i++,a=!0;continue}if(t.startsWith("//",r)){while(r<t.length&&t[r]!==`
`)r++;continue}if(t.startsWith("/*",r)){let d=t.indexOf("*/",r+2);if(d<0)c("comment is not closed");for(;r<d;r++)if(t[r]===`
`)i++;r=d+2,a=!0;continue}let p=/^[A-Za-z_]\w*/.exec(t.slice(r,r+128));if(p){let d=p[0];r+=d.length;let b=n.at(-1)?.s==="#"&&n.at(-1)?.first;if((d==="asm"||d==="__asm")&&!b){let g=/^\s*\{/.exec(t.slice(r));if(g){let T=i,x=r+g[0].length,y=x,C=1,M="";for(;x<t.length;x++){let _=t[x];if(M){if(_===`
`)M="";else if(_==="\\")x++;else if(_===M)M=""}else if(_===";"||t.startsWith("//",x)){while(x<t.length&&t[x]!==`
`)x++;x--}else if(_==="'"||_==='"')M=_;else if(_==="{")C++;else if(_==="}"&&--C===0)break}if(C)c("asm block is not closed");for(let _=r;_<x;_++)if(t[_]===`
`)i++;l({k:"asm",s:t.slice(y,x)},T+(g[0].match(/\n/g)?.length??0)),r=x+1;continue}}l({k:"id",s:d});continue}if(p=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)/.exec(t.slice(r,r+64)),p){let d=t[r+p[0].length];if(d&&/[\w.]/.test(d))c(d==="."?"floating point is not supported":`bad number ${p[0]}${d}`);let b=p[1],g=/^0[xXbB]/.test(b)?Number(b):b.length>1&&b[0]==="0"?parseInt(b,8):parseInt(b,10);if(g>4294967295)c(`${b} does not fit in 32 bits`);if(/ll/i.test(p[2]))c("long long is not supported");let T=/u/i.test(p[2]),x=b[0]!=="0"&&!T,y=/l/i.test(p[2])||g>65535||x&&g>32767;r+=p[0].length,l({k:"num",s:p[0],v:g,uns:T||g>(y?2147483647:32767),long:y});continue}if(f==='"'){let d=r,b=i,g=u('"');l({k:"str",s:t.slice(d,r),data:g},b);continue}if(f==="'"){let d=r,b=u("'");if(b.length!==1)c("a character constant must hold one character");l({k:"chr",s:t.slice(d,r),v:b[0]});continue}let h=Dr.find((d)=>t.startsWith(d,r))??f;if(!/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(h))c(`unexpected character "${f}"`);r+=h.length,l({k:"op",s:h})}return n}class te extends Error{}var Hr=["a","e","c","l","d","b"],jr=["hl","de","bc"];function fn(t,e){let s=0;for(let n of t.params)if(n.reg)s|=nt[n.reg];return t.params.map((n,r)=>{if(n.reg)return{r:n.reg};let i=(z(n.t)===1?Hr.slice(0,3):jr).find((o)=>!(nt[o]&s));if(!i)return{slot:e?.def?.params[r]};return s|=nt[i],{r:i}})}function Ze(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(z(t.ret)===1?"a":"hl")}var ge={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},Pr={__mul:{uses:N|W,defs:P|N|J,extra:500},__mul8:{uses:P|W,defs:P|W|N|J,extra:300},__udiv:{uses:N|W,defs:P|W|N|J,extra:750},__sdiv:{uses:N|W,defs:P|W|N|J,extra:850},__smod:{uses:N|W,defs:P|W|N|J,extra:850},__sdivmod:{uses:N|W,defs:P|W|N|J,extra:900},__div8:{uses:P|Rt,defs:P|fs|J,extra:400},__shl:{uses:N|P,defs:P|N|J,extra:80},__shr:{uses:N|P,defs:P|N|Rt|J,extra:200},__sar:{uses:N|P,defs:P|N|Rt|J,extra:220},__shl8:{uses:P|Rt,defs:P|Rt|J,extra:80},__shr8:{uses:P|Rt,defs:P|Rt|J,extra:100},__scmp:{uses:N|W,defs:P|J,extra:40},__copy:{uses:N|W|$t,defs:P|$t|W|N|J,extra:500},__mulw:{uses:N|W,defs:P|W|N|J,extra:900},__mulsw:{uses:N|W,defs:P|W|N|J,extra:1050}},Ur={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},St=(t)=>({op:"call",to:t,pure:t!=="__copy",...Pr[t]}),un=~$t,rt=(t)=>{let[e,s]=O(t);return e>=0&&s<=255},hn=(...t)=>t.every(rt)||t.every((e)=>O(e)[0]>=-128&&O(e)[1]<=127),ms=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,Pt=(t)=>{while(t.k==="cast"&&!ms(t)&&t.t.k!=="void")t=t.e;return t},Ft=(t)=>{while(t.k==="cast"&&z(t.t)===2&&z(t.e.t)===2)t=t.e;return t},Ct=(t)=>t.k==="sym"?t.s.narrow!==void 0||z(t.t)===1:z(t.t)===1,pn=0,bt=()=>"l_"+ ++pn,dn=()=>void(pn=0);class gs{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,n){this.prog=t;this.info=e;this.alloc=s;this.compiled=n;this.def=e.def,this.ft=e.sym.t;for(let r of s.values())this.allocMask|=nt[r];for(let r of this.def.locals)if(!r.escaped&&!s.has(r))this.slots.set(r.asm,_e(r))}fail(t){throw new Et(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let n of t){if(!n)continue;let r=Xe(n);if(r<s)e=n,s=r}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(Qt(t)&Ge(e)&un)===0}keeps(t,e){return(Qt(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=tn(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=Pt(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[B("a",t.v)];case"addr":return[B("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[k("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:se},m("sbb","a"),tt("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),k("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:P}]:[k("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),m("cma"),m("inr","a")];case"not":return[...this.g8(t.e),m("cma")];case"cast":if(ms(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return[...this.call(t),...this.result(t,1)];case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",N|W,80)];case"sign":return[...this.high(t.e),m("ral"),m("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=Ft(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let n=(r)=>Array.from({length:Math.abs(s.d)},()=>m(s.d>0?"inx":"dcx",r));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...n("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{...k("a","m"),vol:e},...n("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{...k("a","m"),vol:e}]}high(t){if(t=Ft(t),this.home(t)==="bc")return[k("a","b")];if(t.k==="sym"&&!Ct(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),k("a","h")]}operand(t,e,s){let n=ge[t],r=Pt(s),i=[];if(r.k==="num"){let c=r.v&255;if(t==="+"&&c===1&&e.length)i.push([...e,m("inr","a")]);if(t==="+"&&c===255&&e.length)i.push([...e,m("dcr","a")]);return i.push([...e,tt(n.imm,c)]),i}let o=this.home(r);if(o)return[[...e,m(n.reg,o==="bc"?"c":o)]];if(r.k==="reg"&&r.r!=="cy"&&r.r!=="zf"&&r.r!=="sp"){let c=r.r.at(-1);if(c!=="a"&&this.keeps(e,jt[c]))return[[...e,m(n.reg,c)]]}if(r.k==="sym")i.push([...e,K("h",this.addrImm(r)),{...m(n.reg,"m"),mem:this.mem(r,1),vol:this.mem(r).vol}]);if(r.k==="deref"){let c=this.g16(r.p);i.push(this.keeps(c,P)&&this.after(e,c)&&[...e,...c,{...m(n.reg,"m"),vol:r.t.vol}])}let a=this.g8(r);if(this.after(a,e))i.push(this.keeps(e,Rt)&&[...a,k("e","a"),...e,m(n.reg,"e")]),i.push(this.keeps(e,fs)&&[...a,k("d","a"),...e,m(n.reg,"d")]),i.push([...a,m("push","psw"),...e,m("pop","d"),m(n.reg,"d")]);if(this.after(e,a))i.push([...e,m("push","psw"),...a,k("e","a"),m("pop","psw"),m(n.reg,"e")]);return i}alu(t,e,s){let n=this.operand(t,this.g8(e),s);if(ge[t].comm&&Pt(s).k!=="num")n.push(...this.operand(t,this.g8(s),e));return this.best(n)}byteWise({op:t,l:e,r:s}){if(t in ge||t==="<<")return!0;if(t===">>")return rt(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||O(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return rt(e)&&rt(s)}byteBin(t){let{op:e,l:s,r:n}=t,r=()=>[...this.g16(t),k("a","l")];if(e in ge)return this.alu(e,s,n);if(e==="<<"||e===">>"){if(n.k!=="num"){if(e===">>"&&!rt(s))return r();return[...this.pairAE(s,n),St(e==="<<"?"__shl8":"__shr8")]}let i=n.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),B("a",0)]:[...o,...Array.from({length:i},()=>m("add","a"))];if(rt(s))return i>7?[...this.void(s),B("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||O(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return r()}if(e==="*"){let i=[];if(n.k==="num"){let o=n.v&255,a=[...this.g8(s)],c=o.toString(2).slice(1);if(c.includes("1"))a.push(k("e","a"));for(let l of c)if(a.push(m("add","a")),l==="1")a.push(m("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(r());return this.best(i)}if(rt(s)&&rt(n))return[...this.pairAE(s,n),St("__div8"),...e==="%"?[k("a","d")]:[]];return r()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>m(e?"rlc":"rrc")),tt("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),n=this.g8(e),r=Pt(e),i=r.k==="num"?[B("e",r.v)]:this.home(r)?[k("e",this.home(r).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,Rt)&&this.after(n,s)&&[...n,k("e","a"),...s],this.after(s,n)&&[...s,m("push","psw"),...n,k("e","a"),m("pop","psw")]])}select(t,e){let s=bt(),n=bt();return[...this.cond(t.c,s,!1),...e(t.a),X("",n),it(s),...e(t.b),it(n)]}materialize(t){let e=bt(),s=this.cond(t,e,!0),n=s.at(-1);if(n&&It(n)&&n.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(n.op==="jc")return[...i,m("sbb","a"),tt("ani",1)];if(n.op==="jnc")return[...i,m("sbb","a"),m("inr","a")];return[...i,B("a",1),n,m("dcr","a"),it(e)]}let r=bt();return[...s,m("xra","a"),X("",r),it(e),B("a",1),it(r)]}g16(t){t=Ft(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(O(t)[0]>=0)return[k("l","a"),B("h",0)];return[k("l","a"),m("ral"),m("sbb","a"),k("h","a")]}word(t){if(Ct(t)){let e=this.home(t);if(e&&O(t)[0]>=0)return[k("l",e),B("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&O(t)[0]>=0)s.push([...this.g16(t.p),{...k("l","m"),vol:t.t.vol},B("h",0)]);return this.best(s)}switch(t.k){case"num":return[K("h",t.v)];case"addr":return[K("h",this.addrImm(t))];case"sym":return this.home(t)?[k("h","b"),k("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol;return[...this.g16(t.p),{...k("a","m"),vol:e},m("inx","h"),{...k("h","m"),vol:e},k("l","a")]}case"reg":{if(t.r==="hl")return[{op:"nop",uses:N}];if(t.r==="sp")return[K("h",0),m("dad","sp")];return[k("h",t.r[0]),k("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),m("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return[...this.call(t),...this.result(t,2)];case"sign":return[...this.g8(t),k("l","a"),k("h","a")];case"bin":{let e=this.wordBin(t);if(rt(t)&&this.byteWise(t))e.push([...this.g8(t),k("l","a"),B("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[k("a","h"),m("cma"),k("h","a"),k("a","l"),m("cma"),k("l","a")]}inDE(t){if(t=Ft(t),t.k==="cast"&&z(t.t)===2){let n=t;while(n.k==="cast"&&z(n.t)===2)n=n.e;if(z(n.t)===1)t=n}if(t.k==="num")return[[K("d",t.v)]];if(t.k==="addr")return[[K("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:W}]];let e=this.home(t);if(e==="bc")return[[k("d","b"),k("e","c")]];if(e&&O(t)[0]>=0)return[[k("e",e),B("d",0)]];let s=[[...this.g16(t),m("xchg")]];if(Ct(t)&&O(t)[0]>=0)s.push([...this.g8(t),k("e","a"),B("d",0)]);else if(Ct(t))s.push([...this.g8(t),k("e","a"),m("ral"),m("sbb","a"),k("d","a")]);else if(rt(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),k("e","a"),B("d",0)]);if(t.k==="deref"&&!Ct(t)){let n=t.t.vol;s.push([...this.g16(t.p),{...k("e","m"),vol:n},m("inx","h"),{...k("d","m"),vol:n}])}return s}two(t,e,s=!1){let n=[],r=(i,o)=>{let a=this.g16(i),c=this.g16(o);for(let l of this.inDE(o))n.push(this.keeps(a,W)&&this.after(l,a)&&[...l,...a]),n.push(this.keeps(l,N)&&this.after(a,l)&&[...a,...l]);n.push(this.after(a,c)&&[...a,m("push","h"),...c,m("xchg"),m("pop","h")]),n.push(this.after(c,a)&&[...c,m("push","h"),...a,m("pop","d")]),n.push(this.keeps(c,W)&&this.after(a,c)&&[...a,m("xchg"),...c,m("xchg")])};if(r(t,e),s)r(e,t);return this.best(n)}wordBin(t){let{op:e,l:s,r:n}=t,r=[],i=n.k==="num"?n.v&65535:-1,o=(a,c=a)=>[k("a","l"),m(a,"e"),k("l","a"),k("a","h"),m(c,"d"),k("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),c=(i^32768)-32768;if(Math.abs(c)<=4)r.push([...a,...Array.from({length:Math.abs(c)},()=>m(c>0?"inx":"dcx","h"))]);if((i&255)===0)r.push([...a,k("a","h"),tt("adi",i>>8),k("h","a")]);return r.push([...a,K("d",i),m("dad","d")]),r}if(this.home(Ft(n))==="bc")r.push([...this.g16(s),m("dad","b")]);if(this.home(Ft(s))==="bc")r.push([...this.g16(n),m("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&z(s.s.t)<=256&&rt(n)){let a=this.home(Pt(n));r.push([...a?[k("l",a.at(-1))]:[...this.g8(n),k("l","a")],B("h",{...this.addrImm(s),part:"hi"})])}return r.push([...this.two(s,n,!0),m("dad","d")]),r}case"-":return[[...this.two(s,n),...o("sub","sbb")]];case"&":case"|":case"^":{let a=ge[e];if(i<0){if(rt(n)||rt(s)){let[l,u]=rt(n)?[s,n]:[n,s],f=[k("a","l"),m(a.reg,"e"),k("l","a")];if(e!=="&")r.push([...this.two(l,u),...f])}return r.push([...this.two(s,n,!0),...o(a.reg)]),r}let c=(l,u)=>{if(e==="&"?u===255:u===0)return[];if(e==="&"&&u===0)return[B(l,0)];if(e==="|"&&u===255)return[B(l,255)];return[k("a",l),tt(a.imm,u),k(l,"a")]};return[[...this.g16(s),...c("l",i&255),...c("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,n),St("__shl")]];if(i>15)return[[...this.void(s),K("h",0)]];if(i>=8)r.push([...this.g8({k:"bin",op:"<<",l:s,r:w(i-8),t:v}),k("h","a"),B("l",0)]);return r.push([...this.g16(s),...Array.from({length:i},()=>m("dad","h"))]),r}case">>":{let a=O(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,n),St(a?"__sar":"__shr")]];let c=this.g16(s);if(i>15&&!a)return[[...this.void(s),K("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),k("l","a"),B("h",0)]];if(i===7)r.push([...c,m("dad","h"),k("l","h"),m("sbb","a"),tt("ani",1),k("h","a")]);let l=[k("a","h"),m("ora","a"),m("rar"),k("h","a"),k("a","l"),m("rar"),k("l","a")];if(i<=3)r.push([...c,...Array.from({length:i},()=>l).flat()])}else{if(i===8)r.push([...this.high(s),k("l","a"),m("ral"),m("sbb","a"),k("h","a")]);if(i>=15)r.push([...this.high(s),m("ral"),m("sbb","a"),k("l","a"),k("h","a")]);let l=[k("a","h"),m("ral"),k("a","h"),m("rar"),k("h","a"),k("a","l"),m("rar"),k("l","a")];if(i<=2)r.push([...c,...Array.from({length:i},()=>l).flat()])}return r.push([...c,B("a",Math.min(i,15)),St(a?"__sar":"__shr")]),r}case"*":{if(i>0){let l=i.toString(2).slice(1),u=[...this.g16(s)];if(l.includes("1"))u.push(k("d","h"),k("e","l"));for(let f of l)if(u.push(m("dad","h")),f==="1")u.push(m("dad","d"));r.push(u)}let[a,c]=rt(s)?[s,n]:[n,s];if(rt(a)){let l=this.g8(a);for(let u of this.inDE(c)){if(this.keeps(l,W)&&this.after(u,l))r.push([...u,...l,St("__mul8")]);if(this.keeps(u,P)&&this.after(l,u))r.push([...l,...u,St("__mul8")])}if(this.after(l,this.g16(c)))r.push([...l,m("push","psw"),...this.g16(c),m("xchg"),m("pop","psw"),St("__mul8")])}return r.push([...this.two(s,n,!0),St("__mul")]),r}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(O(s)[0]<0||O(n)[0]<0),c=this.two(s,n);if(a)return[[...c,St(e==="/"?"__sdiv":"__smod")]];return[[...c,St("__udiv"),...e==="%"?[m("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),n=this.g8(e);return this.best([this.keeps(s,P)&&this.after(n,s)&&[...n,...s],this.keeps(n,N)&&this.after(s,n)&&[...s,...n],this.after(s,n)&&[...s,m("push","h"),...n,m("pop","h")]])}cond(t,e,s){let n=(r)=>[...r,X(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[X("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let r=bt();return[...this.cond(t.l,r,!s),...this.cond(t.r,e,s),it(r)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(ms(t)||z(t.t)>=z(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:os[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:se},X(s?"c":"nc",e)];if(t.r==="zf")return[X(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&Ct(t.l))return n(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return n([...this.inc(t,0),k("a","b"),m("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return n([...this.high(t.l),tt("ani",t.r.v>>8&255)]);break}return n(this.test(t))}test(t){if(t=Ft(t),this.home(t)==="bc")return[k("a","b"),m("ora","c")];if(hn(t)||Ct(t))return[...this.g8(t),m("ora","a")];return[...this.g16(t),k("a","h"),m("ora","l")]}compare(t,e,s,n){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,n);if(t==="=="||t==="!="){let f=X(t==="=="?"z":"nz",n);if(s.k==="num"&&s.v===0)return[...this.test(e),f];if(hn(e,s))return[...this.best([this.alu("cmp",e,s),Pt(s).k!=="num"&&this.alu("cmp",s,e)]),f];let p=[];if(s.k==="num"){let h=this.g16(e),d=s.v&65535;if(d<256)p.push([...h,k("a","l"),tt("xri",d),m("ora","h")]);if(d===65535)p.push([...h,k("a","h"),m("ana","l"),m("inr","a")]);if(65536-d<=3)p.push([...h,...Array.from({length:65536-d},()=>m("inx","h")),k("a","h"),m("ora","l")]);p.push([...h,K("d",-d),m("dad","d"),k("a","h"),m("ora","l")])}else p.push([...this.two(e,s,!0),k("a","l"),m("xra","e"),k("l","a"),k("a","h"),m("xra","d"),m("ora","l")]);return[...this.best(p),f]}if(s.k==="num"&&(t===">"||t==="<=")){let f=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===f)return t===">"?this.void(e):[...this.void(e),X("",n)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let r=e.t.k==="int"&&e.t.signed&&(O(e)[0]<0||O(s)[0]<0);if(rt(e)&&rt(s)){let f=[];if(t==="<"||t===">=")f.push([...this.alu("cmp",e,s),X(t==="<"?"c":"nc",n)]);else f.push([...this.alu("cmp",s,e),X(t===">"?"c":"nc",n)]);return this.best(f)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,n);if(s.k==="num"){if(r&&s.v===0)return[...Ct(Pt(e))&&O(Pt(e))[0]<0&&O(e)[0]>=-128&&O(e)[1]<=127?this.g8(e):this.high(e),m("ora","a"),X(t==="<"?"m":"p",n)];let f=this.g16(e),p=r?[k("a","h"),tt("xri",128),k("h","a")]:[],h=(s.v^(r?32768:0))&65535;if(h===0)return t==="<"?this.void(e):[...this.void(e),X("",n)];let d=[[...f,...p,K("d",-h),m("dad","d"),X(t==="<"?"nc":"c",n)]],b=X(t==="<"?"c":"nc",n);if(d.push([...f,...p,k("a","l"),tt("sui",h),k("a","h"),tt("sbi",h>>8),b]),(h&255)===0)d.push([...this.high(e),...r?[tt("xri",128)]:[],tt("cpi",h>>8),b]);return this.best(d)}let i=this.two(e,s),o=X(t==="<"?"c":"nc",n),a=(f,p,h=this.two(f,p))=>[...h,k("a","l"),m("sub","e"),k("a","h"),m("sbb","d"),o];if(!r)return a(e,s,i);let c=-Math.min(O(e)[0],O(s)[0]),l=c<=3&&Math.max(O(e)[1],O(s)[1])+c<=65535,u=(f)=>R("+",L(f,v),w(c,v),v);return this.best([[...i,St("__scmp"),o],l&&a(u(e),u(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!st(t))return[];let e=bt();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),it(e)]}}if(!st(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return Ct(t)?this.g8(t):this.g16(t);return At(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:P|W|N|J,extra:s}}longOp({op:t,l:e,r:s}){let{name:n,r,extra:i}=Ur[t];if(!s)return[...this.g16(e),this.longCall(n,N,i)];if(r==="count")return[...this.shiftArgs(e,s),this.longCall(n,N|P,i)];return[...this.two(e,s),this.longCall(n,N|W,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let n=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[k("b","h"),k("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),St(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...n(e),m("xchg"),...n(s)]}divmod(t){let e=(s,n)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let r=this.home(s);if(Ct(s))return[...n?[]:[k("a","l")],r?k(r,"a"):{op:"sta",mem:this.mem(s)}];if(r)return n?[k("c","a"),B("b",0)]:[k("b","h"),k("c","l")];return[...n?[k("l","a"),B("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&rt(t.l)&&rt(t.r))return[...this.pairAE(t.l,t.r),St("__div8"),...e(t.q,!0),k("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),St(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...Ct(t.m)?[k("a","e"),...e(t.m,!0)]:[m("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r:n}=t,r=Ct(s),i=()=>e===0?[]:r?e===1?[]:this.extend(s):e===1?[k("a","l")]:[];if(s.k==="reg")return[...this.toReg(n,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=Pt(n);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[B(o,a.v)];return[...this.g8(n),k(o,"a"),...i()]}if(o==="bc"){let p=Ft(n);if(e===0&&p.k==="num")return[K("b",p.v)];if(e===0&&p.k==="addr")return[K("b",this.addrImm(p))];if(e===0&&Ct(Ft(n.k==="cast"?n.e:n))&&rt(n))return[...this.g8(n),k("c","a"),B("b",0)];if(e===0&&p.k==="deref"&&!Ct(p))return[...this.g16(p.p),{...k("c","m"),vol:p.t.vol},m("inx","h"),{...k("b","m"),vol:p.t.vol}];return[...this.g16(n),k("b","h"),k("c","l"),...i()]}if(s.k==="sym"){let p=this.mem(s);return r?[...this.g8(n),{op:"sta",mem:p},...i()]:[...this.g16(n),{op:"shld",mem:p},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let c=s.t.vol,l=Ft(s.p),u=(p)=>({...k("m",p),vol:c});if(r){let p=this.g8(n),h=[],d=this.g16(l);if(this.home(l)==="bc")h.push([...p,{op:"stax",a:"b",vol:c}]);if(l.k==="inc"&&l.post&&Math.abs(l.d)===1){let b=l.d>0?"inx":"dcx";if(this.home(l.l)==="bc")h.push([...p,{op:"stax",a:"b",vol:c},m(b,"b")]);else if(l.l.k==="sym")h.push([...p,{op:"lhld",mem:this.mem(l.l)},u("a"),m(b,"h"),{op:"shld",mem:this.mem(l.l)}])}if(e===0&&a.k==="num")h.push([...d,{...B("m",a.v),vol:c}]);if(e===0&&this.home(a)&&!h.length)h.push([...d,u(this.home(a).at(-1))]);return h.push(this.keeps(p,N)&&this.after(d,p)&&[...d,...p,u("a")]),h.push(this.keeps(d,P)&&this.after(p,d)&&[...p,...d,u("a")]),h.push(this.keeps(d,Rt)&&this.after(p,d)&&[...p,k("e","a"),...d,u("e"),...e?[k("a","e")]:[]]),h.push(this.keeps(p,W)&&this.after(d,p)&&[...d,m("xchg"),...p,{op:"stax",a:"d",vol:c}]),h.push(this.after(p,d)&&[...p,m("push","psw"),...d,m("pop","psw"),u("a")]),h.push(this.after(d,p)&&[...d,m("push","h"),...p,m("pop","h"),u("a")]),[...this.best(h),...i()]}let f=Ft(n);if(e===0&&f.k==="num")return[...this.g16(l),{...B("m",f.v),vol:c},m("inx","h"),{...B("m",f.v>>8),vol:c}];if(e===0&&f.k==="addr"){let p=this.addrImm(f);return[...this.g16(l),{...B("m",{...p,part:"lo"}),vol:c},m("inx","h"),{...B("m",{...p,part:"hi"}),vol:c}]}if(e===0&&this.home(f)==="bc")return[...this.g16(l),u("c"),m("inx","h"),u("b")];return[...this.two(l,n),u("e"),m("inx","h"),u("d"),...e?[m("xchg")]:[],...i()]}inc(t,e){let{l:s,d:n,post:r}=t,i=Ct(s),o=Math.abs(n),a=(d,b,g={})=>Array.from({length:o},()=>({...m(d?n>0?"inr":"dcr":n>0?"inx":"dcx",b),...g})),c=(d)=>e===0?d:i?e===1?d:[...d,...this.extend(s)]:e===1?[...d,k("a","l")]:d,l=this.home(s),u=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let d=(T,x={})=>({...k("a",T),...x});if(l){if(o>2){if(e&&r)return c([k("e",l),k("a","e"),tt("adi",n),k(l,"a"),k("a","e")]);return c([k("a",l),tt("adi",n),k(l,"a")])}if(!e)return a(!0,l);return c(r?[d(l),...a(!0,l)]:[...a(!0,l),d(l)])}let b,g={vol:u};if(s.k==="sym"){let T=this.mem(s,1);if(g={vol:u,mem:T},o>2){if(e&&r)return c([{op:"lda",mem:T},k("e","a"),tt("adi",n),{op:"sta",mem:T},k("a","e")]);return c([{op:"lda",mem:T},tt("adi",n),{op:"sta",mem:T}])}b=[K("h",this.addrImm(s))]}else if(s.k==="deref")b=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[...b,...a(!0,"m",g)];return c(r?[...b,d("m",g),...a(!0,"m",g)]:[...b,...a(!0,"m",g),d("m",g)])}if(l){let d=[k("h","b"),k("l","c")],b=o<=4?a(!1,"b"):[k("a","c"),tt("adi",n),k("c","a"),k("a","b"),tt("aci",n>>8),k("b","a")];if(!e)return b;return c(r?[...d,...b]:[...b,...d])}if(s.k!=="sym")return this.fail("internal error: increment target");let f=this.mem(s),p=o<=4?a(!1,"h"):[K("d",n),m("dad","d")],h=[{op:"lhld",mem:f},...p,{op:"shld",mem:f}];if(!e||!r)return c(h);if(o<=2)return c([...h,...Array.from({length:o},()=>m(n>0?"dcx":"inx","h"))]);return c([...h,K("d",-n),m("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let n=e.t.vol,r=ge[s],i=this.g16(e.p),o=Pt(t.r),a={...k("a","m"),vol:n},c={...k("m","a"),vol:n},l=[],u=o.k==="num"?tt(r.imm,o.v):this.home(o)?m(r.reg,this.home(o).at(-1)):void 0;if(u){if(this.home(Ft(e.p))==="bc")l.push([{op:"ldax",a:"b",vol:n},u,{op:"stax",a:"b",vol:n}]);l.push([...i,a,u,c])}let f=this.g8(o);if(r.comm)l.push(this.keeps(i,P)&&this.after(f,i)&&[...f,...i,{...m(r.reg,"m"),vol:n},c]);return l.push(this.keeps(i,Rt)&&this.after(f,i)&&[...f,k("e","a"),...i,a,m(r.reg,"e"),c]),l.push(this.after(f,i)&&[...f,m("push","psw"),...i,m("pop","d"),a,m(r.reg,"d"),c]),this.best(l)}copy(t){let{l:e,r:s,n}=t,r=()=>{let a=(n>>8)+(n&255?1:0),c=[...this.two(e,s),K("b",a<<8|n&255),{...St("__copy"),extra:39*n}];if(!this.allocMask)return c;let l=++this.saveIds;return[{op:"save",id:l,list:["bc"]},...c,{op:"restore",id:l,list:["bc"],ret:0}]},i=()=>{if(n>8)return;let a=this.two(e,s);for(let c=0;c<n;c++)a.push(m("ldax","d"),k("m","a"),...c<n-1?[m("inx","h"),m("inx","d")]:[]);return a},o=()=>{if(n>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(l,u,f)=>({...this.addrImm(l,u),size:f}),c=[];for(let l=0;l+1<n;l+=2)c.push({op:"lhld",mem:a(s,l,2)},{op:"shld",mem:a(e,l,2)});if(n%2)c.push({op:"lda",mem:a(s,n-1,1)},{op:"sta",mem:a(e,n-1,1)});return c};return this.best([r(),i(),o()])}toReg(t,e){let s=nt[e];if(e.length===1){let r=Pt(t);if(e==="a")return this.g8(t);if(r.k==="num")return[B(e,r.v)];if(r.k==="reg"&&r.r===e)return[{op:"nop",uses:s}];if(this.home(r))return[k(e,this.home(r).at(-1))];return[...this.g8(t),k(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let n=Ft(t);if(n.k==="num")return[K("b",n.v)];if(n.k==="addr")return[K("b",this.addrImm(n))];if(this.home(n)==="bc"||n.k==="reg"&&n.r==="bc")return[{op:"nop",uses:$t}];if(rt(t))return this.best([[...this.g8(t),k("c","a"),B("b",0)],[...this.g16(t),k("b","h"),k("c","l")]]);return[...this.g16(t),k("b","h"),k("c","l")]}result(t,e){let s=Ze(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(z(t.ft.ret)===1){let r=s==="a"?[]:s==="cy"?[m("sbb","a"),tt("ani",1)]:[k("a",s.at(-1))];return e===1?r:[...r,...this.extend(t)]}if(e===1)return[k("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[m("xchg")]:[k("h",s[0]),k("l",s[1])]}call(t){let{f:e,ft:s}=t,n=fn(s,e),r=e&&this.compiled.get(e),i=e?this.prog.byName.get(e)?.scc===this.info.scc:this.info.recursive,o=this.info.recursive&&i,a=s.params.length,c=t.args.slice(a).reverse().flatMap((H)=>[...this.g16(H),m("push","h")]),l=t.args.length-a,u=t.args.slice(0,a).map((H,U)=>{let xt=n[U],ut=z(s.params[U].t)===1,Mt=ut?[...this.g8(H),m("push","psw")]:[...this.g16(H),m("push","h")];if("slot"in xt){if(!xt.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let S={sym:xt.slot.asm,n:0,size:ut?1:2},I={op:ut?"sta":"shld",mem:S};return{code:[...ut?this.g8(H):this.g16(H),I],push:Mt,pop:[m("pop",ut?"psw":"h"),I],target:pe,bc:!1}}let{r:Tt}=xt,zt=ut?Tt==="a"?[m("pop","psw")]:(()=>{let S="bc".includes(Tt)?"b":"de".includes(Tt)?"d":"h";return Tt===S?[m("pop",S)]:[m("pop",S),k(Tt,S)]})():[m("pop",{hl:"h",de:"d",bc:"b"}[Tt])];return{code:this.toReg(H,Tt),push:Mt,pop:zt,target:nt[Tt],bc:(nt[Tt]&$t)!==0}});if(t.p){let H={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},U=this.g16(t.p);u.push({code:[...U,H],push:[...U,m("push","h")],pop:[m("pop","h"),H],target:pe,bc:!1})}let f=(H)=>{let U=o?H.filter((ut)=>ut.target===pe&&!t.p):[];if(U.length)U.push(...H.filter((ut)=>!U.includes(ut)));let xt=H.filter((ut)=>!U.includes(ut));for(;;){let ut=[],Mt=xt.slice();while(Mt.length){let zt=Mt.findIndex((S)=>[...Mt,...U].every((I)=>{if(I===S)return!0;let vt=U.includes(I)?I.pop:I.code;return(Qt(S.code)&I.target)===0&&(Qt(vt)&Ge(S.code))===0}));if(zt<0)break;ut.unshift(...Mt.splice(zt,1))}if(!Mt.length){let zt=[...U.filter((S)=>S.target===pe),...U.filter((S)=>S.target!==pe)];return[...[...zt].reverse().flatMap((S)=>S.push),...zt.flatMap((S)=>S.pop),...ut.flatMap((S)=>S.code)]}let Tt=Mt.reduce((zt,S)=>Xe(S.code)>Xe(zt.code)?S:zt);U.push(Tt),xt=xt.filter((zt)=>zt!==Tt)}},p=this.pins,h=[];n.forEach((H)=>{if("r"in H)p|=nt[H.r];else if(H.slot)h.push(H.slot.asm)});let d=e?.at,b=s.clobbers!==void 0?s.clobbers|J:r&&!o?r.defs:Wt,g=Ze(s);if(g)b|=nt[g];if(l)b|=W|(g?0:N);let T={op:"call",to:t.p?"__jump":d!==void 0?mt(d):e.asm,uses:p,defs:b,reenters:o,argSlots:h,extra:60,stackArgs:l>0},x=()=>{if(l>4&&(!g||g==="hl"||g==="a"))return[m("xchg"),K("h",l*2),m("dad","sp"),m("sphl"),m("xchg")];if(!g||g==="hl"||g==="a")return Array.from({length:l},()=>m("pop","d"));return Array.from({length:l*2},()=>m("inx","sp"))},y=o?[...this.slots.keys()]:[],C=f(u);if(l&&Qt(c)&Ge(C)&un)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let M=[...c,...C],_=g?nt[g]&~$t:0,E=this.allocMask&&((Qt(M)|b)&this.allocMask)!==0;if(!E&&!y.length)return[...M,T,...x()];let A=++this.saveIds,F=(H,U,xt)=>[...H,{op:"save",id:A,list:xt},...U,T,...x(),{op:"restore",id:A,list:xt,ret:_}],V=t.args.some((H)=>this.changesBC(H))||t.p&&this.changesBC(t.p);if(!E)return F([],M,y);if(y.push("bc"),!V)return F([],M,y);if(l)throw new te;if(y.length>1)throw new te;if(!u.filter((H)=>H.bc).length)return F(M,[],y);if(u.length===1&&!t.p){let H=z(s.params[0].t)===1,U=n[0].r;if(H)return F(this.g8(t.args[0]),[k(U,"a")],y);return F(this.g16(t.args[0]),[k("b","h"),k("c","l")],y)}throw new te}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||At(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return At(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?nt[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((n,r)=>{if(n.k!=="expr"&&n.k!=="asm"){s=0,e.push(...this.stmt(n));return}let i=n.k==="expr"&&n.e.k==="assign"&&n.e.l.k==="reg"?nt[n.e.l.r]:0,o=n.k==="asm"||!i&&n.e.k==="call",a=i?s&~i:0;if(!o&&n.k==="expr"&&(i||this.regsRead(n.e)))for(let u=r+1;u<t.length;u++){let f=t[u];if(f.k!=="expr"||f.e.k!=="assign")break;let p=this.regsRead(f.e.r);if(!p)break;a|=p&~i}this.pins=o?s:0;let c=n.k==="expr"?this.void(n.e):this.stmt(n);this.pins=0;let l=Qt(c)&a&~J;if(l){let u=[[P,"psw"],[N,"h"],[W,"d"],[$t,"b"]],f=u.filter(([p])=>l&p).map(([,p])=>p);if(u.some(([p])=>l&p&&i&p))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...f.map((p)=>m("push",p)),...c,...[...f].reverse().map((p)=>m("pop",p))]))}else e.push(...this.mark(c));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=bt());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=bt(),s=this.mark(this.cond(t.c,e,!1)),n=this.stmt(t.a);if(!t.b)return[...s,...n,it(e)];let r=bt();return[...s,...n,...this.mark([X("",r)]),it(e),...this.stmt(t.b),it(r)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=bt(),s=bt(),n=bt();this.breaks.push(n),this.continues.push(s);let r=this.inLoop(()=>[it(e),...this.stmt(t.body),it(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...r,it(n)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=Ze(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[X("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([X("",this.breaks.at(-1))]);case"continue":return this.mark([X("",this.continues.at(-1))]);case"goto":return this.mark([X("",this.caseLabel(t.name))]);case"label":return[it(this.caseLabel(t.name))];case"case":return[it(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=Ze(this.ft);return t?nt[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),m("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,n){let r=bt(),i=bt(),o=e?bt():i,a=bt();this.breaks.push(a),this.continues.push(o);let c=!t||t.k==="num"&&t.v!==0,l=this.inLoop(()=>[it(r),...this.stmt(s),...e?[it(o),...this.mark(this.void(e))]:[],it(i),...this.mark(c?[X("",r)]:this.cond(t,r,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...n||c?[]:this.mark([X("",i)]),...l,it(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=Ft(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let r=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":r<i,"<=":r<=i,">":r>i,">=":r>=i,"==":r===i,"!=":r!==i}[t.c.op]}switch(t){let e=bt();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let n=t.def?this.caseLabel(t.def):e,[r,i]=O(t.e),o=t.cases.filter((f)=>f.v>=r&&f.v<=i).map((f)=>({v:f.v,to:this.caseLabel(f.label)})),a=[],c=o.map((f)=>f.v),l=Math.min(...c),u=Math.max(...c);if(o.length>=7&&u-l<128&&o.length*2>=u-l+1){let f=bt(),p=Array.from({length:u-l+1},(h,d)=>o.find((b)=>b.v===l+d)?.to??n);if(this.tables.push({label:f,targets:p}),rt(t.e)){if(a.push(...this.g8(t.e)),l)a.push(tt("sui",l));if(!(r>=l&&i<=u))a.push(tt("cpi",u-l+1),X("nc",n));a.push(k("l","a"),B("h",0))}else a.push(...this.g16(t.e),K("d",-l),m("dad","d"),k("a","h"),m("ora","a"),X("nz",n),k("a","l"),tt("cpi",u-l+1),X("nc",n));a.push(m("dad","h"),K("d",{sym:f,n:0}),m("dad","d"),k("e","m"),m("inx","h"),k("d","m"),m("xchg"),{op:"pchl",targets:p})}else if(rt(t.e)||r>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let f of o)a.push(tt("cpi",f.v),X("z",f.to));a.push(X("",n))}else{a.push(...this.g16(t.e));let f=0;for(let p of o){let h=(f-p.v&65535^32768)-32768;if(Math.abs(h)<=4)for(let d=0;d<Math.abs(h);d++)a.push(m(h>0?"inx":"dcx","h"));else a.push(K("d",h),m("dad","d"));f=p.v,a.push(k("a","h"),m("ora","l"),X("z",p.to))}a.push(X("",n))}return[...this.mark(a),...s,it(e)]}asm(t){let e=++this.asmBlocks,s=new Map,n=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let r=[];for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)r.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(h)=>s.get(h.toLowerCase())??h),i=i.replace(/\u0001(\d+)\u0002/g,(h,d)=>{let b=t.args[+d];return b.k==="num"?mt(b.v):We(this.addrImm(b))});let[,a,c]=/^(\S+)\s*(.*)$/.exec(i),l=a.toLowerCase(),u=c.split(",").map((h)=>h.trim()),f=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(l),p={op:f?l:"raw",asm:i};if(f){if(u[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(l))p.a=u[0].toLowerCase();if(l==="mvi"||l==="lxi")p.a=u[0].toLowerCase();if(l==="mov")p.b=u[1]?.toLowerCase();if(l==="jmp"||/^j/.test(l))p.to=u[0];if(l==="call"){p.to=u[0],p.uses=Wt;let h=[...this.compiled.values()].find((d)=>d.info.sym.asm.toLowerCase()===u[0].toLowerCase());p.defs=h?h.defs|J:Wt}if(l==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(l))p.uses=Wt}r.push(p)}if(this.allocMask&&r.some((i)=>Lt(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...r,{op:"restore",id:i,list:["bc"],ret:Wt&~$t}]}return r}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],n=fn(this.ft,e.sym),r=n.reduce((u,f)=>u|("r"in f?nt[f.r]:0),0),i=(u)=>u==="a"?0:u.length===1?1:["hl","de","bc"].indexOf(u)+2,o=t.params.map((u,f)=>({s:u,p:n[f]})).filter((u)=>"r"in u.p).sort((u,f)=>i(u.p.r)-i(f.p.r));for(let{s:u,p:f}of o){let p=this.alloc.get(u),h={sym:u.asm,n:0,size:z(u.t)};if(p){if(p===f.r)continue;if(nt[p]&r)throw new te;if(p==="bc")s.push(k("b",f.r[0]),k("c",f.r[1]));else s.push(k(p,f.r))}else if(f.r.length===1)s.push(...f.r==="a"?[]:[k("a",f.r)],{op:"sta",mem:h});else if(f.r==="hl")s.push({op:"shld",mem:h});else if(f.r==="de")s.push(m("xchg"),{op:"shld",mem:h});else s.push(k("h","b"),k("l","c"),{op:"shld",mem:h})}t.params.forEach((u,f)=>{let p=this.alloc.get(u);if(!p||"r"in n[f])return;if(nt[p]&r)throw new te;let h={sym:u.asm,n:0,size:z(u.t)};if(p==="bc")s.push({op:"lhld",mem:h},k("b","h"),k("c","l"));else s.push({op:"lda",mem:h},k(p,"a"))});let{va:a}=t;if(a)if(s.push(K("h",2),m("dad","sp")),this.alloc.has(a))s.push(k("b","h"),k("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let c=e.frame;if(c)if(this.exit=bt(),s.push(K("h",-c.size),m("dad","sp"),m("sphl")),this.alloc.has(c.fp))s.push(k("b","h"),k("c","l"));else s.push({op:"shld",mem:{sym:c.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let l=this.retUses();if(c){let u=this.ft.wide,f=!u&&(l&N)!==0,p={sym:"__lret",n:0,size:2};if(u)s.push(it(this.exit),{op:"shld",mem:p},K("h",c.size),m("dad","sp"),m("sphl"),{op:"lhld",mem:p});else s.push(it(this.exit),...f?[m("xchg")]:[],K("h",c.size),m("dad","sp"),m("sphl"),...f?[m("xchg")]:[])}return s.push({op:"ret",uses:l}),s}}var ie=(t)=>D(t.t)||At(t).some(ie),mn=(t)=>t.k==="sym"||t.k==="deref",ks=(t)=>t.k==="num",bn={k:"cast",t:dt,e:w(0)},Kt=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):bn,Dt=(t,e)=>Kt([...t,e]),ft=(t,e)=>({k:"assign",t:t.t,l:t,r:L(e,t.t)}),ke=(t)=>O(t)[0]>=0&&O(t)[1]<=65535,gn=(t)=>O(t)[0]>=-32768&&O(t)[1]<=32767;function bs(t,e,s=v){let n=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:n}:{k:"deref",p:R("+",L(t.p,v),w(e),v),t:n}}var ot=(t)=>bs(t,0),at=(t,e)=>bs(t,2,e),re=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:v}:L(t.p,v);function Gt(t,e){if(t.k==="cast"&&z(t.t)===2&&z(t.e.t)===2)return Gt(t.e,e);if(e.k==="cast"&&z(e.t)===2&&z(e.e.t)===2)return Gt(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return Gt(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&Gt(t.l,e.l)&&Gt(t.r,e.r)}function xn(t){if(!D(t.ret)&&!t.params.some((e)=>D(e.t)))return t;return{...t,params:t.params.flatMap((e)=>D(e.t)?[{t:v},{t:v}]:[e]),...D(t.ret)?{ret:v,wide:!0}:{}}}var kn=new WeakMap,Br={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class _n{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let n=(r)=>void(r.k==="addr"&&this.taken.add(r.s));lt(t.body,n)}temp(t){let e=D(t)?"long":String(z(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;if(this.used.set(e,n+1),!s[n])this.own.add(s[n]=this.newTemp(t));return{k:"sym",s:s[n],off:0,t}}constant(t,e){let s=kn.get(this.unit);if(!s)kn.set(this.unit,s=new Map);let n=t>>>0,r=s.get(n);if(!r)r={name:"",asm:this.unit.asmName(`long_${n.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:n>>>i&65535}))},s.set(n,r),this.unit.globals.push(r),this.own.add(r);return this.own.add(r),{k:"sym",s:r,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!st(r)||r.k==="cast"&&z(r.t)===2&&z(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(v);return{pre:[ft(n,e)],at:{...t,p:{...n}}}}mayAlias(t,e){for(let n of[t,e])if(n.k==="sym"&&this.own.has(n.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let r=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...r.pre],at:r.at}}if(t.k==="cast"&&D(t.e.t))return this.place(t.e,e,s);if(mn(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let n=this.temp(t.t);return{pre:this.into(n,t),at:n}}lop(t,e,s){return{k:"lop",op:t,l:re(e),r:s,t:dt}}copy(t,e){return Gt(t,e)?[]:[ft(ot(t),ot(e)),ft(at(t),at(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),n=t.k==="assign"?t.r:t.k==="inc"?R("+",s,w(t.d,t.t),t.t):R(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,n)],at:s}}into(t,e){switch(e.k){case"num":return[ft(ot(t),w(e.v&65535,v)),ft(at(t),w(e.v>>>16,v))];case"sym":case"deref":{if(Gt(e,t))return[];let{pre:s,at:n}=this.stable(e);return[...s,...this.copy(t,n)]}case"cast":{if(D(e.e.t))return this.into(t,e.e);let s=L(this.value(e.e),v);if(O(e.e)[0]>=0)return[ft(ot(t),s),ft(at(t),w(0,v))];let n=t.t.vol?this.temp(v):ot(t);return[ft(n,s),...t.t.vol?[ft(ot(t),n)]:[],ft(at(t),{k:"sign",e:{...n,t:j},t:v})]}case"assign":case"rmw":{let{pre:s,at:n}=this.store(e);return[...s,...this.copy(t,n)]}case"inc":{if(!e.post){let{pre:r,at:i}=this.store(e);return[...r,...this.copy(t,i)]}let{pre:s,at:n}=this.stable(e.l);return[...s,...this.copy(t,n),...this.store({...e,l:n,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:Kt(this.into(t,e.a)),b:Kt(this.into(t,e.b)),t:dt}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:ot(t),hi:at(t),t:dt}];let s=this.temp(t.t);return[{k:"lcall",e,lo:ot(s),hi:at(s),t:dt},...this.copy(t,s)]}operand(t,e,s){t=L(this.value(t),s);let n=!st(t);if(Xt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||z(i.s.t)>2)))n=!1}),n)return{pre:[],v:t};let r=this.temp(s);return{pre:[ft(r,t)],v:{...r}}}shift(t,e){let{op:s,l:n,r}=e,i=_t(e.t),o=s===">>"&&!i?"u>>":s;if(r.k!=="num"){let u=this.operand(r,t,Z);return[...u.pre,...this.into(t,n),this.lop(o,t,u.v)]}let a=r.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(n),...this.into(t,w(0,e.t))];a=31}if(a<16)return[...this.into(t,n),...a?[this.lop(o,t,w(a,Z))]:[]];let{pre:c,at:l}=this.place(n,!0);if(s==="<<")return[...c,ft(at(t),R("<<",ot(l),w(a-16),v)),ft(ot(t),w(0,v))];if(!i)return[...c,ft(ot(t),R(">>",at(l),w(a-16),v)),ft(at(t),w(0,v))];return[...c,ft(ot(t),R(">>",at(l,j),w(a-16),j)),ft(at(t),{k:"sign",e:at(l,j),t:v})]}arith(t,e){let{op:s,t:n}=e,{l:r,r:i}=e,o=_t(n);if(s==="*"&&(ke(r)&&ke(i)||gn(r)&&gn(i))){let f=ke(r)&&ke(i),p=f?v:j;return this.fetch(t,{k:"mulw",l:this.value(L(r,p)),r:this.value(L(i,p)),signed:!f,t:v})}let a=(f)=>mn(f)||ke(f);if("+*&|^".includes(s)&&i.k!=="num"&&a(r)&&!a(i)&&!st(r)&&!Gt(r,t))[r,i]=[i,r];if("&|^".includes(s)&&ks(i)){let f=i.v,p=(h,d)=>{if(d===(s==="&"?65535:0))return[];return[ft(h,s==="&"&&d===0?w(0,v):R(s,h,w(d,v),v))]};return[...this.into(t,r),...p(ot(t),f&65535),...p(at(t),f>>>16)]}if("+-".includes(s)&&ks(i)){let f=(s==="+"?i.v:-i.v)|0;if(Math.abs(f)<=65535){let p=this.into(t,r);if(Math.abs(f)===1)return[...p,this.lop(f>0?"++":"--",t)];return f?[...p,this.lop(f>0?"+w":"-w",t,w(Math.abs(f),v))]:p}}else if("+-&|^".includes(s)&&ke(i)){let f=this.operand(L(i,v),t,v),p=[...f.pre,...this.into(t,r)];if(s==="+"||s==="-")return[...p,this.lop(s+"w",t,f.v)];return[...p,ft(ot(t),R(s,ot(t),f.v,v)),...s==="&"?[ft(at(t),w(0,v))]:[]]}if(s==="*"&&ks(i)){let f=i.v>>>0;if(f===0)return[...this.effects(r),...this.into(t,i)];let p=f.toString(2).slice(1),h=p.split("1").length-1;if(p.length+h<=5){let d=this.temp(t.t),b=[...this.into(t,r),...this.copy(d,t)];for(let g of p)if(b.push(this.lop("+",t,re(t))),g==="1")b.push(this.lop("+",t,re(d)));return b}}let c=this.place(i,!st(r)),l="/%".includes(s)&&!o?"u"+s:s;if(Gt(r,t)||!this.mayAlias(c.at,t))return[...c.pre,...this.into(t,r),this.lop(l,t,re(c.at))];let u=this.temp(t.t);return[...c.pre,...this.into(u,r),this.lop(l,u,re(c.at)),...this.copy(t,u)]}compare(t,e,s){let n=_t(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let u=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(u===0)return Dt(this.effects(e),w(t==="=="?1:0));let{pre:f,at:p}=this.place(u===4294967295?e:e.l,!0),h=[u&65535?R("&",ot(p),w(u&65535,v),v):void 0,u>>>16?R("&",at(p),w(u>>>16,v),v):void 0],[d,b]=h.filter((g)=>g!==void 0);return Dt(f,kt(t,b?{k:"bin",op:"|",l:d,r:b,t:v}:d,w(0,v)))}let{pre:c,at:l}=this.place(e,!0);return Dt(c,{k:t==="=="?"land":"lor",l:kt(t,ot(l),w(a,v)),r:kt(t,at(l),w(o,v)),t:j})}if(a===0&&(t==="<"||t===">=")){let c=n?j:v,{pre:l,at:u}=this.place(e,!0);return Dt(l,kt(t,at(u,c),w(o,c)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let r=this.place(e,!st(s)),i=this.place(s,!0);return Dt([...r.pre,...i.pre],{k:"cmp",op:t,l:L({k:"lcmp",l:re(r.at),r:re(i.at),signed:n,t:Ue},j),r:w(0),t:j})}call(t){let e=[],s=t.args.flatMap((r,i)=>{if(!D(r.t))return[this.value(r)];let o=t.args.some((c,l)=>l!==i&&st(c))||!!(t.p&&st(t.p)),a=this.place(r,!o,!0);return e.push(...a.pre),[ot(a.at),at(a.at)]}),n=xn(t.ft);return Dt(e,{...t,ft:n,p:t.p&&this.value(t.p),args:s,t:n.ret})}cond(t){if(!ie(t))return t;if(D(t.t))return this.compare("!=",t,w(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return L(ot(t),e);if(t.k==="deref")return L({...t,p:this.value(t.p),t:t.t.vol?{...v,vol:!0}:v},e);if(t.k==="cast")return D(t.e.t)?this.low(t.e,e):L(this.value(t.e),e);if(t.k==="call"){let r=this.call(t);return L(r,e)}if(t.k==="comma")return Dt(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let r=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(r>=16){let a=_t(t.t)?j:v;return Dt(i,L(R(">>",at(o,a),w(r-16),a),e))}if(r===8)return Dt(i,L(bs(o,1),e))}let{pre:s,at:n}=this.place(t,!0);return Dt(s,L(ot(n),e))}value(t){if(!ie(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return Kt([...this.effects(t.e),bn]);return D(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return D(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return we(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:Kt(this.effects(t.a)),b:Kt(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return Dt(this.effects(t.l),t.t.k==="void"?Kt(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!D(t.ct))break;let{pre:s,at:n}=this.stable(t.l);return Dt(s,ft(n,e(L(R(t.op,L(n,t.ct),t.r,t.ct),t.l.t))))}}return ye(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),n=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(n<0)throw Error("internal error: long divmod");let r=s[n];return s[n]={...r,op:r.op+"r"},[...s,...this.into(t.m,{k:"sym",s:Br,off:0,t:t.m.t})]}effects(t){if(!ie(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!D(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:Kt(this.effects(t.a)),b:Kt(this.effects(t.b)),t:dt}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return st(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.cond(r)),n=(r)=>(this.used.clear(),ie(r)?Kt(this.effects(r)):r);switch(t.k){case"expr":return ie(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&n(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!ie(t.e))return t;if(!D(t.e.t))return{...t,e:this.value(t.e)};let{pre:r,at:i}=this.place(t.e,!0);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:ot(i),r:at(i),t:v}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!D(t.e.t)){let c=this.value(t.e);return{...t,e:c,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),n=e.map((c)=>({k:"expr",e:c})),r=[...new Set(t.cases.map((c)=>c.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((c)=>({...c,v:c.v&65535}));if(r.length===1){n.push({k:"if",c:kt("!=",at(s),w(r[0],v)),a:o});let c=ot(s);n.push({...t,e:c,cases:a,body:this.stmt(t.body)})}else{for(let c of r){let l=t.cases.filter((u)=>u.v>>>16===c).map((u)=>({k:"if",c:kt("==",ot(s),w(u.v&65535,v)),a:{k:"goto",name:u.label}}));n.push({k:"if",c:kt("==",at(s),w(c,v)),a:{k:"block",list:[...l,o]}})}n.push({...t,e:w(0),cases:[],body:this.stmt(t.body)})}if(!t.def)n.push({k:"label",name:i});return{k:"block",list:n}}}function vn(t,e,s){let n=t.sym.t,r=xn(n),i=r!==n||t.locals.some((h)=>D(h.t)),o=!1;if(lt(t.body,(h)=>void(i||=D(h.t)||h.k==="rmw"&&D(h.ct)),(h)=>void(o||=h.k==="asm")),!i)return;t.body=new _n(t,e,s).stmt(t.body),t.sym.t=r;let a=new Set;lt(t.body,(h)=>{if(h.k==="addr"||h.k==="sym"&&(h.off!==0&&h.off!==2||D(h.t)))a.add(h.s)});let c=new Map,l=[],u=(h,d)=>({...h,asm:e.asmName(`${h.asm}_${d}`),t:h.t.vol?{...v,vol:!0}:v}),f=[];for(let h of t.locals){let d=D(h.t)&&!a.has(h)&&!o;if(!D(h.t)){f.push(h);continue}if(d||h.param){let b=[u(h,"lo"),u(h,"hi")];if(f.push(...b),d)c.set(h,b);if(h.param)t.params=t.params.flatMap((g)=>g===h?b:[g]);if(!d)h.param=!1,b.forEach((g,T)=>l.push({k:"expr",e:ft({k:"sym",s:h,off:T*2,t:v},{k:"sym",s:g,off:0,t:v})}))}if(!d)h.escaped=!0,f.push(h)}t.locals=f;let p=(h)=>{let d=h.k==="sym"?c.get(h.s):void 0;return d?{...h,s:d[h.off/2],off:0}:h};if(t.body=Nt(t.body,p),l.length)t.body={k:"block",list:[...l,t.body]}}var Ut=(t)=>t.k==="struct",Se=(t)=>Ut(t.t)||t.k==="call"&&Ut(t.ft.ret)||At(t).some(Se),wn={k:"cast",t:dt,e:w(0)},oe=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):wn,yn=(t,e)=>oe([...t,e]),qr=(t,e)=>{let s=!1;return Xt(t,(n)=>void((n.k==="sym"||n.k==="addr")&&n.s===e&&(s=!0))),s};function En(t){let e=Ut(t.ret);if(!e&&!t.params.some((n)=>Ut(n.t)))return t;let s=t.params.map((n)=>Ut(n.t)?{...n,t:yt(n.t)}:n);return{...t,params:e?[{t:yt(t.ret)},...s]:s,...e?{ret:dt,returns:void 0}:{}}}var Sn=new WeakSet,xs=new WeakMap;function Wr(t){let e=xs.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;xs.set(t,!1);let n=Tn(t.def);return xs.set(t,n),n}function Tn(t,e){let s=!0,n=(i)=>i.k==="sym"&&!!i.s.local,r=(i)=>i.k==="cast"?r(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&Sn.has(i.s);return lt(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!n(i.l))s=!1;break;case"copy":case"lop":if(!r(i.l))s=!1;break;case"lcall":if(!n(i.lo)||!n(i.hi))s=!1;break;case"divmod":if(!n(i.q)||!n(i.m))s=!1;break;case"call":if(!i.f||!Wr(i.f))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}class Ln{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;lt(t.body,(n)=>void(n.k==="addr"&&this.taken.add(n.s)))}temp(t){let e=t.k==="struct"?t.tag:z(t),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;return this.used.set(e,n+1),s[n]??=this.newTemp(t),{k:"sym",s:s[n],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!st(r)||r.k==="cast"&&z(r.t)===2&&z(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(v);return{pre:[{k:"assign",t:v,l:n,r:L(e,v)}],at:{...t,p:{...n}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:yt(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:dt,l:s,r:e,n:z(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;return s.k==="sym"&&s.s===this.ret}return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!qr(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:n}=this.assign(e);return[...s,...this.copy(t,this.address(n))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:oe(this.store(t,e.a)),b:oe(this.store(t,e.b)),t:dt}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:n,at:r}=this.stable(s);return{pre:[...n,...this.store(r,t.r)],at:r}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:n}=this.assign(t);return{pre:s,p:this.address(n)}}case"sel":{let s=this.addressOf(t.a),n=this.addressOf(t.b);if(!s.pre.length&&!n.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:n.p,t:yt(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}call(t,e){let s=[],n=t.args.map((i)=>{if(!Ut(i.t))return this.value(i);let o=this.addressOf(i);return s.push(...o.pre),o.p});if(Ut(t.ft.ret))n.unshift(e??this.address(this.temp(t.t)));let r=En(t.ft);return yn(s,{...t,ft:r,p:t.p&&this.value(t.p),args:n,t:r.ret})}value(t){if(!Se(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return yn(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return oe([...this.effects(t.e),wn])}return ye(t,(e)=>this.value(e))}effects(t){if(!Se(t))return[t];if(!Ut(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:oe(this.effects(t.a)),b:oe(this.effects(t.b)),t:dt}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.value(n));switch(t.k){case"expr":return Se(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),oe(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!Ut(t.e.t))return{...t,e:this.value(t.e)};let n={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(n,t.e).map((r)=>({k:"expr",e:r})),{k:"return"}]}}default:return t}}}function Cn(t,e,s){let n=t.sym.t,r=En(n),i=r!==n;if(lt(t.body,(u)=>void(i||=Se(u))),!i)return;let o;if(Ut(n.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:yt(n.ret),local:!0,param:!0,scope:[0,1/0]},Sn.add(o),t.locals.push(o);let a=new Ln(t,o,s);t.body=a.stmt(t.body),t.sym.t=r;let c=[],l=o?[o]:[];for(let u of t.params){if(!Ut(u.t)){l.push(u);continue}let f={name:u.name,asm:e.asmName(`${u.asm}_p`),kind:"var",t:yt(u.t),local:!0,param:!0,scope:u.scope};l.push(f),t.locals.push(f),u.param=!1;let p={k:"sym",s:f,off:0,t:f.t};if(!(!u.t.vol&&!a.written.has(u)&&Tn(t,(d)=>!(d.k==="assign"||d.k==="inc"||d.k==="rmw"?d.l.k==="sym"&&d.l.s===u:!1))&&Kr(t.body,u))){c.push({k:"expr",e:{k:"copy",t:dt,l:{k:"addr",s:u,off:0,t:f.t},r:p,n:z(u.t)}});continue}t.locals=t.locals.filter((d)=>d!==u),t.body=Nt(t.body,(d)=>{if(d.k!=="sym"&&d.k!=="addr"||d.s!==u)return d;let b=R("+",L({...p},v),w(d.off),v);return d.k==="addr"?L(b,d.t):{k:"deref",p:b,t:d.t}})}if(t.params=l,c.length)t.body={k:"block",list:[...c,t.body]}}function Kr(t,e){let s=!0,n=(r,i)=>{if(r.k==="addr"&&r.s===e&&!i)s=!1;if(r.k==="copy"){n(r.l,!1),n(r.r,!0);return}if(r.k==="call"){if(r.p)n(r.p,!1);for(let o of r.args)n(o,!0);return}for(let o of At(r))n(o,!1)};return lt(t,()=>{},(r)=>{let i=(o)=>o&&n(o,!1);switch(r.k){case"expr":i(r.e);break;case"if":case"while":case"do":i(r.c);break;case"for":i(r.c),i(r.step);break;case"return":i(r.e);break;case"switch":i(r.e);break;case"asm":r.args.forEach(i);break}}),s}class Te extends Error{}var Yr={k:"int",size:1,signed:!1},Xr=(t)=>t.k==="call"?t.f:void 0;function _s(t,e){if(!t)return!1;let s=!1,n=(r)=>{if((r.k==="sym"||r.k==="addr")&&r.s===e)s=!0};if("t"in t)Xt(t,n);else lt(t,n);return s}var $n=(t)=>t?.k==="block"&&t.list.length===1?$n(t.list[0]):t;function Gr(t){let e=$n(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var Je=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Fn(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=Je(t.step.l);if(!e||z(e.t)>2||Je(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function Zr(t){if(t.k!=="for")return t;let e=Gr(t.init),s=Fn(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let n=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||_s(t.body,n))return t;let r=s.limit-e.v;if(z(n.t)===1&&r>256)return t;let i=n.t;if(r<=256&&z(i)===2)n.narrow=255;let o={k:"sym",s:n,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:w(r<=256?r&255:r,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function Jr(t){let e=new Map,s=new Map,n=new Set;lt(t.body,()=>{},(r)=>{if(r.k!=="for")return;let i=Fn(r);if(i&&i.limit<=254&&r.c?.k==="cmp"&&r.c.op==="<")e.set(r.step,i.limit);if(r.step?.k==="inc"&&r.step.d===-1&&r.c?.k==="cmp"&&r.c.r.k==="num"){let o=Je(r.step.l);if(o&&Je(r.c.l)===o&&(r.c.op===">="&&r.c.r.v>=1||r.c.op==="!="&&r.c.r.v===0))e.set(r.step,0)}}),lt(t.body,(r)=>{if(r.k==="addr")n.add(r.s);if(r.k==="lcall"){for(let a of[r.lo,r.hi])if(a.k==="sym")n.add(a.s)}if(r.k!=="assign"&&r.k!=="inc"&&r.k!=="rmw")return;if(r.l.k!=="sym")return;let i=r.l.s,o;if(r.k==="assign"&&r.r.k==="num"&&r.r.v>=0&&r.r.v<=254)o=r.r.v;else if(r.k==="inc")o=e.get(r);if(o===void 0)n.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[r,i]of s)if(r.local&&!r.param&&r.narrow===void 0&&!n.has(r)&&r.t.k==="int"&&r.t.size===2&&!r.t.vol)r.narrow=i}function be(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:be(t.l,!0),r:be(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:be(t.e,!0)}}return t}function ae(t){switch(t.k){case"expr":return{...t,e:be(t.e,!0)};case"if":return{...t,a:ae(t.a),b:t.b&&ae(t.b)};case"while":case"do":case"switch":return{...t,body:ae(t.body)};case"for":return Zr({...t,init:t.init&&ae(t.init),step:t.step&&be(t.step,!0),body:ae(t.body)});case"block":return{...t,list:t.list.map(ae)};default:return t}}var zn=(t)=>ve(t,(e)=>e),On=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||At(t).some(On);function Vr(t,e){if(!_s(t,e.longFormat.s))return t;let s=(n)=>{switch(n.k){case"if":if(n.c.k==="land"&&n.c.l.k==="num")return s({...n,c:n.c.l.v?n.c.r:n.c.l});return n.c.k==="num"?s(n.c.v?n.a:n.b??{k:"block",list:[]}):{...n,a:s(n.a),b:n.b&&s(n.b)};case"while":case"do":case"for":case"switch":return{...n,body:s(n.body)};case"block":return{...n,list:n.list.map(s)};default:return n}};return s(Nt(t,(n)=>n.k==="sym"&&n.s===e.longFormat.s?w(e.longFormat.used?1:0,n.t):n))}function ce(t,e,s){let n={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(n),n}function In(t,e){if(t.k==="comma")return t={...t,l:be(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,n=t.l,r;if(n.k==="deref"&&(st(n.p)||t.k==="rmw"&&st(t.r)||On(n.p)&&z(n.t)===2)){let a={k:"sym",s:e(v),off:0,t:v};r={k:"assign",t:v,l:a,r:L(n.p,v)},n={...n,p:{...a}}}let i=(o)=>r?{k:"comma",l:r,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(n.k==="sym"||o&&z(n.t)===1))return i({...t,l:n});let a=L(R("+",L(zn(n),v),w(t.d),v),n.t),c={k:"assign",t:n.t,l:n,r:a};return i(t.post?L(R("+",L(c,v),w(-t.d),v),t.t):c)}if(n.k==="deref"&&z(n.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:n});return i({k:"assign",t:n.t,l:n,r:L(R(t.op,L(zn(n),t.ct),t.r,t.ct),n.t)})}function An(t,e,s=!1){let n=(l)=>{while(l.k==="cast"&&l.t.k==="int"&&!l.t.bool&&O(l.e)[0]>=O(l)[0]&&O(l.e)[1]<=O(l)[1])l=l.e;return l},r=new Set;if(s)lt(t.def.body,(l)=>void(l.k==="addr"&&r.add(l.s)));let i=(l)=>l.k==="sym"&&l.off===0&&!!l.s.local&&!l.s.escaped&&!r.has(l.s)&&!l.s.t.vol&&l.s.t.k==="int"&&!l.s.t.bool,o=(l,u)=>l.k==="num"&&u.k==="num"?l.v===u.v:l.k==="sym"&&u.k==="sym"&&l.s===u.s,a=(l,u,f)=>{if(l.k!=="expr"||u.k!=="expr"&&(u.k!=="return"||!f)||!u.e)return;let p=s&&l.e.k==="rmw"&&l.e.op==="/";if(l.e.k!=="assign"&&!p)return;let h=l.e.l,d=p?{k:"bin",op:"/",l:h,r:l.e.r,t:l.e.ct}:l.e.r;while(!s&&d.k==="cast"&&d.t.k==="int"&&!d.t.bool)d=d.e;if(!i(h)||h.k!=="sym"||h.s.narrow!==void 0||d.k!=="bin"||d.op!=="/")return;if(s&&!(D(d.t)&&D(h.t)&&_t(h.t)===_t(d.t)))return;let{l:b,r:g}=d,T=d.t.k==="int"&&d.t.signed&&d.t.size===(s?4:2)&&(O(b)[0]<0||O(g)[0]<0);if(!T&&(O(b)[0]<0&&!(b.t.k==="int"&&!b.t.signed)))return;if(!T&&O(g)[0]<0||!i(n(b))||g.k!=="num"&&!i(n(g)))return;let x=n(b),y=n(g);if(f&&(o(h,x)||o(h,y)))return;let C=!s&&!T&&O(g)[1]<=255,M,_=ve(u.e,(F)=>{if(F.k!=="bin"||F.op!=="%"||!o(n(F.l),x)||!o(n(F.r),y))return F;if(s!==D(F.t))return F;if(T?!(F.t.k==="int"&&F.t.signed&&F.t.size===(s?4:2)):O(F.l)[0]<0||O(F.r)[0]<0)return F;return M??=ce(t,e,s?T?Vt:Yt:T?j:C?Yr:v),L({k:"sym",s:M,off:0,t:M.t},F.t)});if(!M)return;let E=(F)=>{let V=!1;return Xt(_,(Y)=>{if((Y.k==="assign"||Y.k==="inc"||Y.k==="rmw")&&Y.l.k==="sym"&&Y.l.s===F)V=!0;if(Y.k==="lcall"&&[Y.lo,Y.hi].some((H)=>H.k==="sym"&&H.s===F))V=!0}),V};if(_s(_,h.s)||x.k==="sym"&&E(x.s)||y.k==="sym"&&E(y.s)){t.def.locals=t.def.locals.filter((F)=>F!==M);return}let A={k:"sym",s:M,off:0,t:M.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:b,r:g,q:h,m:A,signed:T,t:v}},{...u,e:_}]}},c=(l)=>{switch(l.k){case"if":return{...l,a:c(l.a),b:l.b&&c(l.b)};case"while":case"do":case"for":case"switch":return{...l,body:c(l.body)};case"block":{let u=[];for(let f of l.list){let p=u.at(-1),h=p&&(a(f,p,!1)??a(p,f,!0));if(h)u[u.length-1]=h;else u.push(c(f))}return{...l,list:u}}default:return l}};t.def.body=c(t.def.body)}function Mn(t,e="main"){let s=t.names.get(e);if(s?.kind!=="func"||!s.def)throw new Te(`${e}() is not defined`);let n=new Map;for(let g of t.globals)n.set(g.asm.toLowerCase(),g);let r=new Map,i=new Set,o=new Set,a=[s],c=(g)=>{if(g.kind==="func"){o.add(g),a.push(g);return}if(i.has(g))return;i.add(g);for(let T of g.init??[])if(T.sym)c(T.sym)};while(a.length){let g=a.pop();if(r.has(g)||g.at!==void 0)continue;if(!g.def)throw new Te(`${g.name}() is declared but not defined`);let T=g.def,x={sym:g,def:T,calls:new Set,indirect:!1,scc:0,recursive:!1};r.set(g,x),T.body=ae(Vr(T.body,t)),Cn(T,t,(y)=>ce(x,t,y)),An(x,t,!0),vn(T,t,(y)=>ce(x,t,y)),Jr(T),T.body=Nt(T.body,(y)=>In(y,(C)=>ce(x,t,C))),lt(T.body,(y)=>{let C=Xr(y);if(C)x.calls.add(C),a.push(C);else if(y.k==="call")x.indirect=!0;if(y.k==="addr"||y.k==="sym"){if(!y.s.local)c(y.s);if(y.k==="addr")y.s.escaped=!0}},(y)=>{if(y.k!=="asm")return;for(let C of y.text.match(/\b_\w+/g)??[]){let M=n.get(C.toLowerCase());if(!M)continue;if(M.kind==="func")x.calls.add(M),a.push(M);else c(M)}for(let C of y.args)if(C.k==="addr"&&C.s.kind==="func")o.delete(C.s),x.calls.add(C.s),a.push(C.s)})}for(let g of r.values()){An(g,t);for(let T of[...g.calls])if(!r.has(T))g.calls.delete(T);if(g.indirect){for(let T of o)if(r.has(T))g.calls.add(T)}}for(let g of o)g.addressTaken=!0;let l=[],u=new Map,f=new Map,p=[],h=0,d=0,b=(g)=>{u.set(g,h),f.set(g,h++),p.push(g);for(let x of g.calls){let y=r.get(x);if(!u.has(y))b(y),f.set(g,Math.min(f.get(g),f.get(y)));else if(p.includes(y))f.set(g,Math.min(f.get(g),u.get(y)))}if(f.get(g)!==u.get(g))return;d++;let T=p.splice(p.indexOf(g));for(let x of T)x.scc=d,x.recursive=T.length>1||x.calls.has(x.sym),l.push(x)};for(let g of r.values())if(!u.has(g))b(g);for(let g of l){if(!g.recursive)continue;Qr(g,t),ti(g,t)}return{funcs:l,byName:r,unit:t}}function Qr(t,e){let s=(n)=>(n.k==="assign"||n.k==="inc"||n.k==="rmw")&&n.l.k==="sym"&&!!n.l.s.local||n.k==="lcall"||At(n).some(s);t.def.body=Nt(t.def.body,(n)=>{if(n.k!=="call"||!n.args.some(s))return n;let r=[],i=n.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let c={k:"sym",s:ce(t,e,o.t),off:0,t:o.t};return r.push({k:"assign",t:o.t,l:c,r:o}),{...c}});return r.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...n,args:i})})}function ti(t,e){let{def:s}=t,n=s.locals.filter((l)=>l.escaped||l.t.k==="arr"||l.t.k==="struct");if(!n.length)return;let r={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:v,local:!0,scope:[0,1/0]};s.locals.push(r);let i=0,o=[],a=new Map;for(let l of n)a.set(l,i),i+=z(l.t);let c={k:"sym",s:r,off:0,t:v};s.body=Nt(s.body,(l)=>{if(l.k!=="sym"&&l.k!=="addr"||!a.has(l.s))return l;let u=R("+",{...c},w(a.get(l.s)+l.off),l.k==="addr"?l.t:v);return l.k==="addr"?u:{k:"deref",p:u,t:l.t}}),s.body=Nt(s.body,(l)=>{if(l.k!=="lcall"||l.lo.k!=="deref")return In(l,(h)=>ce(t,e,h));let[u,f]=[0,1].map(()=>({k:"sym",s:ce(t,e,v),off:0,t:v})),p=(h,d)=>({k:"assign",t:h.t,l:h,r:{...d}});return{k:"comma",l:{...l,lo:u,hi:f},r:{k:"comma",l:p(l.lo,u),r:p(l.hi,f),t:l.t},t:l.t}});for(let l of n){if(l.onStack={fp:r,off:a.get(l)},l.narrow=void 0,!l.param)continue;l.escaped=!1,o.push({k:"expr",e:{k:"assign",t:l.t,l:{k:"deref",p:R("+",{...c},w(a.get(l)),v),t:l.t},r:{k:"sym",s:l,off:0,t:l.t}}})}s.locals=s.locals.filter((l)=>!a.has(l)||l.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:r,size:i}}var ei=(t)=>t.a==="m"||t.b==="m";function vs(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,c)=>a.op==="label"&&s.set(a.to,c));let n=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},r=[],i=!1;for(let a=0;a<t.length;a++){let c=t[a];if(c.op==="label")i=!1;else if(i&&c.asm===void 0){e=!0;continue}if(c.asm!==void 0){i=!1,r.push(c);continue}if((c.op==="jmp"||It(c))&&s.has(c.to)){let l=n(s.get(c.to)),u=t[l];if(l===n(a+1)||u===c){if(u!==c){e=!0;continue}}else if(u&&u.asm===void 0){if(u.op==="jmp"&&u.to!==c.to)c={...c,to:u.to,uses:u.uses,defs:u.defs},e=!0;else if(u.op==="ret")c=c.op==="jmp"?{...u}:{op:"r"+c.op.slice(1),uses:u.uses},e=!0}let f=t[a+1];if(It(c)&&f?.op==="jmp"&&f.asm===void 0&&!f.defs&&n(a+2)===n(s.get(c.to)??-1)&&s.has(c.to))c={...c,op:"j"+hs[c.op.slice(1)],to:f.to},a++,e=!0;else if(It(c)&&f?.op==="ret"&&f.asm===void 0&&n(a+2)===n(s.get(c.to)??-1)&&s.has(c.to))c={op:"r"+hs[c.op.slice(1)],uses:f.uses},a++,e=!0}if(r.push(c),Ee(c))i=!0}let o=new Set;for(let a of r){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((c)=>o.add(c))}t=r.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class Ae{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let r of e.slots.keys())this.bit.set(r,1n<<BigInt(s++));let n=!0;while(n){n=!1;let r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(r=this.out(o,r),this.after[i]=r,r=this.before(o,r),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==r.regs||a.slots!==r.slots)this.labels.set(o.to,r),n=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let n of t.targets??[]){let r=this.target(n);s={regs:s.regs|r.regs,slots:s.slots|r.slots}}return s}if(It(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let n of t.list)if(n==="bc")s|=$t;else e|=this.bit.get(n)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:n}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~Lt(t).defs|(t.ret??0),slots:n&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:n|a.slots&o.slots}}s=ds(t,s);let r=t.mem,i=r?.sym!==void 0?this.bit.get(r.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))n|=i;else if(r.n===0&&r.size>=this.ctx.slots.get(r.sym))n&=~i}for(let o of t.argSlots??[])n|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=Wt;return{regs:s,slots:n}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var jn=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function Rn(t,e){let s=new Ae(t,e),n=[],r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,r);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let c=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",l=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,u=Lt(o);if(c?l&&(u.defs&a.regs)===0&&o.op!=="call":jn.has(o.op)&&(u.defs&a.regs)===0){r=a;continue}if(o.op==="mov"&&o.a===o.b){r=a;continue}}n.push(o),r=s.before(o,a)}return n.reverse()}var si=0,G=()=>"v"+ ++si,le=["a","b","c","d","e","h","l"],Bt={b:["b","c"],d:["d","e"],h:["h","l"]},Le=()=>({r:Object.fromEntries(le.map((t)=>[t,G()])),mem:new Map,stack:[],cy0:!1}),Dn=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function Nn(t,e){let s={};for(let i of le)s[i]=t.r[i]===e.r[i]?t.r[i]:G();let n=new Map;for(let[i,o]of t.mem)if(e.mem.get(i)===o)n.set(i,o);let r=[];if(t.stack.length===e.stack.length)t.stack.forEach((i,o)=>r.push([i[0]===e.stack[o][0]?i[0]:G(),i[1]===e.stack[o][1]?i[1]:G()]));return{r:s,mem:n,stack:r,z:t.z===e.z?t.z:void 0,cy0:t.cy0&&e.cy0}}var ze=(t)=>"#"+(t&255);function Hn(t){return t.sym===void 0?[ze(t.n>>8),ze(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function ni(t){if(t.sym===void 0)return ze(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function Ce(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,n]=e.slice(1).split("|");return{sym:s,n:+n}}}var xe=(t,e=0)=>`${t.sym??""}|${t.n+e}`;function ri(t,e){let s=new Ae(t,e),n=new Map;t.forEach((u,f)=>u.op==="label"&&n.set(u.to,f));let r=new Set;t.forEach((u,f)=>{if(u.op==="label")return;if(u.to!==void 0&&n.has(u.to)&&n.get(u.to)<=f)r.add(u.to);if(u.asm!==void 0&&u.to!==void 0)r.add(u.to);u.targets?.forEach((p)=>r.add(p))});let i=new Map,o=new Map,a=Le(),c=[],l=(u)=>e.slots.has(u.slice(0,u.indexOf("|")));for(let u=0;u<t.length;u++){let f=t[u];if(f.op==="label"){let _=i.get(f.to);if(f.asm!==void 0||r.has(f.to))a=Le();else if(_)a=a?Nn(a,_):_;else if(!a)a=Le();c.push(f);continue}if(!a)a=Le();let p=a,h=p.r,d=s.after[u].regs,b=(_)=>(d&_)===0,g=(_,E=!1)=>{p.z=_,p.cy0=E},T=()=>{for(let _ of[...p.mem.keys()])if(!l(_))p.mem.delete(_)},x=(_,E)=>{if(!_)return T();if(_.sym===void 0)T();E.forEach((A,F)=>_.vol?p.mem.delete(xe(_,F)):p.mem.set(xe(_,F),A))},y=(_,E=0)=>{if(!_||_.vol)return G();let A=xe(_,E),F=p.mem.get(A);if(F===void 0)p.mem.set(A,F=G());return F},C=()=>f.mem??(()=>{let _=Ce(h.h,h.l);return _&&_.sym!==void 0?{sym:_.sym,n:_.n,size:1,vol:f.vol}:void 0})(),M=(_,E)=>le.find((A)=>A!==E&&h[A]===_);if(f.asm!==void 0||f.op==="raw"){let _=Lt(f);for(let E of le)if(_.defs&jt[E])h[E]=G();if(g(void 0),T(),p.stack=[],f.to!==void 0&&n.has(f.to))i.set(f.to,Le());if(c.push(f),Ee(f))a=null;continue}switch(f.op){case"mov":{if(f.a==="m"){x(C(),[h[f.b]]);break}let _=f.b==="m"?y(C()):h[f.b];if(h[f.a]===_&&!f.vol)continue;if(f.b==="m"&&!f.vol){let E=M(_);if(E){h[f.a]=_,c.push(k(f.a,E));continue}}h[f.a]=_;break}case"mvi":{let _=ni(f.imm);if(f.a==="m"){x(C(),[_]);let A=M(_);if(A&&!f.vol){c.push({...k("m",A),mem:f.mem});continue}break}if(h[f.a]===_)continue;let E=M(_);if(h[f.a]=_,E){c.push(k(f.a,E));continue}break}case"lxi":{if(f.a==="sp")break;let[_,E]=Hn(f.imm),[A,F]=Bt[f.a],V=Ce(h[A],h[F]),Y=[h[A],h[F]];if(h[A]=_,h[F]=E,Y[0]===_&&Y[1]===E)continue;if(V&&V.sym===f.imm.sym){let H=f.imm.n-V.n<<16>>16;if(H!==0&&Math.abs(H)<=2){for(let U=0;U<Math.abs(H);U++)c.push(m(H>0?"inx":"dcx",f.a));continue}}if(Y[0]===_||E[0]==="#"&&_[0]==="#"&&Y[1]===E){let[H,U,xt]=Y[0]===_?[F,E,"lo"]:[A,_,"hi"];h[H]="";let ut=M(U);h[H]=U,c.push(ut?k(H,ut):f.imm.sym===void 0?B(H,+U.slice(1)):B(H,{...f.imm,part:xt}));continue}break}case"lda":{let _=y(f.mem);if(h.a===_)continue;let E=M(_);if(h.a=_,E){c.push(k("a",E));continue}let A=Ce(h.h,h.l);if(A&&A.sym===f.mem.sym&&A.n===f.mem.n){c.push({...k("a","m"),mem:f.mem,vol:f.mem.vol});continue}break}case"sta":{if(!f.mem.vol&&p.mem.get(xe(f.mem))===h.a)continue;x(f.mem,[h.a]);break}case"lhld":{let _=y(f.mem),E=y(f.mem,1);if(h.l===_&&h.h===E)continue;if(h.d===E&&h.e===_){if(b(W)||h.h===h.d&&h.l===h.e)[h.d,h.e,h.h,h.l]=[h.h,h.l,E,_],c.push(m("xchg"));else h.h=E,h.l=_,c.push(k("h","d"),k("l","e"));continue}if(h.b===E&&h.c===_){h.h=E,h.l=_,c.push(k("h","b"),k("l","c"));continue}let A=Ce(E,_);if(h.h=E,h.l=_,A){c.push(K("h",A));continue}break}case"shld":{if(!f.mem.vol&&p.mem.get(xe(f.mem))===h.l&&p.mem.get(xe(f.mem,1))===h.h)continue;x(f.mem,[h.l,h.h]);break}case"ldax":h.a=G();break;case"stax":T();break;case"xchg":if([h.d,h.e,h.h,h.l]=[h.h,h.l,h.d,h.e],h.d===h.h&&h.e===h.l)continue;break;case"xra":case"sub":if(f.a==="a"){if(h.a==="#0"&&b(J))continue;h.a="#0",g("#0",!0)}else{if(f.a==="m")y(C());h.a=G(),g(h.a,f.op==="xra")}break;case"ora":case"ana":if(f.a==="a"){if(p.z===h.a&&(b(se)||p.cy0))continue;g(h.a,!0)}else h.a=G(),g(h.a,!0);break;case"ani":case"ori":case"xri":h.a=G(),g(h.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":h.a=G(),g(h.a);break;case"cmp":case"cpi":g(void 0);break;case"inr":case"dcr":{let _=p.cy0,E=G();if(f.a==="m")x(C(),[E]);else{let A=f.op==="inr"?1:-1;h[f.a]=h[f.a][0]==="#"?ze(+h[f.a].slice(1)+A):E}g(f.a==="m"?E:h[f.a],_);break}case"inx":case"dcx":{if(f.a==="sp"){p.stack=[];break}let[_,E]=Bt[f.a],A=Ce(h[_],h[E]);if(A)[h[_],h[E]]=Hn({...A,n:A.n+(f.op==="inx"?1:-1)});else h[_]=G(),h[E]=G();break}case"dad":h.h=G(),h.l=G(),p.cy0=!1;break;case"rlc":case"rrc":case"ral":case"rar":h.a=G(),p.cy0=!1;break;case"cma":h.a=h.a[0]==="#"?ze(~+h.a.slice(1)):G();break;case"push":p.stack.push(f.a==="psw"?[h.a,G()]:[h[Bt[f.a][0]],h[Bt[f.a][1]]]);break;case"pop":{let _=p.stack.pop()??[G(),G()];if(f.a==="psw")h.a=_[0],g(void 0);else h[Bt[f.a][0]]=_[0],h[Bt[f.a][1]]=_[1];break}case"save":if(o.set(f.id,Dn(p)),f.list.some((_)=>_!=="bc"))h.h=G(),h.l=G();break;case"restore":{let _=o.get(f.id),E=Lt(f).defs;for(let A of le)if(E&jt[A])h[A]=G();for(let A of f.list)if(A==="bc")h.b=_?.r.b??G(),h.c=_?.r.c??G();else for(let F of[0,1]){let V=_?.mem.get(`${A}|${F}`);if(V)p.mem.set(`${A}|${F}`,V);else p.mem.delete(`${A}|${F}`)}p.stack=_?.stack.slice()??[];break}case"call":{let _=Lt(f).defs;for(let E of le)if(_&jt[E])h[E]=G();if(g(void 0),f.stackArgs)p.stack=[];if(!f.pure)T();if(f.reenters)p.mem.clear();break}default:{if(It(f)||Ye(f))break;let _=Lt(f).defs;for(let E of le)if(_&jt[E])h[E]=G();if(_&J)g(void 0);if(f.op==="sphl"||f.op==="xthl")p.stack=[]}}if(c.push(f),f.to!==void 0&&(f.op==="jmp"||It(f))&&!r.has(f.to)){let _=i.get(f.to);i.set(f.to,_?Nn(_,p):Dn(p))}if(Ee(f))a=null}return c}function ii(t,e){let s=new Ae(t,e),n=[],r=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!r(o)){n.push(o);continue}let a=t[i+1],c=t[i+2],l=(u,f)=>(s.after[i+u].regs&f)===0;if(r(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&l(1,W))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&l(1,N)){n.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&l(1,N)){n.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let u=Object.entries(Bt).find(([,f])=>f[0]===o.a&&f[1]===a.a||f[1]===o.a&&f[0]===a.a);if(u){let[f,p]=u[1][0]===o.a?[o,a]:[a,o];n.push(K(u[0],(f.imm.n&255)<<8|p.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&r(c)&&c.op==="mov"&&c.a===o.b&&c.b==="a"){if(n.push(m(a.op,o.b)),!l(2,P))n.push(k("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="a"&&c.b==="m"&&o.a==="h"&&a.a==="l"&&l(2,N)){let u=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(u){n.push({op:"ldax",a:u,vol:c.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="m"&&c.b==="a"&&o.a==="h"&&a.a==="l"&&l(2,N)){let u=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(u){n.push({op:"stax",a:u,vol:c.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&ei(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(r(c)&&c.op==="xchg"){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(l(1,W|N)){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&l(1,P)&&!o.mem?.vol){n.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&l(1,P)){n.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&l(1,jt[o.a])){n.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[u,f]=Bt[o.a],[p,h]=Bt[a.a];n.push(k(p,u),k(h,f))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let u=i+1,f=0,p=0;while(u<t.length&&r(t[u])&&t[u].op!=="push"&&t[u].op!=="pop"&&jn.has(t[u].op)&&u-i<12)f|=Lt(t[u]).defs,p|=Lt(t[u]).uses,u++;let h=t[u];if(r(h)&&h.op==="pop"&&h.a!=="psw"){let d=Ht[h.a];if(h.a===o.a&&(f&d)===0){t[u]=m("nop");continue}if(h.a!==o.a&&((f|p)&d)===0){let[b,g]=Bt[o.a],[T,x]=Bt[h.a];if((o.a==="h"&&h.a==="d"||o.a==="d"&&h.a==="h")&&(s.after[i].regs&Ht[o.a])===0)n.push(m("xchg"));else n.push(k(T,b),k(x,g));t[u]=m("nop");continue}}}if(o.op==="nop")continue;if(o.op==="cpi"&&o.imm.n===0){n.push(m("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&o.imm.n===0&&!o.imm.sym&&l(0,J)){n.push(m("xra","a"));continue}if(o.op==="adi"&&o.imm.n===1||o.op==="sui"&&o.imm.n===1){if(l(0,se)){n.push(m(o.op==="adi"?"inr":"dcr","a"));continue}}if(o.op==="adi"&&o.imm.n===255||o.op==="sui"&&o.imm.n===255){if(l(0,se)){n.push(m(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&o.imm.n===255||(o.op==="ori"||o.op==="xri")&&o.imm.n===0)&&l(0,J))continue;n.push(o)}return n}var oi=(t)=>t.reduce((e,s)=>e+de(s),0),ai=(t)=>t.length*1e5+oi(t);function ys(t,e){t=t.map((n)=>({...n}));let s=-1;for(let n=0;n<12;n++){t=vs(t),t=ri(t,e),t=Rn(t,e),t=ii(t,e);let r=ai(t);if(r===s)break;s=r}return vs(Rn(t,e))}function ws(t,e,s){let n=new Ae(t,e),r=new Map;for(let o of t){if(o.op!=="restore")continue;let a=n.restores.get(o.id);r.set(o.id,o.list.filter((c)=>c==="bc"?(a.regs&$t)!==0:(a.slots&(n.bit.get(c)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of r.get(o.id)??[])if(a==="bc")i.push(m("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},m("push","h"));else if(o.op==="restore"){let a=[...r.get(o.id)].reverse(),l=a.some((p)=>p!=="bc")&&((o.ret??0)&N)!==0,u=l&&((o.ret??0)&W)!==0,f=(p,h)=>({op:p,mem:{sym:"__lret",n:h,size:2}});if(u)i.push(f("shld",0),m("xchg"),f("shld",2));else if(l)i.push(m("xchg"));for(let p of a)if(p==="bc")i.push(m("pop","b"));else i.push(m("pop","h"),{op:"shld",mem:{sym:p,n:0,size:2}});if(u)i.push(f("lhld",2),m("xchg"),f("lhld",0));else if(l)i.push(m("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return vs(i)}var Pn=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),Un=new Set(["const","volatile","restrict","register","auto","inline","__inline"]),ci=new Set(["typedef","static","extern"]),Bn=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),li={A:Z,B:Z,C:Z,D:Z,E:Z,H:Z,L:Z,BC:v,DE:v,HL:v,SP:v,CY:Be,ZF:Be},fi={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},ui=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class Es{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:Z},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Et(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Pn.has(e.s)||Un.has(e.s)||ci.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:j},s=[],n,r=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")r=!0;else if(a.s==="const")i=!0;else if(Un.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,n=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,n=this.enumType();continue}else if(Pn.has(a.s))s.push(a.s);else{let c=this.find(a.s);if(c?.kind!=="typedef"||n||s.length)break;n=c.t}this.p++}if(s.length){if(n)this.fail("conflicting types",o);let a=(c)=>s.includes(c);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((c)=>c==="long").length>1)this.fail("long long is not supported",o);if(a("void"))n=dt;else if(a("_Bool"))n=Be;else if(a("char"))n=a("signed")?Ue:Z;else if(a("long"))n=a("unsigned")?Yt:Vt;else n=a("unsigned")?v:j}if(!n){if(!t&&!e.static&&!e.extern&&!e.typedef&&!r&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);n=j}return e.t=r||i?{...n,vol:r||n.vol,konst:i||n.konst}:n,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),n=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!n){if(n={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,n)}if(this.is("{")){if(n.fields)this.fail(`${e} is already defined`);this.p++;let r=[],i=0,o=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let a=this.specifiers();do{let c=(l,u)=>{if(u.k==="func"||u.k==="void"||u.k==="arr"&&u.n<0||u.k==="struct"&&!u.tag.fields)this.fail(`field ${l} has an incomplete type`);if(r.some((f)=>f.name===l))this.fail(`duplicate field ${l}`);r.push({name:l,t:u,off:t?0:i}),i+=z(u),o=t?Math.max(o,z(u)):i};if(this.is(";")&&a.t.k==="struct"&&a.t.tag.fields){let l=t?0:i;for(let u of a.t.tag.fields)r.push({...u,off:l+u.off});i+=z(a.t),o=t?Math.max(o,z(a.t)):i}else{let l=this.declarator(a.t);if(this.is(":"))this.fail("bit-fields are not supported");c(l.name,l.t)}}while(this.accept(","));this.expect(";")}n.fields=r,n.size=o}return{k:"struct",tag:n}}enumType(){if(this.tok.k==="id")this.p++;if(this.accept("{")){let t=0;while(!this.accept("}")){let e=this.tok,s=this.ident();if(this.accept("="))t=this.constant();if(this.declare({name:s,asm:"",kind:"enum",t:j,v:qe(t,j)},e),t++,!this.is("}"))this.expect(",")}}return j}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in nt))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&Bn.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=nt.psw&-2;while(!this.is(")"))if(t.clobbers|=nt[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,n="",r=()=>{if(this.accept("*")){let u=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))u=this.toks[this.p++].s==="volatile"||u;let f=r();return(p)=>f(u?{k:"ptr",to:p,vol:u}:yt(p))}let a=(u)=>u;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=r(),this.expect(")");else if(this.tok.k==="id"&&!Bn.has(this.tok.s))n=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let c=()=>{if(this.accept("[")){let u=this.is("]")?-1:this.constant();if(u===0)this.fail("an array cannot be empty");this.expect("]");let f=c();return(p)=>{let h=f(p);if(h.k==="func"||h.k==="void")this.fail(`array of ${q(h)}`,s);return{k:"arr",of:h,n:u,vol:h.vol,konst:h.konst}}}if(this.accept("(")){let u=this.params(),f=c();return(p)=>{let h=f(p);if(h.k==="arr"||h.k==="func")this.fail(`a function cannot return ${q(h)}`,s);return{k:"func",ret:h,...u}}}return(u)=>u},l=c();return(u)=>a(l(u))},i=r()(t),o=this.attributes();if(i.k==="func"&&D(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:n,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:j});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let n=this.declarator(s.t),r=t.find((i)=>i.name===n.name)??this.fail(`${n.name} is not a parameter`,n.at);r.t=this.decay(n.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),n=this.declarator(s.t,!0),r=this.decay(n.t);if(r.k==="struct"&&n.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",n.at);if(r.k==="void")this.fail("a parameter cannot be void",n.at);if(D(r)&&n.attrs.reg)this.fail("a long does not fit in one register pair",n.at);t.push({name:n.name||void 0,t:r,reg:n.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return yt(t.of);if(t.k==="func")return yt(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let n=this.declareFunction(s);if(this.is("{"))return this.functionBody(n,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],n=s.names.get(t.name);if(n){if(n.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=n.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>z(o.t)!==z(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);return n.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},n.naked||=t.attrs.naked,n.format||=t.attrs.format,n.at=n.t.at,n}let r={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,r),this.globals.push(r),r}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let n={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=n,t.defined=!0,this.fn=n,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,n.params.push(o)}this.expect("{"),n.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let r=++this.clock;for(let i of n.params)i.scope=[0,r];this.fn=void 0}local(t,e,s){let n={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(n),this.declare(n,s)}globalVar(t,e,s=!1){let n=this.scopes.at(-1),r=n.names.get(e.name);if(r){if(r.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(z(r.t)!==z(e.t)&&r.t.k==="arr"&&r.t.n<0)r.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;r={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},n.names.set(e.name,r),this.globals.push(r)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(r.align&&(r.align&r.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(r.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(r.init)this.fail(`${e.name} is already initialized`,e.at);let i=[],o=this.initializer(r.t,(a,c,l,u)=>i.push(...this.dataItem(a,c,l,u)));if(r.t.k==="arr"&&r.t.n<0)r.t={...r.t,n:o};r.init=i,r.defined=!0}else if(!t.extern)r.defined=!0;if(r.defined&&r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return r}dataItem(t,e,s,n){let r=L(s,e),i=z(e);if(r.k==="num"&&D(e))return[{off:t,size:2,n:r.v&65535},{off:t+2,size:2,n:r.v>>>16&65535}];if(r.k==="num")return[{off:t,size:i,n:r.v}];let o=r;while(o.k==="cast")o=o.e;if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",n);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",n)}initializer(t,e){let s,n=(a,c)=>{let l=s?.at??this.tok;if(a.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){s??={e:this.assignment(),at:l};let p=s.e;if(p.t.k==="struct"&&p.t.tag===a.tag)return s=void 0,e(c,a,p,l),1}if(a.k==="arr"&&!s){let p=this.is("{")&&this.toks[this.p+1].k==="str"&&a.of.k==="int"&&a.of.size===1;if(p)this.p++;if(this.tok.k==="str"&&a.of.k==="int"&&a.of.size===1){let h=this.stringBytes();if(p)this.accept(","),this.expect("}");let d=a.n<0?h.length+1:a.n;if(h.length>d)this.fail("the string is longer than the array",l);for(let b=0;b<Math.min(d,h.length+1);b++)e(c+b,a.of,w(h[b]??0,Z),l);return d}}if(a.k==="arr"||a.k==="struct"){let p=!s&&this.accept("{");if(!p&&c===0&&this.depthOfInit===0)this.fail("expected { in the initializer");this.depthOfInit++;let h=r(a,c,p);return this.depthOfInit--,h}let u=!s&&this.accept("{"),f=this.value(s?.e??this.assignment());if(s=void 0,u)this.accept(","),this.expect("}");return this.checkAssign(a,f,l),e(c,a,f,l),1},r=(a,c,l)=>{let u=a.k==="struct"?a.tag.fields:void 0,f=u?a.k==="struct"&&a.tag.union?1:u.length:a.n,p=0,h=0;while(s||!this.is("}")){if(s);else if(l&&this.is("[")&&!u)this.p++,p=this.constant(),this.expect("]"),this.expect("=");else if(l&&this.is(".")&&u){this.p++;let d=this.ident();if(p=u.findIndex((b)=>b.name===d),p<0)this.fail(`no field ${d}`);this.expect("=")}else if(f>=0&&p>=f){if(!l)return h;this.fail("too many initializers")}if(u)n(u[p].t,c+u[p].off);else{let d=a.of;n(d,c+p*z(d))}if(p++,h=Math.max(h,p),!l&&f>=0&&p>=f)return h;if(!s&&!this.is("}"))this.expect(",")}if(l)this.expect("}");return h},i=this.depthOfInit;this.depthOfInit=0;let o=n(t,0);return this.depthOfInit=i,o}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:Z,n:t.length+1},defined:!0,init:[...t,0].map((n,r)=>({off:r,size:1,n}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&this.scopes[0].names.has(s.name))this.scopes.at(-1).names.set(s.name,this.scopes[0].names.get(s.name));else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let n=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(n).map((r)=>({k:"expr",e:r})))}while(this.accept(","));this.expect(";")}initialize(t){if(wt(t.t)){let a=this.accept("{"),c=this.tok,l=this.value(this.assignment());if(a)this.accept(","),this.expect("}");return this.checkAssign(t.t,l,c),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:L(l,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let a=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),a)]}let e=[],s=[],n=[],r=new Set,i=this.initializer(t.t,(a,c,l,u)=>{if(c.k==="struct"){n.push(this.assignTo({k:"sym",s:t,off:a,t:c},l,u));for(let p=0;p<z(c);p++)r.add(a+p);return}let f=L(l,c);if(f.k==="num"||f.k==="addr"&&!f.s.local)s.push(...this.dataItem(a,c,f,u));else{n.push({k:"assign",t:c,l:{k:"sym",s:t,off:a,t:c},r:f});for(let p=0;p<z(c);p++)r.add(a+p)}});if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let o=z(t.t);if(s.length===0&&r.size>=o);else if(o<=2)for(let a=0;a<o;a++){let c=s.find((l)=>l.off===a&&l.size===1);if(c)e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:w(c.n,Z)});else if(!s.some((l)=>l.off===a)&&!r.has(a)&&!s.some((l)=>l.off===a-1&&l.size===2))e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:w(0,Z)});else s.filter((l)=>l.off===a).forEach((l)=>e.push({k:"assign",t:v,l:{k:"sym",s:t,off:a,t:v},r:l.sym?{k:"addr",s:l.sym,off:l.n,t:v}:w(l.n,v)}))}else{let a={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(a),e.push({k:"copy",t:dt,l:{k:"addr",s:t,off:0,t:v},r:{k:"addr",s:a,off:0,t:v},n:o})}return[...e,...n]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),n=this.statement(),r=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:n,b:r}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let n=this.condition();return this.expect(";"),{k:"do",c:n,body:s}}case"for":{this.p++,this.expect("("),this.push();let s;if(this.startsType()){let o=[];this.localDecl(o),s={k:"block",list:o}}else if(!this.accept(";"))s={k:"expr",e:this.expression()},this.expect(";");let n=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let r=this.is(")")?void 0:this.expression();this.expect(")");let i=this.loopBody();return this.pop(),{k:"for",init:s,c:n,step:r,body:i}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let n={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(n),n.body=this.statement(),this.switches.pop(),n}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let n=[],r=this.newLabel();if(t.s==="case"){let i=qe(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:r})}else{if(s.def)this.fail("default is repeated",t);s.def=r}if(this.expect(":"),n.push({k:"case",label:r}),!this.is("}"))this.item(n);return{k:"block",list:n}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let n=this.fn.sym.t.ret;if(n.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(n,s,t),{k:"return",e:this.convert(s,n)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((n)=>n.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(r,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(n,r)=>{let i=this.expandMacros(ne(r,e.file).map((c)=>({...c,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${r}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:v};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${r}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=yt(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:L(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),n={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(n);let r=this.lvalueOf(n);return{k:"comma",l:{k:"assign",t:t.t,l:r,r:t},r:{...r},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!wt(t.t))this.fail(`${q(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${q(t.t)}`);return t.t.size===1?L(t,j):t}count(t){return t=this.promote(t),D(t.t)?L(t,v):t}common(t,e){t=this.promote(t),e=this.promote(e);let n=D(t.t)||D(e.t)?[t,e].some((r)=>D(r.t)&&!_t(r.t))?Yt:Vt:_t(t.t)&&_t(e.t)?j:v;return[L(t,n),L(e,n),n]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let n=this.value(e).t;if(n.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||n.k==="struct"){if(t.k!=="struct"||n.k!=="struct"||t.tag!==n.tag)this.fail(`${q(n)} cannot be converted to ${q(t)}`,s)}if(t.k==="ptr"&&n.k==="int"&&e.k!=="num")this.warn(`${q(n)} used as ${q(t)} without a cast`,s);if(t.k==="int"&&n.k==="ptr")this.warn(`${q(n)} used as ${q(t)} without a cast`,s);if(t.k==="ptr"&&n.k==="ptr"&&t.to.k!=="void"&&n.to.k!=="void"&&t.to.k!=="func"&&q(t.to).replace("signed ","")!==q(n.to).replace("signed ",""))this.warn(`${q(n)} used as ${q(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.assignTo(n,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:L(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(nt[t.toLowerCase()]&$t)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!ui.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let n=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.compoundAssign(n,r,s,e));return this.compoundAssign(n,t,s,e)}compoundAssign(t,e,s,n){if(!this.isLvalue(e)||!wt(e.t))this.fail("this cannot be assigned to",n);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",n);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,n),n);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${n.s}`,n);let a=R("*",L(this.promote(s),j),w(z(e.t.to)),j);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:v,t:e.t}}let r=t==="<<"||t===">>",[,i,o]=r?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let n=this.value(this.ternary()),r=this.truth(t),i;if(s.t.k==="int"&&n.t.k==="int")[s,n,i]=this.common(s,n);else if(s.t.k==="ptr")i=s.t,n=L(n,i);else if(n.t.k==="ptr")i=n.t,s=L(s,i);else if(s.t.k==="void"&&n.t.k==="void")i=dt;else if(s.t.k==="struct"&&n.t.k==="struct"&&s.t.tag===n.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(r.k==="num")return r.v?s:n;return{k:"sel",c:r,a:s,b:n,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,n=s.k==="op"?fi[s.s]:void 0;if(!n||n<t)return e;this.p++;let r=this.binaryExpr(n+1);e=this.binaryOp(s.s,e,r,s)}}binaryOp(t,e,s,n){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return w(t==="&&"?0:1);return kt("!=",s,w(0,s.t.k==="ptr"?v:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:j}}e=this.value(e),s=this.value(s);let r=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(r){if(!wt(e.t)||!wt(s.t))this.fail(`bad operands of ${t}`,n);return kt(t,L(e,v),L(s,v))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return w((e.off-s.off)/z(e.t.to));let c=R("-",L(e,v),L(s,v),j);return R("/",c,w(z(e.t.to)),j)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${q(e.t.to)} is incomplete`,n);let c=R("*",L(this.promote(s),j),w(z(e.t.to)),j);return R(t,e,c,e.t)}this.fail(`bad operands of ${t}: ${q(e.t)} and ${q(s.t)}`,n)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${q(e.t)} and ${q(s.t)}`,n);if(t==="<<"||t===">>")return e=this.promote(e),R(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",n);return r?kt(t,i,o):R(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:yt(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:yt(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${q(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?w(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?w(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,we(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!wt(e)||!wt(s.t))this.fail(`${q(s.t)} cannot be converted to ${q(e)}`,t);return L(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${q(e)} is not known`,t);return w(z(e),v)}return this.postfix()}increment(t,e,s,n){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,n));if(!this.isLvalue(t)||!wt(t.t))this.fail("this cannot be incremented",n);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",n);let r=e*(t.t.k==="ptr"?z(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,n);return this.assignTo(t,R("+",L(t,z(t.t)===1?j:v),w(r),v),n)}return{k:"inc",l:t,d:r,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${q(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},o=[],a=this.initializer(t,(c,l,u,f)=>o.push(...this.dataItem(c,l,u,f)));if(t.k==="arr"&&t.n<0)i.t={...t,n:a};return i.init=o,this.globals.push(i),this.lvalueOf(i)}let n={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(n),this.literals.add(n),{k:"comma",l:this.initialize(n).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(n),t:n.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${q(t.t)} has no fields`,e);let n=t.t.tag.fields?.find((o)=>o.name===s);if(!n)return this.fail(`${q(t.t)} has no field ${s}`,e);let r=t.t.vol?{...n.t,vol:!0}:n.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+n.off,t:r};if(o.k==="deref")return{k:"deref",p:R("+",o.p,w(n.off),o.p.t),t:r};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:r};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],n=[];if(!this.accept(")")){do n.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let r=this.value(t),i=r.t.k==="ptr"&&r.t.to.k==="func"?r.t.to:r.t.k==="func"?r.t:void 0;if(!i)return this.fail(`${q(t.t)} is not a function`,e);let o=r.k==="addr"&&r.s.kind==="func"?r.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:r,ft:{...i,params:s.map((c)=>({t:c.t.k==="int"?this.promote(c).t:c.t}))},args:s.map((c)=>c.t.k==="int"?this.promote(c):c),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((c,l)=>{if(l>=i.params.length){if(!wt(c.t))this.fail(`${q(c.t)} cannot be a variable argument`,n[l]);return c.t.k==="int"?this.promote(c):c}return this.checkAssign(i.params[l].t,c,n[l]),this.convert(c,i.params[l].t)});return{k:"call",f:o,p:o?void 0:r,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],n=[];for(let r=0;r<t.length;r++){if(t[r]!==37){n.push(t[r]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(r+1,r+24)))??this.fail("bad printf format",e);if(r+=i[0].length,i[5]==="%"){n.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(n,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),n=[]}return[...s,n]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((n)=>n.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,n){let r=e.params.findIndex((l)=>l.name==="format"),i=this.literal(s[r]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,n).filter((l)=>!Array.isArray(l));if(o.some((l)=>l.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,c=(l,u,f)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,n);if(!u(s[a]))this.fail(`${l} does not fit ${q(s[a].t)}`,n);if(f)s[a]=L(s[a],f);a++};for(let l of o){for(let f of[l.width,l.precision])if(f==="*")c("*",(p)=>p.t.k==="int",j);let u="di".includes(l.kind);if(l.kind==="s")c("%s",(f)=>f.t.k==="ptr");else{let f=s[a];if(f&&D(f.t)&&!l.long&&f.k!=="num")this.warn(`%${l.kind} prints only the low 16 bits of a long: use %l${l.kind}`,n);c("%"+l.kind,(p)=>wt(p.t),l.long?u?Vt:Yt:u||l.kind==="c"?j:v)}}if(a<s.length)this.fail(`${t} has too many arguments`,n)}printf(t,e){let s=this.literal(t[0]),n=s&&this.conversions(s,e),r=(u)=>!/[-+ ]/.test(u.flags)&&u.width!=="*"&&+u.width<256&&u.precision===void 0&&u.kind!=="p"&&u.kind!=="o"&&!(u.kind==="c"&&u.width)&&!(u.kind==="x"&&!u.long&&!["","2","4"].includes(u.width)),i=(u)=>this.scopes[0].names.get(u)??this.fail(`${u} is missing: include <stdio.h>`,e);if(!n||!n.every((u)=>Array.isArray(u)||r(u))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let u=i("__pf_printf"),f=u.t;this.format("printf",f,t,e);let p=t.slice(1).map((h)=>{if(!wt(h.t))this.fail(`${q(h.t)} cannot be a variable argument`,e);return h.t.k==="int"?this.promote(h):h});return{k:"call",f:u,ft:f,args:[L(t[0],f.params[0].t),...p],t:f.ret}}t.shift();let o=[],a=(u,...f)=>{let p=i(u),h=p.t;o.push({k:"call",f:p,ft:h,args:f.map((d,b)=>L(d,h.params[b].t)),t:h.ret})},c=[],l=()=>{if(c.length===1)a("__pf_chr",w(c[0],Z));else if(c.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(c))));c=[]};for(let u of n){if(Array.isArray(u)){for(let x of u)x===10?c.push(13,10):c.push(x);continue}let{kind:f}=u,p=t.shift()??this.fail("printf has too few arguments",e),h=+u.width,d=w(u.flags.includes("0")?48:32,Z),b=w(h,Z);if("diux".includes(f)&&p.t.k!=="int"&&p.t.k!=="ptr")this.fail(`%${f} needs an integer`,e);let g=p.t.k==="int"?this.promote(p):p,T="di".includes(f);if(D(g.t)&&!u.long&&g.k!=="num"&&"dixu".includes(f))this.warn(`%${f} prints only the low 16 bits of a long: use %l${f}`,e);if(u.long)if(l(),f==="x")a("__pf_hexl",L(g,Yt),b,d);else if(T&&!(_t(g.t)&&O(g)[0]>=0))a("__pf_long",L(g,Vt),b,d);else a("__pf_ulong",L(g,Yt),b,d,w(0,Z));else if("diu".includes(f)){l();let x=T&&_t(g.t)&&O(g)[0]>=0;if(T&&!x)h?a("__pf_intw",L(g,j),b,d):a("__pf_int",L(g,j));else h?a("__pf_unsw",L(g,v),b,d):a("__pf_uns",L(g,v))}else if(f==="x")if(l(),h===2)a("__pf_hex2",L(g,Z));else if(h===4)a("__pf_hex4",L(g,v));else a("__pf_hex",L(g,v));else if(f==="c"){if(p.t.k!=="int")this.fail("%c needs a character",e);if(p.k==="num")c.push(p.v&255);else l(),a("__pf_chr",L(p,Z))}else{if(p.t.k!=="ptr")this.fail("%s needs a string",e);l(),h?a("__pf_strw",p,b):a("__pf_str",p)}}if(l(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:dt,e:w(0)};return o.reduce((u,f)=>({k:"comma",l:u,r:f,t:dt}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,w(t.v,t.long?t.uns?Yt:Vt:t.uns?v:j);if(t.k==="chr")return this.p++,w(t.v,j);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__va_start"){let n=this.fn;if(!n||!n.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(n.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!n.va)n.va={name:"",asm:this.asmName(`_${n.sym.name}__va`),kind:"var",t:yt(Z),local:!0,scope:[0,1/0]},n.locals.push(n.va);return this.lvalueOf(n.va)}let s=li[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return w(e.v,j);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:yt(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}class Ss{reader;opts;macros=new Map;once=new Set;depth=0;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:ne(e,"<command line>",this.opts)})}run(t,e){if(++this.depth>40)throw new Et("includes are nested too deeply",e,1);let s=ne(t,e,this.opts),n=[],r=[],i=()=>r.every((l)=>l.on),o=0,a=[],c=()=>{n.push(...this.expand(a)),a=[]};while(o<s.length){let l=s[o];if(!(l.first&&l.k==="op"&&l.s==="#")){if(i())a.push(l);o++;continue}o++;let u=[];while(o<s.length&&!s[o].first)u.push(s[o++]);let f=u.shift();if(!f)continue;let p=(h)=>{throw new Et(h,f.file,f.line)};switch(f.s){case"ifdef":case"ifndef":{let d=this.macros.has(u[0]?.s??p("macro name expected"))===(f.s==="ifdef");r.push({on:d,taken:d,parent:i(),at:f});continue}case"if":{let h=i(),d=h&&this.evaluate(u,f)!==0;r.push({on:d,taken:d,parent:h,at:f});continue}case"elif":case"else":{let h=r.at(-1)??p(`#${f.s} without #if`);if(h.taken)h.on=!1;else h.on=h.parent&&(f.s==="else"||this.evaluate(u,f)!==0),h.taken=h.on;continue}case"endif":if(!r.pop())p("#endif without #if");continue}if(!i())continue;switch(c(),f.s){case"define":this.defineMacro(u,p);break;case"undef":this.macros.delete(u[0]?.s);break;case"include":{let h="",d=!1;if(u[0]?.k==="id")u.splice(0,u.length,...this.expand(u));let b=u[0];if(b?.k==="str")h=b.s.slice(1,-1);else if(b?.s==="<"){d=!0;for(let T of u.slice(1)){if(T.s===">")break;h+=T.s}}else p("file name expected after #include");let g=this.reader.read(h,f.file,d)??p(`cannot find ${h}`);if(!this.once.has(g.file))n.push(...this.run(g.text,g.file));break}case"pragma":if(u[0]?.s==="once")this.once.add(f.file);break;case"error":p("#error "+u.map((h)=>h.s).join(" "));break;case"warning":case"line":break;default:p(`unknown directive #${f.s}`)}}if(r.length)throw new Et("#if is not closed",r.at(-1).at.file,r.at(-1).at.line);return c(),this.depth--,n}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let n={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),n.params=[];while(t.length&&t[0].s!==")"){let r=t.shift();if(r.s==="...")n.variadic=!0;else if(r.k==="id")n.params.push(r.s);else if(r.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(n.variadic)n.params.push("__VA_ARGS__")}this.macros.set(s.s,n)}expand(t){let e=[],s=t.slice().reverse();while(s.length){let n=s.pop(),r=n.k==="id"?this.macros.get(n.s):void 0;if(n.k==="id"&&n.s==="__LINE__"){e.push({...n,k:"num",s:String(n.line),v:n.line});continue}if(n.k==="id"&&n.s==="__FILE__"){e.push({...n,k:"str",s:JSON.stringify(n.file),data:[...n.file].map((c)=>c.charCodeAt(0)&127)});continue}if(!r||n.hide?.has(n.s)){e.push(n);continue}let i=new Set(n.hide);if(i.add(n.s),!r.params){this.pushBody(s,this.substitute(r,[],n),n,i);continue}if(s.at(-1)?.s!=="("){e.push(n);continue}s.pop();let o=[[]],a=0;for(;;){let c=s.pop();if(!c)throw new Et(`missing ) in the call of macro ${n.s}`,n.file,n.line);if(c.k==="op"&&(c.s==="("||c.s==="["||c.s==="{"))a++;if(c.k==="op"&&c.s===")"&&a===0)break;if(c.k==="op"&&(c.s===")"||c.s==="]"||c.s==="}"))a--;if(c.k==="op"&&c.s===","&&a===0&&!(r.variadic&&o.length>=r.params.length))o.push([]);else o.at(-1).push(c)}if(r.params.length===0&&o.length===1&&o[0].length===0)o.pop();if(r.variadic&&o.length===r.params.length-1)o.push([]);if(o.length!==r.params.length)throw new Et(`macro ${n.s} takes ${r.params.length} arguments, got ${o.length}`,n.file,n.line);this.pushBody(s,this.substitute(r,o,n),n,i)}return e}pushBody(t,e,s,n){for(let r=e.length-1;r>=0;r--){let i=e[r],o=i.hide?new Set([...i.hide,...n]):n;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let n=[],r=(o)=>o?.k==="id"&&t.params?t.params.indexOf(o.s):-1,i=(o,a)=>{if(!o)return a?[a]:[];if(!a)return[o];return ne(o.s+a.s,s.file,this.opts).map((c)=>({...c,line:s.line,first:!1}))};for(let o=0;o<t.body.length;o++){let a=t.body[o];if(a.s==="#"&&t.params&&r(t.body[o+1])>=0){let l=e[r(t.body[++o])].map((u,f)=>(f&&u.space?" ":"")+u.s).join("");n.push(...ne(JSON.stringify(l),s.file,this.opts));continue}if(a.s==="##"&&a.k==="op"&&o>0&&o+1<t.body.length){let l=t.body[++o],u=r(l),f=u>=0?e[u].slice():[l];n.push(...i(n.pop(),f.shift()),...f);continue}let c=r(a);if(c<0)n.push(a);else if(t.body[o+1]?.s==="##")n.push(...e[c]);else n.push(...this.expand(e[c]))}return n}evaluate(t,e){let s=[];for(let f=0;f<t.length;f++)if(t[f].s==="defined"){let p=t[f+1]?.s==="(",h=t[f+(p?2:1)];s.push({...t[f],k:"num",v:this.macros.has(h?.s)?1:0}),f+=p?3:1}else s.push(t[f]);let n=this.expand(s),r=0,i=()=>{throw new Et("bad #if expression",e.file,e.line)},o={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},a=()=>{let f=n[r++]??i();if(f.k==="num"||f.k==="chr")return f.v;if(f.k==="id")return 0;if(f.s==="!")return a()?0:1;if(f.s==="-")return-a();if(f.s==="+")return a();if(f.s==="~")return~a();if(f.s==="("){let p=l();if(n[r++]?.s!==")")i();return p}return i()},c=(f)=>{let p=a();for(;;){let h=n[r]?.s,d=n[r]?.k==="op"?o[h]:void 0;if(!d||d<f)return p;r++;let b=c(d+1);p={"||":()=>+(!!p||!!b),"&&":()=>+(!!p&&!!b),"|":()=>p|b,"^":()=>p^b,"&":()=>p&b,"==":()=>+(p===b),"!=":()=>+(p!==b),"<":()=>+(p<b),">":()=>+(p>b),"<=":()=>+(p<=b),">=":()=>+(p>=b),"<<":()=>p<<b,">>":()=>p>>b,"+":()=>p+b,"-":()=>p-b,"*":()=>p*b,"/":()=>b?Math.trunc(p/b):i(),"%":()=>b?p%b:i()}[h]()}},l=()=>{let f=c(1);if(n[r]?.s!=="?")return f;r++;let p=l();if(n[r++]?.s!==":")i();let h=l();return f?p:h},u=l();if(r!==n.length)i();return u}}var Ve={__mul:{code:`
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
    jmp  0`}};var hi=63596;function pi(t){let e=0,s=1;for(let n of t)s=n.weight??s,e+=s*ps(n)+4*de(n);return e}function di(t,e,s){let n=(l)=>{try{let u=new gs(t,e,l,s),f={slots:u.slots,retUses:u.retUses()},p=ys(u.run(),f);if(e.sym.naked)return{code:p,cost:0,gen:u,ctx:f};return p=ys(ws(p,f,!1),f),{code:ws(p,f,!0),cost:pi(p),gen:u,ctx:f}}catch(u){if(u instanceof te)return;throw u}},r=n(new Map),i=new Map,{def:o}=e;if(!e.sym.naked&&!o.usesBC){let l=new Map;for(let d of r.code){let b=d.mem?.sym??(d.op==="lxi"?d.imm?.sym:void 0);if(b)l.set(b,(l.get(b)??0)+(d.weight??1))}let u=o.locals.filter((d)=>!d.escaped&&wt(d.t)&&z(d.t)<=2&&!d.t.vol&&!(d.onStack&&!d.param)&&l.has(d.asm)).sort((d,b)=>l.get(b.asm)-l.get(d.asm)).slice(0,8),f=(d,b)=>d.scope[0]<b.scope[1]&&b.scope[0]<d.scope[1],p=(d)=>{let b=new Map,g=h;for(let T of d)for(let x of _e(T)===1?["b","c"]:["bc"]){if([...b].some(([M,_])=>f(M,T)&&nt[_]&nt[x]))continue;if(b.has(T))continue;let y=new Map(b).set(T,x),C=n(y);if(C&&C.cost<g.cost)g=C,b=y}if(g.cost<r.cost)r=g,i=b},h=r;for(let d=0;d<Math.min(u.length,4);d++)p([u[d],...u.filter((b,g)=>g!==d)])}let a=0;for(let l of r.code)a|=Lt(l).defs|(l.op==="jmp"?l.defs??0:0);let c=e.sym.t;if(c.clobbers!==void 0)a=c.clobbers|J;return{info:e,code:r.code,defs:a&Wt,slots:r.gen.slots,tables:r.gen.tables,alloc:i}}function mi(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),n=0,r=(i)=>{if(i>n)e.push(`    ds   ${i-n}`);n=Math.max(n,i)};for(let i=0;i<s.length;){let o=s[i];r(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===n&&a.length<(o.size===1?32:8))a.push(s[i++]),n+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((c)=>c.sym?c.n?`${c.sym.asm}+${c.n}`:c.sym.asm:mt(c.n)).join(", "));else{let c=[],l="",u=()=>{if(l.length>1)c.push(`"${l}"`);else if(l)c.push(mt(l.charCodeAt(0)));l=""};for(let f of a){let p=f.n&255;if(p>=32&&p<127&&p!==34&&p!==39&&p!==92&&p!==59&&p!==47)l+=String.fromCharCode(p);else u(),c.push(mt(p))}u(),e.push("    db   "+c.join(", "))}}return r(z(t.t)),e}function qn(t,e,s={}){dn();let n=s.org??0,r=s.stack??30208,i=new Ss(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__");for(let[S,I]of Object.entries(s.defines??{}))i.define(S,I);let o=new Es(i.run(t,e),(S)=>i.expand(S)),a=o.parse(),c=Mn(a),l=new Map;for(let S of c.funcs)l.set(S.sym,di(c,S,l));let u=new Set,f=(S)=>{if(S.imm?.sym)u.add(S.imm.sym);if(S.mem?.sym)u.add(S.mem.sym);if(S.to&&S.op!=="label")u.add(S.to);if(S.argSlots?.forEach((I)=>u.add(I)),S.asm)for(let I of S.asm.match(/\b_\w+/g)??[])u.add(I)};for(let S of l.values())S.code.forEach(f);let p=new Set,h=(S)=>{if(p.has(S))return;p.add(S),Ve[S].needs?.forEach(h)};for(let S of u)if(S in Ve)h(S);let d=a.globals.filter((S)=>S.kind==="var"&&S.at===void 0),b=new Set([...u].map((S)=>S.toLowerCase())),g=new Set,T=(S)=>{if(g.has(S)||S.kind!=="var"||S.at!==void 0)return;g.add(S),S.init?.forEach((I)=>I.sym&&T(I.sym))};for(let S of d)if(b.has(S.asm.toLowerCase()))T(S);for(let S of g)if(!S.defined)throw new Te(`${S.name} is declared extern but not defined`);let x=new Map,y=new Map,C=0,M=[...c.funcs].reverse();for(let S=0;S<M.length;){let I=M.filter((ht)=>ht.scc===M[S].scc);S+=I.length;let vt=Math.max(0,...I.map((ht)=>y.get(ht)??0));for(let ht of I)for(let Ot of ht.def.locals){if(!b.has(Ot.asm.toLowerCase())||x.has(Ot.asm))continue;x.set(Ot.asm,vt),vt+=ht.recursive?Math.max(2,z(Ot.t)):_e(Ot)===1?1:z(Ot.t)}C=Math.max(C,vt);for(let ht of I)for(let Ot of ht.calls){let ee=c.byName.get(Ot);if(ee.scc!==ht.scc)y.set(ee,Math.max(y.get(ee)??0,vt))}}let _=[...g].filter((S)=>S.init),E=[...g].filter((S)=>!S.init).sort((S,I)=>(S.align??1)-(I.align??1)),A=l.get(a.names.get("main")),F=[A,...[...l.values()].filter((S)=>S!==A).reverse()],V=(S)=>{let I=[],vt=[],ht=S;for(let et of E){let Zt=et.align??1;ht=Math.ceil(ht/Zt)*Zt,vt.push({name:et.asm,address:ht,size:z(et.t)}),ht+=z(et.t)}let Ot=ht,ee=vt.map((et)=>`${et.name}: equ ${mt(et.address)}`);for(let[et,Zt]of x)ee.push(`${et}: equ ${mt(Ot+Zt)}`);if(ee.push(`__heap: equ ${mt(Ot+C)}`),I.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${mt(n)}`,"","__start:"),r)I.push(`    lxi  sp, ${mt(r)}`);if(I.push(`    lxi  h, ${mt(s.exit??hi)}`,"    push h"),E.length){let et=Ot-S;if(et<=256)I.push(`    lxi  h, ${mt(S)}`,`    mvi  b, ${et&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else I.push(`    lxi  h, ${mt(S)}`,`    lxi  b, ${mt(et)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let et of F){I.push("",`${et.info.sym.asm}:`,...et.code.map(cn));for(let Zt of et.tables)if(u.has(Zt.label))I.push(`${Zt.label}:`,...Zt.targets.map((lr)=>`    dw   ${lr}`))}for(let et of p)I.push("",`${et}:${Ve[et].code}`);if(_.length)I.push("");for(let et of _){if(et.align&&et.align>1)I.push(`    ds   (0-$)&${mt(et.align-1)}`);I.push(`${et.asm}:`,...mi(et))}return I.push("","; variables","__end:",...ee,""),{asm:I.join(`
`),end:Ot+C,bss:vt}},Y=(S)=>{let I=Gs(S).filter((ht)=>ht.data.length),vt=new Uint8Array(I.at(-1).end-n+1);for(let ht of I)vt.set(ht.data,ht.start-n);return vt},H=Y(V(16384).asm).length,U=V(n+H),xt=Y(U.asm),ut=new Map;for(let S of is(U.asm).split(`
`)){let I=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(S);if(I)ut.set(I[2],parseInt(I[1],16))}let Mt=[...o.warnings],Tt=r||30208;if(U.end>Tt-64)Mt.push(`${e}: warning: the program and its variables end at ${mt(U.end)}, too close to the stack at ${mt(Tt)}`);let zt={b:"B",c:"C",bc:"BC"};return{asm:U.asm,start:n,code:xt,end:U.end,warnings:Mt,functions:F.map((S)=>({name:S.info.sym.name,size:S.code.reduce((I,vt)=>I+de(vt),0),registers:[...S.alloc].map(([I,vt])=>`${I.name||"(temp)"}=${zt[vt]}`).join(" "),frame:S.info.recursive?"recursive":""})),map:[...[...ut].filter(([S])=>!/^l_\d+$/.test(S)).map(([S,I])=>({name:S,address:I,size:0})),...U.bss,...[...x].map(([S,I])=>({name:S,address:U.end-C+I,size:0}))].sort((S,I)=>S.address-I.address),file:(S)=>S==="bin"?xt:Qs(xt,n,n+xt.length-1,S),listing:()=>is(U.asm)}}var Wn=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var Kn=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var Yn=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var Xn=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var Gn=`#pragma once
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
`;var Zn=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
`;var Jn=`#pragma once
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
`;var Vn=`#pragma once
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
`;var Qn=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var tr=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var er=`// Register variables, inline assembler and functions with a register interface.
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
`;var sr=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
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
`;var nr=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var zi={"rk86.h":Wn,"stdarg.h":Kn,"stdbool.h":Yn,"stddef.h":Xn,"stdint.h":Gn,"stdio.h":Zn,"stdlib.h":Jn,"string.h":Vn},Qe={hello:Qn,snake:nr,lantern:tr,sieve:sr,registers:er},Ai={read(t){let e=zi[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function $i(t){let e=performance.now();try{return{output:qn(t,"source.c",{reader:Ai}),error:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof Et?s.toString():s.message,ms:performance.now()-e}}}var Fi=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),ts=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function Oi(t,e){let s=[];for(let n=0;n<t.length;n+=16){let r=[...t.slice(n,n+16)],i=r.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${ts(e+n)}  ${r.map(Fi).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var rr="rk86cc-playground-source",ar="rk86cc-playground-theme";function Ii(){try{return localStorage.getItem(ar)==="light"?"light":"dark"}catch{return"dark"}}function Mi(t){try{localStorage.setItem(ar,t)}catch{}}var ir=(t)=>document.body.classList.toggle("theme-light",t==="light");function Ri(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function Di(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var Ni=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",cr="rk86cc-handoff:",Hi=36e5;function ji(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(cr))continue;try{let{ts:n}=JSON.parse(localStorage.getItem(s)??"{}");if(!n||t-n>Hi)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var Pi=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function or(){let t=(E)=>document.getElementById(E),e=t("source"),s=t("asm"),n=t("error"),r=t("status"),i=t("bytes"),o=t("run"),a=t("download"),c=t("download-format"),l=t("example"),u=t("reset"),f=t("theme"),p=t("confirm-modal"),h=t("confirm-message"),d=t("confirm-ok"),b=t("confirm-cancel"),g=null,T=(E)=>(h.textContent=E,p.hidden=!1,d.focus(),new Promise((A)=>g=A)),x=(E)=>{p.hidden=!0;let A=g;g=null,A?.(E)};d.addEventListener("click",()=>x(!0)),b.addEventListener("click",()=>x(!1)),p.addEventListener("click",(E)=>E.target===p&&x(!1)),window.addEventListener("keydown",(E)=>{if(p.hidden)return;if(E.key==="Escape")x(!1);if(E.key==="Enter")x(!0)}),ir(Ii()),f.addEventListener("click",()=>{let E=document.body.classList.contains("theme-light")?"dark":"light";ir(E),Mi(E)});let y=async(E,A)=>{if(e.value!==E&&!await T(`Replace the editor contents with ${A}? Your current edits will be lost.`))return;e.value=E,_(),e.focus()};u.addEventListener("click",()=>void y(Qe.hello,"the hello example"));for(let E of Object.keys(Qe)){let A=document.createElement("option");A.value=E,A.textContent=`${E}.c`,l.append(A)}l.addEventListener("change",async()=>{let E=l.value;if(l.value="",E)await y(Qe[E],`examples/${E}.c`)});let C=null,M=(E,A,F="application/octet-stream")=>{let V=URL.createObjectURL(new Blob([A],{type:F})),Y=document.createElement("a");Y.href=V,Y.download=E,document.body.appendChild(Y),Y.click(),Y.remove(),setTimeout(()=>URL.revokeObjectURL(V),1e3)};a.addEventListener("click",()=>{let E=c.value,A="rk86cc-playground";if(E==="c")return M("rk86cc-playground.c",e.value,"text/plain");let F=C?.output;if(!F)return;if(E==="asm")return M("rk86cc-playground.asm",F.asm,"text/plain");if(E==="lst")return M("rk86cc-playground.lst",F.listing(),"text/plain");if(E==="bin"||E==="rk"||E==="rkr"||E==="pki"||E==="gam")M(`rk86cc-playground.${E}`,F.file(E))}),e.value=localStorage.getItem(rr)??Qe.hello,o.addEventListener("click",()=>{let E=C?.output;if(!E)return;let A=`data:;name=rk86cc-playground.rk;base64,${Di(E.file("rk"))}`,F=new URL(Ni,location.href);if(F.origin===location.origin){ji();let V=Pi();try{localStorage.setItem(cr+V,JSON.stringify({ts:Date.now(),url:A}))}catch(Y){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${Y.message}`);return}F.searchParams.set("handoff",V)}else F.searchParams.set("run",A);window.open(F.toString(),"_blank","noopener")});let _=()=>{let E=$i(e.value);C=E;let{output:A,error:F}=E;s.textContent=A?.asm??"(no output)";let V=A?.warnings??[];n.textContent=F??V.join(`
`),n.hidden=!F&&V.length===0,n.classList.toggle("warning",!F);let Y=[`${E.ms.toFixed(1)} ms`];if(A)Y.push(`${A.code.length} bytes, ${ts(A.start)}h–${ts(A.start+A.code.length-1)}h, variables up to ${ts(A.end-1)}h`);if(V.length)Y.push(`${V.length} warning${V.length===1?"":"s"}`);r.textContent=Y.join(" · "),i.textContent=A?Oi(A.code,A.start):"",i.hidden=!A,o.disabled=!A,localStorage.setItem(rr,e.value)};e.addEventListener("input",Ri(_,()=>Math.max(150,C?.ms??0))),_()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",or);else or();
