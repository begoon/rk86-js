var{readFileSync:bo,writeFileSync:vo,mkdirSync:yo}=(()=>({}));function Xt(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function Rs(t,e){var s="",r=0,n=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(n===a-1||i===1);else if(n!==a-1&&i===2){if(s.length<2||r!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var c=s.lastIndexOf("/");if(c!==s.length-1){if(c===-1)s="",r=0;else s=s.slice(0,c),r=s.length-1-s.lastIndexOf("/");n=a,i=0;continue}}else if(s.length===2||s.length===1){s="",r=0,n=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";r=2}}else{if(s.length>0)s+="/"+t.slice(n+1,a);else s=t.slice(n+1,a);r=a-n-1}n=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function vn(t,e){var s=e.dir||e.root,r=e.base||(e.name||"")+(e.ext||"");if(!s)return r;if(s===e.root)return s+r;return s+t+r}function De(){var t="",e=!1,s;for(var r=arguments.length-1;r>=-1&&!e;r--){var n;if(r>=0)n=arguments[r];else{if(s===void 0)s=process.cwd();n=s}if(Xt(n),n.length===0)continue;t=n+"/"+t,e=n.charCodeAt(0)===47}if(t=Rs(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function Fs(t){if(Xt(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=Rs(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function Ms(t){return Xt(t),t.length>0&&t.charCodeAt(0)===47}function $s(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(Xt(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return Fs(t)}function yn(t,e){if(Xt(t),Xt(e),t===e)return"";if(t=De(t),e=De(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var r=t.length,n=r-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,c=n<a?n:a,l=-1,f=0;for(;f<=c;++f){if(f===c){if(a>c){if(e.charCodeAt(i+f)===47)return e.slice(i+f+1);else if(f===0)return e.slice(i+f)}else if(n>c){if(t.charCodeAt(s+f)===47)l=f;else if(f===0)l=0}break}var h=t.charCodeAt(s+f),p=e.charCodeAt(i+f);if(h!==p)break;else if(h===47)l=f}var u="";for(f=s+l+1;f<=r;++f)if(f===r||t.charCodeAt(f)===47)if(u.length===0)u+="..";else u+="/..";if(u.length>0)return u+e.slice(i+l);else{if(i+=l,e.charCodeAt(i)===47)++i;return e.slice(i)}}function wn(t){return t}function Ds(t){if(Xt(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,r=-1,n=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!n){r=i;break}}else n=!1;if(r===-1)return s?"/":".";if(s&&r===1)return"//";return t.slice(0,r)}function Ns(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');Xt(t);var s=0,r=-1,n=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var c=t.charCodeAt(i);if(c===47){if(!n){s=i+1;break}}else{if(a===-1)n=!1,a=i+1;if(o>=0)if(c===e.charCodeAt(o)){if(--o===-1)r=i}else o=-1,r=a}}if(s===r)r=a;else if(r===-1)r=t.length;return t.slice(s,r)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!n){s=i+1;break}}else if(r===-1)n=!1,r=i+1;if(r===-1)return"";return t.slice(s,r)}}function En(t){Xt(t);var e=-1,s=0,r=-1,n=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!n){s=o+1;break}continue}if(r===-1)n=!1,r=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||r===-1||i===0||i===1&&e===r-1&&e===s+1)return"";return t.slice(e,r)}function Sn(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return vn("/",t)}function Tn(t){Xt(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),r=s===47,n;if(r)e.root="/",n=1;else n=0;var i=-1,o=0,a=-1,c=!0,l=t.length-1,f=0;for(;l>=n;--l){if(s=t.charCodeAt(l),s===47){if(!c){o=l+1;break}continue}if(a===-1)c=!1,a=l+1;if(s===46){if(i===-1)i=l;else if(f!==1)f=1}else if(i!==-1)f=-1}if(i===-1||a===-1||f===0||f===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&r)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&r)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(r)e.dir="/";return e}var Ln="/",Cn=":",ko=((t)=>(t.posix=t,t))({resolve:De,normalize:Fs,isAbsolute:Ms,join:$s,relative:yn,_makeLong:wn,dirname:Ds,basename:Ns,extname:En,format:Sn,parse:Tn,sep:Ln,delimiter:Cn,win32:null,posix:null});class J extends Error{line;column;source;file;constructor(t,e,s,r=1,n){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=r,this.file=n}}function ut(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var An={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},Ne={B:0,D:1,H:2,SP:3},Hs={B:0,D:1,H:2,PSW:3},Pe={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},Ue={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},Be={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},je={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},as=new Set([...Object.keys(Pe),...Object.keys(Ue),...Object.keys(Be),...Object.keys(je),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),On={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},In=new Set(["PSW","B","D","H"]);function zn(t,e,s){let r=[];for(let n=t.length-1;n>=0;n--)r.push({text:`	POP ${t[n]}`,orig:e,file:s});return r.push({text:"\tRET",orig:e,file:s}),r}function qs(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return Ys(t,e?.file,s)}function Ys(t,e,s){let r=t.split(`
`),n=[],i=[],o=null;for(let a=0;a<r.length;a++){let c=r[a],l=a+1,f=cs(c).trim(),h=f.match(/^\.?include\s+(.+)$/i);if(h){let m=h[1].trim(),d=m.match(/^"([^"]*)"$/),_=m.match(/^'([^']*)'$/),E=d?.[1]??_?.[1];if(E===void 0)throw new J('include requires a quoted filename, e.g. include "foo.inc"',l,c,ut(c),e);if(!s.readInclude)throw new J("include is not supported in this environment",l,c,ut(c),e);let x;try{x=s.readInclude(E,e)}catch(O){throw new J(`cannot read include "${E}": ${O.message}`,l,c,ut(c),e)}if(s.includeStack.includes(x.resolvedFile)){let O=[...s.includeStack,x.resolvedFile].join(" -> ");throw new J(`circular include: ${O}`,l,c,ut(c),e)}s.includeStack.push(x.resolvedFile);let y=Ys(x.source,x.resolvedFile,s);s.includeStack.pop(),n.push(...y);continue}let p=f.match(/^\.?if\s+(\S+)\s*$/i);if(p){let m=p[1].toUpperCase(),d=On[m];if(!d)throw new J(`unknown .if condition: ${p[1]}`,l,c,ut(c),e);let _=s.counter.n++;i.push({id:_,sawElse:!1,line:l,source:c}),n.push({text:`	${d} @_if_${_}_else`,orig:l,file:e});continue}if(/^\.?else\s*$/i.test(f)){let m=i[i.length-1];if(!m)throw new J(".else without .if",l,c,ut(c),e);if(m.sawElse)throw new J("duplicate .else",l,c,ut(c),e);m.sawElse=!0,n.push({text:`	JMP @_if_${m.id}_exit`,orig:l,file:e}),n.push({text:`@_if_${m.id}_else:`,orig:l,file:e});continue}if(/^\.?endif\s*$/i.test(f)){let m=i.pop();if(!m)throw new J(".endif without .if",l,c,ut(c),e);let d=m.sawElse?"exit":"else";n.push({text:`@_if_${m.id}_${d}:`,orig:l,file:e});continue}let u=f.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(u&&!as.has(u[1].toUpperCase())){if(o)throw new J("nested .proc not allowed",l,c,ut(c),e);let m=u[1],d=u[2].trim(),_=[];if(d)for(let x of d.split(/[,\s]+/)){if(!x)continue;let y=x.toUpperCase();if(!In.has(y))throw new J(`invalid .proc register: ${x} (expected PSW, B, D, or H)`,l,c,ut(c),e);_.push(y)}let E=s.procCounter.n++;o={regs:_,line:l,source:c,exitLabel:`__proc_${E}_exit`,returnUsed:!1},n.push({text:`${m}:`,orig:l,file:e});for(let x of _)n.push({text:`	PUSH ${x}`,orig:l,file:e});continue}if(/^\.proc(\s|$)/i.test(f)||/^proc\s+\S/i.test(f))throw new J(".proc requires a label",l,c,ut(c),e);if(/^\.?endp\s*$/i.test(f)){if(!o)throw new J(".endp without .proc",l,c,ut(c),e);if(o.returnUsed)n.push({text:`${o.exitLabel}:`,orig:l,file:e});n.push(...zn(o.regs,l,e)),o=null;continue}if(/^\.?return\s*$/i.test(f)){if(!o)throw new J(".return outside .proc",l,c,ut(c),e);if(o.regs.length===0)n.push({text:"\tRET",orig:l,file:e});else o.returnUsed=!0,n.push({text:`	JMP ${o.exitLabel}`,orig:l,file:e});continue}n.push({text:c,orig:l,file:e})}if(i.length){let a=i[i.length-1];throw new J(".if without .endif",a.line,a.source,ut(a.source),e)}if(o)throw new J(".proc without .endp",o.line,o.source,ut(o.source),e);return n}var Ps=10;function We(t){let e=cs(t),s=[],r=0,n=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(n){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)n=!1;continue}if(a==='"'||a==="'"){n=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let c=o+3;while(c<e.length&&e[c]===" ")c++;let l=c;if(e[c]===".")c++;let f=c;while(f<e.length&&/\w/.test(e[f]))f++;if(f===c)continue;let h=e.slice(l,f).toUpperCase();if(h.startsWith("."))h=h.slice(1);if(!as.has(h))continue;s.push(e.slice(r,o)),r=o+2,o+=2}if(s.push(e.slice(r)),s.length>Ps)throw Error(`too many statements on one line (max ${Ps})`);return s}function Ks(t){if(t in Pe)return 1;if(t in Ue)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in Be)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in je)return 3;throw Error(`unknown mnemonic: ${t}`)}var Xe={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Gs(t){let e=t.slice(1,-1),s=[];for(let r=0;r<e.length;r++){let n=e[r];if(n==="\\"){if(r+1>=e.length)throw Error("dangling '\\' in string");let i=e[r+1];if(!(i in Xe))throw Error(`unknown escape sequence '\\${i}'`);s.push(Xe[i]),r++}else s.push(n.charCodeAt(0))}return s}function cs(t){let e=!1,s="";for(let r=0;r<t.length;r++){let n=t[r];if(e){if(n==="\\"&&r+1<t.length){r++;continue}if(n===s)e=!1}else if(n==='"'||n==="'")e=!0,s=n;else if(n===";")return t.slice(0,r)}return t}function Rn(t){let e=[],s="",r=!1,n="";for(let i=0;i<t.length;i++){let o=t[i];if(r){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===n)r=!1}else if(o==='"'||o==="'")r=!0,n=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var Fn=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function Zs(t){if(t.startsWith(".")&&Fn.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Us=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function Bs(t){return as.has(Zs(t).toUpperCase())}function qe(t){let e=cs(t).trim();if(!e)return{operands:[]};let s,r=e.indexOf(":");if(r>0&&Us.test(e.slice(0,r).trim()))s=e.slice(0,r).trim(),e=e.slice(r+1).trim();if(!e)return{label:s,operands:[]};let n=e.search(/\s/),i=n<0?e:e.slice(0,n),o=n<0?"":e.slice(n).trim();if(!s&&o&&Us.test(i)&&!Bs(i)){let c=o.match(/^\S+/)?.[0]??"";if(Bs(c))s=i,n=o.search(/\s/),i=n<0?o:o.slice(0,n),o=n<0?"":o.slice(n).trim()}let a=Zs(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?Rn(o):[]}}function Mn(t){let e=[],s=0;while(s<t.length){let r=t[s];if(/\s/.test(r)){s++;continue}if(r==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let n=t[s+2];if(!(n in Xe))throw Error(`unknown escape sequence '\\${n}'`);e.push({kind:"num",val:Xe[n]}),s+=4;continue}if(r==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(r==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(r==="@"){let n=s+1;while(n<t.length&&/\w/.test(t[n]))n++;if(n===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(r==="."){let n=s+1;while(n<t.length&&/\w/.test(t[n]))n++;if(n===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(/[0-9]/.test(r)){let n=s;while(n<t.length&&/[0-9A-Za-z_]/.test(t[n]))n++;let i=t.slice(s,n);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=n;continue}if(/[A-Za-z_]/.test(r)){let n=s;while(n<t.length&&/\w/.test(t[n]))n++;e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(r==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(r===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(r)){e.push({kind:"op",val:r}),s++;continue}throw Error(`unexpected character in expression: '${r}'`)}return e}function gt(t,e,s=0,r=""){let n=Mn(t),i=0;function o(){return n[i]}function a(){return n[i++]}function c(x){let y=o();return y!==void 0&&y.kind==="op"&&y.val===x}function l(){let x=o();if(!x)throw Error("unexpected end of expression");if(x.kind==="num")return a(),x.val;if(x.kind==="id"){a();let y=x.val;if(y==="$")return s;let O=y.toUpperCase();if(O==="LOW"||O==="HIGH"){if(!c("("))throw Error(`${O} requires parentheses`);a();let dt=_();if(!c(")"))throw Error("expected ')'");return a(),O==="LOW"?dt&255:dt>>8&255}let M=y;if(M.startsWith("@")||M.startsWith(".")){if(!r)throw Error(`local label without scope: ${y}`);M=r+M}let H=M.toUpperCase();if(e.has(H))return e.get(H);throw Error(`unknown symbol: ${y}`)}if(x.kind==="op"&&x.val==="("){a();let y=_();if(!c(")"))throw Error("expected ')'");return a(),y}throw Error(`unexpected token: ${x.val}`)}function f(){if(c("-"))return a(),-f()&65535;if(c("+"))return a(),f();if(c("~"))return a(),~f()&65535;return l()}function h(){let x=f();while(c("*")||c("/")||c("%")){let y=a().val,O=f();if(y==="*")x=x*O&65535;else if(y==="/")x=Math.trunc(x/O)&65535;else x=x%O&65535}return x}function p(){let x=h();while(c("+")||c("-")){let y=a().val,O=h();x=y==="+"?x+O&65535:x-O&65535}return x}function u(){let x=p();while(c("<<")||c(">>")){let y=a().val,O=p();x=y==="<<"?x<<O&65535:x>>>O&65535}return x}function m(){let x=u();while(c("&"))a(),x=x&u();return x}function d(){let x=m();while(c("^"))a(),x=(x^m())&65535;return x}function _(){let x=d();while(c("|"))a(),x=(x|d())&65535;return x}let E=_();if(i<n.length)throw Error(`unexpected token: ${n[i].val}`);return E}function bt(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function de(t,e){let s=An[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function Jt(t,e,s){let r=Object.keys(s).join(" "),n=s[e.toUpperCase()];if(n===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${r})`);return n}function He(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function js(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var Ws={B:0,D:1};function Vs(t,e,s,r=0,n=""){if(t in Pe)return bt(t,e,0),[Pe[t]];if(t in Ue)return bt(t,e,1),[Ue[t]|de(t,e[0])];if(t in Be)return bt(t,e,1),[Be[t],He(t,gt(e[0],s,r,n))];if(t in je){bt(t,e,1);let[i,o]=js(t,gt(e[0],s,r,n));return[je[t],i,o]}if(t==="MOV"){bt(t,e,2);let i=de(t,e[0]),o=de(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return bt(t,e,2),[6|de(t,e[0])<<3,He(t,gt(e[1],s,r,n))];if(t==="INR")return bt(t,e,1),[4|de(t,e[0])<<3];if(t==="DCR")return bt(t,e,1),[5|de(t,e[0])<<3];if(t==="LXI"){bt(t,e,2);let[i,o]=js(t,gt(e[1],s,r,n));return[1|Jt(t,e[0],Ne)<<4,i,o]}if(t==="DAD")return bt(t,e,1),[9|Jt(t,e[0],Ne)<<4];if(t==="INX")return bt(t,e,1),[3|Jt(t,e[0],Ne)<<4];if(t==="DCX")return bt(t,e,1),[11|Jt(t,e[0],Ne)<<4];if(t==="PUSH")return bt(t,e,1),[197|Jt(t,e[0],Hs)<<4];if(t==="POP")return bt(t,e,1),[193|Jt(t,e[0],Hs)<<4];if(t==="LDAX")return bt(t,e,1),[10|Jt(t,e[0],Ws)<<4];if(t==="STAX")return bt(t,e,1),[2|Jt(t,e[0],Ws)<<4];if(t==="IN")return bt(t,e,1),[219,He(t,gt(e[0],s,r,n))];if(t==="OUT")return bt(t,e,1),[211,He(t,gt(e[0],s,r,n))];if(t==="RST"){bt(t,e,1);let i=gt(e[0],s,r,n);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function Js(t,e,s=0,r=""){let n=[];for(let i of t){let o=s+n.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Gs(i))n.push(a);else n.push(gt(i,e,o,r)&255)}return n}function Qs(t,e,s=0,r=""){let n=[];for(let i of t){let o=gt(i,e,s+n.length,r)&65535;n.push(o&255,o>>8&255)}return n}function tr(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function $n(t,e,s=0,r=""){let{count:n,fill:i}=tr(t),o=gt(n,e,s,r),a=gt(i,e,s,r)&255;return Array(o).fill(a)}function ls(t,e,s=0,r=""){let{count:n}=tr(t);return gt(n,e,s,r)}function er(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Gs(s).length;else e++;return e}function sr(t,e){let s=qs(t,e),r=new Map,n=[],i=0,o="",a=!1;for(let u=0;u<s.length&&!a;u++){let{text:m,orig:d,file:_}=s[u];try{for(let E of We(m)){let x=qe(E);if(x.label){let O=x.label;if(O.startsWith("@")||O.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${O}`);O=o+O}else if(!x.isEqu)o=x.label;if(x.isEqu){nr(r,n,O,x.operands[0],i,o,d,m,_);continue}fs(r,n,O,d,m,_),r.set(O.toUpperCase(),i)}if(!x.mnemonic)continue;let y=x.mnemonic.toUpperCase();if(y==="EQU")continue;if(y==="ORG"){i=gt(x.operands[0],r,i,o);continue}if(y==="SECTION")continue;if(y==="END"){a=!0;break}if(y==="DB"){i+=er(x.operands);continue}if(y==="DW"){i+=x.operands.length*2;continue}if(y==="DS"){i+=ls(x.operands,r,i,o);continue}i+=Ks(y)}}catch(E){if(E instanceof J)throw E;throw new J(E.message,d,m,ut(m),_)}}ir(r,n);let c=[],l=null,f=new Set,h="",p=!1;for(let u=0;u<s.length&&!p;u++){let{text:m,orig:d,file:_}=s[u];try{for(let E of We(m)){let x=qe(E);if(x.label&&!x.label.startsWith("@")&&!x.label.startsWith(".")&&!x.isEqu)h=x.label;if(x.isEqu||!x.mnemonic)continue;let y=x.mnemonic.toUpperCase();if(y==="EQU")continue;let O=l?l.start+l.data.length:0;if(y==="ORG"){if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);let H=gt(x.operands[0],r,O,h);l={start:H,end:H,data:[]};continue}if(y==="SECTION"){if(!l)throw Error("SECTION before ORG");let H=x.operands[0];if(!H)throw Error("SECTION requires a name");if(f.has(H.toUpperCase()))throw Error(`duplicate section name: ${H}`);f.add(H.toUpperCase()),l.name=H;continue}if(y==="END"){p=!0;break}if(!l)throw Error("code before ORG");let M=y==="DB"?Js(x.operands,r,O,h):y==="DW"?Qs(x.operands,r,O,h):y==="DS"?$n(x.operands,r,O,h):Vs(y,x.operands,r,O,h);l.data.push(...M)}}catch(E){if(E instanceof J)throw E;throw new J(E.message,d,m,ut(m),_)}}if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);return c}var Xs=20;function me(t){return t.toString(16).toUpperCase().padStart(4,"0")}function Dn(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Nn(t,e){return((t?t.padEnd(Math.max(Xs,t.length+1)):"".padEnd(Xs))+e).trimEnd()}function rr(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function fs(t,e,s,r,n,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new J(`duplicate symbol: ${s}`,r,n,ut(n),i)}function nr(t,e,s,r,n,i,o,a,c){fs(t,e,s,o,a,c);try{t.set(s.toUpperCase(),gt(r,t,n,i))}catch(l){if(rr(l))e.push({name:s,expr:r,pc:n,lastLabel:i,orig:o,line:a,file:c});else throw l}}function ir(t,e){while(e.length>0){let s=!1,r=[];for(let n of e)try{t.set(n.name.toUpperCase(),gt(n.expr,t,n.pc,n.lastLabel)),s=!0}catch(i){if(rr(i))r.push(n);else throw new J(i.message,n.orig,n.line,ut(n.line),n.file)}if(!s){let n=r[0];try{gt(n.expr,t,n.pc,n.lastLabel)}catch(i){throw new J(i.message,n.orig,n.line,ut(n.line),n.file)}return}e.length=0,e.push(...r)}}function Hn(t){let e=new Map,s=[],r=0,n="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:c,file:l}=t[o];try{for(let f of We(a)){let h=qe(f);if(h.label){let u=h.label;if(u.startsWith("@")||u.startsWith(".")){if(!n)throw Error(`local label without preceding normal label: ${u}`);u=n+u}else if(!h.isEqu)n=h.label;if(h.isEqu){nr(e,s,u,h.operands[0],r,n,c,a,l);continue}fs(e,s,u,c,a,l),e.set(u.toUpperCase(),r)}if(!h.mnemonic)continue;let p=h.mnemonic.toUpperCase();if(p==="EQU")continue;if(p==="ORG"){r=gt(h.operands[0],e,r,n);continue}if(p==="SECTION")continue;if(p==="END"){i=!0;break}if(p==="DB"){r+=er(h.operands);continue}if(p==="DW"){r+=h.operands.length*2;continue}if(p==="DS"){r+=ls(h.operands,e,r,n);continue}r+=Ks(p)}}catch(f){if(f instanceof J)throw f;throw new J(f.message,c,a,ut(a),l)}}return ir(e,s),e}function Pn(t,e){let s=qs(t,e),r=Hn(s),n=[],i=0,o="",a=!1;for(let c=0;c<s.length;c++){let{text:l,orig:f,file:h}=s[c];if(a){n.push({orig:f,file:h,prefix:"",display:l,bytes:[]});continue}try{let p=We(l);for(let u=0;u<p.length;u++){let m=p[u],d=u===0?l:"",_=qe(m);if(_.label&&!_.label.startsWith("@")&&!_.label.startsWith(".")&&!_.isEqu)o=_.label;if(_.isEqu){let y=gt(_.operands[0],r,i,o);n.push({orig:f,file:h,prefix:"="+me(y),display:d,bytes:[]});continue}if(!_.mnemonic){if(_.label)n.push({orig:f,file:h,prefix:me(i)+":",display:d,addr:i,bytes:[]});else if(u===0)n.push({orig:f,file:h,prefix:"",display:d,bytes:[]});continue}let E=_.mnemonic.toUpperCase();if(E==="ORG"){i=gt(_.operands[0],r,i,o),n.push({orig:f,file:h,prefix:me(i)+":",display:d,addr:i,bytes:[]});continue}if(E==="SECTION"){n.push({orig:f,file:h,prefix:"",display:d,bytes:[]});continue}if(E==="END"){n.push({orig:f,file:h,prefix:"",display:d,bytes:[]}),a=!0;break}if(E==="DS"){let y=ls(_.operands,r,i,o);n.push({orig:f,file:h,prefix:me(i)+":",display:d,addr:i,bytes:[]}),i+=y;continue}let x=E==="DB"?Js(_.operands,r,i,o):E==="DW"?Qs(_.operands,r,i,o):Vs(E,_.operands,r,i,o);for(let y=0;y<x.length;y+=4){let O=x.slice(y,y+4),M=me(i+y)+": "+O.map(Dn).join(" ");n.push({orig:f,file:h,prefix:M,display:y===0?d:"",addr:i+y,bytes:O})}if(x.length===0)n.push({orig:f,file:h,prefix:me(i)+":",display:d,addr:i,bytes:[]});i+=x.length}}catch(p){if(p instanceof J)throw p;throw new J(p.message,f,l,ut(l),h)}}return n}function us(t,e){return Pn(t,e).map((s)=>Nn(s.prefix,s.display)).join(`
`)}function Un(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let r=e&65280,n=e&255;return r|n+t[s]&255}function or(t,e,s,r,n=0){if(r==="bin")return t;let i=r==="pki"||r==="gam",o=new Uint8Array((i?5:4)+t.length+n+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+n;let c=Un(t);return o[a++]=230,o[a++]=c>>8&255,o[a++]=c&255,o}var kt={k:"void"},Z={k:"int",size:1,signed:!1},Le={k:"int",size:1,signed:!0},P={k:"int",size:2,signed:!0},b={k:"int",size:2,signed:!1},Qt={k:"int",size:4,signed:!0},Gt={k:"int",size:4,signed:!1},Ke={k:"int",size:1,signed:!1,bool:!0},At=(t)=>({k:"ptr",to:t});function A(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return A(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var St=(t)=>t.k==="int"||t.k==="ptr",U=(t)=>t.k==="int"&&t.size===4,Et=(t)=>t.k==="int"&&t.signed;function Y(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return Y(t.to)+"*";case"arr":return`${Y(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${Y(t.ret)}(${t.params.map((e)=>Y(e.t)).join(", ")})`}}function ke(t,e){if(U(e))return Et(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(Et(e))return(t&65535^32768)-32768;return t&65535}var v=(t,e=P)=>({k:"num",t:e,v:ke(t,e)}),Ce=(t)=>t.narrow!==void 0?1:A(t.t),ar=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||A(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function z(t){let e=t.t,s=e.k==="int"?e.bool?[0,1]:e.size===4?e.signed?[-2147483648,2147483647]:[0,4294967295]:e.size===1?e.signed?[-128,127]:[0,255]:e.signed?[-32768,32767]:[0,65535]:[0,65535],r=(n,i)=>n>=s[0]&&i<=s[1]?[n,i]:s;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:s;case"cast":return r(...z(t.e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return r(...z(t.r));case"sel":{let[n,i]=z(t.a),[o,a]=z(t.b);return r(Math.min(n,o),Math.max(i,a))}case"neg":{let[n,i]=z(t.e);return r(-i,-n)}case"lcmp":return[-1,1];case"bin":{let[n,i]=z(t.l),[o,a]=z(t.r);switch(t.op){case"+":return r(n+o,i+a);case"-":return r(n-a,i-o);case"*":{let c=[n*o,n*a,i*o,i*a];return r(Math.min(...c),Math.max(...c))}case"&":if(o>=0&&n>=0)return[0,Math.min(i,a)];if(o>=0)return[0,a];if(n>=0)return[0,i];return s;case"|":case"^":{if(n<0||o<0)return s;let c=1;while(c<=Math.max(i,a))c*=2;return r(0,c-1)}case"<<":return o===a&&o>=0&&o<32&&n>=0?r(n*2**o,i*2**o):s;case">>":return n>=0?o===a&&o>=0&&o<32?[Math.floor(n/2**o),Math.floor(i/2**o)]:[0,i]:s;case"/":return n>=0&&o>0?[Math.floor(n/a),Math.floor(i/o)]:s;case"%":return n>=0&&o>0?[0,Math.min(i,a-1)]:s}}}return s}function Ft(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var Ae=(t,e)=>e(Oe(t,(s)=>Ae(s,e)));function Oe(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function qt(t,e){e(t);for(let s of Ft(t))qt(s,e)}function ct(t,e,s){if(!t)return;s?.(t);let r=(n)=>n&&qt(n,e);switch(t.k){case"expr":r(t.e);break;case"if":r(t.c),ct(t.a,e,s),ct(t.b,e,s);break;case"while":case"do":r(t.c),ct(t.body,e,s);break;case"for":ct(t.init,e,s),r(t.c),r(t.step),ct(t.body,e,s);break;case"block":t.list.forEach((n)=>ct(n,e,s));break;case"return":r(t.e);break;case"switch":r(t.e),ct(t.body,e,s);break;case"asm":t.args.forEach(r);break}}function Ht(t,e){let s=(n)=>Ae(n,e),r=(n)=>Ht(n,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:r(t.a),b:t.b&&r(t.b)};case"while":case"do":return{...t,c:s(t.c),body:r(t.body)};case"for":return{...t,init:t.init&&r(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:r(t.body)};case"block":return{...t,list:t.list.map(r)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:r(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var Bn=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function nt(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&St(t.s.t)))return!0;return Bn.has(t.k)||!!(t.t.vol&&t.k==="deref")||Ft(t).some(nt)}function T(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:pt("!=",t,v(0,t.t.k==="ptr"?b:t.t))};if(t.k==="num")return v(t.v,e);if(t.k==="addr"&&A(e)===2)return{...t,t:e};if(A(t.t)===2&&A(e)===2&&t.k==="cast"&&A(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(U(t.t)){if(t.k==="cast"&&U(e))return T(t.e,e);if(!U(e)){if(t.k==="cast"&&St(t.e.t))return T(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return T(N(t.op,T(t.l,b),T(t.r,b),b),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return T(t.r.v>15&&!nt(t.l)?v(0,b):N("<<",T(t.l,b),t.r,b),e);if(t.k==="neg"||t.k==="not")return T({...t,e:T(t.e,b),t:b},e);if(t.k==="sel")return{...t,a:T(t.a,e),b:T(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function cr(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return b;if(t.every(([e,s])=>e>=-32768&&s<=32767))return P}function ge(t,e,s,r){let n=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let c=e.v,l=s.v,f=n?l&255:0;switch(t){case"+":return v(c+l,r);case"-":return v(c-l,r);case"*":return v(Math.imul(c,l),r);case"&":return v(c&l,r);case"|":return v(c|l,r);case"^":return v(c^l,r);case"<<":return v(f>31?0:c<<f,r);case">>":return v(Math.floor(c/2**Math.min(f,40)),r);case"/":if(l)return v(Math.trunc(c/l),r);break;case"%":if(l)return v(c%l,r);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:r},o=s.k==="num"&&s.v>=0&&s.v<16;if(!n||o){let c=cr(z(e),z(i),...n?[]:[z(s)]);if(c&&(c===b||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return T(N(t,T(e,c),n?s:T(s,c),c),r)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return ge("+",e,v(-a,r),r);if(t==="+"||t==="|"||t==="^"||n){if(a===0)return T(e,r)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return ge("+",e.l,v(e.r.v+a,r),r);if(t==="*"&&a===0&&!nt(e))return v(0,r);if((t==="*"||t==="/")&&a===1)return T(e,r);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return ge("<<",e,v(Math.log2(a)),r);if(z(e)[0]>=0||!Et(r)){if(t==="/")return ge(">>",e,v(Math.log2(a)),r);if(t==="%")return ge("&",e,v(a-1,r),r)}}if(t==="&"&&a===0&&!nt(e))return v(0,r);if(t==="&"&&(a|0)===-1)return T(e,r);return i}function N(t,e,s,r){if(U(r))return ge(t,e,s,r);if(e.k==="num"&&s.k==="num"){let n=e.v,i=s.v,o=i&65535;switch(t){case"+":return v(n+i,r);case"-":return v(n-i,r);case"*":return v(Math.imul(n,i),r);case"&":return v(n&i,r);case"|":return v(n|i,r);case"^":return v(n^i,r);case"<<":return v(o>15?0:n<<o,r);case">>":return v(o>15?n<0?-1:0:n>>o,r);case"/":if(i)return v(Math.trunc(n/i),r);break;case"%":if(i)return v(n%i,r);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return N("+",e,v(-s.v,P),r);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return T(e,r);if(e.k==="addr")return{...e,t:r,off:e.off+s.v};let n=Ye(e);if(n.k==="bin"&&n.op==="+"&&n.r.k==="num")return N("+",n.l,v(n.r.v+s.v),r)}else{let n=Ye(e),i=Ye(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("+",e,i.l,r),i.r,r);if(n.k==="bin"&&n.op==="+"&&n.r.k==="num")return N("+",N("+",n.l,s,r),n.r,r)}if(s.k==="num"){let n=s.v&65535;if(t==="*"){if(n===0)return nt(e)?{k:"comma",l:e,r:v(0,r),t:r}:v(0,r);if(n===1)return T(e,r);let i=Ye(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("*",i.l,s,r),v(i.r.v*s.v),r);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return N("*",i.l,v(Math.imul(i.r.v,s.v)),r);if((n&n-1)===0)return N("<<",e,v(Math.log2(n)),r)}if(t==="<<"||t===">>"){if(n===0)return T(e,r);if(t==="<<"&&n>15&&!nt(e))return v(0,r)}if((t==="/"||t==="%")&&s.v>0&&(z(e)[0]>=0||!Et(r))&&(n&n-1)===0)return t==="/"?N(">>",e,v(Math.log2(n)),r):N("&",e,v(n-1),r);if(t==="&"){if(n===0&&!nt(e))return v(0,r);let[i,o]=z(e);if(n===65535||i>=0&&(n+1&n)===0&&o<=n)return T(e,r)}if((t==="|"||t==="^")&&n===0)return T(e,r);if(t==="/"&&s.v===1)return T(e,r)}return{k:"bin",op:t,l:e,r:s,t:r}}function Ye(t){while(t.k==="cast"&&A(t.t)===2&&A(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var jn={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},hs={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function pt(t,e,s){if(e.k==="num"&&s.k!=="num")return pt(jn[t],s,e);let[r,n]=z(e),[i,o]=z(s);if(!nt(e)&&!nt(s)){let a=v(1),c=v(0);if(n<i)return t==="<"||t==="<="||t==="!="?a:c;if(r>o)return t===">"||t===">="||t==="!="?a:c;if(n<=i&&t==="<=")return a;if(n<=i&&t===">")return c;if(r>=o&&t===">=")return a;if(r>=o&&t==="<")return c;if(r===n&&i===o&&r===i)return t==="=="||t==="<="||t===">="?a:c}if(U(e.t)){let a=cr([r,n],[i,o]);if(a)return pt(t,T(e,a),T(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return pt(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return pt("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&r>=0)return pt("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&r>=0)return pt("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:ie(a)}return{k:"cmp",op:t,l:e,r:s,t:P}}function ie(t){if(t.k==="num")return v(t.v?0:1);if(t.k==="cmp")return{...t,op:hs[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:P}}var W=1;var gs=8,Pt=16;var te=256,_e=512,Mt=6,X=24,B=96,tt=384,Yt=511,It={a:1,b:2,c:4,d:8,e:16,h:32,l:64},jt={b:6,d:24,h:96,sp:0,psw:385},ot={...It,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},_t=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function Ge(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return _t(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var Ze="m",hr=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),ks=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),ms={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},_s={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},Nt=(t)=>t.op[0]==="j"&&t.op!=="jmp",Ve=(t)=>t.op[0]==="r"&&t.op.slice(1)in ms;var Ie=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",ps=(t)=>t===void 0?0:t===Ze?96:It[t]??0,ds=(t)=>t===void 0||t===Ze?0:It[t]??0,lr=new WeakMap;function Ct(t){let e=lr.get(t);if(!e)lr.set(t,e=Wn(t));return e}function Wn(t){let{op:e,a:s,b:r}=t,n=(i,o)=>({uses:i,defs:o});if(e==="nop")return n(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return n(0,0);if(e==="save")return n(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return n(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return n(ps(r)|(s===Ze?96:0),ds(s));if(e==="mvi")return n(s===Ze?96:0,ds(s));if(e==="lxi")return n(0,jt[s]);if(e==="lda")return n(0,1);if(e==="sta")return n(1,0);if(e==="lhld")return n(0,96);if(e==="shld")return n(96,0);if(e==="ldax")return n(jt[s],1);if(e==="stax")return n(1|jt[s],0);if(e==="xchg")return n(120,120);if(e==="xthl")return n(96,96);if(hr.has(e)){let i=1|ps(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return n(i,(e==="cmp"?0:1)|384)}if(ks.has(e))return n(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return n(ps(s),ds(s)|128);if(e==="inx"||e==="dcx")return n(jt[s],jt[s]);if(e==="dad")return n(96|jt[s],352);if(e==="rlc"||e==="rrc")return n(1,257);if(e==="ral"||e==="rar")return n(257,257);if(e==="cma")return n(1,1);if(e==="daa")return n(385,385);if(e==="stc")return n(0,256);if(e==="cmc")return n(256,256);if(e==="push")return n(s==="psw"&&t.asm===void 0?1:jt[s],0);if(e==="pop")return n(0,jt[s]);if(e==="sphl")return n(96,0);if(e==="pchl")return n(t.targets?96:511,0);if(e==="in")return n(0,1);if(e==="out")return n(1,0);if(e==="jmp")return n(t.uses??0,t.defs??0);if(e==="ret")return n(t.uses??0,0);if(e==="call")return n(t.uses??511,t.defs??511);if(Nt(t))return n(ms[e.slice(1)]??384,0);if(Ve(t))return n((ms[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return n(0,0);return n(511,511)}var fr={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function xs(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in fr)return fr[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(hr.has(t.op))return t.a==="m"?7:4;if(ks.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(Nt(t))return 10;if(Ve(t))return 8;return 4}var Xn=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function xe(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(Xn.has(t.op)||Nt(t))return 3;if(t.op==="mvi"||ks.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var qn=3,Je=(t)=>t.reduce((e,s)=>e+xs(s)+qn*xe(s),0);function bs(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=Ct(t);return e&~s.defs|s.uses}var ur=new WeakMap;function pr(t){let e=ur.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,r=0;for(let n=t.length-1;n>=0;n--){let i=t[n],o=Ct(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,r);else if(Ie(i))r=s.get(i.to??"")??0;else if(Nt(i))r|=s.get(i.to)??0;r=bs(i,r)}e.exposed=r,ur.set(t,e)}return e}var ee=(t)=>pr(t).defs,Qe=(t)=>pr(t).exposed;function dr(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(Ge(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(Ge(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var k=(t,e,s)=>({op:t,a:e,b:s}),g=(t,e)=>({op:"mov",a:t,b:e}),q=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),V=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),et=(t,e)=>({op:t,imm:{n:e&255}}),at=(t)=>({op:"label",to:t}),G=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var be=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{be.set(t,96+e),be.set(t.toLowerCase(),96+e)});be.set("Ё",101);be.set("ё",101);var Yn={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Yn))be.set(t,e);function mr(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return be.get(t)}class Tt extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var Kn=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],Gn={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63};function oe(t,e,s={}){let r=[],n=0,i=1,o=!0,a=!1,c=(h)=>{throw new Tt(h,e,i)},l=(h,p=i)=>{r.push({...h,file:e,line:p,first:o,space:a}),o=!1,a=!1},f=(h)=>{let p=[];n++;while(t[n]!==h){if(n>=t.length||t[n]===`
`)c(`missing ${h}`);if(t[n]==="\\"){if(n++,t[n]===`
`)n++,i++;else if(t[n]==="x"){let d=/^[0-9a-fA-F]+/.exec(t.slice(n+1,n+3));if(!d)return c("bad \\x escape");p.push(parseInt(d[0],16)),n+=1+d[0].length}else if(/[0-7]/.test(t[n])){let d=/^[0-7]{1,3}/.exec(t.slice(n,n+3));p.push(parseInt(d[0],8)&255),n+=d[0].length}else{let d=Gn[t[n]];if(d===void 0)c(`unknown escape \\${t[n]}`);p.push(d),n++}continue}let u=String.fromCodePoint(t.codePointAt(n)),m=mr(u,!!s.upper);if(m===void 0)c(`character "${u}" is not in the RK86 character set`);p.push(m),n+=u.length}return n++,p};while(n<t.length){let h=t[n];if(h===`
`){n++,i++,o=!0,a=!1;continue}if(h===" "||h==="\t"||h==="\r"||h==="\f"||h==="\uFEFF"){n++,a=!0;continue}if(h==="\\"&&/^\\\r?\n/.test(t.slice(n,n+3))){n=t.indexOf(`
`,n)+1,i++,a=!0;continue}if(t.startsWith("//",n)){while(n<t.length&&t[n]!==`
`)n++;continue}if(t.startsWith("/*",n)){let m=t.indexOf("*/",n+2);if(m<0)c("comment is not closed");for(;n<m;n++)if(t[n]===`
`)i++;n=m+2,a=!0;continue}let p=/^[A-Za-z_]\w*/.exec(t.slice(n,n+128));if(p){let m=p[0];n+=m.length;let d=r.at(-1)?.s==="#"&&r.at(-1)?.first;if((m==="asm"||m==="__asm")&&!d){let _=/^\s*\{/.exec(t.slice(n));if(_){let E=i,x=n+_[0].length,y=x,O=1,M="";for(;x<t.length;x++){let H=t[x];if(M){if(H===`
`)M="";else if(H==="\\")x++;else if(H===M)M=""}else if(H===";"||t.startsWith("//",x)){while(x<t.length&&t[x]!==`
`)x++;x--}else if(H==="'"||H==='"')M=H;else if(H==="{")O++;else if(H==="}"&&--O===0)break}if(O)c("asm block is not closed");for(let H=n;H<x;H++)if(t[H]===`
`)i++;l({k:"asm",s:t.slice(y,x)},E+(_[0].match(/\n/g)?.length??0)),n=x+1;continue}}l({k:"id",s:m});continue}if(p=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)/.exec(t.slice(n,n+64)),p){let m=t[n+p[0].length];if(m&&/[\w.]/.test(m))c(m==="."?"floating point is not supported":`bad number ${p[0]}${m}`);let d=p[1],_=/^0[xXbB]/.test(d)?Number(d):d.length>1&&d[0]==="0"?parseInt(d,8):parseInt(d,10);if(_>4294967295)c(`${d} does not fit in 32 bits`);if(/ll/i.test(p[2]))c("long long is not supported");let E=/u/i.test(p[2]),x=d[0]!=="0"&&!E,y=/l/i.test(p[2])||_>65535||x&&_>32767;n+=p[0].length,l({k:"num",s:p[0],v:_,uns:E||_>(y?2147483647:32767),long:y});continue}if(h==='"'){let m=n,d=i,_=f('"');l({k:"str",s:t.slice(m,n),data:_},d);continue}if(h==="'"){let m=n,d=f("'");if(d.length!==1)c("a character constant must hold one character");l({k:"chr",s:t.slice(m,n),v:d[0]});continue}let u=Kn.find((m)=>t.startsWith(m,n))??h;if(!/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(u))c(`unexpected character "${h}"`);n+=u.length,l({k:"op",s:u})}return r}class se extends Error{}var Zn=["a","e","c","l","d","b"],Vn=["hl","de","bc"];function gr(t,e){let s=0;for(let r of t.params)if(r.reg)s|=ot[r.reg];return t.params.map((r,n)=>{if(r.reg)return{r:r.reg};let i=(A(r.t)===1?Zn.slice(0,3):Vn).find((o)=>!(ot[o]&s));if(!i)return{slot:e?.def?.params[n]};return s|=ot[i],{r:i}})}function ts(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(A(t.ret)===1?"a":"hl")}var ve={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},Jn={__mul:{uses:B|X,defs:W|B|tt,extra:500},__mul8:{uses:W|X,defs:W|X|B|tt,extra:300},__udiv:{uses:B|X,defs:W|X|B|tt,extra:750},__sdiv:{uses:B|X,defs:W|X|B|tt,extra:850},__smod:{uses:B|X,defs:W|X|B|tt,extra:850},__sdivmod:{uses:B|X,defs:W|X|B|tt,extra:900},__div8:{uses:W|Pt,defs:W|gs|tt,extra:400},__shl:{uses:B|W,defs:W|B|tt,extra:80},__shr:{uses:B|W,defs:W|B|Pt|tt,extra:200},__sar:{uses:B|W,defs:W|B|Pt|tt,extra:220},__shl8:{uses:W|Pt,defs:W|Pt|tt,extra:80},__shr8:{uses:W|Pt,defs:W|Pt|tt,extra:100},__scmp:{uses:B|X,defs:W|tt,extra:40},__copy:{uses:B|X|Mt,defs:W|Mt|X|B|tt,extra:500},__mulw:{uses:B|X,defs:W|X|B|tt,extra:900},__mulsw:{uses:B|X,defs:W|X|B|tt,extra:1050}},Qn={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},Ot=(t)=>({op:"call",to:t,pure:t!=="__copy",...Jn[t]}),kr=~Mt,it=(t)=>{let[e,s]=z(t);return e>=0&&s<=255},_r=(...t)=>t.every(it)||t.every((e)=>z(e)[0]>=-128&&z(e)[1]<=127),vs=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,Wt=(t)=>{while(t.k==="cast"&&!vs(t)&&t.t.k!=="void")t=t.e;return t},vt=(t)=>{while(t.k==="cast"&&A(t.t)===2&&A(t.e.t)===2)t=t.e;return t},zt=(t)=>t.k==="sym"?t.s.narrow!==void 0||A(t.t)===1:A(t.t)===1,xr=0,xt=()=>"l_"+ ++xr,br=()=>void(xr=0);class ys{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,r){this.prog=t;this.info=e;this.alloc=s;this.compiled=r;this.def=e.def,this.ft=e.sym.t;for(let n of s.values())this.allocMask|=ot[n];for(let n of this.def.locals)if(!n.escaped&&!s.has(n))this.slots.set(n.asm,Ce(n))}fail(t){throw new Tt(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let r of t){if(!r)continue;let n=Je(r);if(n<s)e=r,s=n}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(ee(t)&Qe(e)&kr)===0}keeps(t,e){return(ee(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=ar(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=Wt(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[q("a",t.v)];case"addr":return[q("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[g("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:te},k("sbb","a"),et("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),g("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:W}]:[g("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),k("cma"),k("inr","a")];case"not":return[...this.g8(t.e),k("cma")];case"cast":if(vs(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return[...this.call(t),...this.result(t,1)];case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",B|X,80)];case"sign":return[...this.high(t.e),k("ral"),k("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=vt(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let r=(n)=>Array.from({length:Math.abs(s.d)},()=>k(s.d>0?"inx":"dcx",n));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...r("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{...g("a","m"),vol:e},...r("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{...g("a","m"),vol:e}]}high(t){if(t=vt(t),this.home(t)==="bc")return[g("a","b")];if(t.k==="sym"&&!zt(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),g("a","h")]}operand(t,e,s){let r=ve[t],n=Wt(s),i=[];if(n.k==="num"){let c=n.v&255;if(t==="+"&&c===1&&e.length)i.push([...e,k("inr","a")]);if(t==="+"&&c===255&&e.length)i.push([...e,k("dcr","a")]);return i.push([...e,et(r.imm,c)]),i}let o=this.home(n);if(o)return[[...e,k(r.reg,o==="bc"?"c":o)]];if(n.k==="reg"&&n.r!=="cy"&&n.r!=="zf"&&n.r!=="sp"){let c=n.r.at(-1);if(c!=="a"&&this.keeps(e,It[c]))return[[...e,k(r.reg,c)]]}if(n.k==="sym")i.push([...e,V("h",this.addrImm(n)),{...k(r.reg,"m"),mem:this.mem(n,1),vol:this.mem(n).vol}]);if(n.k==="deref"){let c=this.g16(n.p);i.push(this.keeps(c,W)&&this.after(e,c)&&[...e,...c,{...k(r.reg,"m"),vol:n.t.vol}])}let a=this.g8(n);if(this.after(a,e))i.push(this.keeps(e,Pt)&&[...a,g("e","a"),...e,k(r.reg,"e")]),i.push(this.keeps(e,gs)&&[...a,g("d","a"),...e,k(r.reg,"d")]),i.push([...a,k("push","psw"),...e,k("pop","d"),k(r.reg,"d")]);if(this.after(e,a))i.push([...e,k("push","psw"),...a,g("e","a"),k("pop","psw"),k(r.reg,"e")]);return i}alu(t,e,s){let r=this.operand(t,this.g8(e),s);if(ve[t].comm&&Wt(s).k!=="num")r.push(...this.operand(t,this.g8(s),e));return this.best(r)}byteWise({op:t,l:e,r:s}){if(t in ve||t==="<<")return!0;if(t===">>")return it(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||z(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return it(e)&&it(s)}byteBin(t){let{op:e,l:s,r}=t,n=()=>[...this.g16(t),g("a","l")];if(e in ve)return this.alu(e,s,r);if(e==="<<"||e===">>"){if(r.k!=="num"){if(e===">>"&&!it(s))return n();return[...this.pairAE(s,r),Ot(e==="<<"?"__shl8":"__shr8")]}let i=r.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),q("a",0)]:[...o,...Array.from({length:i},()=>k("add","a"))];if(it(s))return i>7?[...this.void(s),q("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||z(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return n()}if(e==="*"){let i=[];if(r.k==="num"){let o=r.v&255,a=[...this.g8(s)],c=o.toString(2).slice(1);if(c.includes("1"))a.push(g("e","a"));for(let l of c)if(a.push(k("add","a")),l==="1")a.push(k("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(n());return this.best(i)}if(it(s)&&it(r))return[...this.pairAE(s,r),Ot("__div8"),...e==="%"?[g("a","d")]:[]];return n()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>k(e?"rlc":"rrc")),et("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),r=this.g8(e),n=Wt(e),i=n.k==="num"?[q("e",n.v)]:this.home(n)?[g("e",this.home(n).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,Pt)&&this.after(r,s)&&[...r,g("e","a"),...s],this.after(s,r)&&[...s,k("push","psw"),...r,g("e","a"),k("pop","psw")]])}select(t,e){let s=xt(),r=xt();return[...this.cond(t.c,s,!1),...e(t.a),G("",r),at(s),...e(t.b),at(r)]}materialize(t){let e=xt(),s=this.cond(t,e,!0),r=s.at(-1);if(r&&Nt(r)&&r.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(r.op==="jc")return[...i,k("sbb","a"),et("ani",1)];if(r.op==="jnc")return[...i,k("sbb","a"),k("inr","a")];return[...i,q("a",1),r,k("dcr","a"),at(e)]}let n=xt();return[...s,k("xra","a"),G("",n),at(e),q("a",1),at(n)]}g16(t){t=vt(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(z(t)[0]>=0)return[g("l","a"),q("h",0)];return[g("l","a"),k("ral"),k("sbb","a"),g("h","a")]}word(t){if(zt(t)){let e=this.home(t);if(e&&z(t)[0]>=0)return[g("l",e),q("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&z(t)[0]>=0)s.push([...this.g16(t.p),{...g("l","m"),vol:t.t.vol},q("h",0)]);return this.best(s)}switch(t.k){case"num":return[V("h",t.v)];case"addr":return[V("h",this.addrImm(t))];case"sym":return this.home(t)?[g("h","b"),g("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol,s=[[...this.g16(t.p),{...g("a","m"),vol:e},k("inx","h"),{...g("h","m"),vol:e},g("l","a")]],r=vt(t.p);if(r.k==="inc"&&r.post&&r.d===2&&this.home(r.l)==="bc")s.push([{op:"ldax",a:"b",vol:e},k("inx","b"),g("l","a"),{op:"ldax",a:"b",vol:e},k("inx","b"),g("h","a")]);let n=this.popWord(t);if(n)s.push([...n,k("xchg")]);return this.best(s)}case"reg":{if(t.r==="hl")return[{op:"nop",uses:B}];if(t.r==="sp")return[V("h",0),k("dad","sp")];return[g("h",t.r[0]),g("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),k("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return[...this.call(t),...this.result(t,2)];case"sign":return[...this.g8(t),g("l","a"),g("h","a")];case"bin":{let e=this.wordBin(t);if(it(t)&&this.byteWise(t))e.push([...this.g8(t),g("l","a"),q("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[g("a","h"),k("cma"),g("h","a"),g("a","l"),k("cma"),g("l","a")]}inDE(t){if(t=vt(t),t.k==="cast"&&A(t.t)===2){let r=t;while(r.k==="cast"&&A(r.t)===2)r=r.e;if(A(r.t)===1)t=r}if(t.k==="num")return[[V("d",t.v)]];if(t.k==="addr")return[[V("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:X}]];let e=this.home(t);if(e==="bc")return[[g("d","b"),g("e","c")]];if(e&&z(t)[0]>=0)return[[g("e",e),q("d",0)]];let s=[[...this.g16(t),k("xchg")]];if(zt(t)&&z(t)[0]>=0)s.push([...this.g8(t),g("e","a"),q("d",0)]);else if(zt(t))s.push([...this.g8(t),g("e","a"),k("ral"),k("sbb","a"),g("d","a")]);else if(it(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),g("e","a"),q("d",0)]);if(t.k==="deref"&&!zt(t)){let r=t.t.vol;s.push([...this.g16(t.p),{...g("e","m"),vol:r},k("inx","h"),{...g("d","m"),vol:r}]);let n=this.popWord(t);if(n)s.push(n)}return s}popWord(t,e="e",s="d"){let r=vt(t.p);if(r.k!=="inc"||!r.post||r.d!==2||r.l.k!=="sym"||this.home(r.l))return;let n=t.t.vol,i=this.mem(r.l);return[{op:"lhld",mem:i},{...g(e,"m"),vol:n},k("inx","h"),{...g(s,"m"),vol:n},k("inx","h"),{op:"shld",mem:i}]}two(t,e,s=!1){let r=[],n=(i,o)=>{let a=this.g16(i),c=this.g16(o);for(let l of this.inDE(o))r.push(this.keeps(a,X)&&this.after(l,a)&&[...l,...a]),r.push(this.keeps(l,B)&&this.after(a,l)&&[...a,...l]);r.push(this.after(a,c)&&[...a,k("push","h"),...c,k("xchg"),k("pop","h")]),r.push(this.after(c,a)&&[...c,k("push","h"),...a,k("pop","d")]),r.push(this.keeps(c,X)&&this.after(a,c)&&[...a,k("xchg"),...c,k("xchg")])};if(n(t,e),s)n(e,t);return this.best(r)}wordBin(t){let{op:e,l:s,r}=t,n=[],i=r.k==="num"?r.v&65535:-1,o=(a,c=a)=>[g("a","l"),k(a,"e"),g("l","a"),g("a","h"),k(c,"d"),g("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),c=(i^32768)-32768;if(Math.abs(c)<=4)n.push([...a,...Array.from({length:Math.abs(c)},()=>k(c>0?"inx":"dcx","h"))]);if((i&255)===0)n.push([...a,g("a","h"),et("adi",i>>8),g("h","a")]);return n.push([...a,V("d",i),k("dad","d")]),n}if(this.home(vt(r))==="bc")n.push([...this.g16(s),k("dad","b")]);if(this.home(vt(s))==="bc")n.push([...this.g16(r),k("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&A(s.s.t)<=256&&it(r)){let a=this.home(Wt(r));n.push([...a?[g("l",a.at(-1))]:[...this.g8(r),g("l","a")],q("h",{...this.addrImm(s),part:"hi"})])}return n.push([...this.two(s,r,!0),k("dad","d")]),n}case"-":return[[...this.two(s,r),...o("sub","sbb")]];case"&":case"|":case"^":{let a=ve[e];if(i<0){if(it(r)||it(s)){let[l,f]=it(r)?[s,r]:[r,s],h=[g("a","l"),k(a.reg,"e"),g("l","a")];if(e!=="&")n.push([...this.two(l,f),...h])}return n.push([...this.two(s,r,!0),...o(a.reg)]),n}let c=(l,f)=>{if(e==="&"?f===255:f===0)return[];if(e==="&"&&f===0)return[q(l,0)];if(e==="|"&&f===255)return[q(l,255)];return[g("a",l),et(a.imm,f),g(l,"a")]};return[[...this.g16(s),...c("l",i&255),...c("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,r),Ot("__shl")]];if(i>15)return[[...this.void(s),V("h",0)]];if(i>=8)n.push([...this.g8({k:"bin",op:"<<",l:s,r:v(i-8),t:b}),g("h","a"),q("l",0)]);return n.push([...this.g16(s),...Array.from({length:i},()=>k("dad","h"))]),n}case">>":{let a=z(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,r),Ot(a?"__sar":"__shr")]];let c=this.g16(s);if(i>15&&!a)return[[...this.void(s),V("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),g("l","a"),q("h",0)]];if(i===7)n.push([...c,k("dad","h"),g("l","h"),k("sbb","a"),et("ani",1),g("h","a")]);let l=[g("a","h"),k("ora","a"),k("rar"),g("h","a"),g("a","l"),k("rar"),g("l","a")];if(i<=3)n.push([...c,...Array.from({length:i},()=>l).flat()])}else{if(i===8)n.push([...this.high(s),g("l","a"),k("ral"),k("sbb","a"),g("h","a")]);if(i>=15)n.push([...this.high(s),k("ral"),k("sbb","a"),g("l","a"),g("h","a")]);let l=[g("a","h"),k("ral"),g("a","h"),k("rar"),g("h","a"),g("a","l"),k("rar"),g("l","a")];if(i<=2)n.push([...c,...Array.from({length:i},()=>l).flat()])}return n.push([...c,q("a",Math.min(i,15)),Ot(a?"__sar":"__shr")]),n}case"*":{if(i>0){let l=i.toString(2).slice(1),f=[...this.g16(s)];if(l.includes("1"))f.push(g("d","h"),g("e","l"));for(let h of l)if(f.push(k("dad","h")),h==="1")f.push(k("dad","d"));n.push(f)}let[a,c]=it(s)?[s,r]:[r,s];if(it(a)){let l=this.g8(a);for(let f of this.inDE(c)){if(this.keeps(l,X)&&this.after(f,l))n.push([...f,...l,Ot("__mul8")]);if(this.keeps(f,W)&&this.after(l,f))n.push([...l,...f,Ot("__mul8")])}if(this.after(l,this.g16(c)))n.push([...l,k("push","psw"),...this.g16(c),k("xchg"),k("pop","psw"),Ot("__mul8")])}return n.push([...this.two(s,r,!0),Ot("__mul")]),n}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(z(s)[0]<0||z(r)[0]<0),c=this.two(s,r);if(a)return[[...c,Ot(e==="/"?"__sdiv":"__smod")]];return[[...c,Ot("__udiv"),...e==="%"?[k("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),r=this.g8(e);return this.best([this.keeps(s,W)&&this.after(r,s)&&[...r,...s],this.keeps(r,B)&&this.after(s,r)&&[...s,...r],this.after(s,r)&&[...s,k("push","h"),...r,k("pop","h")]])}cond(t,e,s){let r=(n)=>[...n,G(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[G("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let n=xt();return[...this.cond(t.l,n,!s),...this.cond(t.r,e,s),at(n)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(vs(t)||A(t.t)>=A(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:hs[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:te},G(s?"c":"nc",e)];if(t.r==="zf")return[G(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&zt(t.l))return r(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return r([...this.inc(t,0),g("a","b"),k("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return r([...this.high(t.l),et("ani",t.r.v>>8&255)]);break}return r(this.test(t))}test(t){if(t=vt(t),this.home(t)==="bc")return[g("a","b"),k("ora","c")];if(_r(t)||zt(t))return[...this.g8(t),k("ora","a")];return[...this.g16(t),g("a","h"),k("ora","l")]}compare(t,e,s,r){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,r);if(t==="=="||t==="!="){let a=G(t==="=="?"z":"nz",r);if(s.k==="num"&&s.v===0)return[...this.test(e),a];if(_r(e,s))return[...this.best([this.alu("cmp",e,s),Wt(s).k!=="num"&&this.alu("cmp",s,e)]),a];let c=[];if(s.k==="num"){let l=this.g16(e),f=s.v&65535;if(f<256)c.push([...l,g("a","l"),et("xri",f),k("ora","h")]);if(f===65535)c.push([...l,g("a","h"),k("ana","l"),k("inr","a")]);if(65536-f<=3)c.push([...l,...Array.from({length:65536-f},()=>k("inx","h")),g("a","h"),k("ora","l")]);c.push([...l,V("d",-f),k("dad","d"),g("a","h"),k("ora","l")])}else{let l=vt(s).k==="addr"?s:e,f=l===s?e:s,[h,p]=this.halves(l,"xri");if(h)c.push([...this.g16(f),g("a","l"),h,g("l","a"),g("a","h"),p,k("ora","l")]);c.push([...this.two(e,s,!0),g("a","l"),k("xra","e"),g("l","a"),g("a","h"),k("xra","d"),k("ora","l")])}return[...this.best(c),a]}if(s.k==="num"&&(t===">"||t==="<=")){let a=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===a)return t===">"?this.void(e):[...this.void(e),G("",r)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let n=e.t.k==="int"&&e.t.signed&&(z(e)[0]<0||z(s)[0]<0);if(it(e)&&it(s)){let a=[];if(t==="<"||t===">=")a.push([...this.alu("cmp",e,s),G(t==="<"?"c":"nc",r)]);else a.push([...this.alu("cmp",s,e),G(t===">"?"c":"nc",r)]);return this.best(a)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,r);let i=this.byteCompare(t,e,s,r),o=this.wideCompare(t,e,s,r,n);return i?this.best([i,o]):o}halves(t,e,s=e){let r=vt(t);if(r.k!=="addr"||r.s.local)return[void 0,void 0];let n=this.addrImm(r);return[{op:e,imm:{...n,part:"lo"}},{op:s,imm:{...n,part:"hi"}}]}byteCompare(t,e,s,r){let n=(u)=>{if(it(u))return{b:u,k:0};let m=vt(u);if(m.k!=="bin"||m.op!=="+"&&m.op!=="-"||m.r.k!=="num"||!it(m.l))return;let d=((m.r.v&65535^32768)-32768)*(m.op==="-"?-1:1);if(Math.abs(d)>255||d<0&&!(u.t.k==="int"&&u.t.signed))return;return{b:m.l,k:d}},i=n(e),o=n(s);if(!i||!o||i.k===0&&o.k===0)return;let a=i.k-o.k;if(Math.abs(a)>255)return;let c=xt(),l=G("c",a>0===(t==="<")?c:r),f=[...this.g8(i.b)];if(a!==0)f.push(et(a>0?"adi":"sui",Math.abs(a)),l);let h=(u)=>{if(!u)return!1;let m=0;for(let d of u){if(d===l)return m===0;if(d.op==="push")m++;if(d.op==="pop")m--}return!0},p=this.operand("cmp",f,o.b).filter(h);if(!p.length)return;return[...this.best(p),G(t==="<"?"c":"nc",r),at(c)]}wideCompare(t,e,s,r,n){if(s.k==="num"){if(n&&s.v===0)return[...zt(Wt(e))&&z(Wt(e))[0]<0&&z(e)[0]>=-128&&z(e)[1]<=127?this.g8(e):this.high(e),k("ora","a"),G(t==="<"?"m":"p",r)];let h=this.g16(e),p=n?[g("a","h"),et("xri",128),g("h","a")]:[],u=(s.v^(n?32768:0))&65535;if(u===0)return t==="<"?this.void(e):[...this.void(e),G("",r)];let m=[[...h,...p,V("d",-u),k("dad","d"),G(t==="<"?"nc":"c",r)]],d=G(t==="<"?"c":"nc",r);if(m.push([...h,...p,g("a","l"),et("sui",u),g("a","h"),et("sbi",u>>8),d]),(u&255)===0)m.push([...this.high(e),...n?[et("xri",128)]:[],et("cpi",u>>8),d]);return this.best(m)}let i=this.two(e,s),o=G(t==="<"?"c":"nc",r),a=(h,p,u=this.two(h,p))=>[...u,g("a","l"),k("sub","e"),g("a","h"),k("sbb","d"),o];if(!n){let[h,p]=this.halves(s,"sui","sbi");return this.best([a(e,s,i),h&&[...this.g16(e),g("a","l"),h,g("a","h"),p,o]])}let c=-Math.min(z(e)[0],z(s)[0]),l=c<=3&&Math.max(z(e)[1],z(s)[1])+c<=65535,f=(h)=>N("+",T(h,b),v(c,b),b);return this.best([[...i,Ot("__scmp"),o],l&&a(f(e),f(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!nt(t))return[];let e=xt();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),at(e)]}}if(!nt(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return zt(t)?this.g8(t):this.g16(t);return Ft(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:W|X|B|tt,extra:s}}longOp({op:t,l:e,r:s}){let{name:r,r:n,extra:i}=Qn[t];if(!s)return[...this.g16(e),this.longCall(r,B,i)];if(n==="count")return[...this.shiftArgs(e,s),this.longCall(r,B|W,i)];return[...this.two(e,s),this.longCall(r,B|X,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let r=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[g("b","h"),g("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),Ot(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...r(e),k("xchg"),...r(s)]}divmod(t){let e=(s,r)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let n=this.home(s);if(zt(s))return[...r?[]:[g("a","l")],n?g(n,"a"):{op:"sta",mem:this.mem(s)}];if(n)return r?[g("c","a"),q("b",0)]:[g("b","h"),g("c","l")];return[...r?[g("l","a"),q("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&it(t.l)&&it(t.r))return[...this.pairAE(t.l,t.r),Ot("__div8"),...e(t.q,!0),g("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),Ot(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...zt(t.m)?[g("a","e"),...e(t.m,!0)]:[k("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r}=t,n=zt(s),i=()=>e===0?[]:n?e===1?[]:this.extend(s):e===1?[g("a","l")]:[];if(s.k==="reg")return[...this.toReg(r,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=Wt(r);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[q(o,a.v)];return[...this.g8(r),g(o,"a"),...i()]}if(o==="bc"){let p=vt(r);if(e===0&&p.k==="num")return[V("b",p.v)];if(e===0&&p.k==="addr")return[V("b",this.addrImm(p))];if(e===0&&zt(vt(r.k==="cast"?r.e:r))&&it(r))return[...this.g8(r),g("c","a"),q("b",0)];if(e===0&&p.k==="deref"&&!zt(p))return this.popWord(p,"c","b")??[...this.g16(p.p),{...g("c","m"),vol:p.t.vol},k("inx","h"),{...g("b","m"),vol:p.t.vol}];return[...this.g16(r),g("b","h"),g("c","l"),...i()]}if(s.k==="sym"){let p=this.mem(s);return n?[...this.g8(r),{op:"sta",mem:p},...i()]:[...this.g16(r),{op:"shld",mem:p},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let c=s.t.vol,l=vt(s.p),f=(p)=>({...g("m",p),vol:c});if(n){let p=this.g8(r),u=[],m=this.g16(l);if(this.home(l)==="bc")u.push([...p,{op:"stax",a:"b",vol:c}]);if(l.k==="inc"&&l.post&&Math.abs(l.d)===1){let d=l.d>0?"inx":"dcx";if(this.home(l.l)==="bc")u.push([...p,{op:"stax",a:"b",vol:c},k(d,"b")]);else if(l.l.k==="sym")u.push([...p,{op:"lhld",mem:this.mem(l.l)},f("a"),k(d,"h"),{op:"shld",mem:this.mem(l.l)}])}if(e===0&&a.k==="num")u.push([...m,{...q("m",a.v),vol:c}]);if(e===0&&this.home(a)&&!u.length)u.push([...m,f(this.home(a).at(-1))]);return u.push(this.keeps(p,B)&&this.after(m,p)&&[...m,...p,f("a")]),u.push(this.keeps(m,W)&&this.after(p,m)&&[...p,...m,f("a")]),u.push(this.keeps(m,Pt)&&this.after(p,m)&&[...p,g("e","a"),...m,f("e"),...e?[g("a","e")]:[]]),u.push(this.keeps(p,X)&&this.after(m,p)&&[...m,k("xchg"),...p,{op:"stax",a:"d",vol:c}]),u.push(this.after(p,m)&&[...p,k("push","psw"),...m,k("pop","psw"),f("a")]),u.push(this.after(m,p)&&[...m,k("push","h"),...p,k("pop","h"),f("a")]),[...this.best(u),...i()]}let h=vt(r);if(e===0&&h.k==="num")return[...this.g16(l),{...q("m",h.v),vol:c},k("inx","h"),{...q("m",h.v>>8),vol:c}];if(e===0&&h.k==="addr"){let p=this.addrImm(h);return[...this.g16(l),{...q("m",{...p,part:"lo"}),vol:c},k("inx","h"),{...q("m",{...p,part:"hi"}),vol:c}]}if(e===0&&this.home(h)==="bc")return[...this.g16(l),f("c"),k("inx","h"),f("b")];return[...this.two(l,r),f("e"),k("inx","h"),f("d"),...e?[k("xchg")]:[],...i()]}inc(t,e){let{l:s,d:r,post:n}=t,i=zt(s),o=Math.abs(r),a=(m,d,_={})=>Array.from({length:o},()=>({...k(m?r>0?"inr":"dcr":r>0?"inx":"dcx",d),..._})),c=(m)=>e===0?m:i?e===1?m:[...m,...this.extend(s)]:e===1?[...m,g("a","l")]:m,l=this.home(s),f=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let m=(E,x={})=>({...g("a",E),...x});if(l){if(o>2){if(e&&n)return c([g("e",l),g("a","e"),et("adi",r),g(l,"a"),g("a","e")]);return c([g("a",l),et("adi",r),g(l,"a")])}if(!e)return a(!0,l);return c(n?[m(l),...a(!0,l)]:[...a(!0,l),m(l)])}let d,_={vol:f};if(s.k==="sym"){let E=this.mem(s,1);if(_={vol:f,mem:E},o>2){if(e&&n)return c([{op:"lda",mem:E},g("e","a"),et("adi",r),{op:"sta",mem:E},g("a","e")]);return c([{op:"lda",mem:E},et("adi",r),{op:"sta",mem:E}])}d=[V("h",this.addrImm(s))]}else if(s.k==="deref")d=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[...d,...a(!0,"m",_)];return c(n?[...d,m("m",_),...a(!0,"m",_)]:[...d,...a(!0,"m",_),m("m",_)])}if(l){let m=[g("h","b"),g("l","c")],d=o<=4?a(!1,"b"):[g("a","c"),et("adi",r),g("c","a"),g("a","b"),et("aci",r>>8),g("b","a")];if(!e)return d;return c(n?[...m,...d]:[...d,...m])}if(s.k!=="sym")return this.fail("internal error: increment target");let h=this.mem(s),p=o<=4?a(!1,"h"):[V("d",r),k("dad","d")],u=[{op:"lhld",mem:h},...p,{op:"shld",mem:h}];if(!e||!n)return c(u);if(o<=2)return c([...u,...Array.from({length:o},()=>k(r>0?"dcx":"inx","h"))]);return c([...u,V("d",-r),k("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let r=e.t.vol,n=ve[s],i=this.g16(e.p),o=Wt(t.r),a={...g("a","m"),vol:r},c={...g("m","a"),vol:r},l=[],f=o.k==="num"?et(n.imm,o.v):this.home(o)?k(n.reg,this.home(o).at(-1)):void 0;if(f){if(this.home(vt(e.p))==="bc")l.push([{op:"ldax",a:"b",vol:r},f,{op:"stax",a:"b",vol:r}]);l.push([...i,a,f,c])}let h=this.g8(o);if(n.comm)l.push(this.keeps(i,W)&&this.after(h,i)&&[...h,...i,{...k(n.reg,"m"),vol:r},c]);return l.push(this.keeps(i,Pt)&&this.after(h,i)&&[...h,g("e","a"),...i,a,k(n.reg,"e"),c]),l.push(this.after(h,i)&&[...h,k("push","psw"),...i,k("pop","d"),a,k(n.reg,"d"),c]),this.best(l)}copy(t){let{l:e,r:s,n:r}=t,n=()=>{let a=(r>>8)+(r&255?1:0),c=[...this.two(e,s),V("b",a<<8|r&255),{...Ot("__copy"),extra:39*r}];if(!this.allocMask)return c;let l=++this.saveIds;return[{op:"save",id:l,list:["bc"]},...c,{op:"restore",id:l,list:["bc"],ret:0}]},i=()=>{if(r>8)return;let a=this.two(e,s);for(let c=0;c<r;c++)a.push(k("ldax","d"),g("m","a"),...c<r-1?[k("inx","h"),k("inx","d")]:[]);return a},o=()=>{if(r>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(l,f,h)=>({...this.addrImm(l,f),size:h}),c=[];for(let l=0;l+1<r;l+=2)c.push({op:"lhld",mem:a(s,l,2)},{op:"shld",mem:a(e,l,2)});if(r%2)c.push({op:"lda",mem:a(s,r-1,1)},{op:"sta",mem:a(e,r-1,1)});return c};return this.best([n(),i(),o()])}toReg(t,e){let s=ot[e];if(e.length===1){let n=Wt(t);if(e==="a")return this.g8(t);if(n.k==="num")return[q(e,n.v)];if(n.k==="reg"&&n.r===e)return[{op:"nop",uses:s}];if(this.home(n))return[g(e,this.home(n).at(-1))];return[...this.g8(t),g(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let r=vt(t);if(r.k==="num")return[V("b",r.v)];if(r.k==="addr")return[V("b",this.addrImm(r))];if(this.home(r)==="bc"||r.k==="reg"&&r.r==="bc")return[{op:"nop",uses:Mt}];if(it(t))return this.best([[...this.g8(t),g("c","a"),q("b",0)],[...this.g16(t),g("b","h"),g("c","l")]]);return[...this.g16(t),g("b","h"),g("c","l")]}result(t,e){let s=ts(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(A(t.ft.ret)===1){let n=s==="a"?[]:s==="cy"?[k("sbb","a"),et("ani",1)]:[g("a",s.at(-1))];return e===1?n:[...n,...this.extend(t)]}if(e===1)return[g("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[k("xchg")]:[g("h",s[0]),g("l",s[1])]}call(t){let{f:e,ft:s}=t,r=gr(s,e),n=e&&this.compiled.get(e),i=e?this.prog.byName.get(e)?.scc===this.info.scc:this.info.recursive,o=this.info.recursive&&i,a=s.params.length,c=t.args.slice(a).reverse().flatMap((L)=>[...this.g16(L),k("push","h")]),l=t.args.length-a,f=t.args.slice(0,a).map((L,I)=>{let D=r[I],j=A(s.params[I].t)===1,st=j?[...this.g8(L),k("push","psw")]:[...this.g16(L),k("push","h")];if("slot"in D){if(!D.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let w={sym:D.slot.asm,n:0,size:j?1:2},R={op:j?"sta":"shld",mem:w};return{code:[...j?this.g8(L):this.g16(L),R],push:st,pop:[k("pop",j?"psw":"h"),R],target:_e,bc:!1}}let{r:wt}=D,Rt=j?wt==="a"?[k("pop","psw")]:(()=>{let w="bc".includes(wt)?"b":"de".includes(wt)?"d":"h";return wt===w?[k("pop",w)]:[k("pop",w),g(wt,w)]})():[k("pop",{hl:"h",de:"d",bc:"b"}[wt])];return{code:this.toReg(L,wt),push:st,pop:Rt,target:ot[wt],bc:(ot[wt]&Mt)!==0}});if(t.p){let L={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},I=this.g16(t.p);f.push({code:[...I,L],push:[...I,k("push","h")],pop:[k("pop","h"),L],target:_e,bc:!1})}let h=(L)=>{let I=o?L.filter((j)=>j.target===_e&&!t.p):[];if(I.length)I.push(...L.filter((j)=>!I.includes(j)));let D=L.filter((j)=>!I.includes(j));for(;;){let j=[],st=D.slice();while(st.length){let Rt=st.findIndex((w)=>[...st,...I].every((R)=>{if(R===w)return!0;let Lt=I.includes(R)?R.pop:R.code;return(ee(w.code)&R.target)===0&&(ee(Lt)&Qe(w.code))===0}));if(Rt<0)break;j.unshift(...st.splice(Rt,1))}if(!st.length){let Rt=[...I.filter((w)=>w.target===_e),...I.filter((w)=>w.target!==_e)];return[...[...Rt].reverse().flatMap((w)=>w.push),...Rt.flatMap((w)=>w.pop),...j.flatMap((w)=>w.code)]}let wt=st.reduce((Rt,w)=>Je(w.code)>Je(Rt.code)?w:Rt);I.push(wt),D=D.filter((Rt)=>Rt!==wt)}},p=this.pins,u=[];r.forEach((L)=>{if("r"in L)p|=ot[L.r];else if(L.slot)u.push(L.slot.asm)});let m=e?.at,d=s.clobbers!==void 0?s.clobbers|tt:n&&!o?n.defs:Yt,_=ts(s);if(_)d|=ot[_];if(l)d|=X|(_?0:B);let E={op:"call",to:t.p?"__jump":m!==void 0?_t(m):e.asm,uses:p,defs:d,reenters:o,argSlots:u,extra:60,stackArgs:l>0},x=()=>{if(l>4&&(!_||_==="hl"||_==="a"))return[k("xchg"),V("h",l*2),k("dad","sp"),k("sphl"),k("xchg")];if(!_||_==="hl"||_==="a")return Array.from({length:l},()=>k("pop","d"));return Array.from({length:l*2},()=>k("inx","sp"))},y=o?[...this.slots.keys()]:[],O=h(f);if(l&&ee(c)&Qe(O)&kr)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let M=[...c,...O],H=_?ot[_]&~Mt:0,dt=this.allocMask&&((ee(M)|d)&this.allocMask)!==0;if(!dt&&!y.length)return[...M,E,...x()];let S=++this.saveIds,C=(L,I,D)=>[...L,{op:"save",id:S,list:D},...I,E,...x(),{op:"restore",id:S,list:D,ret:H}],F=t.args.some((L)=>this.changesBC(L))||t.p&&this.changesBC(t.p);if(!dt)return C([],M,y);if(y.push("bc"),!F)return C([],M,y);if(l)throw new se;if(y.length>1)throw new se;if(!f.filter((L)=>L.bc).length)return C(M,[],y);if(f.length===1&&!t.p){let L=A(s.params[0].t)===1,I=r[0].r;if(L)return C(this.g8(t.args[0]),[g(I,"a")],y);return C(this.g16(t.args[0]),[g("b","h"),g("c","l")],y)}throw new se}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||Ft(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return Ft(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?ot[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((r,n)=>{if(r.k!=="expr"&&r.k!=="asm"){s=0,e.push(...this.stmt(r));return}let i=r.k==="expr"&&r.e.k==="assign"&&r.e.l.k==="reg"?ot[r.e.l.r]:0,o=r.k==="asm"||!i&&r.e.k==="call",a=i?s&~i:0;if(!o&&r.k==="expr"&&(i||this.regsRead(r.e)))for(let f=n+1;f<t.length;f++){let h=t[f];if(h.k!=="expr"||h.e.k!=="assign")break;let p=this.regsRead(h.e.r);if(!p)break;a|=p&~i}this.pins=o?s:0;let c=r.k==="expr"?this.void(r.e):this.stmt(r);this.pins=0;let l=ee(c)&a&~tt;if(l){let f=[[W,"psw"],[B,"h"],[X,"d"],[Mt,"b"]],h=f.filter(([p])=>l&p).map(([,p])=>p);if(f.some(([p])=>l&p&&i&p))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...h.map((p)=>k("push",p)),...c,...[...h].reverse().map((p)=>k("pop",p))]))}else e.push(...this.mark(c));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=xt());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=xt(),s=this.mark(this.cond(t.c,e,!1)),r=this.stmt(t.a);if(!t.b)return[...s,...r,at(e)];let n=xt();return[...s,...r,...this.mark([G("",n)]),at(e),...this.stmt(t.b),at(n)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=xt(),s=xt(),r=xt();this.breaks.push(r),this.continues.push(s);let n=this.inLoop(()=>[at(e),...this.stmt(t.body),at(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...n,at(r)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=ts(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[G("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([G("",this.breaks.at(-1))]);case"continue":return this.mark([G("",this.continues.at(-1))]);case"goto":return this.mark([G("",this.caseLabel(t.name))]);case"label":return[at(this.caseLabel(t.name))];case"case":return[at(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=ts(this.ft);return t?ot[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),k("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,r){let n=xt(),i=xt(),o=e?xt():i,a=xt();this.breaks.push(a),this.continues.push(o);let c=!t||t.k==="num"&&t.v!==0,l=this.inLoop(()=>[at(n),...this.stmt(s),...e?[at(o),...this.mark(this.void(e))]:[],at(i),...this.mark(c?[G("",n)]:this.cond(t,n,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...r||c?[]:this.mark([G("",i)]),...l,at(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=vt(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let n=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":n<i,"<=":n<=i,">":n>i,">=":n>=i,"==":n===i,"!=":n!==i}[t.c.op]}switch(t){let e=xt();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let r=t.def?this.caseLabel(t.def):e,[n,i]=z(t.e),o=t.cases.filter((h)=>h.v>=n&&h.v<=i).map((h)=>({v:h.v,to:this.caseLabel(h.label)})),a=[],c=o.map((h)=>h.v),l=Math.min(...c),f=Math.max(...c);if(o.length>=7&&f-l<128&&o.length*2>=f-l+1){let h=xt(),p=Array.from({length:f-l+1},(u,m)=>o.find((d)=>d.v===l+m)?.to??r);if(this.tables.push({label:h,targets:p}),it(t.e)){if(a.push(...this.g8(t.e)),l)a.push(et("sui",l));if(!(n>=l&&i<=f))a.push(et("cpi",f-l+1),G("nc",r));a.push(g("l","a"),q("h",0))}else a.push(...this.g16(t.e),V("d",-l),k("dad","d"),g("a","h"),k("ora","a"),G("nz",r),g("a","l"),et("cpi",f-l+1),G("nc",r));a.push(k("dad","h"),V("d",{sym:h,n:0}),k("dad","d"),g("e","m"),k("inx","h"),g("d","m"),k("xchg"),{op:"pchl",targets:p})}else if(it(t.e)||n>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let h of o)a.push(et("cpi",h.v),G("z",h.to));a.push(G("",r))}else{a.push(...this.g16(t.e));let h=0;for(let p of o){let u=(h-p.v&65535^32768)-32768;if(Math.abs(u)<=4)for(let m=0;m<Math.abs(u);m++)a.push(k(u>0?"inx":"dcx","h"));else a.push(V("d",u),k("dad","d"));h=p.v,a.push(g("a","h"),k("ora","l"),G("z",p.to))}a.push(G("",r))}return[...this.mark(a),...s,at(e)]}asm(t){let e=++this.asmBlocks,s=new Map,r=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of r){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let n=[];for(let i of r){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)n.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(u)=>s.get(u.toLowerCase())??u),i=i.replace(/\u0001(\d+)\u0002/g,(u,m)=>{let d=t.args[+m];return d.k==="num"?_t(d.v):Ge(this.addrImm(d))});let[,a,c]=/^(\S+)\s*(.*)$/.exec(i),l=a.toLowerCase(),f=c.split(",").map((u)=>u.trim()),h=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(l),p={op:h?l:"raw",asm:i};if(h){if(f[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(l))p.a=f[0].toLowerCase();if(l==="mvi"||l==="lxi")p.a=f[0].toLowerCase();if(l==="mov")p.b=f[1]?.toLowerCase();if(l==="jmp"||/^j/.test(l))p.to=f[0];if(l==="call"){p.to=f[0],p.uses=Yt;let u=[...this.compiled.values()].find((m)=>m.info.sym.asm.toLowerCase()===f[0].toLowerCase());p.defs=u?u.defs|tt:Yt}if(l==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(l))p.uses=Yt}n.push(p)}if(this.allocMask&&n.some((i)=>Ct(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...n,{op:"restore",id:i,list:["bc"],ret:Yt&~Mt}]}return n}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],r=gr(this.ft,e.sym),n=r.reduce((f,h)=>f|("r"in h?ot[h.r]:0),0),i=(f)=>f==="a"?0:f.length===1?1:["hl","de","bc"].indexOf(f)+2,o=t.params.map((f,h)=>({s:f,p:r[h]})).filter((f)=>"r"in f.p).sort((f,h)=>i(f.p.r)-i(h.p.r));for(let{s:f,p:h}of o){let p=this.alloc.get(f),u={sym:f.asm,n:0,size:A(f.t)};if(p){if(p===h.r)continue;if(ot[p]&n)throw new se;if(p==="bc")s.push(g("b",h.r[0]),g("c",h.r[1]));else s.push(g(p,h.r))}else if(h.r.length===1)s.push(...h.r==="a"?[]:[g("a",h.r)],{op:"sta",mem:u});else if(h.r==="hl")s.push({op:"shld",mem:u});else if(h.r==="de")s.push(k("xchg"),{op:"shld",mem:u});else s.push(g("h","b"),g("l","c"),{op:"shld",mem:u})}t.params.forEach((f,h)=>{let p=this.alloc.get(f);if(!p||"r"in r[h])return;if(ot[p]&n)throw new se;let u={sym:f.asm,n:0,size:A(f.t)};if(p==="bc")s.push({op:"lhld",mem:u},g("b","h"),g("c","l"));else s.push({op:"lda",mem:u},g(p,"a"))});let{va:a}=t;if(a)if(s.push(V("h",2),k("dad","sp")),this.alloc.has(a))s.push(g("b","h"),g("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let c=e.frame;if(c)if(this.exit=xt(),s.push(V("h",-c.size),k("dad","sp"),k("sphl")),this.alloc.has(c.fp))s.push(g("b","h"),g("c","l"));else s.push({op:"shld",mem:{sym:c.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let l=this.retUses();if(c){let f=this.ft.wide,h=!f&&(l&B)!==0,p={sym:"__lret",n:0,size:2};if(f)s.push(at(this.exit),{op:"shld",mem:p},V("h",c.size),k("dad","sp"),k("sphl"),{op:"lhld",mem:p});else s.push(at(this.exit),...h?[k("xchg")]:[],V("h",c.size),k("dad","sp"),k("sphl"),...h?[k("xchg")]:[])}return s.push({op:"ret",uses:l}),s}}var ce=(t)=>U(t.t)||Ft(t).some(ce),vr=(t)=>t.k==="sym"||t.k==="deref",ws=(t)=>t.k==="num",Er={k:"cast",t:kt,e:v(0)},Kt=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):Er,Ut=(t,e)=>Kt([...t,e]),ht=(t,e)=>({k:"assign",t:t.t,l:t,r:T(e,t.t)}),ye=(t)=>z(t)[0]>=0&&z(t)[1]<=65535,yr=(t)=>z(t)[0]>=-32768&&z(t)[1]<=32767;function Es(t,e,s=b){let r=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:r}:{k:"deref",p:N("+",T(t.p,b),v(e),b),t:r}}var lt=(t)=>Es(t,0),ft=(t,e)=>Es(t,2,e),ae=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:b}:T(t.p,b);function Zt(t,e){if(t.k==="cast"&&A(t.t)===2&&A(t.e.t)===2)return Zt(t.e,e);if(e.k==="cast"&&A(e.t)===2&&A(e.e.t)===2)return Zt(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return Zt(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&Zt(t.l,e.l)&&Zt(t.r,e.r)}function Sr(t){if(!U(t.ret)&&!t.params.some((e)=>U(e.t)))return t;return{...t,params:t.params.flatMap((e)=>U(e.t)?[{t:b},{t:b}]:[e]),...U(t.ret)?{ret:b,wide:!0}:{}}}var wr=new WeakMap,ti={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class Tr{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let r=(n)=>void(n.k==="addr"&&this.taken.add(n.s));ct(t.body,r)}temp(t){let e=U(t)?"long":String(A(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let r=this.used.get(e)??0;if(this.used.set(e,r+1),!s[r])this.own.add(s[r]=this.newTemp(t));return{k:"sym",s:s[r],off:0,t}}constant(t,e){let s=wr.get(this.unit);if(!s)wr.set(this.unit,s=new Map);let r=t>>>0,n=s.get(r);if(!n)n={name:"",asm:this.unit.asmName(`long_${r.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:r>>>i&65535}))},s.set(r,n),this.unit.globals.push(n),this.own.add(n);return this.own.add(n),{k:"sym",s:n,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(n)=>n.k==="addr"||n.k==="sym"&&!nt(n)||n.k==="cast"&&A(n.t)===2&&A(n.e.t)===2&&s(n.e)||n.k==="bin"&&n.op==="+"&&n.r.k==="num"&&s(n.l);if(s(e))return{pre:[],at:{...t,p:e}};let r=this.temp(b);return{pre:[ht(r,e)],at:{...t,p:{...r}}}}mayAlias(t,e){for(let r of[t,e])if(r.k==="sym"&&this.own.has(r.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let n=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...n.pre],at:n.at}}if(t.k==="cast"&&U(t.e.t))return this.place(t.e,e,s);if(vr(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let r=this.temp(t.t);return{pre:this.into(r,t),at:r}}lop(t,e,s){return{k:"lop",op:t,l:ae(e),r:s,t:kt}}copy(t,e){return Zt(t,e)?[]:[ht(lt(t),lt(e)),ht(ft(t),ft(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),r=t.k==="assign"?t.r:t.k==="inc"?N("+",s,v(t.d,t.t),t.t):N(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,r)],at:s}}into(t,e){switch(e.k){case"num":return[ht(lt(t),v(e.v&65535,b)),ht(ft(t),v(e.v>>>16,b))];case"sym":case"deref":{if(Zt(e,t))return[];let{pre:s,at:r}=this.stable(e);return[...s,...this.copy(t,r)]}case"cast":{if(U(e.e.t))return this.into(t,e.e);let s=T(this.value(e.e),b);if(z(e.e)[0]>=0)return[ht(lt(t),s),ht(ft(t),v(0,b))];let r=t.t.vol?this.temp(b):lt(t);return[ht(r,s),...t.t.vol?[ht(lt(t),r)]:[],ht(ft(t),{k:"sign",e:{...r,t:P},t:b})]}case"assign":case"rmw":{let{pre:s,at:r}=this.store(e);return[...s,...this.copy(t,r)]}case"inc":{if(!e.post){let{pre:n,at:i}=this.store(e);return[...n,...this.copy(t,i)]}let{pre:s,at:r}=this.stable(e.l);return[...s,...this.copy(t,r),...this.store({...e,l:r,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:Kt(this.into(t,e.a)),b:Kt(this.into(t,e.b)),t:kt}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:lt(t),hi:ft(t),t:kt}];let s=this.temp(t.t);return[{k:"lcall",e,lo:lt(s),hi:ft(s),t:kt},...this.copy(t,s)]}operand(t,e,s){t=T(this.value(t),s);let r=!nt(t);if(qt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||A(i.s.t)>2)))r=!1}),r)return{pre:[],v:t};let n=this.temp(s);return{pre:[ht(n,t)],v:{...n}}}shift(t,e){let{op:s,l:r,r:n}=e,i=Et(e.t),o=s===">>"&&!i?"u>>":s;if(n.k!=="num"){let f=this.operand(n,t,Z);return[...f.pre,...this.into(t,r),this.lop(o,t,f.v)]}let a=n.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(r),...this.into(t,v(0,e.t))];a=31}if(a<16)return[...this.into(t,r),...a?[this.lop(o,t,v(a,Z))]:[]];let{pre:c,at:l}=this.place(r,!0);if(s==="<<")return[...c,ht(ft(t),N("<<",lt(l),v(a-16),b)),ht(lt(t),v(0,b))];if(!i)return[...c,ht(lt(t),N(">>",ft(l),v(a-16),b)),ht(ft(t),v(0,b))];return[...c,ht(lt(t),N(">>",ft(l,P),v(a-16),P)),ht(ft(t),{k:"sign",e:ft(l,P),t:b})]}arith(t,e){let{op:s,t:r}=e,{l:n,r:i}=e,o=Et(r);if(s==="*"&&(ye(n)&&ye(i)||yr(n)&&yr(i))){let h=ye(n)&&ye(i),p=h?b:P;return this.fetch(t,{k:"mulw",l:this.value(T(n,p)),r:this.value(T(i,p)),signed:!h,t:b})}let a=(h)=>vr(h)||ye(h);if("+*&|^".includes(s)&&i.k!=="num"&&a(n)&&!a(i)&&!nt(n)&&!Zt(n,t))[n,i]=[i,n];if("&|^".includes(s)&&ws(i)){let h=i.v,p=(u,m)=>{if(m===(s==="&"?65535:0))return[];return[ht(u,s==="&"&&m===0?v(0,b):N(s,u,v(m,b),b))]};return[...this.into(t,n),...p(lt(t),h&65535),...p(ft(t),h>>>16)]}if("+-".includes(s)&&ws(i)){let h=(s==="+"?i.v:-i.v)|0;if(Math.abs(h)<=65535){let p=this.into(t,n);if(Math.abs(h)===1)return[...p,this.lop(h>0?"++":"--",t)];return h?[...p,this.lop(h>0?"+w":"-w",t,v(Math.abs(h),b))]:p}}else if("+-&|^".includes(s)&&ye(i)){let h=this.operand(T(i,b),t,b),p=[...h.pre,...this.into(t,n)];if(s==="+"||s==="-")return[...p,this.lop(s+"w",t,h.v)];return[...p,ht(lt(t),N(s,lt(t),h.v,b)),...s==="&"?[ht(ft(t),v(0,b))]:[]]}if(s==="*"&&ws(i)){let h=i.v>>>0;if(h===0)return[...this.effects(n),...this.into(t,i)];let p=h.toString(2).slice(1),u=p.split("1").length-1;if(p.length+u<=5){let m=this.temp(t.t),d=[...this.into(t,n),...this.copy(m,t)];for(let _ of p)if(d.push(this.lop("+",t,ae(t))),_==="1")d.push(this.lop("+",t,ae(m)));return d}}let c=this.place(i,!nt(n)),l="/%".includes(s)&&!o?"u"+s:s;if(Zt(n,t)||!this.mayAlias(c.at,t))return[...c.pre,...this.into(t,n),this.lop(l,t,ae(c.at))];let f=this.temp(t.t);return[...c.pre,...this.into(f,n),this.lop(l,f,ae(c.at)),...this.copy(t,f)]}compare(t,e,s){let r=Et(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let f=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(f===0)return Ut(this.effects(e),v(t==="=="?1:0));let{pre:h,at:p}=this.place(f===4294967295?e:e.l,!0),u=[f&65535?N("&",lt(p),v(f&65535,b),b):void 0,f>>>16?N("&",ft(p),v(f>>>16,b),b):void 0],[m,d]=u.filter((_)=>_!==void 0);return Ut(h,pt(t,d?{k:"bin",op:"|",l:m,r:d,t:b}:m,v(0,b)))}let{pre:c,at:l}=this.place(e,!0);return Ut(c,{k:t==="=="?"land":"lor",l:pt(t,lt(l),v(a,b)),r:pt(t,ft(l),v(o,b)),t:P})}if(a===0&&(t==="<"||t===">=")){let c=r?P:b,{pre:l,at:f}=this.place(e,!0);return Ut(l,pt(t,ft(f,c),v(o,c)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let n=this.place(e,!nt(s)),i=this.place(s,!0);return Ut([...n.pre,...i.pre],{k:"cmp",op:t,l:T({k:"lcmp",l:ae(n.at),r:ae(i.at),signed:r,t:Le},P),r:v(0),t:P})}call(t){let e=[],s=t.args.flatMap((n,i)=>{if(!U(n.t))return[this.value(n)];let o=t.args.some((c,l)=>l!==i&&nt(c))||!!(t.p&&nt(t.p)),a=this.place(n,!o,!0);return e.push(...a.pre),[lt(a.at),ft(a.at)]}),r=Sr(t.ft);return Ut(e,{...t,ft:r,p:t.p&&this.value(t.p),args:s,t:r.ret})}cond(t){if(!ce(t))return t;if(U(t.t))return this.compare("!=",t,v(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return T(lt(t),e);if(t.k==="deref")return T({...t,p:this.value(t.p),t:t.t.vol?{...b,vol:!0}:b},e);if(t.k==="cast")return U(t.e.t)?this.low(t.e,e):T(this.value(t.e),e);if(t.k==="call"){let n=this.call(t);return T(n,e)}if(t.k==="comma")return Ut(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let n=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(n>=16){let a=Et(t.t)?P:b;return Ut(i,T(N(">>",ft(o,a),v(n-16),a),e))}if(n===8)return Ut(i,T(Es(o,1),e))}let{pre:s,at:r}=this.place(t,!0);return Ut(s,T(lt(r),e))}value(t){if(!ce(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return Kt([...this.effects(t.e),Er]);return U(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return U(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return ie(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:Kt(this.effects(t.a)),b:Kt(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return Ut(this.effects(t.l),t.t.k==="void"?Kt(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!U(t.ct))break;let{pre:s,at:r}=this.stable(t.l);return Ut(s,ht(r,e(T(N(t.op,T(r,t.ct),t.r,t.ct),t.l.t))))}}return Oe(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),r=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(r<0)throw Error("internal error: long divmod");let n=s[r];return s[r]={...n,op:n.op+"r"},[...s,...this.into(t.m,{k:"sym",s:ti,off:0,t:t.m.t})]}effects(t){if(!ce(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!U(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:Kt(this.effects(t.a)),b:Kt(this.effects(t.b)),t:kt}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return nt(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.cond(n)),r=(n)=>(this.used.clear(),ce(n)?Kt(this.effects(n)):n);switch(t.k){case"expr":return ce(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&r(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!ce(t.e))return t;if(!U(t.e.t))return{...t,e:this.value(t.e)};let{pre:n,at:i}=this.place(t.e,!0);return{k:"block",list:[...n.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:lt(i),r:ft(i),t:b}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!U(t.e.t)){let c=this.value(t.e);return{...t,e:c,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),r=e.map((c)=>({k:"expr",e:c})),n=[...new Set(t.cases.map((c)=>c.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((c)=>({...c,v:c.v&65535}));if(n.length===1){r.push({k:"if",c:pt("!=",ft(s),v(n[0],b)),a:o});let c=lt(s);r.push({...t,e:c,cases:a,body:this.stmt(t.body)})}else{for(let c of n){let l=t.cases.filter((f)=>f.v>>>16===c).map((f)=>({k:"if",c:pt("==",lt(s),v(f.v&65535,b)),a:{k:"goto",name:f.label}}));r.push({k:"if",c:pt("==",ft(s),v(c,b)),a:{k:"block",list:[...l,o]}})}r.push({...t,e:v(0),cases:[],body:this.stmt(t.body)})}if(!t.def)r.push({k:"label",name:i});return{k:"block",list:r}}}function Lr(t,e,s){let r=t.sym.t,n=Sr(r),i=n!==r||t.locals.some((u)=>U(u.t)),o=!1;if(ct(t.body,(u)=>void(i||=U(u.t)||u.k==="rmw"&&U(u.ct)),(u)=>void(o||=u.k==="asm")),!i)return;t.body=new Tr(t,e,s).stmt(t.body),t.sym.t=n;let a=new Set;ct(t.body,(u)=>{if(u.k==="addr"||u.k==="sym"&&(u.off!==0&&u.off!==2||U(u.t)))a.add(u.s)});let c=new Map,l=[],f=(u,m)=>({...u,asm:e.asmName(`${u.asm}_${m}`),t:u.t.vol?{...b,vol:!0}:b}),h=[];for(let u of t.locals){let m=U(u.t)&&!a.has(u)&&!o;if(!U(u.t)){h.push(u);continue}if(m||u.param){let d=[f(u,"lo"),f(u,"hi")];if(h.push(...d),m)c.set(u,d);if(u.param)t.params=t.params.flatMap((_)=>_===u?d:[_]);if(!m)u.param=!1,d.forEach((_,E)=>l.push({k:"expr",e:ht({k:"sym",s:u,off:E*2,t:b},{k:"sym",s:_,off:0,t:b})}))}if(!m)u.escaped=!0,h.push(u)}t.locals=h;let p=(u)=>{let m=u.k==="sym"?c.get(u.s):void 0;return m?{...u,s:m[u.off/2],off:0}:u};if(t.body=Ht(t.body,p),l.length)t.body={k:"block",list:[...l,t.body]}}var $t=(t)=>t.k==="struct",re=(t)=>$t(t)&&A(t)<=2,we=(t)=>{let e=A(t)===1?Z:b;return t.vol?{...e,vol:!0}:e},ze=(t)=>$t(t.t)||t.k==="call"&&$t(t.ft.ret)||Ft(t).some(ze),Ar={k:"cast",t:kt,e:v(0)},le=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):Ar,Cr=(t,e)=>le([...t,e]),ei=(t,e)=>{let s=!1;return qt(t,(r)=>void((r.k==="sym"||r.k==="addr")&&r.s===e&&(s=!0))),s};function Or(t){if(!$t(t.ret)&&!t.params.some((r)=>$t(r.t)))return t;let e=$t(t.ret)&&!re(t.ret),s=t.params.map((r)=>!$t(r.t)?r:{...r,t:re(r.t)?we(r.t):At(r.t)});if(!$t(t.ret))return{...t,params:s};if(!e)return{...t,params:s,ret:we(t.ret),returns:void 0};return{...t,params:[{t:At(t.ret)},...s],ret:kt,returns:void 0}}var Ir=new WeakSet,Ss=new WeakMap;function si(t){let e=Ss.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;Ss.set(t,!1);let r=zr(t.def);return Ss.set(t,r),r}function zr(t,e){let s=!0,r=(i)=>i.k==="sym"&&!!i.s.local,n=(i)=>i.k==="cast"?n(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&Ir.has(i.s);return ct(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!r(i.l))s=!1;break;case"copy":case"lop":if(!n(i.l))s=!1;break;case"lcall":if(!r(i.lo)||!r(i.hi))s=!1;break;case"divmod":if(!r(i.q)||!r(i.m))s=!1;break;case"call":if(!i.f||!si(i.f))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}class Rr{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;ct(t.body,(r)=>void(r.k==="addr"&&this.taken.add(r.s)))}temp(t){let e=t.k==="struct"?t.tag:A(t),s=this.pool.get(e)??[];this.pool.set(e,s);let r=this.used.get(e)??0;return this.used.set(e,r+1),s[r]??=this.newTemp(t),{k:"sym",s:s[r],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(n)=>n.k==="addr"||n.k==="sym"&&!nt(n)||n.k==="cast"&&A(n.t)===2&&A(n.e.t)===2&&s(n.e)||n.k==="bin"&&n.op==="+"&&n.r.k==="num"&&s(n.l);if(s(e))return{pre:[],at:{...t,p:e}};let r=this.temp(b);return{pre:[{k:"assign",t:b,l:r,r:T(e,b)}],at:{...t,p:{...r}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:At(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:kt,l:s,r:e,n:A(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;return s.k==="sym"&&s.s===this.ret}return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!ei(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(re(e.t))return[{k:"assign",t:we(e.t),l:{...t,t:we(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:r}=this.assign(e);return[...s,...this.copy(t,this.address(r))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:le(this.store(t,e.a)),b:le(this.store(t,e.b)),t:kt}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:r,at:n}=this.stable(s);return{pre:[...r,...this.store(n,t.r)],at:n}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:r}=this.assign(t);return{pre:s,p:this.address(r)}}case"sel":{let s=this.addressOf(t.a),r=this.addressOf(t.b);if(!s.pre.length&&!r.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:r.p,t:At(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=we(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let r=this.bits(t.r);return{pre:[...this.effects(t.l),...r.pre],e:r.e}}case"assign":{let{pre:r,at:n}=this.assign(t);return{pre:r,e:{...n,t:e}}}}let s=this.temp(t.t);return{pre:this.store(s,t),e:{...s,t:e}}}call(t,e){let s=[],r=t.args.map((i)=>{if(!$t(i.t))return this.value(i);if(re(i.t)){let a=this.bits(i);return s.push(...a.pre),a.e}let o=this.addressOf(i);return s.push(...o.pre),o.p});if($t(t.ft.ret)&&!re(t.ft.ret))r.unshift(e??this.address(this.temp(t.t)));let n=Or(t.ft);return Cr(s,{...t,ft:n,p:t.p&&this.value(t.p),args:r,t:n.ret})}value(t){if(!ze(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return Cr(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return le([...this.effects(t.e),Ar])}return Oe(t,(e)=>this.value(e))}effects(t){if(!ze(t))return[t];if(!$t(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:le(this.effects(t.a)),b:le(this.effects(t.b)),t:kt}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.value(r));switch(t.k){case"expr":return ze(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),le(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!$t(t.e.t))return{...t,e:this.value(t.e)};if(re(t.e.t)){let{pre:n,e:i}=this.bits(t.e);return{k:"block",list:[...n.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let r={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(r,t.e).map((n)=>({k:"expr",e:n})),{k:"return"}]}}default:return t}}}function Fr(t,e,s){let r=t.sym.t,n=Or(r),i=n!==r;if(ct(t.body,(f)=>void(i||=ze(f))),!i)return;let o;if($t(r.ret)&&!re(r.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:At(r.ret),local:!0,param:!0,scope:[0,1/0]},Ir.add(o),t.locals.push(o);let a=new Rr(t,o,s);t.body=a.stmt(t.body),t.sym.t=n;let c=[],l=o?[o]:[];for(let f of t.params){if(!$t(f.t)){l.push(f);continue}if(re(f.t)){let m=we(f.t),d={name:f.name,asm:e.asmName(`${f.asm}_w`),kind:"var",t:m,local:!0,param:!0,scope:f.scope};l.push(d),t.locals.push(d),f.param=!1,c.push({k:"expr",e:{k:"assign",t:m,l:{k:"sym",s:f,off:0,t:m},r:{k:"sym",s:d,off:0,t:m}}});continue}let h={name:f.name,asm:e.asmName(`${f.asm}_p`),kind:"var",t:At(f.t),local:!0,param:!0,scope:f.scope};l.push(h),t.locals.push(h),f.param=!1;let p={k:"sym",s:h,off:0,t:h.t};if(!(!f.t.vol&&!a.written.has(f)&&zr(t,(m)=>!(m.k==="assign"||m.k==="inc"||m.k==="rmw"?m.l.k==="sym"&&m.l.s===f:!1))&&ri(t.body,f))){c.push({k:"expr",e:{k:"copy",t:kt,l:{k:"addr",s:f,off:0,t:h.t},r:p,n:A(f.t)}});continue}t.locals=t.locals.filter((m)=>m!==f),t.body=Ht(t.body,(m)=>{if(m.k!=="sym"&&m.k!=="addr"||m.s!==f)return m;let d=N("+",T({...p},b),v(m.off),b);return m.k==="addr"?T(d,m.t):{k:"deref",p:d,t:m.t}})}if(t.params=l,c.length)t.body={k:"block",list:[...c,t.body]}}function ri(t,e){let s=!0,r=(n,i)=>{if(n.k==="addr"&&n.s===e&&!i)s=!1;if(n.k==="copy"){r(n.l,!1),r(n.r,!0);return}if(n.k==="call"){if(n.p)r(n.p,!1);for(let o of n.args)r(o,!0);return}for(let o of Ft(n))r(o,!1)};return ct(t,()=>{},(n)=>{let i=(o)=>o&&r(o,!1);switch(n.k){case"expr":i(n.e);break;case"if":case"while":case"do":i(n.c);break;case"for":i(n.c),i(n.step);break;case"return":i(n.e);break;case"switch":i(n.e);break;case"asm":n.args.forEach(i);break}}),s}class he extends Error{}var ni={k:"int",size:1,signed:!1},ii=(t)=>t.k==="call"?t.f:void 0;function Ts(t,e){if(!t)return!1;let s=!1,r=(n)=>{if((n.k==="sym"||n.k==="addr")&&n.s===e)s=!0};if("t"in t)qt(t,r);else ct(t,r);return s}function oi(t){for(;;){let e=new Map,s=new Set(t.params);if(t.va)s.add(t.va);let r=(o)=>o.off===0&&A(o.t)===A(o.s.t),n="";ct(t.body,(o)=>{if(o.k==="addr"||o.k==="sym"&&!r(o))s.add(o.s);if(o.k!=="assign"&&o.k!=="inc"&&o.k!=="rmw"||o.l.k!=="sym")return;let{s:a}=o.l;if(!(o.k==="assign"&&(o.r.k==="num"||o.r.k==="addr"&&!o.r.s.local&&o.r.s.kind==="var"))||e.has(a))s.add(a);else e.set(a,o.r)},(o)=>{if(o.k!=="asm")return;n+=o.text;for(let a of o.args)qt(a,(c)=>void((c.k==="sym"||c.k==="addr")&&s.add(c.s)))});for(let o of e.keys())if(s.has(o)||!o.local||o.param||o.at!==void 0||o.t.vol||!St(o.t)||A(o.t)>2||n.includes(o.asm))e.delete(o);if(!e.size)return;let i=(o)=>o.k==="num"||o.k==="addr";t.body=Ht(t.body,(o)=>{switch(o.k){case"sym":return e.has(o.s)?T(e.get(o.s),o.t):o;case"assign":return i(o.l)?o.r:o;case"deref":return o.p.k==="addr"&&!o.p.s.local?{k:"sym",s:o.p.s,off:o.p.off,t:o.t}:o;case"bin":return i(o.l)||i(o.r)?N(o.op,o.l,o.r,o.t):o;case"cmp":return i(o.l)||i(o.r)?pt(o.op,o.l,o.r):o;case"cast":return i(o.e)?T(o.e,o.t):o;case"neg":return o.e.k==="num"?v(-o.e.v,o.t):o;case"not":return o.e.k==="num"?v(~o.e.v,o.t):o;case"lnot":return o.e.k==="num"?ie(o.e):o;default:return o}}),t.locals=t.locals.filter((o)=>!e.has(o))}}var Dr=(t)=>t?.k==="block"&&t.list.length===1?Dr(t.list[0]):t;function ai(t){let e=Dr(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var es=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Nr(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=es(t.step.l);if(!e||A(e.t)>2||es(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function ci(t){if(t.k!=="for")return t;let e=ai(t.init),s=Nr(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let r=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||Ts(t.body,r))return t;let n=s.limit-e.v;if(A(r.t)===1&&n>256)return t;let i=r.t;if(n<=256&&A(i)===2)r.narrow=255;let o={k:"sym",s:r,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:v(n<=256?n&255:n,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function li(t){let e=new Map,s=new Map,r=new Set;ct(t.body,()=>{},(n)=>{if(n.k!=="for")return;let i=Nr(n);if(i&&i.limit<=254&&n.c?.k==="cmp"&&n.c.op==="<")e.set(n.step,i.limit);if(n.step?.k==="inc"&&n.step.d===-1&&n.c?.k==="cmp"&&n.c.r.k==="num"){let o=es(n.step.l);if(o&&es(n.c.l)===o&&(n.c.op===">="&&n.c.r.v>=1||n.c.op==="!="&&n.c.r.v===0))e.set(n.step,0)}}),ct(t.body,(n)=>{if(n.k==="addr")r.add(n.s);if(n.k==="lcall"){for(let a of[n.lo,n.hi])if(a.k==="sym")r.add(a.s)}if(n.k!=="assign"&&n.k!=="inc"&&n.k!=="rmw")return;if(n.l.k!=="sym")return;let i=n.l.s,o;if(n.k==="assign"&&n.r.k==="num"&&n.r.v>=0&&n.r.v<=254)o=n.r.v;else if(n.k==="inc")o=e.get(n);if(o===void 0)r.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[n,i]of s)if(n.local&&!n.param&&n.narrow===void 0&&!r.has(n)&&n.t.k==="int"&&n.t.size===2&&!n.t.vol)n.narrow=i}function Ee(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:Ee(t.l,!0),r:Ee(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:Ee(t.e,!0)}}return t}function fe(t){switch(t.k){case"expr":return{...t,e:Ee(t.e,!0)};case"if":return{...t,a:fe(t.a),b:t.b&&fe(t.b)};case"while":case"do":case"switch":return{...t,body:fe(t.body)};case"for":return ci({...t,init:t.init&&fe(t.init),step:t.step&&Ee(t.step,!0),body:fe(t.body)});case"block":return{...t,list:t.list.map(fe)};default:return t}}var Mr=(t)=>Ae(t,(e)=>e),Hr=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||Ft(t).some(Hr);function fi(t,e){if(!Ts(t,e.longFormat.s))return t;let s=(r)=>{switch(r.k){case"if":if(r.c.k==="land"&&r.c.l.k==="num")return s({...r,c:r.c.l.v?r.c.r:r.c.l});return r.c.k==="num"?s(r.c.v?r.a:r.b??{k:"block",list:[]}):{...r,a:s(r.a),b:r.b&&s(r.b)};case"while":case"do":case"for":case"switch":return{...r,body:s(r.body)};case"block":return{...r,list:r.list.map(s)};default:return r}};return s(Ht(t,(r)=>r.k==="sym"&&r.s===e.longFormat.s?v(e.longFormat.used?1:0,r.t):r))}function ue(t,e,s){let r={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(r),r}function Pr(t,e){if(t.k==="comma")return t={...t,l:Ee(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,r=t.l,n;if(r.k==="deref"&&(nt(r.p)||t.k==="rmw"&&nt(t.r)||Hr(r.p)&&A(r.t)===2)){let a={k:"sym",s:e(b),off:0,t:b};n={k:"assign",t:b,l:a,r:T(r.p,b)},r={...r,p:{...a}}}let i=(o)=>n?{k:"comma",l:n,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(r.k==="sym"||o&&A(r.t)===1))return i({...t,l:r});let a=T(N("+",T(Mr(r),b),v(t.d),b),r.t),c={k:"assign",t:r.t,l:r,r:a};return i(t.post?T(N("+",T(c,b),v(-t.d),b),t.t):c)}if(r.k==="deref"&&A(r.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:r});return i({k:"assign",t:r.t,l:r,r:T(N(t.op,T(Mr(r),t.ct),t.r,t.ct),r.t)})}function $r(t,e,s=!1){let r=(l)=>{while(l.k==="cast"&&l.t.k==="int"&&!l.t.bool&&z(l.e)[0]>=z(l)[0]&&z(l.e)[1]<=z(l)[1])l=l.e;return l},n=new Set;if(s)ct(t.def.body,(l)=>void(l.k==="addr"&&n.add(l.s)));let i=(l)=>l.k==="sym"&&l.off===0&&!!l.s.local&&!l.s.escaped&&!n.has(l.s)&&!l.s.t.vol&&l.s.t.k==="int"&&!l.s.t.bool,o=(l,f)=>l.k==="num"&&f.k==="num"?l.v===f.v:l.k==="sym"&&f.k==="sym"&&l.s===f.s,a=(l,f,h)=>{if(l.k!=="expr"||f.k!=="expr"&&(f.k!=="return"||!h)||!f.e)return;let p=s&&l.e.k==="rmw"&&l.e.op==="/";if(l.e.k!=="assign"&&!p)return;let u=l.e.l,m=p?{k:"bin",op:"/",l:u,r:l.e.r,t:l.e.ct}:l.e.r;while(!s&&m.k==="cast"&&m.t.k==="int"&&!m.t.bool)m=m.e;if(!i(u)||u.k!=="sym"||u.s.narrow!==void 0||m.k!=="bin"||m.op!=="/")return;if(s&&!(U(m.t)&&U(u.t)&&Et(u.t)===Et(m.t)))return;let{l:d,r:_}=m,E=m.t.k==="int"&&m.t.signed&&m.t.size===(s?4:2)&&(z(d)[0]<0||z(_)[0]<0);if(!E&&(z(d)[0]<0&&!(d.t.k==="int"&&!d.t.signed)))return;if(!E&&z(_)[0]<0||!i(r(d))||_.k!=="num"&&!i(r(_)))return;let x=r(d),y=r(_);if(h&&(o(u,x)||o(u,y)))return;let O=!s&&!E&&z(_)[1]<=255,M,H=Ae(f.e,(C)=>{if(C.k!=="bin"||C.op!=="%"||!o(r(C.l),x)||!o(r(C.r),y))return C;if(s!==U(C.t))return C;if(E?!(C.t.k==="int"&&C.t.signed&&C.t.size===(s?4:2)):z(C.l)[0]<0||z(C.r)[0]<0)return C;return M??=ue(t,e,s?E?Qt:Gt:E?P:O?ni:b),T({k:"sym",s:M,off:0,t:M.t},C.t)});if(!M)return;let dt=(C)=>{let F=!1;return qt(H,(K)=>{if((K.k==="assign"||K.k==="inc"||K.k==="rmw")&&K.l.k==="sym"&&K.l.s===C)F=!0;if(K.k==="lcall"&&[K.lo,K.hi].some((L)=>L.k==="sym"&&L.s===C))F=!0}),F};if(Ts(H,u.s)||x.k==="sym"&&dt(x.s)||y.k==="sym"&&dt(y.s)){t.def.locals=t.def.locals.filter((C)=>C!==M);return}let S={k:"sym",s:M,off:0,t:M.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:d,r:_,q:u,m:S,signed:E,t:b}},{...f,e:H}]}},c=(l)=>{switch(l.k){case"if":return{...l,a:c(l.a),b:l.b&&c(l.b)};case"while":case"do":case"for":case"switch":return{...l,body:c(l.body)};case"block":{let f=[];for(let h of l.list){let p=f.at(-1),u=p&&(a(h,p,!1)??a(p,h,!0));if(u)f[f.length-1]=u;else f.push(c(h))}return{...l,list:f}}default:return l}};t.def.body=c(t.def.body)}function Ur(t,e="main"){let s=t.names.get(e);if(s?.kind!=="func"||!s.def)throw new he(`${e}() is not defined`);let r=new Map;for(let _ of t.globals)r.set(_.asm.toLowerCase(),_);let n=new Map,i=new Set,o=new Set,a=[s],c=(_)=>{if(_.kind==="func"){o.add(_),a.push(_);return}if(i.has(_))return;i.add(_);for(let E of _.init??[])if(E.sym)c(E.sym)};while(a.length){let _=a.pop();if(n.has(_)||_.at!==void 0)continue;if(!_.def)throw new he(`${_.name}() is declared but not defined`);let E=_.def,x={sym:_,def:E,calls:new Set,indirect:!1,scc:0,recursive:!1};n.set(_,x),oi(E),E.body=fe(fi(E.body,t)),Fr(E,t,(y)=>ue(x,t,y)),$r(x,t,!0),Lr(E,t,(y)=>ue(x,t,y)),li(E),E.body=Ht(E.body,(y)=>Pr(y,(O)=>ue(x,t,O))),ct(E.body,(y)=>{let O=ii(y);if(O)x.calls.add(O),a.push(O);else if(y.k==="call")x.indirect=!0;if(y.k==="addr"||y.k==="sym"){if(!y.s.local)c(y.s);if(y.k==="addr")y.s.escaped=!0}},(y)=>{if(y.k!=="asm")return;for(let O of y.text.match(/\b_\w+/g)??[]){let M=r.get(O.toLowerCase());if(!M)continue;if(M.kind==="func")x.calls.add(M),a.push(M);else c(M)}for(let O of y.args)if(O.k==="addr"&&O.s.kind==="func")o.delete(O.s),x.calls.add(O.s),a.push(O.s)})}for(let _ of n.values()){$r(_,t);for(let E of[..._.calls])if(!n.has(E))_.calls.delete(E);if(_.indirect){for(let E of o)if(n.has(E))_.calls.add(E)}}for(let _ of o)_.addressTaken=!0;let l=[],f=new Map,h=new Map,p=[],u=0,m=0,d=(_)=>{f.set(_,u),h.set(_,u++),p.push(_);for(let x of _.calls){let y=n.get(x);if(!f.has(y))d(y),h.set(_,Math.min(h.get(_),h.get(y)));else if(p.includes(y))h.set(_,Math.min(h.get(_),f.get(y)))}if(h.get(_)!==f.get(_))return;m++;let E=p.splice(p.indexOf(_));for(let x of E)x.scc=m,x.recursive=E.length>1||x.calls.has(x.sym),l.push(x)};for(let _ of n.values())if(!f.has(_))d(_);for(let _ of l){if(!_.recursive)continue;ui(_,t),hi(_,t)}return{funcs:l,byName:n,unit:t}}function ui(t,e){let s=(r)=>(r.k==="assign"||r.k==="inc"||r.k==="rmw")&&r.l.k==="sym"&&!!r.l.s.local||r.k==="lcall"||Ft(r).some(s);t.def.body=Ht(t.def.body,(r)=>{if(r.k!=="call"||!r.args.some(s))return r;let n=[],i=r.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let c={k:"sym",s:ue(t,e,o.t),off:0,t:o.t};return n.push({k:"assign",t:o.t,l:c,r:o}),{...c}});return n.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...r,args:i})})}function hi(t,e){let{def:s}=t,r=s.locals.filter((l)=>l.escaped||l.t.k==="arr"||l.t.k==="struct");if(!r.length)return;let n={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:b,local:!0,scope:[0,1/0]};s.locals.push(n);let i=0,o=[],a=new Map;for(let l of r)a.set(l,i),i+=A(l.t);let c={k:"sym",s:n,off:0,t:b};s.body=Ht(s.body,(l)=>{if(l.k!=="sym"&&l.k!=="addr"||!a.has(l.s))return l;let f=N("+",{...c},v(a.get(l.s)+l.off),l.k==="addr"?l.t:b);return l.k==="addr"?f:{k:"deref",p:f,t:l.t}}),s.body=Ht(s.body,(l)=>{if(l.k!=="lcall"||l.lo.k!=="deref")return Pr(l,(u)=>ue(t,e,u));let[f,h]=[0,1].map(()=>({k:"sym",s:ue(t,e,b),off:0,t:b})),p=(u,m)=>({k:"assign",t:u.t,l:u,r:{...m}});return{k:"comma",l:{...l,lo:f,hi:h},r:{k:"comma",l:p(l.lo,f),r:p(l.hi,h),t:l.t},t:l.t}});for(let l of r){if(l.onStack={fp:n,off:a.get(l)},l.narrow=void 0,!l.param)continue;l.escaped=!1,o.push({k:"expr",e:{k:"assign",t:l.t,l:{k:"deref",p:N("+",{...c},v(a.get(l)),b),t:l.t},r:{k:"sym",s:l,off:0,t:l.t}}})}s.locals=s.locals.filter((l)=>!a.has(l)||l.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:n,size:i}}var pi=(t)=>t.a==="m"||t.b==="m";function Ls(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,c)=>a.op==="label"&&s.set(a.to,c));let r=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},n=[],i=!1;for(let a=0;a<t.length;a++){let c=t[a];if(c.op==="label")i=!1;else if(i&&c.asm===void 0){e=!0;continue}if(c.asm!==void 0){i=!1,n.push(c);continue}if((c.op==="jmp"||Nt(c))&&s.has(c.to)){let l=r(s.get(c.to)),f=t[l];if(l===r(a+1)||f===c){if(f!==c){e=!0;continue}}else if(f&&f.asm===void 0){if(f.op==="jmp"&&f.to!==c.to)c={...c,to:f.to,uses:f.uses,defs:f.defs},e=!0;else if(f.op==="ret")c=c.op==="jmp"?{...f}:{op:"r"+c.op.slice(1),uses:f.uses},e=!0}let h=t[a+1];if(Nt(c)&&h?.op==="jmp"&&h.asm===void 0&&!h.defs&&s.has(c.to)&&r(a+2)===r(s.get(c.to)))c={...c,op:"j"+_s[c.op.slice(1)],to:h.to},a++,e=!0;else if(Nt(c)&&h?.op==="ret"&&h.asm===void 0&&s.has(c.to)&&r(a+2)===r(s.get(c.to)))c={op:"r"+_s[c.op.slice(1)],uses:h.uses},a++,e=!0}if(n.push(c),Ie(c))i=!0}let o=new Set;for(let a of n){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((c)=>o.add(c))}t=n.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class $e{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let n of e.slots.keys())this.bit.set(n,1n<<BigInt(s++));let r=!0;while(r){r=!1;let n={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(n=this.out(o,n),this.after[i]=n,n=this.before(o,n),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==n.regs||a.slots!==n.slots)this.labels.set(o.to,n),r=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let r of t.targets??[]){let n=this.target(r);s={regs:s.regs|n.regs,slots:s.slots|n.slots}}return s}if(Nt(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let r of t.list)if(r==="bc")s|=Mt;else e|=this.bit.get(r)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:r}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~Ct(t).defs|(t.ret??0),slots:r&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:r|a.slots&o.slots}}s=bs(t,s);let n=t.mem,i=n?.sym!==void 0?this.bit.get(n.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))r|=i;else if(n.n===0&&n.size>=this.ctx.slots.get(n.sym))r&=~i}for(let o of t.argSlots??[])r|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=Yt;return{regs:s,slots:r}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var Cs=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function Br(t,e){let s=new $e(t,e),r=[],n={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,n);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let c=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",l=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,f=Ct(o);if(c?l&&(f.defs&a.regs)===0&&o.op!=="call":Cs.has(o.op)&&(f.defs&a.regs)===0){n=a;continue}if(o.op==="mov"&&o.a===o.b){n=a;continue}}r.push(o),n=s.before(o,a)}return r.reverse()}var di=0,Q=()=>"v"+ ++di,pe=["a","b","c","d","e","h","l"],yt={b:["b","c"],d:["d","e"],h:["h","l"]},Re=()=>({r:Object.fromEntries(pe.map((t)=>[t,Q()])),mem:new Map,stack:[],cy0:!1}),jr=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function Wr(t,e){let s=new Map,r=(a,c)=>{if(a===c)return a;let l=`${a} ${c}`,f=s.get(l);if(f===void 0)s.set(l,f=Q());return f},n={};for(let a of pe)n[a]=r(t.r[a],e.r[a]);let i=new Map;for(let[a,c]of t.mem){let l=e.mem.get(a);if(l!==void 0)i.set(a,r(c,l))}let o=[];if(t.stack.length===e.stack.length)t.stack.forEach((a,c)=>o.push([r(a[0],e.stack[c][0]),r(a[1],e.stack[c][1])]));return{r:n,mem:i,stack:o,z:t.z!==void 0&&e.z!==void 0?r(t.z,e.z):void 0,cy0:t.cy0&&e.cy0}}var Me=(t)=>"#"+(t&255);function Xr(t){return t.sym===void 0?[Me(t.n>>8),Me(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function mi(t){if(t.sym===void 0)return Me(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function Fe(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,r]=e.slice(1).split("|");return{sym:s,n:+r}}}var Se=(t,e=0)=>`${t.sym??""}|${t.n+e}`;function gi(t,e){let s=new $e(t,e),r=new Map;t.forEach((p,u)=>p.op==="label"&&r.set(p.to,u));let n=new Set;t.forEach((p,u)=>{if(p.op==="label")return;if(p.to!==void 0&&r.has(p.to)&&r.get(p.to)<=u)n.add(p.to);if(p.asm!==void 0&&p.to!==void 0)n.add(p.to);p.targets?.forEach((m)=>n.add(m))});let i=new Map,o=new Map,a=Re(),c=[],l=(p)=>e.slots.has(p.slice(0,p.indexOf("|"))),f=new Map;function h(p,u,m,d,_=!0){let E=[`${p}.${u}`,`${m}.${d}`].sort().join("+"),x=f.get(E);if(!x&&_)f.set(E,x=[Q(),Q()]);return x??[void 0,void 0]}for(let p=0;p<t.length;p++){let u=t[p];if(u.op==="label"){let S=i.get(u.to);if(u.asm!==void 0||n.has(u.to))a=Re();else if(S)a=a?Wr(a,S):S;else if(!a)a=Re();c.push(u);continue}if(!a)a=Re();let m=a,d=m.r,_=s.after[p].regs,E=(S)=>(_&S)===0,x=(S,C=!1)=>{m.z=S,m.cy0=C},y=()=>{for(let S of[...m.mem.keys()])if(!l(S))m.mem.delete(S)},O=(S,C)=>{if(!S)return y();if(S.sym===void 0)y();C.forEach((F,K)=>S.vol?m.mem.delete(Se(S,K)):m.mem.set(Se(S,K),F))},M=(S,C=0)=>{if(!S||S.vol)return Q();let F=Se(S,C),K=m.mem.get(F);if(K===void 0)m.mem.set(F,K=Q());return K},H=()=>u.mem??(()=>{let S=Fe(d.h,d.l);return S&&S.sym!==void 0?{sym:S.sym,n:S.n,size:1,vol:u.vol}:void 0})(),dt=(S,C)=>pe.find((F)=>F!==C&&d[F]===S);if(u.asm!==void 0||u.op==="raw"){let S=Ct(u);for(let C of pe)if(S.defs&It[C])d[C]=Q();if(x(void 0),y(),m.stack=[],u.to!==void 0&&r.has(u.to))i.set(u.to,Re());if(c.push(u),Ie(u))a=null;continue}switch(u.op){case"mov":{if(u.a==="m"){O(H(),[d[u.b]]);break}let S=u.b==="m"?M(H()):d[u.b];if(d[u.a]===S&&!u.vol)continue;if(u.b==="m"&&!u.vol){let C=dt(S);if(C){d[u.a]=S,c.push(g(u.a,C));continue}}d[u.a]=S;break}case"mvi":{let S=mi(u.imm);if(u.a==="m"){O(H(),[S]);let F=dt(S);if(F&&!u.vol){c.push({...g("m",F),mem:u.mem});continue}break}if(d[u.a]===S)continue;let C=dt(S);if(d[u.a]=S,C){c.push(g(u.a,C));continue}break}case"lxi":{if(u.a==="sp")break;let[S,C]=Xr(u.imm),[F,K]=yt[u.a],L=Fe(d[F],d[K]),I=[d[F],d[K]];if(d[F]=S,d[K]=C,I[0]===S&&I[1]===C)continue;if(L&&L.sym===u.imm.sym){let D=u.imm.n-L.n<<16>>16;if(D!==0&&Math.abs(D)<=2){for(let j=0;j<Math.abs(D);j++)c.push(k(D>0?"inx":"dcx",u.a));continue}}if(I[0]===S||C[0]==="#"&&S[0]==="#"&&I[1]===C){let[D,j,st]=I[0]===S?[K,C,"lo"]:[F,S,"hi"];d[D]="";let wt=dt(j);d[D]=j,c.push(wt?g(D,wt):u.imm.sym===void 0?q(D,+j.slice(1)):q(D,{...u.imm,part:st}));continue}break}case"lda":{let S=M(u.mem);if(d.a===S)continue;let C=dt(S);if(d.a=S,C){c.push(g("a",C));continue}let F=Fe(d.h,d.l);if(F&&F.sym===u.mem.sym&&F.n===u.mem.n){c.push({...g("a","m"),mem:u.mem,vol:u.mem.vol});continue}break}case"sta":{if(!u.mem.vol&&m.mem.get(Se(u.mem))===d.a)continue;O(u.mem,[d.a]);break}case"lhld":{let S=M(u.mem),C=M(u.mem,1),F=t[p+1];if(F?.op==="dad"&&(F.a==="b"||F.a==="d")&&F.asm===void 0&&(s.after[p+1].regs&te)===0){let[L,I]=h(C,S,d[yt[F.a][0]],d[yt[F.a][1]],!1);if(L!==void 0){let D=["h","d","b"].find((j)=>d[yt[j][0]]===L&&d[yt[j][1]]===I);if(D==="h"||D==="d"&&E(X)&&(s.after[p+1].regs&X)===0||D==="b"){if(D==="d")[d.d,d.e]=[d.h,d.l],c.push(k("xchg"));else if(D==="b")c.push(g("h","b"),g("l","c"));d.h=L,d.l=I,p++;continue}}}if(d.l===S&&d.h===C)continue;if(d.d===C&&d.e===S){if(E(X)||d.h===d.d&&d.l===d.e)[d.d,d.e,d.h,d.l]=[d.h,d.l,C,S],c.push(k("xchg"));else d.h=C,d.l=S,c.push(g("h","d"),g("l","e"));continue}if(d.b===C&&d.c===S){d.h=C,d.l=S,c.push(g("h","b"),g("l","c"));continue}let K=Fe(C,S);if(d.h=C,d.l=S,K){c.push(V("h",K));continue}break}case"shld":{if(!u.mem.vol&&m.mem.get(Se(u.mem))===d.l&&m.mem.get(Se(u.mem,1))===d.h)continue;O(u.mem,[d.l,d.h]);break}case"ldax":d.a=Q();break;case"stax":y();break;case"xchg":if([d.d,d.e,d.h,d.l]=[d.h,d.l,d.d,d.e],d.d===d.h&&d.e===d.l)continue;break;case"xra":case"sub":if(u.a==="a"){if(d.a==="#0"&&E(tt))continue;d.a="#0",x("#0",!0)}else{if(u.a==="m")M(H());d.a=Q(),x(d.a,u.op==="xra")}break;case"ora":case"ana":if(u.a==="a"){if(m.z===d.a&&(E(te)||m.cy0))continue;x(d.a,!0)}else d.a=Q(),x(d.a,!0);break;case"ani":case"ori":case"xri":d.a=Q(),x(d.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":d.a=Q(),x(d.a);break;case"cmp":case"cpi":x(void 0);break;case"inr":case"dcr":{let S=m.cy0,C=Q();if(u.a==="m")O(H(),[C]);else{let F=u.op==="inr"?1:-1;d[u.a]=d[u.a][0]==="#"?Me(+d[u.a].slice(1)+F):C}x(u.a==="m"?C:d[u.a],S);break}case"inx":case"dcx":{if(u.a==="sp"){m.stack=[];break}let[S,C]=yt[u.a],F=Fe(d[S],d[C]);if(F)[d[S],d[C]]=Xr({...F,n:F.n+(u.op==="inx"?1:-1)});else d[S]=Q(),d[C]=Q();break}case"dad":{[d.h,d.l]=u.a==="sp"?[Q(),Q()]:h(d.h,d.l,d[yt[u.a][0]],d[yt[u.a][1]]),m.cy0=!1;break}case"rlc":case"rrc":case"ral":case"rar":d.a=Q(),m.cy0=!1;break;case"cma":d.a=d.a[0]==="#"?Me(~+d.a.slice(1)):Q();break;case"push":m.stack.push(u.a==="psw"?[d.a,Q()]:[d[yt[u.a][0]],d[yt[u.a][1]]]);break;case"pop":{let S=m.stack.pop()??[Q(),Q()];if(u.a==="psw")d.a=S[0],x(void 0);else d[yt[u.a][0]]=S[0],d[yt[u.a][1]]=S[1];break}case"save":if(o.set(u.id,jr(m)),u.list.some((S)=>S!=="bc"))d.h=Q(),d.l=Q();break;case"restore":{let S=o.get(u.id),C=Ct(u).defs;for(let F of pe)if(C&It[F])d[F]=Q();for(let F of u.list)if(F==="bc")d.b=S?.r.b??Q(),d.c=S?.r.c??Q();else for(let K of[0,1]){let L=S?.mem.get(`${F}|${K}`);if(L)m.mem.set(`${F}|${K}`,L);else m.mem.delete(`${F}|${K}`)}m.stack=S?.stack.slice()??[];break}case"call":{let S=Ct(u).defs;for(let C of pe)if(S&It[C])d[C]=Q();if(x(void 0),u.stackArgs)m.stack=[];if(!u.pure)y();if(u.reenters)m.mem.clear();break}default:{if(Nt(u)||Ve(u))break;let S=Ct(u).defs;for(let C of pe)if(S&It[C])d[C]=Q();if(S&tt)x(void 0);if(u.op==="sphl"||u.op==="xthl")m.stack=[]}}if(c.push(u),u.to!==void 0&&(u.op==="jmp"||Nt(u))&&!n.has(u.to)){let S=i.get(u.to);i.set(u.to,S?Wr(S,m):jr(m))}if(Ie(u))a=null}return c}var ss=["b","c","d","e","h","l"],ki=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),_i={b:"bc",d:"de",h:"hl"},xi=new Set(["sta","shld","stax"]);function bi(t,e,s,r){let n=new Set(Object.keys(r)),i=[],o=(c)=>[...c].reduce((l,f)=>l|It[f],0),a=()=>[...n].reduce((c,l)=>c|It[r[l]],0);for(let c=s;c<t.length&&c<s+12;c++){let l=t[c];if(l.asm!==void 0||!(Cs.has(l.op)||xi.has(l.op))||l.op==="nop")return;let f=Ct(l),h=l;if(f.uses&o(n)){if(ki.has(l.op)&&l.a&&n.has(l.a))h={...l,a:r[l.a]};else if(l.op==="mov"&&l.b&&n.has(l.b)&&!n.has(l.a))h={...l,b:r[l.b]};else if((l.op==="dad"||l.op==="ldax"||l.op==="stax")&&l.a&&_i[l.a]){let[p,u]=yt[l.a],m=n.has(p)&&n.has(u)?Object.entries(yt).find(([,d])=>d[0]===r[p]&&d[1]===r[u]):void 0;if(!m||l.op!=="dad"&&m[0]==="h"||l.op==="dad"&&l.a==="h")return;h={...l,a:m[0]}}else return;if(Ct(h).uses&o(n))return}if(f.defs&a())return;i.push(h);for(let p of[...n])if(f.defs&It[p]||(e.after[c].regs&It[p])===0)n.delete(p);if(!n.size)return{code:i,end:c}}return}function vi(t,e){let s=new $e(t,e),r=[],n=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!n(o)){r.push(o);continue}let a=t[i+1],c=t[i+2],l=(f,h)=>(s.after[i+f].regs&h)===0;if(n(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&l(1,X))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&l(1,B)){r.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&l(1,B)){r.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let f=Object.entries(yt).find(([,h])=>h[0]===o.a&&h[1]===a.a||h[1]===o.a&&h[0]===a.a);if(f){let[h,p]=f[1][0]===o.a?[o,a]:[a,o];r.push(V(f[0],(h.imm.n&255)<<8|p.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&n(c)&&c.op==="mov"&&c.a===o.b&&c.b==="a"){if(r.push(k(a.op,o.b)),!l(2,W))r.push(g("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&n(c)&&c.op==="mov"&&c.a==="a"&&c.b==="m"&&o.a==="h"&&a.a==="l"&&l(2,B)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){r.push({op:"ldax",a:f,vol:c.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&n(c)&&c.op==="mov"&&c.a==="m"&&c.b==="a"&&o.a==="h"&&a.a==="l"&&l(2,B)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){r.push({op:"stax",a:f,vol:c.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&pi(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(n(c)&&c.op==="xchg"){r.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(l(1,X|B)){r.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&l(1,W)&&!o.mem?.vol){r.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&l(1,W)){r.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&l(1,It[o.a])){r.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="mov"&&ss.includes(o.a)&&ss.includes(o.b)&&o.a!==o.b){let f=a.op==="mov"&&ss.includes(a.a)&&ss.includes(a.b)&&a.a!==a.b&&a.a!==o.b&&a.b!==o.a,h=f?{[o.a]:o.b,[a.a]:a.b}:{[o.a]:o.b},p=f?i+2:i+1,u=bi(t,s,p,h);if(u){r.push(...u.code),i=u.end;continue}}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[f,h]=yt[o.a],[p,u]=yt[a.a];r.push(g(p,f),g(u,h))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let f=i+1,h=0,p=0;while(f<t.length&&n(t[f])&&t[f].op!=="push"&&t[f].op!=="pop"&&Cs.has(t[f].op)&&f-i<12)h|=Ct(t[f]).defs,p|=Ct(t[f]).uses,f++;let u=t[f];if(n(u)&&u.op==="pop"&&u.a!=="psw"){let m=jt[u.a];if(u.a===o.a&&(h&m)===0){t[f]=k("nop");continue}if(u.a!==o.a&&((h|p)&m)===0){let[d,_]=yt[o.a],[E,x]=yt[u.a];if((o.a==="h"&&u.a==="d"||o.a==="d"&&u.a==="h")&&(s.after[i].regs&jt[o.a])===0)r.push(k("xchg"));else r.push(g(E,d),g(x,_));t[f]=k("nop");continue}}}if(o.op==="nop")continue;if(o.op==="cpi"&&o.imm.n===0){r.push(k("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&o.imm.n===0&&!o.imm.sym&&l(0,tt)){r.push(k("xra","a"));continue}if(o.op==="adi"&&o.imm.n===1||o.op==="sui"&&o.imm.n===1){if(l(0,te)){r.push(k(o.op==="adi"?"inr":"dcr","a"));continue}}if(o.op==="adi"&&o.imm.n===255||o.op==="sui"&&o.imm.n===255){if(l(0,te)){r.push(k(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&o.imm.n===255||(o.op==="ori"||o.op==="xri")&&o.imm.n===0)&&l(0,tt))continue;r.push(o)}return r}var yi=(t)=>t.reduce((e,s)=>e+xe(s),0),wi=(t)=>t.length*1e5+yi(t);function As(t,e){t=t.map((r)=>({...r}));let s=-1;for(let r=0;r<12;r++){t=Ls(t),t=gi(t,e),t=Br(t,e),t=vi(t,e);let n=wi(t);if(n===s)break;s=n}return Ls(Br(t,e))}function Os(t,e,s){let r=new $e(t,e),n=new Map;for(let o of t){if(o.op!=="restore")continue;let a=r.restores.get(o.id);n.set(o.id,o.list.filter((c)=>c==="bc"?(a.regs&Mt)!==0:(a.slots&(r.bit.get(c)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of n.get(o.id)??[])if(a==="bc")i.push(k("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},k("push","h"));else if(o.op==="restore"){let a=[...n.get(o.id)].reverse(),l=a.some((p)=>p!=="bc")&&((o.ret??0)&B)!==0,f=l&&((o.ret??0)&X)!==0,h=(p,u)=>({op:p,mem:{sym:"__lret",n:u,size:2}});if(f)i.push(h("shld",0),k("xchg"),h("shld",2));else if(l)i.push(k("xchg"));for(let p of a)if(p==="bc")i.push(k("pop","b"));else i.push(k("pop","h"),{op:"shld",mem:{sym:p,n:0,size:2}});if(f)i.push(h("lhld",2),k("xchg"),h("lhld",0));else if(l)i.push(k("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return Ls(i)}var qr=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),Yr=new Set(["const","volatile","restrict","register","auto","inline","__inline"]),Ei=new Set(["typedef","static","extern"]),Kr=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),Si={A:Z,B:Z,C:Z,D:Z,E:Z,H:Z,L:Z,BC:b,DE:b,HL:b,SP:b,CY:Ke,ZF:Ke},Ti={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},Li=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class Is{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,enums:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:Z},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Tt(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,enums:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return qr.has(e.s)||Yr.has(e.s)||Ei.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:P},s=[],r,n=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")n=!0;else if(a.s==="const")i=!0;else if(Yr.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,r=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,r=this.enumType();continue}else if(qr.has(a.s))s.push(a.s);else{let c=this.find(a.s);if(c?.kind!=="typedef"||r||s.length)break;r=c.t}this.p++}if(s.length){if(r)this.fail("conflicting types",o);let a=(c)=>s.includes(c);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((c)=>c==="long").length>1)this.fail("long long is not supported",o);if(a("void"))r=kt;else if(a("_Bool"))r=Ke;else if(a("char"))r=a("signed")?Le:Z;else if(a("long"))r=a("unsigned")?Gt:Qt;else r=a("unsigned")?b:P}if(!r){if(!t&&!e.static&&!e.extern&&!e.typedef&&!n&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);r=P}return e.t=n||i?{...r,vol:n||r.vol,konst:i||r.konst}:r,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),r=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!r){if(r={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,r)}if(this.is("{")){if(r.fields)this.fail(`${e} is already defined`);this.p++;let n=[],i=0,o=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let a=this.specifiers();do{let c=(l,f)=>{let h=f.k==="arr"&&f.n<0&&!t&&n.length>0&&this.is(";")&&this.toks[this.p+1].s==="}";if(f.k==="func"||f.k==="void"||f.k==="arr"&&f.n<0&&!h||f.k==="struct"&&!f.tag.fields)this.fail(`field ${l} has an incomplete type`);if(n.some((p)=>p.name===l))this.fail(`duplicate field ${l}`);n.push({name:l,t:f,off:t?0:i}),i+=A(f),o=t?Math.max(o,A(f)):i};if(this.is(";")&&a.t.k==="struct"&&a.t.tag.fields){let l=t?0:i;for(let f of a.t.tag.fields)n.push({...f,off:l+f.off});i+=A(a.t),o=t?Math.max(o,A(a.t)):i}else{let l=this.declarator(a.t);if(this.is(":"))this.fail("bit-fields are not supported");c(l.name,l.t)}}while(this.accept(","));this.expect(";")}r.fields=n,r.size=o}return{k:"struct",tag:r}}enumType(){let t=this.tok.k==="id"?this.ident():"";if(!this.is("{"))return this.scopes.findLast((i)=>i.enums.has(t))?.enums.get(t)??P;let e=0,s=0;this.p++;let r=0;while(!this.accept("}")){let i=this.tok,o=this.ident();if(this.accept("="))r=this.constant();if(this.declare({name:o,asm:"",kind:"enum",t:P,v:ke(r,P)},i),e=Math.min(e,ke(r,P)),s=Math.max(s,ke(r,P)),r++,!this.is("}"))this.expect(",")}let n=e>=0&&s<=255?Z:e>=-128&&s<=127?Le:P;if(t)this.scopes.at(-1).enums.set(t,n);return n}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in ot))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&Kr.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=ot.psw&-2;while(!this.is(")"))if(t.clobbers|=ot[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,r="",n=()=>{if(this.accept("*")){let f=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))f=this.toks[this.p++].s==="volatile"||f;let h=n();return(p)=>h(f?{k:"ptr",to:p,vol:f}:At(p))}let a=(f)=>f;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=n(),this.expect(")");else if(this.tok.k==="id"&&!Kr.has(this.tok.s))r=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let c=()=>{if(this.accept("[")){let f=this.is("]")?-1:this.constant();if(f===0)this.fail("an array cannot be empty");this.expect("]");let h=c();return(p)=>{let u=h(p);if(u.k==="func"||u.k==="void")this.fail(`array of ${Y(u)}`,s);return{k:"arr",of:u,n:f,vol:u.vol,konst:u.konst}}}if(this.accept("(")){let f=this.params(),h=c();return(p)=>{let u=h(p);if(u.k==="arr"||u.k==="func")this.fail(`a function cannot return ${Y(u)}`,s);return{k:"func",ret:u,...f}}}return(f)=>f},l=c();return(f)=>a(l(f))},i=n()(t),o=this.attributes();if(i.k==="func"&&U(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:r,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:P});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let r=this.declarator(s.t),n=t.find((i)=>i.name===r.name)??this.fail(`${r.name} is not a parameter`,r.at);n.t=this.decay(r.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),r=this.declarator(s.t,!0),n=this.decay(r.t);if(n.k==="struct"&&r.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",r.at);if(n.k==="void")this.fail("a parameter cannot be void",r.at);if(U(n)&&r.attrs.reg)this.fail("a long does not fit in one register pair",r.at);t.push({name:r.name||void 0,t:n,reg:r.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return At(t.of);if(t.k==="func")return At(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let r=this.declareFunction(s);if(this.is("{"))return this.functionBody(r,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],r=s.names.get(t.name);if(r){if(r.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=r.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>A(o.t)!==A(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);return r.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},r.naked||=t.attrs.naked,r.format||=t.attrs.format,r.at=r.t.at,r}let n={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,n),this.globals.push(n),n}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let r={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=r,t.defined=!0,this.fn=r,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,r.params.push(o)}this.expect("{"),r.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let n=++this.clock;for(let i of r.params)i.scope=[0,n];this.fn=void 0}local(t,e,s){let r={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(r),this.declare(r,s)}globalVar(t,e,s=!1){let r=this.scopes.at(-1),n=r.names.get(e.name);if(n){if(n.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(A(n.t)!==A(e.t)&&n.t.k==="arr"&&n.t.n<0)n.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;n={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},r.names.set(e.name,n),this.globals.push(n)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(n.align&&(n.align&n.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(n.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(n.init)this.fail(`${e.name} is already initialized`,e.at);let i=[],o=this.initializer(n.t,(a,c,l,f)=>i.push(...this.dataItem(a,c,l,f)));if(n.t.k==="arr"&&n.t.n<0)n.t={...n.t,n:o};n.init=i,n.defined=!0}else if(!t.extern)n.defined=!0;if(n.defined&&n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return n}dataItem(t,e,s,r){let n=T(s,e),i=A(e);if(n.k==="num"&&U(e))return[{off:t,size:2,n:n.v&65535},{off:t+2,size:2,n:n.v>>>16&65535}];if(n.k==="num")return[{off:t,size:i,n:n.v}];let o=n;while(o.k==="cast")o=o.e;if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",r);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",r)}initializer(t,e){let s,r=(a,c)=>{let l=s?.at??this.tok;if(a.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){s??={e:this.assignment(),at:l};let p=s.e;if(p.t.k==="struct"&&p.t.tag===a.tag)return s=void 0,e(c,a,p,l),1}if(a.k==="arr"&&!s){let p=this.is("{")&&this.toks[this.p+1].k==="str"&&a.of.k==="int"&&a.of.size===1;if(p)this.p++;if(this.tok.k==="str"&&a.of.k==="int"&&a.of.size===1){let u=this.stringBytes();if(p)this.accept(","),this.expect("}");let m=a.n<0?u.length+1:a.n;if(u.length>m)this.fail("the string is longer than the array",l);for(let d=0;d<Math.min(m,u.length+1);d++)e(c+d,a.of,v(u[d]??0,Z),l);return m}}if(a.k==="arr"||a.k==="struct"){let p=!s&&this.accept("{");if(!p&&c===0&&this.depthOfInit===0)this.fail("expected { in the initializer");this.depthOfInit++;let u=n(a,c,p);return this.depthOfInit--,u}let f=!s&&this.accept("{"),h=this.value(s?.e??this.assignment());if(s=void 0,f)this.accept(","),this.expect("}");return this.checkAssign(a,h,l),e(c,a,h,l),1},n=(a,c,l)=>{let f=a.k==="struct"?a.tag.fields:void 0,h=f?a.k==="struct"&&a.tag.union?1:f.length:a.n,p=0,u=0;while(s||!this.is("}")){if(s);else if(l&&this.is("[")&&!f)this.p++,p=this.constant(),this.expect("]"),this.expect("=");else if(l&&this.is(".")&&f){this.p++;let m=this.ident();if(p=f.findIndex((d)=>d.name===m),p<0)this.fail(`no field ${m}`);this.expect("=")}else if(h>=0&&p>=h){if(!l)return u;this.fail("too many initializers")}if(f){let{t:m,off:d,name:_}=f[p];if(m.k==="arr"&&m.n<0)this.fail(`${_} has no size of its own and cannot be initialized`);r(m,c+d)}else{let m=a.of;r(m,c+p*A(m))}if(p++,u=Math.max(u,p),!l&&h>=0&&p>=h)return u;if(!s&&!this.is("}"))this.expect(",")}if(l)this.expect("}");return u},i=this.depthOfInit;this.depthOfInit=0;let o=r(t,0);return this.depthOfInit=i,o}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:Z,n:t.length+1},defined:!0,init:[...t,0].map((r,n)=>({off:n,size:1,n:r}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&this.scopes[0].names.has(s.name))this.scopes.at(-1).names.set(s.name,this.scopes[0].names.get(s.name));else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let r=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(r).map((n)=>({k:"expr",e:n})))}while(this.accept(","));this.expect(";")}initialize(t){if(St(t.t)){let a=this.accept("{"),c=this.tok,l=this.value(this.assignment());if(a)this.accept(","),this.expect("}");return this.checkAssign(t.t,l,c),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:T(l,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let a=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),a)]}let e=[],s=[],r=[],n=new Set,i=this.initializer(t.t,(a,c,l,f)=>{if(c.k==="struct"){r.push(this.assignTo({k:"sym",s:t,off:a,t:c},l,f));for(let p=0;p<A(c);p++)n.add(a+p);return}let h=T(l,c);if(h.k==="num"||h.k==="addr"&&!h.s.local)s.push(...this.dataItem(a,c,h,f));else{r.push({k:"assign",t:c,l:{k:"sym",s:t,off:a,t:c},r:h});for(let p=0;p<A(c);p++)n.add(a+p)}});if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let o=A(t.t);if(s.length===0&&n.size>=o);else if(o<=2)for(let a=0;a<o;a++){let c=s.find((l)=>l.off===a&&l.size===1);if(c)e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:v(c.n,Z)});else if(!s.some((l)=>l.off===a)&&!n.has(a)&&!s.some((l)=>l.off===a-1&&l.size===2))e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:v(0,Z)});else s.filter((l)=>l.off===a).forEach((l)=>e.push({k:"assign",t:b,l:{k:"sym",s:t,off:a,t:b},r:l.sym?{k:"addr",s:l.sym,off:l.n,t:b}:v(l.n,b)}))}else{let a={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(a),e.push({k:"copy",t:kt,l:{k:"addr",s:t,off:0,t:b},r:{k:"addr",s:a,off:0,t:b},n:o})}return[...e,...r]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),r=this.statement(),n=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:r,b:n}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let r=this.condition();return this.expect(";"),{k:"do",c:r,body:s}}case"for":{this.p++,this.expect("("),this.push();let s;if(this.startsType()){let o=[];this.localDecl(o),s={k:"block",list:o}}else if(!this.accept(";"))s={k:"expr",e:this.expression()},this.expect(";");let r=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let n=this.is(")")?void 0:this.expression();this.expect(")");let i=this.loopBody();return this.pop(),{k:"for",init:s,c:r,step:n,body:i}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let r={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(r),r.body=this.statement(),this.switches.pop(),r}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let r=[],n=this.newLabel();if(t.s==="case"){let i=ke(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:n})}else{if(s.def)this.fail("default is repeated",t);s.def=n}if(this.expect(":"),r.push({k:"case",label:n}),!this.is("}"))this.item(r);return{k:"block",list:r}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let r=this.fn.sym.t.ret;if(r.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(r,s,t),{k:"return",e:this.convert(s,r)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((r)=>r.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(n,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(r,n)=>{let i=this.expandMacros(oe(n,e.file).map((c)=>({...c,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${n}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:b};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${n}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=At(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:T(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),r={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(r);let n=this.lvalueOf(r);return{k:"comma",l:{k:"assign",t:t.t,l:n,r:t},r:{...n},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!St(t.t))this.fail(`${Y(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${Y(t.t)}`);return t.t.size===1?T(t,P):t}count(t){return t=this.promote(t),U(t.t)?T(t,b):t}common(t,e){t=this.promote(t),e=this.promote(e);let r=U(t.t)||U(e.t)?[t,e].some((n)=>U(n.t)&&!Et(n.t))?Gt:Qt:Et(t.t)&&Et(e.t)?P:b;return[T(t,r),T(e,r),r]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let r=this.value(e).t;if(r.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||r.k==="struct"){if(t.k!=="struct"||r.k!=="struct"||t.tag!==r.tag)this.fail(`${Y(r)} cannot be converted to ${Y(t)}`,s)}if(t.k==="ptr"&&r.k==="int"&&e.k!=="num")this.warn(`${Y(r)} used as ${Y(t)} without a cast`,s);if(t.k==="int"&&r.k==="ptr")this.warn(`${Y(r)} used as ${Y(t)} without a cast`,s);if(t.k==="ptr"&&r.k==="ptr"&&t.to.k!=="void"&&r.to.k!=="void"&&t.to.k!=="func"&&Y(t.to).replace("signed ","")!==Y(r.to).replace("signed ",""))this.warn(`${Y(r)} used as ${Y(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.assignTo(r,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:T(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(ot[t.toLowerCase()]&Mt)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!Li.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let r=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.compoundAssign(r,n,s,e));return this.compoundAssign(r,t,s,e)}compoundAssign(t,e,s,r){if(!this.isLvalue(e)||!St(e.t))this.fail("this cannot be assigned to",r);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",r);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,r),r);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${r.s}`,r);let a=N("*",T(this.promote(s),P),v(A(e.t.to)),P);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:b,t:e.t}}let n=t==="<<"||t===">>",[,i,o]=n?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let r=this.value(this.ternary()),n=this.truth(t),i;if(s.t.k==="int"&&r.t.k==="int")[s,r,i]=this.common(s,r);else if(s.t.k==="ptr")i=s.t,r=T(r,i);else if(r.t.k==="ptr")i=r.t,s=T(s,i);else if(s.t.k==="void"&&r.t.k==="void")i=kt;else if(s.t.k==="struct"&&r.t.k==="struct"&&s.t.tag===r.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(n.k==="num")return n.v?s:r;return{k:"sel",c:n,a:s,b:r,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,r=s.k==="op"?Ti[s.s]:void 0;if(!r||r<t)return e;this.p++;let n=this.binaryExpr(r+1);e=this.binaryOp(s.s,e,n,s)}}binaryOp(t,e,s,r){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return v(t==="&&"?0:1);return pt("!=",s,v(0,s.t.k==="ptr"?b:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:P}}e=this.value(e),s=this.value(s);let n=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(n){if(!St(e.t)||!St(s.t))this.fail(`bad operands of ${t}`,r);return pt(t,T(e,b),T(s,b))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return v((e.off-s.off)/A(e.t.to));let c=N("-",T(e,b),T(s,b),P);return N("/",c,v(A(e.t.to)),P)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${Y(e.t.to)} is incomplete`,r);let c=N("*",T(this.promote(s),P),v(A(e.t.to)),P);return N(t,e,c,e.t)}this.fail(`bad operands of ${t}: ${Y(e.t)} and ${Y(s.t)}`,r)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${Y(e.t)} and ${Y(s.t)}`,r);if(t==="<<"||t===">>")return e=this.promote(e),N(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",r);return n?pt(t,i,o):N(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:At(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:At(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${Y(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?v(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?v(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,ie(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!St(e)||!St(s.t))this.fail(`${Y(s.t)} cannot be converted to ${Y(e)}`,t);return T(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${Y(e)} is not known`,t);return v(A(e),b)}return this.postfix()}increment(t,e,s,r){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,r));if(!this.isLvalue(t)||!St(t.t))this.fail("this cannot be incremented",r);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",r);let n=e*(t.t.k==="ptr"?A(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,r);return this.assignTo(t,N("+",T(t,A(t.t)===1?P:b),v(n),b),r)}return{k:"inc",l:t,d:n,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${Y(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},o=[],a=this.initializer(t,(c,l,f,h)=>o.push(...this.dataItem(c,l,f,h)));if(t.k==="arr"&&t.n<0)i.t={...t,n:a};return i.init=o,this.globals.push(i),this.lvalueOf(i)}let r={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(r),this.literals.add(r),{k:"comma",l:this.initialize(r).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(r),t:r.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${Y(t.t)} has no fields`,e);let r=t.t.tag.fields?.find((o)=>o.name===s);if(!r)return this.fail(`${Y(t.t)} has no field ${s}`,e);let n=t.t.vol?{...r.t,vol:!0}:r.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+r.off,t:n};if(o.k==="deref")return{k:"deref",p:N("+",o.p,v(r.off),o.p.t),t:n};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:n};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],r=[];if(!this.accept(")")){do r.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let n=this.value(t),i=n.t.k==="ptr"&&n.t.to.k==="func"?n.t.to:n.t.k==="func"?n.t:void 0;if(!i)return this.fail(`${Y(t.t)} is not a function`,e);let o=n.k==="addr"&&n.s.kind==="func"?n.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:n,ft:{...i,params:s.map((c)=>({t:c.t.k==="int"?this.promote(c).t:c.t}))},args:s.map((c)=>c.t.k==="int"?this.promote(c):c),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((c,l)=>{if(l>=i.params.length){if(!St(c.t))this.fail(`${Y(c.t)} cannot be a variable argument`,r[l]);return c.t.k==="int"?this.promote(c):c}return this.checkAssign(i.params[l].t,c,r[l]),this.convert(c,i.params[l].t)});return{k:"call",f:o,p:o?void 0:n,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],r=[];for(let n=0;n<t.length;n++){if(t[n]!==37){r.push(t[n]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(n+1,n+24)))??this.fail("bad printf format",e);if(n+=i[0].length,i[5]==="%"){r.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(r,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),r=[]}return[...s,r]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((r)=>r.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,r){let n=e.params.findIndex((l)=>l.name==="format"),i=this.literal(s[n]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,r).filter((l)=>!Array.isArray(l));if(o.some((l)=>l.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,c=(l,f,h)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,r);if(!f(s[a]))this.fail(`${l} does not fit ${Y(s[a].t)}`,r);if(h)s[a]=T(s[a],h);a++};for(let l of o){for(let h of[l.width,l.precision])if(h==="*")c("*",(p)=>p.t.k==="int",P);let f="di".includes(l.kind);if(l.kind==="s")c("%s",(h)=>h.t.k==="ptr");else{let h=s[a];if(h&&U(h.t)&&!l.long&&h.k!=="num")this.warn(`%${l.kind} prints only the low 16 bits of a long: use %l${l.kind}`,r);c("%"+l.kind,(p)=>St(p.t),l.long?f?Qt:Gt:f||l.kind==="c"?P:b)}}if(a<s.length)this.fail(`${t} has too many arguments`,r)}printf(t,e){let s=this.literal(t[0]),r=s&&this.conversions(s,e),n=(f)=>!/[-+ ]/.test(f.flags)&&f.width!=="*"&&+f.width<256&&f.precision===void 0&&f.kind!=="p"&&f.kind!=="o"&&!(f.kind==="c"&&f.width)&&!(f.kind==="x"&&!f.long&&!["","2","4"].includes(f.width)),i=(f)=>this.scopes[0].names.get(f)??this.fail(`${f} is missing: include <stdio.h>`,e);if(!r||!r.every((f)=>Array.isArray(f)||n(f))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let f=i("__pf_printf"),h=f.t;this.format("printf",h,t,e);let p=t.slice(1).map((u)=>{if(!St(u.t))this.fail(`${Y(u.t)} cannot be a variable argument`,e);return u.t.k==="int"?this.promote(u):u});return{k:"call",f,ft:h,args:[T(t[0],h.params[0].t),...p],t:h.ret}}t.shift();let o=[],a=(f,...h)=>{let p=i(f),u=p.t;o.push({k:"call",f:p,ft:u,args:h.map((m,d)=>T(m,u.params[d].t)),t:u.ret})},c=[],l=()=>{if(c.length===1)a("__pf_chr",v(c[0],Z));else if(c.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(c))));c=[]};for(let f of r){if(Array.isArray(f)){for(let x of f)x===10?c.push(13,10):c.push(x);continue}let{kind:h}=f,p=t.shift()??this.fail("printf has too few arguments",e),u=+f.width,m=v(f.flags.includes("0")?48:32,Z),d=v(u,Z);if("diux".includes(h)&&p.t.k!=="int"&&p.t.k!=="ptr")this.fail(`%${h} needs an integer`,e);let _=p.t.k==="int"?this.promote(p):p,E="di".includes(h);if(U(_.t)&&!f.long&&_.k!=="num"&&"dixu".includes(h))this.warn(`%${h} prints only the low 16 bits of a long: use %l${h}`,e);if(f.long)if(l(),h==="x")a("__pf_hexl",T(_,Gt),d,m);else if(E&&!(Et(_.t)&&z(_)[0]>=0))a("__pf_long",T(_,Qt),d,m);else a("__pf_ulong",T(_,Gt),d,m,v(0,Z));else if("diu".includes(h)){l();let x=E&&Et(_.t)&&z(_)[0]>=0;if(E&&!x)u?a("__pf_intw",T(_,P),d,m):a("__pf_int",T(_,P));else u?a("__pf_unsw",T(_,b),d,m):a("__pf_uns",T(_,b))}else if(h==="x")if(l(),u===2)a("__pf_hex2",T(_,Z));else if(u===4)a("__pf_hex4",T(_,b));else a("__pf_hex",T(_,b));else if(h==="c"){if(p.t.k!=="int")this.fail("%c needs a character",e);if(p.k==="num")c.push(p.v&255);else l(),a("__pf_chr",T(p,Z))}else{if(p.t.k!=="ptr")this.fail("%s needs a string",e);l(),u?a("__pf_strw",p,d):a("__pf_str",p)}}if(l(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:kt,e:v(0)};return o.reduce((f,h)=>({k:"comma",l:f,r:h,t:kt}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,v(t.v,t.long?t.uns?Gt:Qt:t.uns?b:P);if(t.k==="chr")return this.p++,v(t.v,P);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__va_start"){let r=this.fn;if(!r||!r.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(r.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!r.va)r.va={name:"",asm:this.asmName(`_${r.sym.name}__va`),kind:"var",t:At(Z),local:!0,scope:[0,1/0]},r.locals.push(r.va);return this.lvalueOf(r.va)}let s=Si[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return v(e.v,P);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:At(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}class zs{reader;opts;macros=new Map;once=new Set;depth=0;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:oe(e,"<command line>",this.opts)})}run(t,e){if(++this.depth>40)throw new Tt("includes are nested too deeply",e,1);let s=oe(t,e,this.opts),r=[],n=[],i=()=>n.every((l)=>l.on),o=0,a=[],c=()=>{r.push(...this.expand(a)),a=[]};while(o<s.length){let l=s[o];if(!(l.first&&l.k==="op"&&l.s==="#")){if(i())a.push(l);o++;continue}o++;let f=[];while(o<s.length&&!s[o].first)f.push(s[o++]);let h=f.shift();if(!h)continue;let p=(u)=>{throw new Tt(u,h.file,h.line)};switch(h.s){case"ifdef":case"ifndef":{let m=this.macros.has(f[0]?.s??p("macro name expected"))===(h.s==="ifdef");n.push({on:m,taken:m,parent:i(),at:h});continue}case"if":{let u=i(),m=u&&this.evaluate(f,h)!==0;n.push({on:m,taken:m,parent:u,at:h});continue}case"elif":case"else":{let u=n.at(-1)??p(`#${h.s} without #if`);if(u.taken)u.on=!1;else u.on=u.parent&&(h.s==="else"||this.evaluate(f,h)!==0),u.taken=u.on;continue}case"endif":if(!n.pop())p("#endif without #if");continue}if(!i())continue;switch(c(),h.s){case"define":this.defineMacro(f,p);break;case"undef":this.macros.delete(f[0]?.s);break;case"include":{let u="",m=!1;if(f[0]?.k==="id")f.splice(0,f.length,...this.expand(f));let d=f[0];if(d?.k==="str")u=d.s.slice(1,-1);else if(d?.s==="<"){m=!0;for(let E of f.slice(1)){if(E.s===">")break;u+=E.s}}else p("file name expected after #include");let _=this.reader.read(u,h.file,m)??p(`cannot find ${u}`);if(!this.once.has(_.file))r.push(...this.run(_.text,_.file));break}case"pragma":if(f[0]?.s==="once")this.once.add(h.file);break;case"error":p("#error "+f.map((u)=>u.s).join(" "));break;case"warning":case"line":break;default:p(`unknown directive #${h.s}`)}}if(n.length)throw new Tt("#if is not closed",n.at(-1).at.file,n.at(-1).at.line);return c(),this.depth--,r}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let r={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),r.params=[];while(t.length&&t[0].s!==")"){let n=t.shift();if(n.s==="...")r.variadic=!0;else if(n.k==="id")r.params.push(n.s);else if(n.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(r.variadic)r.params.push("__VA_ARGS__")}this.macros.set(s.s,r)}expand(t){let e=[],s=t.slice().reverse();while(s.length){let r=s.pop(),n=r.k==="id"?this.macros.get(r.s):void 0;if(r.k==="id"&&r.s==="__LINE__"){e.push({...r,k:"num",s:String(r.line),v:r.line});continue}if(r.k==="id"&&r.s==="__FILE__"){e.push({...r,k:"str",s:JSON.stringify(r.file),data:[...r.file].map((c)=>c.charCodeAt(0)&127)});continue}if(!n||r.hide?.has(r.s)){e.push(r);continue}let i=new Set(r.hide);if(i.add(r.s),!n.params){this.pushBody(s,this.substitute(n,[],r),r,i);continue}if(s.at(-1)?.s!=="("){e.push(r);continue}s.pop();let o=[[]],a=0;for(;;){let c=s.pop();if(!c)throw new Tt(`missing ) in the call of macro ${r.s}`,r.file,r.line);if(c.k==="op"&&(c.s==="("||c.s==="["||c.s==="{"))a++;if(c.k==="op"&&c.s===")"&&a===0)break;if(c.k==="op"&&(c.s===")"||c.s==="]"||c.s==="}"))a--;if(c.k==="op"&&c.s===","&&a===0&&!(n.variadic&&o.length>=n.params.length))o.push([]);else o.at(-1).push(c)}if(n.params.length===0&&o.length===1&&o[0].length===0)o.pop();if(n.variadic&&o.length===n.params.length-1)o.push([]);if(o.length!==n.params.length)throw new Tt(`macro ${r.s} takes ${n.params.length} arguments, got ${o.length}`,r.file,r.line);this.pushBody(s,this.substitute(n,o,r),r,i)}return e}pushBody(t,e,s,r){for(let n=e.length-1;n>=0;n--){let i=e[n],o=i.hide?new Set([...i.hide,...r]):r;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let r=[],n=(o)=>o?.k==="id"&&t.params?t.params.indexOf(o.s):-1,i=(o,a)=>{if(!o)return a?[a]:[];if(!a)return[o];return oe(o.s+a.s,s.file,this.opts).map((c)=>({...c,line:s.line,first:!1}))};for(let o=0;o<t.body.length;o++){let a=t.body[o];if(a.s==="#"&&t.params&&n(t.body[o+1])>=0){let l=e[n(t.body[++o])].map((f,h)=>(h&&f.space?" ":"")+f.s).join("");r.push(...oe(JSON.stringify(l),s.file,this.opts));continue}if(a.s==="##"&&a.k==="op"&&o>0&&o+1<t.body.length){let l=t.body[++o],f=n(l),h=f>=0?e[f].slice():[l];r.push(...i(r.pop(),h.shift()),...h);continue}let c=n(a);if(c<0)r.push(a);else if(t.body[o+1]?.s==="##")r.push(...e[c]);else r.push(...this.expand(e[c]))}return r}evaluate(t,e){let s=[];for(let h=0;h<t.length;h++)if(t[h].s==="defined"){let p=t[h+1]?.s==="(",u=t[h+(p?2:1)];s.push({...t[h],k:"num",v:this.macros.has(u?.s)?1:0}),h+=p?3:1}else s.push(t[h]);let r=this.expand(s),n=0,i=()=>{throw new Tt("bad #if expression",e.file,e.line)},o={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},a=()=>{let h=r[n++]??i();if(h.k==="num"||h.k==="chr")return h.v;if(h.k==="id")return 0;if(h.s==="!")return a()?0:1;if(h.s==="-")return-a();if(h.s==="+")return a();if(h.s==="~")return~a();if(h.s==="("){let p=l();if(r[n++]?.s!==")")i();return p}return i()},c=(h)=>{let p=a();for(;;){let u=r[n]?.s,m=r[n]?.k==="op"?o[u]:void 0;if(!m||m<h)return p;n++;let d=c(m+1);p={"||":()=>+(!!p||!!d),"&&":()=>+(!!p&&!!d),"|":()=>p|d,"^":()=>p^d,"&":()=>p&d,"==":()=>+(p===d),"!=":()=>+(p!==d),"<":()=>+(p<d),">":()=>+(p>d),"<=":()=>+(p<=d),">=":()=>+(p>=d),"<<":()=>p<<d,">>":()=>p>>d,"+":()=>p+d,"-":()=>p-d,"*":()=>p*d,"/":()=>d?Math.trunc(p/d):i(),"%":()=>d?p%d:i()}[u]()}},l=()=>{let h=c(1);if(r[n]?.s!=="?")return h;n++;let p=l();if(r[n++]?.s!==":")i();let u=l();return h?p:u},f=l();if(n!==r.length)i();return f}}var rs={__mul:{code:`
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
    jmp  0`}};var Ci=63596;function Ai(t){let e=0,s=1;for(let r of t)s=r.weight??s,e+=s*xs(r)+4*xe(r);return e}function Oi(t,e,s){let r=(l)=>{try{let f=new ys(t,e,l,s),h={slots:f.slots,retUses:f.retUses()},p=As(f.run(),h);if(e.sym.naked)return{code:p,cost:0,gen:f,ctx:h};return p=As(Os(p,h,!1),h),{code:Os(p,h,!0),cost:Ai(p),gen:f,ctx:h}}catch(f){if(f instanceof se)return;throw f}},n=r(new Map),i=new Map,{def:o}=e;if(!e.sym.naked&&!o.usesBC){let l=new Map;for(let m of n.code){let d=m.mem?.sym??(m.op==="lxi"?m.imm?.sym:void 0);if(d)l.set(d,(l.get(d)??0)+(m.weight??1))}let f=o.locals.filter((m)=>!m.escaped&&St(m.t)&&A(m.t)<=2&&!m.t.vol&&!(m.onStack&&!m.param)&&l.has(m.asm)).sort((m,d)=>l.get(d.asm)-l.get(m.asm)).slice(0,8),h=(m,d)=>m.scope[0]<d.scope[1]&&d.scope[0]<m.scope[1],p=(m)=>{let d=new Map,_=u;for(let E of m)for(let x of Ce(E)===1?["b","c"]:["bc"]){if([...d].some(([M,H])=>h(M,E)&&ot[H]&ot[x]))continue;if(d.has(E))continue;let y=new Map(d).set(E,x),O=r(y);if(O&&O.cost<_.cost)_=O,d=y}if(_.cost<n.cost)n=_,i=d},u=n;for(let m=0;m<Math.min(f.length,4);m++)p([f[m],...f.filter((d,_)=>_!==m)])}let a=0;for(let l of n.code)a|=Ct(l).defs|(l.op==="jmp"?l.defs??0:0);let c=e.sym.t;if(c.clobbers!==void 0)a=c.clobbers|tt;return{info:e,code:n.code,defs:a&Yt,slots:n.gen.slots,tables:n.gen.tables,alloc:i}}function Ii(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),r=0,n=(i)=>{if(i>r)e.push(`    ds   ${i-r}`);r=Math.max(r,i)};for(let i=0;i<s.length;){let o=s[i];n(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===r&&a.length<(o.size===1?32:8))a.push(s[i++]),r+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((c)=>c.sym?c.n?`${c.sym.asm}+${c.n}`:c.sym.asm:_t(c.n)).join(", "));else{let c=[],l="",f=()=>{if(l.length>1)c.push(`"${l}"`);else if(l)c.push(_t(l.charCodeAt(0)));l=""};for(let h of a){let p=h.n&255;if(p>=32&&p<127&&p!==34&&p!==39&&p!==92&&p!==59&&p!==47)l+=String.fromCharCode(p);else f(),c.push(_t(p))}f(),e.push("    db   "+c.join(", "))}}return n(A(t.t)),e}function Gr(t,e,s={}){br();let r=s.org??0,n=s.stack??30208,i=new zs(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__");for(let[w,R]of Object.entries(s.defines??{}))i.define(w,R);let o=new Is(i.run(t,e),(w)=>i.expand(w)),a=o.parse(),c=Ur(a),l=new Map;for(let w of c.funcs)l.set(w.sym,Oi(c,w,l));let f=new Set,h=(w)=>{if(w.imm?.sym)f.add(w.imm.sym);if(w.mem?.sym)f.add(w.mem.sym);if(w.to&&w.op!=="label")f.add(w.to);if(w.argSlots?.forEach((R)=>f.add(R)),w.asm)for(let R of w.asm.match(/\b_\w+/g)??[])f.add(R)};for(let w of l.values())w.code.forEach(h);let p=new Set,u=(w)=>{if(p.has(w))return;p.add(w),rs[w].needs?.forEach(u)};for(let w of f)if(w in rs)u(w);let m=a.globals.filter((w)=>w.kind==="var"&&w.at===void 0),d=new Set([...f].map((w)=>w.toLowerCase())),_=new Set,E=(w)=>{if(_.has(w)||w.kind!=="var"||w.at!==void 0)return;_.add(w),w.init?.forEach((R)=>R.sym&&E(R.sym))};for(let w of m)if(d.has(w.asm.toLowerCase()))E(w);for(let w of _)if(!w.defined)throw new he(`${w.name} is declared extern but not defined`);let x=new Map,y=new Map,O=0,M=[...c.funcs].reverse();for(let w=0;w<M.length;){let R=M.filter((mt)=>mt.scc===M[w].scc);w+=R.length;let Lt=Math.max(0,...R.map((mt)=>y.get(mt)??0));for(let mt of R)for(let Dt of mt.def.locals){if(!d.has(Dt.asm.toLowerCase())||x.has(Dt.asm))continue;x.set(Dt.asm,Lt),Lt+=mt.recursive?Math.max(2,A(Dt.t)):Ce(Dt)===1?1:A(Dt.t)}O=Math.max(O,Lt);for(let mt of R)for(let Dt of mt.calls){let ne=c.byName.get(Dt);if(ne.scc!==mt.scc)y.set(ne,Math.max(y.get(ne)??0,Lt))}}let H=[..._].filter((w)=>w.init),dt=[..._].filter((w)=>!w.init).sort((w,R)=>(w.align??1)-(R.align??1)),S=l.get(a.names.get("main")),C=[S,...[...l.values()].filter((w)=>w!==S).reverse()],F=(w)=>{let R=[],Lt=[],mt=w;for(let rt of dt){let Vt=rt.align??1;mt=Math.ceil(mt/Vt)*Vt,Lt.push({name:rt.asm,address:mt,size:A(rt.t)}),mt+=A(rt.t)}let Dt=mt,ne=Lt.map((rt)=>`${rt.name}: equ ${_t(rt.address)}`);for(let[rt,Vt]of x)ne.push(`${rt}: equ ${_t(Dt+Vt)}`);if(ne.push(`__heap: equ ${_t(Dt+O)}`),R.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${_t(r)}`,"","__start:"),n)R.push(`    lxi  sp, ${_t(n)}`);if(R.push(`    lxi  h, ${_t(s.exit??Ci)}`,"    push h"),dt.length){let rt=Dt-w;if(rt<=256)R.push(`    lxi  h, ${_t(w)}`,`    mvi  b, ${rt&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else R.push(`    lxi  h, ${_t(w)}`,`    lxi  b, ${_t(rt)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let rt of C){R.push("",`${rt.info.sym.asm}:`,...rt.code.map(dr));for(let Vt of rt.tables)if(f.has(Vt.label))R.push(`${Vt.label}:`,...Vt.targets.map((bn)=>`    dw   ${bn}`))}for(let rt of p)R.push("",`${rt}:${rs[rt].code}`);if(H.length)R.push("");for(let rt of H){if(rt.align&&rt.align>1)R.push(`    ds   (0-$)&${_t(rt.align-1)}`);R.push(`${rt.asm}:`,...Ii(rt))}return R.push("","; variables","__end:",...ne,""),{asm:R.join(`
`),end:Dt+O,bss:Lt}},K=(w)=>{let R=sr(w).filter((mt)=>mt.data.length),Lt=new Uint8Array(R.at(-1).end-r+1);for(let mt of R)Lt.set(mt.data,mt.start-r);return Lt},L=K(F(16384).asm).length,I=F(r+L),D=K(I.asm),j=new Map;for(let w of us(I.asm).split(`
`)){let R=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(w);if(R)j.set(R[2],parseInt(R[1],16))}let st=[...o.warnings],wt=n||30208;if(I.end>wt-64)st.push(`${e}: warning: the program and its variables end at ${_t(I.end)}, too close to the stack at ${_t(wt)}`);let Rt={b:"B",c:"C",bc:"BC"};return{asm:I.asm,start:r,code:D,end:I.end,warnings:st,functions:C.map((w)=>({name:w.info.sym.name,size:w.code.reduce((R,Lt)=>R+xe(Lt),0),registers:[...w.alloc].map(([R,Lt])=>`${R.name||"(temp)"}=${Rt[Lt]}`).join(" "),frame:w.info.recursive?"recursive":""})),map:[...[...j].filter(([w])=>!/^l_\d+$/.test(w)).map(([w,R])=>({name:w,address:R,size:0})),...I.bss,...[...x].map(([w,R])=>({name:w,address:I.end-O+R,size:0}))].sort((w,R)=>w.address-R.address),file:(w)=>w==="bin"?D:or(D,r,r+D.length-1,w),listing:()=>us(I.asm)}}var zi=(t)=>t.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,(e)=>e.replace(/[^\n]/g," "));function Ri(t,e){let s=new RegExp(`(?<![A-Za-z0-9_])${e}(?![A-Za-z0-9_])`),r=zi(t).split(`
`).findIndex((n)=>s.test(n));return r<0?null:r+1}function Fi(t,e){let s=(i)=>i.replace(/(;|\/\/).*/,"").replace(/\s+/g,"").toLowerCase(),r=s(e);if(!r)return null;let n=t.split(`
`).findIndex((i)=>s(i.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/,"").replace(/[})]\s*;?\s*$/,""))===r);return n<0?null:n+1}function Mi(t,e){let s=t.trimEnd().split(`
`).length;return Math.min(Math.max(e,1),s)}function Zr(t,e,s){if(s instanceof Tt)return s.file===e?Mi(t,s.line):null;if(s instanceof he){let r=/^(\w+)(?:\(\))? is declared/.exec(s.message)?.[1];return r?Ri(t,r):null}return s instanceof J?Fi(t,s.source):null}var Te=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),Bt=(t,e)=>`<span class="t-${t}">${Te(e)}</span>`,ns=(t)=>new Set(t.split(" ")),$i=ns("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),Di=ns("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),Ni=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function Vr(t){let e="",s=0;for(let r of t.matchAll(Ni)){let n=r[0];e+=Te(t.slice(s,r.index)),s=r.index+n.length;let i=n[0];if(i==="/")e+=Bt("com",n);else if(/^[ \t]*#/.test(n)){let o=n.indexOf("<");e+=o<0?Bt("pp",n):Bt("pp",n.slice(0,o))+Bt("str",n.slice(o))}else if(i==='"'||i==="'")e+=Bt("str",n);else if(/[0-9]/.test(i))e+=Bt("num",n);else if($i.has(n))e+=Bt("kw",n);else if(Di.has(n))e+=Bt("type",n);else if(/^\s*\(/.test(t.slice(s,s+40)))e+=Bt("fn",n);else e+=Te(n)}return e+Te(t.slice(s))}var Hi=ns("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),Pi=ns("a b c d e h l m sp psw");function Ui(t){let e="",s=t,r=(i,o)=>{let a=i.exec(s);if(!a)return!1;return e+=o?Bt(o,a[0]):Te(a[0]),s=s.slice(a[0].length),!0};if(!r(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))r(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");r(/^\s+/);let n=/^[A-Za-z_.][\w.]*/.exec(s);if(n)e+=Bt(Hi.has(n[0].toLowerCase())?"dir":"op",n[0]),s=s.slice(n[0].length);while(s){if(r(/^;.*/,"com"))break;if(r(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(r(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(s);if(i){e+=Pi.has(i[0].toLowerCase())?Bt("reg",i[0]):Te(i[0]),s=s.slice(i[0].length);continue}r(/^[^;"'A-Za-z_.$?@0-9]+/)||r(/^./)}return e}var Jr=(t)=>t.split(`
`).map(Ui).join(`
`);var Qr=`// Characters of the RK86: digits, Latin capitals and small letters (which
// show as Cyrillic on the screen).
#pragma once

char isdigit(char c) { return (char)(c - '0') < 10; }
char isupper(char c) { return (char)(c - 'A') < 26; }
char islower(char c) { return (char)(c - 'a') < 26; }
char isalpha(char c) { return isupper(c) || islower(c); }
char isalnum(char c) { return isdigit(c) || isalpha(c); }
char isxdigit(char c) { return isdigit(c) || (char)((c | 0x20) - 'a') < 6; }
char isspace(char c) { return c == ' ' || (char)(c - 9) < 5; }
char isprint(char c) { return (char)(c - ' ') < 95; }
char iscntrl(char c) { return c < ' ' || c == 127; }
char isgraph(char c) { return (char)(c - '!') < 94; }
char ispunct(char c) { return isgraph(c) && !isalnum(c); }
char toupper(char c) { return islower(c) ? c - 32 : c; }
char tolower(char c) { return isupper(c) ? c + 32 : c; }
`;var tn=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var en=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var sn=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var rn=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var nn=`#pragma once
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
`;var on=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
`;var an=`#pragma once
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
`;var cn=`#pragma once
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
`;var ln=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var fn=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var un=`// Register variables, inline assembler and functions with a register interface.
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
`;var hn=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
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
`;var pn=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var dn=`// Tally: a spreadsheet. Arrows move, typing fills a cell, ENTER keeps it.
// A cell holds text, a number or a formula: =B2*1.2, =SUM(B2:B9)/2,
// =IF(C3>100,C3-100,0). TAB opens the menu: copying (references follow the
// copy unless they have a $), inserting and deleting rows, saving to tape.
//
// Amounts are hundredths in 32 bits, up to 9999999.99 either way. The same
// source builds with a host compiler (test/host/rk86.h), so the test can
// compare the two.
#include <ctype.h>
#include <rk86.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef uint8_t u8;
typedef uint16_t u16;
typedef int32_t money;

#define COLS 16
#define ROWS 60
#define SHOWN_COLS 6
#define SHOWN_ROWS 20
#define LABEL 3  // the row numbers take this much of a line
#define WIDTH 10 // of a column, with the space before it
#define TEXT_MAX 56
#define ROOM 11500 // bytes for the cells; the rest is the stack's
#define OVERHEAD 12
#define LIMIT 999999999L
#define RUBOUT 0x7F // the key next to KEY_LEFT
#define MAX_NESTING TEXT_MAX // formulas within formulas, on the stack; one cell always fits

enum Line { CONTENTS, ENTRY, HEADER, GRID, HELP = GRID + SHOWN_ROWS };
enum Kind { TEXT, NUMBER, FORMULA };
enum State { DONE, STALE, BUSY };
enum Error { NONE, SYNTAX, CYCLE, DIVIDE, BIG, REF, DEEP };

struct Ref {
    u8 col, row;
};
struct Range {
    struct Ref from, to;
};
struct Cell {
    money value;
    enum Kind kind;
    enum State state;
    enum Error error;
    u8 changed; // not on the screen yet
    char text[];
};

const char *const error_names[] = { "", "#SYNTAX", "#CYCLE", "#DIV/0", "#TOO BIG", "#REF", "#DEEP" };

struct Cell *sheet[ROWS][COLS];
struct Ref cursor;
u8 left, top; // the first column and row on the screen
u16 room = ROOM;
u8 used; // no cells from this row on

// ------------------------------------------------------------ the screen

void put_line(u8 y, const char *text) {
    char *to = &SCREEN[TEXT_TOP + y][TEXT_LEFT];
    u8 n = strlen(text);
    memcpy(to, text, n);
    memset(to + n, ' ', TEXT_WIDTH - n);
}

void say(const char *text) { put_line(ENTRY, text); }

void show_amount(money v, char *to) {
    char digits[10];
    u8 n = 0;
    if (v < 0) {
        *to++ = '-';
        v = -v;
    }
    u8 cents = v % 100;
    v /= 100;
    while (v > 0xFFFF) {
        digits[n++] = '0' + v % 10;
        v /= 10;
    }
    u16 rest = v; // 16 bits are quicker to divide
    do {
        digits[n++] = '0' + rest % 10;
        rest /= 10;
    } while (rest);
    while (n) *to++ = digits[--n];
    if (cents) {
        *to++ = '.';
        *to++ = '0' + cents / 10;
        *to++ = '0' + cents % 10;
    }
    *to = 0;
}

void draw_row(u8 row) {
    char line[TEXT_WIDTH + 1], amount[14];
    if (row < top || row >= top + SHOWN_ROWS) return;
    memset(line, ' ', TEXT_WIDTH);
    line[TEXT_WIDTH] = 0;
    if (row >= 9) line[0] = '0' + (row + 1) / 10;
    line[1] = '0' + (row + 1) % 10;
    for (u8 x = 0; x < SHOWN_COLS; x++) {
        struct Cell *c = sheet[row][left + x];
        if (!c) continue;
        c->changed = 0;
        u8 start = LABEL + x * WIDTH;
        const char *text = c->text;
        memset(line + start, ' ', TEXT_WIDTH - start); // cut a long text on the left
        start++;
        if (c->error) text = error_names[c->error];
        else if (c->kind != TEXT) {
            show_amount(c->value, amount);
            u8 n = strlen(amount);
            if (n < WIDTH) start += WIDTH - 1 - n;
            else strcpy(amount, "*********");
            text = amount;
        } else if (*text == '\\'') text++;
        while (*text && start < TEXT_WIDTH) line[start++] = *text++;
    }
    if (row == cursor.row) {
        u8 at = LABEL + (cursor.col - left) * WIDTH;
        line[at] = '[';
        line[at + WIDTH] = ']';
    }
    put_line(GRID + row - top, line);
}

void draw_contents(void) {
    char line[TEXT_WIDTH + 1];
    const struct Cell *c = sheet[cursor.row][cursor.col];
    sprintf(line, "%c%-3u%s", 'A' + cursor.col, cursor.row + 1, c ? c->text : "");
    put_line(CONTENTS, line);
}

void draw(void) {
    char line[TEXT_WIDTH + 1];
    memset(line, ' ', TEXT_WIDTH);
    for (u8 x = 0; x < SHOWN_COLS; x++) line[LABEL + x * WIDTH + WIDTH / 2] = 'A' + left + x;
    line[TEXT_WIDTH] = 0;
    put_line(HEADER, line);
    for (u8 y = 0; y < SHOWN_ROWS; y++) draw_row(top + y);
    draw_contents();
}

// After an edit: the row of the cursor and those with new results.
void draw_changed(void) {
    for (u8 y = 0; y < SHOWN_ROWS; y++) {
        struct Cell **p = &sheet[top + y][left];
        u8 changed = top + y == cursor.row;
        for (u8 x = 0; x < SHOWN_COLS && !changed; x++, p++) changed = *p && (*p)->changed;
        if (changed) draw_row(top + y);
    }
    draw_contents();
}

void move_to(struct Ref to) {
    struct Ref old = cursor;
    u8 old_left = left, old_top = top;
    cursor = to;
    if (to.col < left) left = to.col;
    else if (to.col >= left + SHOWN_COLS) left = to.col - SHOWN_COLS + 1;
    if (to.row < top) top = to.row;
    else if (to.row >= top + SHOWN_ROWS) top = to.row - SHOWN_ROWS + 1;
    if (left != old_left || top != old_top) draw();
    else {
        draw_row(old.row);
        if (to.row != old.row) draw_row(to.row);
        draw_contents();
    }
}

// ------------------------------------------------------------ arithmetic

enum Error error; // the first one in the formula at hand

money fail(enum Error e) {
    if (!error) error = e;
    return 0;
}

money within(money v) { return v > LIMIT || v < -LIMIT ? fail(BIG) : v; }

money multiply(money a, money b) {
    u8 minus = (a < 0) != (b < 0);
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    money whole = a / 100, part = a % 100;
    if (whole && b > LIMIT / whole) return fail(BIG);
    // part * b / 100, without going over 32 bits
    money v = within(whole * b + part * (b / 100) + part * (b % 100) / 100);
    return minus ? -v : v;
}

money divide(money a, money b) {
    u8 minus = (a < 0) != (b < 0);
    if (!b) return fail(DIVIDE);
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    money v = a / b, rest = a % b;
    if (v > LIMIT / 100) return fail(BIG);
    for (u8 n = 0; n < 2; n++) {
        // the next decimal digit: rest * 10 / b
        u8 digit = 0;
        money sum = 0;
        for (u8 k = 0; k < 10; k++) {
            sum += rest;
            if (sum >= b) {
                sum -= b;
                digit++;
            }
        }
        v = v * 10 + digit;
        rest = sum;
    }
    v = within(v);
    return minus ? -v : v;
}

// ------------------------------------------------------------ formulas

const char *at; // the rest of the formula
u8 nesting;

money expression(void);
void calculate(struct Cell *c);
money factor(void);

// B7, $B7, B$7: where p points after it, or NULL. The marks say what is fixed.
const char *read_ref(const char *p, struct Ref *r, u8 *fixed_col, u8 *fixed_row) {
    *fixed_col = *p == '$';
    if (*p == '$') p++;
    if (*p < 'A' || *p >= 'A' + COLS) return NULL;
    r->col = *p++ - 'A';
    *fixed_row = *p == '$';
    if (*p == '$') p++;
    if (!isdigit(*p)) return NULL;
    u16 n = 0;
    while (isdigit(*p) && n < 100) n = n * 10 + *p++ - '0';
    if (!n || n > ROWS) return NULL;
    r->row = n - 1;
    return p;
}

u8 accept(char c) {
    while (*at == ' ') at++;
    if (*at != c) return 0;
    at++;
    return 1;
}

u8 accept_ref(struct Ref *r) {
    u8 fixed_col, fixed_row;
    while (*at == ' ') at++;
    const char *end = read_ref(at, r, &fixed_col, &fixed_row);
    if (end) at = end;
    return end != NULL;
}

// A1:B9 with the corners in order; at stays put when there is none.
u8 accept_range(struct Range *r) {
    const char *start = at;
    if (accept_ref(&r->from) && accept(':') && accept_ref(&r->to)) {
        struct Range x = *r;
        if (x.from.col > x.to.col) r->from.col = x.to.col, r->to.col = x.from.col;
        if (x.from.row > x.to.row) r->from.row = x.to.row, r->to.row = x.from.row;
        return 1;
    }
    at = start;
    return 0;
}

money number(void) {
    money v = 0;
    u8 decimals = 0, point = 0, digits = 0;
    for (;; at++) {
        if (*at == '.' && !point) point = 1;
        else if (isdigit(*at)) {
            digits++;
            if (point && decimals == 2) continue; // dropped
            if (v > LIMIT / 10) return fail(BIG);
            v = v * 10 + (*at - '0');
            decimals += point;
        } else break;
    }
    if (!digits) return fail(SYNTAX);
    for (; decimals < 2; decimals++) {
        if (v > LIMIT / 10) return fail(BIG);
        v *= 10;
    }
    return v;
}

money cell_value(struct Ref r) {
    struct Cell *c = sheet[r.row][r.col];
    if (!c || c->kind == TEXT) return 0;
    if (c->state == STALE) calculate(c);
    if (c->state == BUSY) return fail(CYCLE);
    if (c->state == STALE) return fail(DEEP);
    return c->error ? fail(c->error) : c->value;
}

struct Total {
    money sum, low, high;
    u16 count;
};

void include(struct Total *t, money v) {
    t->sum = within(t->sum + v);
    if (!t->count || v < t->low) t->low = v;
    if (!t->count || v > t->high) t->high = v;
    t->count++;
}

struct Total arguments(void) {
    struct Total t = { 0 };
    struct Range r;
    do {
        if (accept_range(&r)) {
            struct Ref k;
            for (k.row = r.from.row; k.row <= r.to.row; k.row++)
                for (k.col = r.from.col; k.col <= r.to.col; k.col++) {
                    const struct Cell *c = sheet[k.row][k.col];
                    if (c && c->kind != TEXT) include(&t, cell_value(k));
                }
        } else include(&t, expression());
    } while (accept(','));
    return t;
}

money sum(void) { return arguments().sum; }
money lowest(void) { return arguments().low; }
money highest(void) { return arguments().high; }
money count(void) { return arguments().count * 100L; }
money average(void) {
    struct Total t = arguments();
    return t.count ? divide(t.sum, t.count * 100L) : fail(DIVIDE);
}
money absolute(void) {
    money v = expression();
    return v < 0 ? -v : v;
}
money whole(void) {
    money v = expression();
    return v - v % 100;
}
// The branch not taken may divide by zero and the like, but must be readable.
money choose(void) {
    money value[2];
    enum Error before, found[2];
    u8 no = expression() == 0;
    before = error;
    for (u8 n = 0; n < 2; n++) {
        if (!accept(',')) return fail(SYNTAX);
        error = NONE;
        value[n] = expression();
        found[n] = error;
        if (error == SYNTAX) return 0;
    }
    error = before ? before : found[no];
    return value[no];
}

const struct Function {
    char name[6];
    money (*run)(void);
} functions[] = {
    { "SUM", sum }, { "MIN", lowest }, { "MAX", highest }, { "COUNT", count },
    { "AVG", average }, { "ABS", absolute }, { "INT", whole }, { "IF", choose },
};

money call(void) {
    char name[6];
    u8 n = 0;
    while (isalpha(*at) && n < sizeof name - 1) name[n++] = *at++;
    name[n] = 0;
    if (!accept('(')) return fail(SYNTAX);
    for (const struct Function *f = functions; f < functions + sizeof functions / sizeof *functions; f++)
        if (!strcmp(f->name, name)) {
            money v = f->run();
            return accept(')') ? v : fail(SYNTAX);
        }
    return fail(SYNTAX);
}

money operand(void) {
    struct Ref r;
    if (accept('-')) return -factor();
    if (accept('(')) {
        money v = expression();
        return accept(')') ? v : fail(SYNTAX);
    }
    if (accept('#')) return fail(REF);
    if (accept_ref(&r)) return cell_value(r);
    if (!isalpha(*at)) return number();
    // a call takes the stack of three levels
    if (nesting > MAX_NESTING - 2) return fail(DEEP);
    nesting += 2;
    money v = call();
    nesting -= 2;
    return v;
}

money factor(void) {
    if (nesting == MAX_NESTING) return fail(DEEP);
    nesting++;
    money v = operand();
    nesting--;
    return v;
}

money term(void) {
    money v = factor();
    while (!error)
        if (accept('*')) v = multiply(v, factor());
        else if (accept('/')) v = divide(v, factor());
        else break;
    return v;
}

money addition(void) {
    money v = term();
    while (!error)
        if (accept('+')) v = within(v + term());
        else if (accept('-')) v = within(v - term());
        else break;
    return v;
}

money expression(void) {
    money a = addition();
    u8 less = accept('<'), more = !less && accept('>'), equal = accept('=');
    if (less && !equal) more = accept('>');
    if (!less && !more && !equal) return a;
    money b = addition();
    return (a < b && less) || (a > b && more) || (a == b && equal) ? 100 : 0;
}

void calculate(struct Cell *c) {
    const char *old_at = at;
    enum Error old_error = error;
    c->state = BUSY;
    at = c->text + 1;
    error = NONE;
    money v = expression();
    while (*at == ' ') at++;
    if (*at) fail(SYNTAX);
    if (error == DEEP) c->state = STALE; // for the next pass
    else {
        if (v != c->value || error != c->error) c->changed = 1;
        c->value = v;
        c->error = error;
        c->state = DONE;
    }
    at = old_at;
    error = old_error;
}

// A chain of cells deeper than MAX_NESTING takes several passes. When a pass
// gets nowhere, what is left goes around in a circle.
void recalculate(void) {
    struct Cell **p, **all = &sheet[0][0] + used * COLS, **end = &sheet[0][0], *c;
    u16 stale = 0, before;
    for (p = &sheet[0][0]; p < all; p++)
        if ((c = *p) != NULL && c->kind == FORMULA) {
            c->state = STALE;
            stale++;
            end = p + 1; // after the last formula
        }
    while (stale) {
        before = stale;
        stale = 0;
        for (p = &sheet[0][0]; p < end; p++)
            if ((c = *p) != NULL && c->state == STALE) {
                calculate(c);
                stale += c->state == STALE;
            }
        if (stale == before) {
            for (p = &sheet[0][0]; p < end; p++)
                if ((c = *p) != NULL && c->state == STALE) {
                    c->state = DONE;
                    if (c->error != CYCLE) c->changed = 1;
                    c->error = CYCLE;
                }
            return;
        }
    }
}

// ------------------------------------------------------------ the cells

void erase(struct Ref r) {
    struct Cell **p = &sheet[r.row][r.col];
    if (*p) room += strlen((*p)->text) + OVERHEAD;
    free(*p);
    *p = NULL;
}

// Returns 0 when there is no room.
u8 set(struct Ref r, const char *text) {
    u8 n = strlen(text);
    erase(r);
    if (!n) return 1;
    if (room < n + OVERHEAD) return 0;
    struct Cell *c = malloc(sizeof(struct Cell) + n + 1);
    if (!c) return 0;
    room -= n + OVERHEAD;
    strcpy(c->text, text);
    c->kind = TEXT;
    c->state = DONE;
    c->error = NONE;
    c->value = 0;
    c->changed = 1;
    if (*text == '=') c->kind = FORMULA;
    else {
        at = text;
        error = NONE;
        u8 minus = accept('-');
        money v = number();
        if (!*at && error != SYNTAX) {
            c->kind = NUMBER;
            c->error = error;
            c->value = minus ? -v : v;
        }
    }
    sheet[r.row][r.col] = c;
    if (r.row >= used) used = r.row + 1;
    return 1;
}

void erase_all(void) {
    struct Ref r;
    for (r.row = 0; r.row < ROWS; r.row++)
        for (r.col = 0; r.col < COLS; r.col++) erase(r);
    used = 0;
}

// ------------------------------------------------------------ references

// How references change: every one that is not fixed moves by cols and rows
// (a copy), or those from first on by rows (a row inserted or deleted).
struct Shift {
    int cols, rows;
    u8 first, copy;
};

// Returns 0 when the result does not fit.
u8 rewrite(const char *from, char *to, const struct Shift *s) {
    const char *end = to + TEXT_MAX;
    struct Ref r;
    u8 fixed_col, fixed_row;
    while (*from) {
        char item[8];
        const char *next = NULL;
        if (!isalpha(*from) || !isalpha(from[1])) next = read_ref(from, &r, &fixed_col, &fixed_row);
        if (next) {
            int col = r.col, row = r.row;
            if (s->copy) {
                if (!fixed_col) col += s->cols;
                if (!fixed_row) row += s->rows;
            } else if (row >= s->first) row = row == s->first && s->rows < 0 ? -1 : row + s->rows;
            if (col < 0 || col >= COLS || row < 0 || row >= ROWS) strcpy(item, "#");
            else sprintf(item, "%s%c%s%d", fixed_col ? "$" : "", 'A' + col, fixed_row ? "$" : "", row + 1);
        } else {
            // a word or one other character
            u8 n = 0;
            do item[n++] = *from++;
            while (isalpha(from[-1]) && isalpha(*from) && n < 7);
            item[n] = 0;
            next = from;
        }
        from = next;
        if (to + strlen(item) > end) return 0;
        to = strcpy(to, item) + strlen(item);
    }
    *to = 0;
    return 1;
}

u8 copy_cell(struct Ref from, struct Ref to) {
    char text[TEXT_MAX + 1];
    const struct Cell *c = sheet[from.row][from.col];
    struct Shift s = { .copy = 1, .cols = to.col - from.col, .rows = to.row - from.row };
    if (from.col == to.col && from.row == to.row) return 1;
    if (!c) {
        erase(to);
        return 1;
    }
    if (c->kind != FORMULA) strcpy(text, c->text);
    else if (!rewrite(c->text, text, &s)) return 0;
    return set(to, text);
}

u8 shift_formulas(u8 first, int rows) {
    char text[TEXT_MAX + 1];
    struct Shift s = { 0, rows, first, 0 };
    struct Ref r;
    u8 good = 1;
    for (r.row = 0; r.row < ROWS; r.row++)
        for (r.col = 0; r.col < COLS; r.col++) {
            const struct Cell *c = sheet[r.row][r.col];
            if (!c || c->kind != FORMULA) continue;
            if (!rewrite(c->text, text, &s)) good = 0;
            else if (strcmp(text, c->text)) good &= set(r, text);
        }
    return good;
}

// ------------------------------------------------------------ the tape

// The tape does not wait: the next byte starts about 1500 T-states after the
// last one ends. So every record has zeros and the sync byte before it, which
// leaves time to put away the one before. The records: "TL"; column, row,
// text and 0 for every cell; 0xFF and the sum of the cells' bytes.
u16 tape_sum;

void start_record(u8 zeros) {
    while (zeros--) rk_tape_out(0);
    rk_tape_out(0xE6);
}
void tape_put(u8 c) {
    tape_sum += c;
    rk_tape_out(c);
}

void save(void) {
    struct Ref r;
    start_record(255);
    rk_tape_out('T');
    rk_tape_out('L');
    tape_sum = 0;
    for (r.row = 0; r.row < used; r.row++) {
        rk_tape_out(0); // no silence while empty rows go by
        for (r.col = 0; r.col < COLS; r.col++) {
            const struct Cell *c = sheet[r.row][r.col];
            if (!c) continue;
            start_record(4);
            tape_put(r.col);
            tape_put(r.row);
            const char *p = c->text;
            do tape_put(*p);
            while (*p++);
        }
    }
    start_record(4);
    rk_tape_out(0xFF);
    rk_tape_out(tape_sum >> 8);
    rk_tape_out(tape_sum);
    rk_video_init();
}

const char *load(void) {
    char text[TEXT_MAX + 1];
    const char *result = "TAPE ERROR.";
    struct Ref r;
    if (rk_tape_in(0xFF) == 'T' && rk_tape_in(8) == 'L') {
        tape_sum = 0;
        for (;;) {
            r.col = rk_tape_in(0xFF);
            r.row = rk_tape_in(8); // or half of the sum
            if (r.col >= COLS) {
                u8 low = rk_tape_in(8);
                if (r.col == 0xFF && tape_sum == (r.row << 8 | low)) result = "LOADED.";
                break;
            }
            char *p = text;
            u8 c;
            do *p++ = c = rk_tape_in(8);
            while (c && p < text + sizeof text);
            if (c || r.row >= ROWS) break;
            tape_sum += r.col + r.row;
            for (p = text; *p; p++) tape_sum += *p;
            if (!set(r, text)) break;
        }
    } else result = "NOT A TALLY SHEET.";
    rk_video_init();
    return result;
}

// ------------------------------------------------------------ the keyboard

// Edits text on the entry line; first is a key pressed already, or 0.
// Returns 0 after ESC.
u8 edit(const char *prompt, char *text, char first) {
    char line[TEXT_WIDTH + 1];
    u8 n = strlen(text), width = strlen(prompt);
    u8 max = TEXT_WIDTH - 1 - width < TEXT_MAX ? TEXT_WIDTH - 1 - width : TEXT_MAX;
    for (;;) {
        char key = first;
        if (!key) {
            strcpy(line, prompt);
            strcat(line, text);
            say(line);
            gotoxy(width + n, ENTRY);
            key = rk_getc();
        }
        first = 0;
        switch (key) {
        case KEY_ENTER:
        case KEY_ESC:
            say("");
            return key == KEY_ENTER;
        case KEY_LEFT:
        case RUBOUT:
            if (n) text[--n] = 0;
            break;
        default:
            if (key >= ' ' && key < 0x7F && n < max) {
                text[n++] = key;
                text[n] = 0;
            }
        }
    }
}

void enter(char *text, char first) {
    if (!edit("", text, first)) return;
    if (!set(cursor, text)) say("NO ROOM LEFT.");
    recalculate();
    draw_changed();
}

void copy(void) {
    char text[TEXT_MAX + 1] = "";
    struct Range r;
    struct Ref k;
    if (!edit("COPY TO (B2 OR B2:B9): ", text, 0)) return;
    at = text;
    if (!accept_range(&r)) {
        if (!accept_ref(&r.from)) {
            say("WHERE?");
            return;
        }
        r.to = r.from;
    }
    u8 good = 1;
    for (k.row = r.from.row; k.row <= r.to.row; k.row++)
        for (k.col = r.from.col; k.col <= r.to.col; k.col++) good &= copy_cell(cursor, k);
    if (!good) say("SOME COPIES DID NOT FIT.");
}

void insert_row(void) {
    u8 row = cursor.row;
    for (u8 x = 0; x < COLS; x++)
        if (sheet[ROWS - 1][x]) {
            say("THE LAST ROW IS TAKEN.");
            return;
        }
    memmove(sheet[row + 1], sheet[row], (ROWS - 1 - row) * sizeof sheet[0]);
    for (u8 x = 0; x < COLS; x++) sheet[row][x] = NULL;
    if (row < used && used < ROWS) used++;
    if (!shift_formulas(row, 1)) say("SOME FORMULAS DID NOT FIT.");
}

void delete_row(void) {
    struct Ref r = cursor;
    for (r.col = 0; r.col < COLS; r.col++) erase(r);
    memmove(sheet[r.row], sheet[r.row + 1], (ROWS - 1 - r.row) * sizeof sheet[0]);
    for (u8 x = 0; x < COLS; x++) sheet[ROWS - 1][x] = NULL;
    if (r.row < used) used--;
    shift_formulas(r.row, -1);
}

const struct Sample {
    struct Ref at;
    const char *text;
} sample[] = {
    { { 0, 0 }, "A TRIP TO THE SEA" },
    { { 1, 2 }, "DAYS" }, { { 2, 2 }, "A DAY" }, { { 3, 2 }, "TOTAL" }, { { 4, 2 }, "SHARE, %" },
    { { 0, 3 }, "TRAIN" }, { { 1, 3 }, "2" }, { { 2, 3 }, "18.60" },
    { { 0, 4 }, "ROOM" }, { { 1, 4 }, "12" }, { { 2, 4 }, "4.50" },
    { { 0, 5 }, "FOOD" }, { { 1, 5 }, "14" }, { { 2, 5 }, "3.25" },
    { { 0, 6 }, "ICE CREAM" }, { { 1, 6 }, "12" }, { { 2, 6 }, "0.40" },
    { { 3, 3 }, "=B4*C4" }, { { 4, 3 }, "=D4*100/D$9" },
    { { 0, 8 }, "ALL" }, { { 3, 8 }, "=SUM(D4:D7)" }, { { 4, 8 }, "=SUM(E4:E7)" },
    { { 0, 9 }, "SAVED" }, { { 3, 9 }, "150" },
    { { 0, 10 }, "LEFT" }, { { 3, 10 }, "=D10-D9" }, { { 4, 10 }, "=IF(D11<0,D11/D9*100,0)" },
};

void show_sample(void) {
    struct Ref from, to;
    erase_all();
    for (u8 n = 0; n < sizeof sample / sizeof sample[0]; n++) set(sample[n].at, sample[n].text);
    for (from.col = to.col = 3; from.col < 5; from.col++, to.col++)
        for (from.row = 3, to.row = 4; to.row < 7; to.row++) copy_cell(from, to);
}

// Returns 0 to leave.
u8 menu(void) {
    char text[TEXT_MAX + 1] = "";
    const struct Cell *c = sheet[cursor.row][cursor.col];
    struct Ref r;
    put_line(HELP, "COPY  EDIT  GO TO  INSERT ROW  DELETE ROW  NEW  EXAMPLE (X)");
    put_line(HELP + 1, "SAVE TO TAPE  LOAD FROM TAPE  QUIT        PRESS THE FIRST LETTER");
    char key = rk_getc();
    say("");
    switch (key) {
    case 'C': copy(); break;
    case 'E':
        if (c) strcpy(text, c->text);
        enter(text, 0);
        return 1;
    case 'G':
        if (!edit("GO TO: ", text, 0)) return 1;
        at = text;
        if (accept_ref(&r)) move_to(r);
        return 1;
    case 'I': insert_row(); break;
    case 'D': delete_row(); break;
    case 'N': erase_all(); break;
    case 'X': show_sample(); break;
    case 'S':
        say("START THE TAPE, THEN PRESS A KEY.");
        rk_getc();
        save();
        say("SAVED.");
        return 1;
    case 'L':
        erase_all(); // now: there is no time for it later
        draw();
        say("START THE TAPE...");
        say(load());
        break;
    case 'Q': return 0;
    default: return 1;
    }
    recalculate();
    draw();
    return 1;
}

void help(void) {
    char line[TEXT_WIDTH + 1];
    put_line(HELP, "ARROWS MOVE, TYPING FILLS A CELL, CLEAR EMPTIES IT, TAB: MENU");
    sprintf(line, "=B2*1.2  =SUM(B2:B9)  AVG MIN MAX COUNT ABS INT IF  FREE %u", room);
    put_line(HELP + 1, line);
}

#ifdef TRACE
void trace(void) {
    for (u8 y = 0; y < TEXT_HEIGHT; y++) {
        for (u8 x = 0; x < TEXT_WIDTH; x++) rk_putc(SCREEN[TEXT_TOP + y][TEXT_LEFT + x]);
        printf("|\\n");
    }
}
#else
#define trace()
#endif

void main() {
    struct Ref to = { 0, 0 };
    clrscr();
    say("T A L L Y   A SPREADSHEET. TAB, THEN X SHOWS AN EXAMPLE.");
    help();
    draw();
    for (;;) {
        trace();
        gotoxy(LABEL + 1 + (cursor.col - left) * WIDTH, GRID + cursor.row - top);
        char key = rk_getc();
        to = cursor;
        say("");
        switch (key) {
        case KEY_LEFT: to.col -= to.col > 0; break;
        case KEY_RIGHT: to.col += to.col < COLS - 1; break;
        case KEY_UP: to.row -= to.row > 0; break;
        case KEY_ENTER:
        case KEY_DOWN: to.row += to.row < ROWS - 1; break;
        case KEY_HOME: to.col = to.row = 0; break;
        case KEY_CLEAR:
            erase(cursor);
            recalculate();
            draw_changed();
            help();
            continue;
        case KEY_TAB:
            if (!menu()) {
                clrscr();
                return;
            }
            help();
            continue;
        default:
            if (key > ' ' && key < 0x7F) {
                char text[TEXT_MAX + 1] = "";
                enter(text, key);
                help();
            }
            continue;
        }
        move_to(to);
    }
}
`;var ro={"ctype.h":Qr,"rk86.h":tn,"stdarg.h":en,"stdbool.h":sn,"stddef.h":rn,"stdint.h":nn,"stdio.h":on,"stdlib.h":an,"string.h":cn},is={hello:ln,snake:pn,lantern:fn,tally:dn,sieve:hn,registers:un},no={read(t){let e=ro[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function io(t){let e=performance.now();try{return{output:Gr(t,"source.c",{reader:no}),error:null,errorLine:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof Tt?s.toString():s.message,errorLine:Zr(t,"source.c",s),ms:performance.now()-e}}}var oo=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),os=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function ao(t,e){let s=[];for(let r=0;r<t.length;r+=16){let n=[...t.slice(r,r+16)],i=n.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${os(e+r)}  ${n.map(oo).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var mn="rk86cc-playground-source",_n="rk86cc-playground-theme";function co(){try{return localStorage.getItem(_n)==="light"?"light":"dark"}catch{return"dark"}}function lo(t){try{localStorage.setItem(_n,t)}catch{}}var gn=(t)=>document.body.classList.toggle("theme-light",t==="light");function fo(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function uo(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var ho=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",xn="rk86cc-handoff:",po=36e5;function mo(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(xn))continue;try{let{ts:r}=JSON.parse(localStorage.getItem(s)??"{}");if(!r||t-r>po)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var go=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function kn(){let t=(L)=>document.getElementById(L),e=t("source"),s=t("source-colors").firstElementChild,r=t("asm"),n=t("error-line"),i=t("error"),o=t("status"),a=t("bytes"),c=t("run"),l=t("download"),f=t("download-format"),h=t("example"),p=t("reset"),u=t("theme"),m=t("confirm-modal"),d=t("confirm-message"),_=t("confirm-ok"),E=t("confirm-cancel"),x=null,y=(L)=>(d.textContent=L,m.hidden=!1,_.focus(),new Promise((I)=>x=I)),O=(L)=>{m.hidden=!0;let I=x;x=null,I?.(L)};_.addEventListener("click",()=>O(!0)),E.addEventListener("click",()=>O(!1)),m.addEventListener("click",(L)=>L.target===m&&O(!1)),window.addEventListener("keydown",(L)=>{if(m.hidden)return;if(L.key==="Escape")O(!1);if(L.key==="Enter")O(!0)});let M=()=>{s.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`,n.style.transform=`translateY(${-e.scrollTop}px)`},H=()=>{s.innerHTML=Vr(e.value)+`
`,M()};e.addEventListener("scroll",M),gn(co()),u.addEventListener("click",()=>{let L=document.body.classList.contains("theme-light")?"dark":"light";gn(L),lo(L)});let dt=async(L,I)=>{if(e.value!==L&&!await y(`Replace the editor contents with ${I}? Your current edits will be lost.`))return;e.value=L,H(),F(),e.focus()};p.addEventListener("click",()=>void dt(is.hello,"the hello example"));for(let L of Object.keys(is)){let I=document.createElement("option");I.value=L,I.textContent=`${L}.c`,h.append(I)}h.addEventListener("change",async()=>{let L=h.value;if(h.value="",L)await dt(is[L],`examples/${L}.c`)});let S=null,C=(L,I,D="application/octet-stream")=>{let j=URL.createObjectURL(new Blob([I],{type:D})),st=document.createElement("a");st.href=j,st.download=L,document.body.appendChild(st),st.click(),st.remove(),setTimeout(()=>URL.revokeObjectURL(j),1e3)};l.addEventListener("click",()=>{let L=f.value,I="rk86cc-playground";if(L==="c")return C("rk86cc-playground.c",e.value,"text/plain");let D=S?.output;if(!D)return;if(L==="asm")return C("rk86cc-playground.asm",D.asm,"text/plain");if(L==="lst")return C("rk86cc-playground.lst",D.listing(),"text/plain");if(L==="bin"||L==="rk"||L==="rkr"||L==="pki"||L==="gam")C(`rk86cc-playground.${L}`,D.file(L))}),e.value=localStorage.getItem(mn)??is.hello,c.addEventListener("click",()=>{let L=S?.output;if(!L)return;let I=`data:;name=rk86cc-playground.rk;base64,${uo(L.file("rk"))}`,D=new URL(ho,location.href);if(D.origin===location.origin){mo();let j=go();try{localStorage.setItem(xn+j,JSON.stringify({ts:Date.now(),url:I}))}catch(st){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${st.message}`);return}D.searchParams.set("handoff",j)}else D.searchParams.set("run",I);window.open(D.toString(),"_blank","noopener")});let F=()=>{let L=io(e.value);S=L;let{output:I,error:D}=L;if(I)r.innerHTML=Jr(I.asm);else r.textContent="(no output)";let j=I?.warnings??[];i.textContent=D??j.join(`
`),n.hidden=L.errorLine===null,n.style.setProperty("--line",String(L.errorLine??1)),i.hidden=!D&&j.length===0,i.classList.toggle("warning",!D);let st=[`${L.ms.toFixed(1)} ms`];if(I)st.push(`${I.code.length} bytes, ${os(I.start)}h–${os(I.start+I.code.length-1)}h, variables up to ${os(I.end-1)}h`);if(j.length)st.push(`${j.length} warning${j.length===1?"":"s"}`);o.textContent=st.join(" · "),a.textContent=I?ao(I.code,I.start):"",a.hidden=!I,c.disabled=!I,localStorage.setItem(mn,e.value)},K=fo(F,()=>Math.max(150,S?.ms??0));e.addEventListener("input",()=>{H(),K()}),H(),F()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",kn);else kn();
