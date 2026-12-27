var{readFileSync:mo,writeFileSync:go,mkdirSync:bo}=(()=>({}));function Wt(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function Os(t,e){var s="",n=0,r=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(r===a-1||i===1);else if(r!==a-1&&i===2){if(s.length<2||n!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var l=s.lastIndexOf("/");if(l!==s.length-1){if(l===-1)s="",n=0;else s=s.slice(0,l),n=s.length-1-s.lastIndexOf("/");r=a,i=0;continue}}else if(s.length===2||s.length===1){s="",n=0,r=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";n=2}}else{if(s.length>0)s+="/"+t.slice(r+1,a);else s=t.slice(r+1,a);n=a-r-1}r=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function xr(t,e){var s=e.dir||e.root,n=e.base||(e.name||"")+(e.ext||"");if(!s)return n;if(s===e.root)return s+n;return s+t+n}function Me(){var t="",e=!1,s;for(var n=arguments.length-1;n>=-1&&!e;n--){var r;if(n>=0)r=arguments[n];else{if(s===void 0)s=process.cwd();r=s}if(Wt(r),r.length===0)continue;t=r+"/"+t,e=r.charCodeAt(0)===47}if(t=Os(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function Is(t){if(Wt(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=Os(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function Ms(t){return Wt(t),t.length>0&&t.charCodeAt(0)===47}function Rs(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(Wt(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return Is(t)}function _r(t,e){if(Wt(t),Wt(e),t===e)return"";if(t=Me(t),e=Me(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var n=t.length,r=n-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,l=r<a?r:a,c=-1,f=0;for(;f<=l;++f){if(f===l){if(a>l){if(e.charCodeAt(i+f)===47)return e.slice(i+f+1);else if(f===0)return e.slice(i+f)}else if(r>l){if(t.charCodeAt(s+f)===47)c=f;else if(f===0)c=0}break}var u=t.charCodeAt(s+f),p=e.charCodeAt(i+f);if(u!==p)break;else if(u===47)c=f}var h="";for(f=s+c+1;f<=n;++f)if(f===n||t.charCodeAt(f)===47)if(h.length===0)h+="..";else h+="/..";if(h.length>0)return h+e.slice(i+c);else{if(i+=c,e.charCodeAt(i)===47)++i;return e.slice(i)}}function vr(t){return t}function Ds(t){if(Wt(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,n=-1,r=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!r){n=i;break}}else r=!1;if(n===-1)return s?"/":".";if(s&&n===1)return"//";return t.slice(0,n)}function Ns(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');Wt(t);var s=0,n=-1,r=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var l=t.charCodeAt(i);if(l===47){if(!r){s=i+1;break}}else{if(a===-1)r=!1,a=i+1;if(o>=0)if(l===e.charCodeAt(o)){if(--o===-1)n=i}else o=-1,n=a}}if(s===n)n=a;else if(n===-1)n=t.length;return t.slice(s,n)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!r){s=i+1;break}}else if(n===-1)r=!1,n=i+1;if(n===-1)return"";return t.slice(s,n)}}function yr(t){Wt(t);var e=-1,s=0,n=-1,r=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!r){s=o+1;break}continue}if(n===-1)r=!1,n=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||n===-1||i===0||i===1&&e===n-1&&e===s+1)return"";return t.slice(e,n)}function wr(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return xr("/",t)}function Er(t){Wt(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),n=s===47,r;if(n)e.root="/",r=1;else r=0;var i=-1,o=0,a=-1,l=!0,c=t.length-1,f=0;for(;c>=r;--c){if(s=t.charCodeAt(c),s===47){if(!l){o=c+1;break}continue}if(a===-1)l=!1,a=c+1;if(s===46){if(i===-1)i=c;else if(f!==1)f=1}else if(i!==-1)f=-1}if(i===-1||a===-1||f===0||f===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&n)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&n)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(n)e.dir="/";return e}var Sr="/",Tr=":",uo=((t)=>(t.posix=t,t))({resolve:Me,normalize:Is,isAbsolute:Ms,join:Rs,relative:_r,_makeLong:vr,dirname:Ds,basename:Ns,extname:yr,format:wr,parse:Er,sep:Sr,delimiter:Tr,win32:null,posix:null});class J extends Error{line;column;source;file;constructor(t,e,s,n=1,r){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=n,this.file=r}}function lt(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var Lr={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},Re={B:0,D:1,H:2,SP:3},Hs={B:0,D:1,H:2,PSW:3},Ne={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},He={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},je={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},Pe={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},as=new Set([...Object.keys(Ne),...Object.keys(He),...Object.keys(je),...Object.keys(Pe),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),Cr={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},zr=new Set(["PSW","B","D","H"]);function Ar(t,e,s){let n=[];for(let r=t.length-1;r>=0;r--)n.push({text:`	POP ${t[r]}`,orig:e,file:s});return n.push({text:"\tRET",orig:e,file:s}),n}function Ks(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return Ys(t,e?.file,s)}function Ys(t,e,s){let n=t.split(`
`),r=[],i=[],o=null;for(let a=0;a<n.length;a++){let l=n[a],c=a+1,f=cs(l).trim(),u=f.match(/^\.?include\s+(.+)$/i);if(u){let d=u[1].trim(),m=d.match(/^"([^"]*)"$/),k=d.match(/^'([^']*)'$/),S=m?.[1]??k?.[1];if(S===void 0)throw new J('include requires a quoted filename, e.g. include "foo.inc"',c,l,lt(l),e);if(!s.readInclude)throw new J("include is not supported in this environment",c,l,lt(l),e);let x;try{x=s.readInclude(S,e)}catch(C){throw new J(`cannot read include "${S}": ${C.message}`,c,l,lt(l),e)}if(s.includeStack.includes(x.resolvedFile)){let C=[...s.includeStack,x.resolvedFile].join(" -> ");throw new J(`circular include: ${C}`,c,l,lt(l),e)}s.includeStack.push(x.resolvedFile);let w=Ys(x.source,x.resolvedFile,s);s.includeStack.pop(),r.push(...w);continue}let p=f.match(/^\.?if\s+(\S+)\s*$/i);if(p){let d=p[1].toUpperCase(),m=Cr[d];if(!m)throw new J(`unknown .if condition: ${p[1]}`,c,l,lt(l),e);let k=s.counter.n++;i.push({id:k,sawElse:!1,line:c,source:l}),r.push({text:`	${m} @_if_${k}_else`,orig:c,file:e});continue}if(/^\.?else\s*$/i.test(f)){let d=i[i.length-1];if(!d)throw new J(".else without .if",c,l,lt(l),e);if(d.sawElse)throw new J("duplicate .else",c,l,lt(l),e);d.sawElse=!0,r.push({text:`	JMP @_if_${d.id}_exit`,orig:c,file:e}),r.push({text:`@_if_${d.id}_else:`,orig:c,file:e});continue}if(/^\.?endif\s*$/i.test(f)){let d=i.pop();if(!d)throw new J(".endif without .if",c,l,lt(l),e);let m=d.sawElse?"exit":"else";r.push({text:`@_if_${d.id}_${m}:`,orig:c,file:e});continue}let h=f.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(h&&!as.has(h[1].toUpperCase())){if(o)throw new J("nested .proc not allowed",c,l,lt(l),e);let d=h[1],m=h[2].trim(),k=[];if(m)for(let x of m.split(/[,\s]+/)){if(!x)continue;let w=x.toUpperCase();if(!zr.has(w))throw new J(`invalid .proc register: ${x} (expected PSW, B, D, or H)`,c,l,lt(l),e);k.push(w)}let S=s.procCounter.n++;o={regs:k,line:c,source:l,exitLabel:`__proc_${S}_exit`,returnUsed:!1},r.push({text:`${d}:`,orig:c,file:e});for(let x of k)r.push({text:`	PUSH ${x}`,orig:c,file:e});continue}if(/^\.proc(\s|$)/i.test(f)||/^proc\s+\S/i.test(f))throw new J(".proc requires a label",c,l,lt(l),e);if(/^\.?endp\s*$/i.test(f)){if(!o)throw new J(".endp without .proc",c,l,lt(l),e);if(o.returnUsed)r.push({text:`${o.exitLabel}:`,orig:c,file:e});r.push(...Ar(o.regs,c,e)),o=null;continue}if(/^\.?return\s*$/i.test(f)){if(!o)throw new J(".return outside .proc",c,l,lt(l),e);if(o.regs.length===0)r.push({text:"\tRET",orig:c,file:e});else o.returnUsed=!0,r.push({text:`	JMP ${o.exitLabel}`,orig:c,file:e});continue}r.push({text:l,orig:c,file:e})}if(i.length){let a=i[i.length-1];throw new J(".if without .endif",a.line,a.source,lt(a.source),e)}if(o)throw new J(".proc without .endp",o.line,o.source,lt(o.source),e);return r}var js=10;function Ue(t){let e=cs(t),s=[],n=0,r=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(r){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)r=!1;continue}if(a==='"'||a==="'"){r=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let l=o+3;while(l<e.length&&e[l]===" ")l++;let c=l;if(e[l]===".")l++;let f=l;while(f<e.length&&/\w/.test(e[f]))f++;if(f===l)continue;let u=e.slice(c,f).toUpperCase();if(u.startsWith("."))u=u.slice(1);if(!as.has(u))continue;s.push(e.slice(n,o)),n=o+2,o+=2}if(s.push(e.slice(n)),s.length>js)throw Error(`too many statements on one line (max ${js})`);return s}function Xs(t){if(t in Ne)return 1;if(t in He)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in je)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in Pe)return 3;throw Error(`unknown mnemonic: ${t}`)}var Be={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Gs(t){let e=t.slice(1,-1),s=[];for(let n=0;n<e.length;n++){let r=e[n];if(r==="\\"){if(n+1>=e.length)throw Error("dangling '\\' in string");let i=e[n+1];if(!(i in Be))throw Error(`unknown escape sequence '\\${i}'`);s.push(Be[i]),n++}else s.push(r.charCodeAt(0))}return s}function cs(t){let e=!1,s="";for(let n=0;n<t.length;n++){let r=t[n];if(e){if(r==="\\"&&n+1<t.length){n++;continue}if(r===s)e=!1}else if(r==='"'||r==="'")e=!0,s=r;else if(r===";")return t.slice(0,n)}return t}function $r(t){let e=[],s="",n=!1,r="";for(let i=0;i<t.length;i++){let o=t[i];if(n){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===r)n=!1}else if(o==='"'||o==="'")n=!0,r=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var Fr=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function Zs(t){if(t.startsWith(".")&&Fr.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Ps=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function Us(t){return as.has(Zs(t).toUpperCase())}function qe(t){let e=cs(t).trim();if(!e)return{operands:[]};let s,n=e.indexOf(":");if(n>0&&Ps.test(e.slice(0,n).trim()))s=e.slice(0,n).trim(),e=e.slice(n+1).trim();if(!e)return{label:s,operands:[]};let r=e.search(/\s/),i=r<0?e:e.slice(0,r),o=r<0?"":e.slice(r).trim();if(!s&&o&&Ps.test(i)&&!Us(i)){let l=o.match(/^\S+/)?.[0]??"";if(Us(l))s=i,r=o.search(/\s/),i=r<0?o:o.slice(0,r),o=r<0?"":o.slice(r).trim()}let a=Zs(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?$r(o):[]}}function Or(t){let e=[],s=0;while(s<t.length){let n=t[s];if(/\s/.test(n)){s++;continue}if(n==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let r=t[s+2];if(!(r in Be))throw Error(`unknown escape sequence '\\${r}'`);e.push({kind:"num",val:Be[r]}),s+=4;continue}if(n==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(n==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(n==="@"){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="."){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(/[0-9]/.test(n)){let r=s;while(r<t.length&&/[0-9A-Za-z_]/.test(t[r]))r++;let i=t.slice(s,r);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=r;continue}if(/[A-Za-z_]/.test(n)){let r=s;while(r<t.length&&/\w/.test(t[r]))r++;e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(n===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(n)){e.push({kind:"op",val:n}),s++;continue}throw Error(`unexpected character in expression: '${n}'`)}return e}function dt(t,e,s=0,n=""){let r=Or(t),i=0;function o(){return r[i]}function a(){return r[i++]}function l(x){let w=o();return w!==void 0&&w.kind==="op"&&w.val===x}function c(){let x=o();if(!x)throw Error("unexpected end of expression");if(x.kind==="num")return a(),x.val;if(x.kind==="id"){a();let w=x.val;if(w==="$")return s;let C=w.toUpperCase();if(C==="LOW"||C==="HIGH"){if(!l("("))throw Error(`${C} requires parentheses`);a();let F=k();if(!l(")"))throw Error("expected ')'");return a(),C==="LOW"?F&255:F>>8&255}let M=w;if(M.startsWith("@")||M.startsWith(".")){if(!n)throw Error(`local label without scope: ${w}`);M=n+M}let _=M.toUpperCase();if(e.has(_))return e.get(_);throw Error(`unknown symbol: ${w}`)}if(x.kind==="op"&&x.val==="("){a();let w=k();if(!l(")"))throw Error("expected ')'");return a(),w}throw Error(`unexpected token: ${x.val}`)}function f(){if(l("-"))return a(),-f()&65535;if(l("+"))return a(),f();if(l("~"))return a(),~f()&65535;return c()}function u(){let x=f();while(l("*")||l("/")||l("%")){let w=a().val,C=f();if(w==="*")x=x*C&65535;else if(w==="/")x=Math.trunc(x/C)&65535;else x=x%C&65535}return x}function p(){let x=u();while(l("+")||l("-")){let w=a().val,C=u();x=w==="+"?x+C&65535:x-C&65535}return x}function h(){let x=p();while(l("<<")||l(">>")){let w=a().val,C=p();x=w==="<<"?x<<C&65535:x>>>C&65535}return x}function d(){let x=h();while(l("&"))a(),x=x&h();return x}function m(){let x=d();while(l("^"))a(),x=(x^d())&65535;return x}function k(){let x=m();while(l("|"))a(),x=(x|m())&65535;return x}let S=k();if(i<r.length)throw Error(`unexpected token: ${r[i].val}`);return S}function xt(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function pe(t,e){let s=Lr[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function Vt(t,e,s){let n=Object.keys(s).join(" "),r=s[e.toUpperCase()];if(r===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${n})`);return r}function De(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function Bs(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var qs={B:0,D:1};function Js(t,e,s,n=0,r=""){if(t in Ne)return xt(t,e,0),[Ne[t]];if(t in He)return xt(t,e,1),[He[t]|pe(t,e[0])];if(t in je)return xt(t,e,1),[je[t],De(t,dt(e[0],s,n,r))];if(t in Pe){xt(t,e,1);let[i,o]=Bs(t,dt(e[0],s,n,r));return[Pe[t],i,o]}if(t==="MOV"){xt(t,e,2);let i=pe(t,e[0]),o=pe(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return xt(t,e,2),[6|pe(t,e[0])<<3,De(t,dt(e[1],s,n,r))];if(t==="INR")return xt(t,e,1),[4|pe(t,e[0])<<3];if(t==="DCR")return xt(t,e,1),[5|pe(t,e[0])<<3];if(t==="LXI"){xt(t,e,2);let[i,o]=Bs(t,dt(e[1],s,n,r));return[1|Vt(t,e[0],Re)<<4,i,o]}if(t==="DAD")return xt(t,e,1),[9|Vt(t,e[0],Re)<<4];if(t==="INX")return xt(t,e,1),[3|Vt(t,e[0],Re)<<4];if(t==="DCX")return xt(t,e,1),[11|Vt(t,e[0],Re)<<4];if(t==="PUSH")return xt(t,e,1),[197|Vt(t,e[0],Hs)<<4];if(t==="POP")return xt(t,e,1),[193|Vt(t,e[0],Hs)<<4];if(t==="LDAX")return xt(t,e,1),[10|Vt(t,e[0],qs)<<4];if(t==="STAX")return xt(t,e,1),[2|Vt(t,e[0],qs)<<4];if(t==="IN")return xt(t,e,1),[219,De(t,dt(e[0],s,n,r))];if(t==="OUT")return xt(t,e,1),[211,De(t,dt(e[0],s,n,r))];if(t==="RST"){xt(t,e,1);let i=dt(e[0],s,n,r);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function Vs(t,e,s=0,n=""){let r=[];for(let i of t){let o=s+r.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Gs(i))r.push(a);else r.push(dt(i,e,o,n)&255)}return r}function Qs(t,e,s=0,n=""){let r=[];for(let i of t){let o=dt(i,e,s+r.length,n)&65535;r.push(o&255,o>>8&255)}return r}function tn(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Ir(t,e,s=0,n=""){let{count:r,fill:i}=tn(t),o=dt(r,e,s,n),a=dt(i,e,s,n)&255;return Array(o).fill(a)}function ls(t,e,s=0,n=""){let{count:r}=tn(t);return dt(r,e,s,n)}function en(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Gs(s).length;else e++;return e}function sn(t,e){let s=Ks(t,e),n=new Map,r=[],i=0,o="",a=!1;for(let h=0;h<s.length&&!a;h++){let{text:d,orig:m,file:k}=s[h];try{for(let S of Ue(d)){let x=qe(S);if(x.label){let C=x.label;if(C.startsWith("@")||C.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${C}`);C=o+C}else if(!x.isEqu)o=x.label;if(x.isEqu){rn(n,r,C,x.operands[0],i,o,m,d,k);continue}fs(n,r,C,m,d,k),n.set(C.toUpperCase(),i)}if(!x.mnemonic)continue;let w=x.mnemonic.toUpperCase();if(w==="EQU")continue;if(w==="ORG"){i=dt(x.operands[0],n,i,o);continue}if(w==="SECTION")continue;if(w==="END"){a=!0;break}if(w==="DB"){i+=en(x.operands);continue}if(w==="DW"){i+=x.operands.length*2;continue}if(w==="DS"){i+=ls(x.operands,n,i,o);continue}i+=Xs(w)}}catch(S){if(S instanceof J)throw S;throw new J(S.message,m,d,lt(d),k)}}on(n,r);let l=[],c=null,f=new Set,u="",p=!1;for(let h=0;h<s.length&&!p;h++){let{text:d,orig:m,file:k}=s[h];try{for(let S of Ue(d)){let x=qe(S);if(x.label&&!x.label.startsWith("@")&&!x.label.startsWith(".")&&!x.isEqu)u=x.label;if(x.isEqu||!x.mnemonic)continue;let w=x.mnemonic.toUpperCase();if(w==="EQU")continue;let C=c?c.start+c.data.length:0;if(w==="ORG"){if(c&&c.data.length)c.end=c.start+c.data.length-1,l.push(c);let _=dt(x.operands[0],n,C,u);c={start:_,end:_,data:[]};continue}if(w==="SECTION"){if(!c)throw Error("SECTION before ORG");let _=x.operands[0];if(!_)throw Error("SECTION requires a name");if(f.has(_.toUpperCase()))throw Error(`duplicate section name: ${_}`);f.add(_.toUpperCase()),c.name=_;continue}if(w==="END"){p=!0;break}if(!c)throw Error("code before ORG");let M=w==="DB"?Vs(x.operands,n,C,u):w==="DW"?Qs(x.operands,n,C,u):w==="DS"?Ir(x.operands,n,C,u):Js(w,x.operands,n,C,u);c.data.push(...M)}}catch(S){if(S instanceof J)throw S;throw new J(S.message,m,d,lt(d),k)}}if(c&&c.data.length)c.end=c.start+c.data.length-1,l.push(c);return l}var Ws=20;function de(t){return t.toString(16).toUpperCase().padStart(4,"0")}function Mr(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Rr(t,e){return((t?t.padEnd(Math.max(Ws,t.length+1)):"".padEnd(Ws))+e).trimEnd()}function nn(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function fs(t,e,s,n,r,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new J(`duplicate symbol: ${s}`,n,r,lt(r),i)}function rn(t,e,s,n,r,i,o,a,l){fs(t,e,s,o,a,l);try{t.set(s.toUpperCase(),dt(n,t,r,i))}catch(c){if(nn(c))e.push({name:s,expr:n,pc:r,lastLabel:i,orig:o,line:a,file:l});else throw c}}function on(t,e){while(e.length>0){let s=!1,n=[];for(let r of e)try{t.set(r.name.toUpperCase(),dt(r.expr,t,r.pc,r.lastLabel)),s=!0}catch(i){if(nn(i))n.push(r);else throw new J(i.message,r.orig,r.line,lt(r.line),r.file)}if(!s){let r=n[0];try{dt(r.expr,t,r.pc,r.lastLabel)}catch(i){throw new J(i.message,r.orig,r.line,lt(r.line),r.file)}return}e.length=0,e.push(...n)}}function Dr(t){let e=new Map,s=[],n=0,r="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:l,file:c}=t[o];try{for(let f of Ue(a)){let u=qe(f);if(u.label){let h=u.label;if(h.startsWith("@")||h.startsWith(".")){if(!r)throw Error(`local label without preceding normal label: ${h}`);h=r+h}else if(!u.isEqu)r=u.label;if(u.isEqu){rn(e,s,h,u.operands[0],n,r,l,a,c);continue}fs(e,s,h,l,a,c),e.set(h.toUpperCase(),n)}if(!u.mnemonic)continue;let p=u.mnemonic.toUpperCase();if(p==="EQU")continue;if(p==="ORG"){n=dt(u.operands[0],e,n,r);continue}if(p==="SECTION")continue;if(p==="END"){i=!0;break}if(p==="DB"){n+=en(u.operands);continue}if(p==="DW"){n+=u.operands.length*2;continue}if(p==="DS"){n+=ls(u.operands,e,n,r);continue}n+=Xs(p)}}catch(f){if(f instanceof J)throw f;throw new J(f.message,l,a,lt(a),c)}}return on(e,s),e}function Nr(t,e){let s=Ks(t,e),n=Dr(s),r=[],i=0,o="",a=!1;for(let l=0;l<s.length;l++){let{text:c,orig:f,file:u}=s[l];if(a){r.push({orig:f,file:u,prefix:"",display:c,bytes:[]});continue}try{let p=Ue(c);for(let h=0;h<p.length;h++){let d=p[h],m=h===0?c:"",k=qe(d);if(k.label&&!k.label.startsWith("@")&&!k.label.startsWith(".")&&!k.isEqu)o=k.label;if(k.isEqu){let w=dt(k.operands[0],n,i,o);r.push({orig:f,file:u,prefix:"="+de(w),display:m,bytes:[]});continue}if(!k.mnemonic){if(k.label)r.push({orig:f,file:u,prefix:de(i)+":",display:m,addr:i,bytes:[]});else if(h===0)r.push({orig:f,file:u,prefix:"",display:m,bytes:[]});continue}let S=k.mnemonic.toUpperCase();if(S==="ORG"){i=dt(k.operands[0],n,i,o),r.push({orig:f,file:u,prefix:de(i)+":",display:m,addr:i,bytes:[]});continue}if(S==="SECTION"){r.push({orig:f,file:u,prefix:"",display:m,bytes:[]});continue}if(S==="END"){r.push({orig:f,file:u,prefix:"",display:m,bytes:[]}),a=!0;break}if(S==="DS"){let w=ls(k.operands,n,i,o);r.push({orig:f,file:u,prefix:de(i)+":",display:m,addr:i,bytes:[]}),i+=w;continue}let x=S==="DB"?Vs(k.operands,n,i,o):S==="DW"?Qs(k.operands,n,i,o):Js(S,k.operands,n,i,o);for(let w=0;w<x.length;w+=4){let C=x.slice(w,w+4),M=de(i+w)+": "+C.map(Mr).join(" ");r.push({orig:f,file:u,prefix:M,display:w===0?m:"",addr:i+w,bytes:C})}if(x.length===0)r.push({orig:f,file:u,prefix:de(i)+":",display:m,addr:i,bytes:[]});i+=x.length}}catch(p){if(p instanceof J)throw p;throw new J(p.message,f,c,lt(c),u)}}return r}function us(t,e){return Nr(t,e).map((s)=>Rr(s.prefix,s.display)).join(`
`)}function Hr(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let n=e&65280,r=e&255;return n|r+t[s]&255}function an(t,e,s,n,r=0){if(n==="bin")return t;let i=n==="pki"||n==="gam",o=new Uint8Array((i?5:4)+t.length+r+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+r;let l=Hr(t);return o[a++]=230,o[a++]=l>>8&255,o[a++]=l&255,o}var mt={k:"void"},Z={k:"int",size:1,signed:!1},Ke={k:"int",size:1,signed:!0},P={k:"int",size:2,signed:!0},v={k:"int",size:2,signed:!1},Qt={k:"int",size:4,signed:!0},Xt={k:"int",size:4,signed:!1},Ye={k:"int",size:1,signed:!1,bool:!0},Tt=(t)=>({k:"ptr",to:t});function z(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return z(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var Lt=(t)=>t.k==="int"||t.k==="ptr",H=(t)=>t.k==="int"&&t.size===4,vt=(t)=>t.k==="int"&&t.signed;function q(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return q(t.to)+"*";case"arr":return`${q(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${q(t.ret)}(${t.params.map((e)=>q(e.t)).join(", ")})`}}function Xe(t,e){if(H(e))return vt(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(vt(e))return(t&65535^32768)-32768;return t&65535}var y=(t,e=P)=>({k:"num",t:e,v:Xe(t,e)}),Se=(t)=>t.narrow!==void 0?1:z(t.t),cn=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||z(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function O(t){let e=t.t,s=e.k==="int"?e.bool?[0,1]:e.size===4?e.signed?[-2147483648,2147483647]:[0,4294967295]:e.size===1?e.signed?[-128,127]:[0,255]:e.signed?[-32768,32767]:[0,65535]:[0,65535],n=(r,i)=>r>=s[0]&&i<=s[1]?[r,i]:s;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:s;case"cast":return n(...O(t.e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return n(...O(t.r));case"sel":{let[r,i]=O(t.a),[o,a]=O(t.b);return n(Math.min(r,o),Math.max(i,a))}case"neg":{let[r,i]=O(t.e);return n(-i,-r)}case"lcmp":return[-1,1];case"bin":{let[r,i]=O(t.l),[o,a]=O(t.r);switch(t.op){case"+":return n(r+o,i+a);case"-":return n(r-a,i-o);case"*":{let l=[r*o,r*a,i*o,i*a];return n(Math.min(...l),Math.max(...l))}case"&":if(o>=0&&r>=0)return[0,Math.min(i,a)];if(o>=0)return[0,a];if(r>=0)return[0,i];return s;case"|":case"^":{if(r<0||o<0)return s;let l=1;while(l<=Math.max(i,a))l*=2;return n(0,l-1)}case"<<":return o===a&&o>=0&&o<32&&r>=0?n(r*2**o,i*2**o):s;case">>":return r>=0?o===a&&o>=0&&o<32?[Math.floor(r/2**o),Math.floor(i/2**o)]:[0,i]:s;case"/":return r>=0&&o>0?[Math.floor(r/a),Math.floor(i/o)]:s;case"%":return r>=0&&o>0?[0,Math.min(i,a-1)]:s}}}return s}function Ot(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var Te=(t,e)=>e(Le(t,(s)=>Te(s,e)));function Le(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function Gt(t,e){e(t);for(let s of Ot(t))Gt(s,e)}function ft(t,e,s){if(!t)return;s?.(t);let n=(r)=>r&&Gt(r,e);switch(t.k){case"expr":n(t.e);break;case"if":n(t.c),ft(t.a,e,s),ft(t.b,e,s);break;case"while":case"do":n(t.c),ft(t.body,e,s);break;case"for":ft(t.init,e,s),n(t.c),n(t.step),ft(t.body,e,s);break;case"block":t.list.forEach((r)=>ft(r,e,s));break;case"return":n(t.e);break;case"switch":n(t.e),ft(t.body,e,s);break;case"asm":t.args.forEach(n);break}}function Ut(t,e){let s=(r)=>Te(r,e),n=(r)=>Ut(r,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:n(t.a),b:t.b&&n(t.b)};case"while":case"do":return{...t,c:s(t.c),body:n(t.body)};case"for":return{...t,init:t.init&&n(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:n(t.body)};case"block":return{...t,list:t.list.map(n)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:n(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var jr=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function st(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&Lt(t.s.t)))return!0;return jr.has(t.k)||!!(t.t.vol&&t.k==="deref")||Ot(t).some(st)}function T(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:_t("!=",t,y(0,t.t.k==="ptr"?v:t.t))};if(t.k==="num")return y(t.v,e);if(t.k==="addr"&&z(e)===2)return{...t,t:e};if(z(t.t)===2&&z(e)===2&&t.k==="cast"&&z(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(H(t.t)){if(t.k==="cast"&&H(e))return T(t.e,e);if(!H(e)){if(t.k==="cast"&&Lt(t.e.t))return T(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return T(N(t.op,T(t.l,v),T(t.r,v),v),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return T(t.r.v>15&&!st(t.l)?y(0,v):N("<<",T(t.l,v),t.r,v),e);if(t.k==="neg"||t.k==="not")return T({...t,e:T(t.e,v),t:v},e);if(t.k==="sel")return{...t,a:T(t.a,e),b:T(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function ln(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return v;if(t.every(([e,s])=>e>=-32768&&s<=32767))return P}function me(t,e,s,n){let r=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let l=e.v,c=s.v,f=r?c&255:0;switch(t){case"+":return y(l+c,n);case"-":return y(l-c,n);case"*":return y(Math.imul(l,c),n);case"&":return y(l&c,n);case"|":return y(l|c,n);case"^":return y(l^c,n);case"<<":return y(f>31?0:l<<f,n);case">>":return y(Math.floor(l/2**Math.min(f,40)),n);case"/":if(c)return y(Math.trunc(l/c),n);break;case"%":if(c)return y(l%c,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:n},o=s.k==="num"&&s.v>=0&&s.v<16;if(!r||o){let l=ln(O(e),O(i),...r?[]:[O(s)]);if(l&&(l===v||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return T(N(t,T(e,l),r?s:T(s,l),l),n)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return me("+",e,y(-a,n),n);if(t==="+"||t==="|"||t==="^"||r){if(a===0)return T(e,n)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return me("+",e.l,y(e.r.v+a,n),n);if(t==="*"&&a===0&&!st(e))return y(0,n);if((t==="*"||t==="/")&&a===1)return T(e,n);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return me("<<",e,y(Math.log2(a)),n);if(O(e)[0]>=0||!vt(n)){if(t==="/")return me(">>",e,y(Math.log2(a)),n);if(t==="%")return me("&",e,y(a-1,n),n)}}if(t==="&"&&a===0&&!st(e))return y(0,n);if(t==="&"&&(a|0)===-1)return T(e,n);return i}function N(t,e,s,n){if(H(n))return me(t,e,s,n);if(e.k==="num"&&s.k==="num"){let r=e.v,i=s.v,o=i&65535;switch(t){case"+":return y(r+i,n);case"-":return y(r-i,n);case"*":return y(Math.imul(r,i),n);case"&":return y(r&i,n);case"|":return y(r|i,n);case"^":return y(r^i,n);case"<<":return y(o>15?0:r<<o,n);case">>":return y(o>15?r<0?-1:0:r>>o,n);case"/":if(i)return y(Math.trunc(r/i),n);break;case"%":if(i)return y(r%i,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return N("+",e,y(-s.v,P),n);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return T(e,n);if(e.k==="addr")return{...e,t:n,off:e.off+s.v};let r=We(e);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return N("+",r.l,y(r.r.v+s.v),n)}else{let r=We(e),i=We(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("+",e,i.l,n),i.r,n);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return N("+",N("+",r.l,s,n),r.r,n)}if(s.k==="num"){let r=s.v&65535;if(t==="*"){if(r===0)return st(e)?{k:"comma",l:e,r:y(0,n),t:n}:y(0,n);if(r===1)return T(e,n);let i=We(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("*",i.l,s,n),y(i.r.v*s.v),n);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return N("*",i.l,y(Math.imul(i.r.v,s.v)),n);if((r&r-1)===0)return N("<<",e,y(Math.log2(r)),n)}if(t==="<<"||t===">>"){if(r===0)return T(e,n);if(t==="<<"&&r>15&&!st(e))return y(0,n)}if((t==="/"||t==="%")&&s.v>0&&(O(e)[0]>=0||!vt(n))&&(r&r-1)===0)return t==="/"?N(">>",e,y(Math.log2(r)),n):N("&",e,y(r-1),n);if(t==="&"){if(r===0&&!st(e))return y(0,n);let[i,o]=O(e);if(r===65535||i>=0&&(r+1&r)===0&&o<=r)return T(e,n)}if((t==="|"||t==="^")&&r===0)return T(e,n);if(t==="/"&&s.v===1)return T(e,n)}return{k:"bin",op:t,l:e,r:s,t:n}}function We(t){while(t.k==="cast"&&z(t.t)===2&&z(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var Pr={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},hs={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function _t(t,e,s){if(e.k==="num"&&s.k!=="num")return _t(Pr[t],s,e);let[n,r]=O(e),[i,o]=O(s);if(!st(e)&&!st(s)){let a=y(1),l=y(0);if(r<i)return t==="<"||t==="<="||t==="!="?a:l;if(n>o)return t===">"||t===">="||t==="!="?a:l;if(r<=i&&t==="<=")return a;if(r<=i&&t===">")return l;if(n>=o&&t===">=")return a;if(n>=o&&t==="<")return l;if(n===r&&i===o&&n===i)return t==="=="||t==="<="||t===">="?a:l}if(H(e.t)){let a=ln([n,r],[i,o]);if(a)return _t(t,T(e,a),T(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return _t(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return _t("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&n>=0)return _t("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&n>=0)return _t("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:Ce(a)}return{k:"cmp",op:t,l:e,r:s,t:P}}function Ce(t){if(t.k==="num")return y(t.v?0:1);if(t.k==="cmp")return{...t,op:hs[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:P}}var U=1;var gs=8,Ht=16;var re=256,ge=512,It=6,K=24,j=96,V=384,Kt=511,At={a:1,b:2,c:4,d:8,e:16,h:32,l:64},Bt={b:6,d:24,h:96,sp:0,psw:385},rt={...At,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},gt=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function Ge(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return gt(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var Ze="m",pn=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),bs=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),ms={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},ks={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},Dt=(t)=>t.op[0]==="j"&&t.op!=="jmp",Je=(t)=>t.op[0]==="r"&&t.op.slice(1)in ms;var ze=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",ps=(t)=>t===void 0?0:t===Ze?96:At[t]??0,ds=(t)=>t===void 0||t===Ze?0:At[t]??0,fn=new WeakMap;function Et(t){let e=fn.get(t);if(!e)fn.set(t,e=Ur(t));return e}function Ur(t){let{op:e,a:s,b:n}=t,r=(i,o)=>({uses:i,defs:o});if(e==="nop")return r(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return r(0,0);if(e==="save")return r(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return r(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return r(ps(n)|(s===Ze?96:0),ds(s));if(e==="mvi")return r(s===Ze?96:0,ds(s));if(e==="lxi")return r(0,Bt[s]);if(e==="lda")return r(0,1);if(e==="sta")return r(1,0);if(e==="lhld")return r(0,96);if(e==="shld")return r(96,0);if(e==="ldax")return r(Bt[s],1);if(e==="stax")return r(1|Bt[s],0);if(e==="xchg")return r(120,120);if(e==="xthl")return r(96,96);if(pn.has(e)){let i=1|ps(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return r(i,(e==="cmp"?0:1)|384)}if(bs.has(e))return r(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return r(ps(s),ds(s)|128);if(e==="inx"||e==="dcx")return r(Bt[s],Bt[s]);if(e==="dad")return r(96|Bt[s],352);if(e==="rlc"||e==="rrc")return r(1,257);if(e==="ral"||e==="rar")return r(257,257);if(e==="cma")return r(1,1);if(e==="daa")return r(385,385);if(e==="stc")return r(0,256);if(e==="cmc")return r(256,256);if(e==="push")return r(s==="psw"&&t.asm===void 0?1:Bt[s],0);if(e==="pop")return r(0,Bt[s]);if(e==="sphl")return r(96,0);if(e==="pchl")return r(t.targets?96:511,0);if(e==="in")return r(0,1);if(e==="out")return r(1,0);if(e==="jmp")return r(t.uses??0,t.defs??0);if(e==="ret")return r(t.uses??0,0);if(e==="call")return r(t.uses??511,t.defs??511);if(Dt(t))return r(ms[e.slice(1)]??384,0);if(Je(t))return r((ms[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return r(0,0);return r(511,511)}var un={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function xs(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in un)return un[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(pn.has(t.op))return t.a==="m"?7:4;if(bs.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(Dt(t))return 10;if(Je(t))return 8;return 4}var Br=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function be(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(Br.has(t.op)||Dt(t))return 3;if(t.op==="mvi"||bs.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var qr=3,Ve=(t)=>t.reduce((e,s)=>e+xs(s)+qr*be(s),0);function _s(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=Et(t);return e&~s.defs|s.uses}var hn=new WeakMap;function dn(t){let e=hn.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,n=0;for(let r=t.length-1;r>=0;r--){let i=t[r],o=Et(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,n);else if(ze(i))n=s.get(i.to??"")??0;else if(Dt(i))n|=s.get(i.to)??0;n=_s(i,n)}e.exposed=n,hn.set(t,e)}return e}var te=(t)=>dn(t).defs,Qe=(t)=>dn(t).exposed;function mn(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(Ge(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(Ge(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var g=(t,e,s)=>({op:t,a:e,b:s}),b=(t,e)=>({op:"mov",a:t,b:e}),B=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),G=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),Q=(t,e)=>({op:t,imm:{n:e&255}}),ot=(t)=>({op:"label",to:t}),X=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var ke=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{ke.set(t,96+e),ke.set(t.toLowerCase(),96+e)});ke.set("Ё",101);ke.set("ё",101);var Wr={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Wr))ke.set(t,e);function gn(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return ke.get(t)}class yt extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var Kr=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],Yr={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63};function ie(t,e,s={}){let n=[],r=0,i=1,o=!0,a=!1,l=(u)=>{throw new yt(u,e,i)},c=(u,p=i)=>{n.push({...u,file:e,line:p,first:o,space:a}),o=!1,a=!1},f=(u)=>{let p=[];r++;while(t[r]!==u){if(r>=t.length||t[r]===`
`)l(`missing ${u}`);if(t[r]==="\\"){if(r++,t[r]===`
`)r++,i++;else if(t[r]==="x"){let m=/^[0-9a-fA-F]+/.exec(t.slice(r+1,r+3));if(!m)return l("bad \\x escape");p.push(parseInt(m[0],16)),r+=1+m[0].length}else if(/[0-7]/.test(t[r])){let m=/^[0-7]{1,3}/.exec(t.slice(r,r+3));p.push(parseInt(m[0],8)&255),r+=m[0].length}else{let m=Yr[t[r]];if(m===void 0)l(`unknown escape \\${t[r]}`);p.push(m),r++}continue}let h=String.fromCodePoint(t.codePointAt(r)),d=gn(h,!!s.upper);if(d===void 0)l(`character "${h}" is not in the RK86 character set`);p.push(d),r+=h.length}return r++,p};while(r<t.length){let u=t[r];if(u===`
`){r++,i++,o=!0,a=!1;continue}if(u===" "||u==="\t"||u==="\r"||u==="\f"||u==="\uFEFF"){r++,a=!0;continue}if(u==="\\"&&/^\\\r?\n/.test(t.slice(r,r+3))){r=t.indexOf(`
`,r)+1,i++,a=!0;continue}if(t.startsWith("//",r)){while(r<t.length&&t[r]!==`
`)r++;continue}if(t.startsWith("/*",r)){let d=t.indexOf("*/",r+2);if(d<0)l("comment is not closed");for(;r<d;r++)if(t[r]===`
`)i++;r=d+2,a=!0;continue}let p=/^[A-Za-z_]\w*/.exec(t.slice(r,r+128));if(p){let d=p[0];r+=d.length;let m=n.at(-1)?.s==="#"&&n.at(-1)?.first;if((d==="asm"||d==="__asm")&&!m){let k=/^\s*\{/.exec(t.slice(r));if(k){let S=i,x=r+k[0].length,w=x,C=1,M="";for(;x<t.length;x++){let _=t[x];if(M){if(_===`
`)M="";else if(_==="\\")x++;else if(_===M)M=""}else if(_===";"||t.startsWith("//",x)){while(x<t.length&&t[x]!==`
`)x++;x--}else if(_==="'"||_==='"')M=_;else if(_==="{")C++;else if(_==="}"&&--C===0)break}if(C)l("asm block is not closed");for(let _=r;_<x;_++)if(t[_]===`
`)i++;c({k:"asm",s:t.slice(w,x)},S+(k[0].match(/\n/g)?.length??0)),r=x+1;continue}}c({k:"id",s:d});continue}if(p=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)/.exec(t.slice(r,r+64)),p){let d=t[r+p[0].length];if(d&&/[\w.]/.test(d))l(d==="."?"floating point is not supported":`bad number ${p[0]}${d}`);let m=p[1],k=/^0[xXbB]/.test(m)?Number(m):m.length>1&&m[0]==="0"?parseInt(m,8):parseInt(m,10);if(k>4294967295)l(`${m} does not fit in 32 bits`);if(/ll/i.test(p[2]))l("long long is not supported");let S=/u/i.test(p[2]),x=m[0]!=="0"&&!S,w=/l/i.test(p[2])||k>65535||x&&k>32767;r+=p[0].length,c({k:"num",s:p[0],v:k,uns:S||k>(w?2147483647:32767),long:w});continue}if(u==='"'){let d=r,m=i,k=f('"');c({k:"str",s:t.slice(d,r),data:k},m);continue}if(u==="'"){let d=r,m=f("'");if(m.length!==1)l("a character constant must hold one character");c({k:"chr",s:t.slice(d,r),v:m[0]});continue}let h=Kr.find((d)=>t.startsWith(d,r))??u;if(!/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(h))l(`unexpected character "${u}"`);r+=h.length,c({k:"op",s:h})}return n}class ee extends Error{}var Xr=["a","e","c","l","d","b"],Gr=["hl","de","bc"];function bn(t,e){let s=0;for(let n of t.params)if(n.reg)s|=rt[n.reg];return t.params.map((n,r)=>{if(n.reg)return{r:n.reg};let i=(z(n.t)===1?Xr.slice(0,3):Gr).find((o)=>!(rt[o]&s));if(!i)return{slot:e?.def?.params[r]};return s|=rt[i],{r:i}})}function ts(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(z(t.ret)===1?"a":"hl")}var xe={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},Zr={__mul:{uses:j|K,defs:U|j|V,extra:500},__mul8:{uses:U|K,defs:U|K|j|V,extra:300},__udiv:{uses:j|K,defs:U|K|j|V,extra:750},__sdiv:{uses:j|K,defs:U|K|j|V,extra:850},__smod:{uses:j|K,defs:U|K|j|V,extra:850},__sdivmod:{uses:j|K,defs:U|K|j|V,extra:900},__div8:{uses:U|Ht,defs:U|gs|V,extra:400},__shl:{uses:j|U,defs:U|j|V,extra:80},__shr:{uses:j|U,defs:U|j|Ht|V,extra:200},__sar:{uses:j|U,defs:U|j|Ht|V,extra:220},__shl8:{uses:U|Ht,defs:U|Ht|V,extra:80},__shr8:{uses:U|Ht,defs:U|Ht|V,extra:100},__scmp:{uses:j|K,defs:U|V,extra:40},__copy:{uses:j|K|It,defs:U|It|K|j|V,extra:500},__mulw:{uses:j|K,defs:U|K|j|V,extra:900},__mulsw:{uses:j|K,defs:U|K|j|V,extra:1050}},Jr={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},Ct=(t)=>({op:"call",to:t,pure:t!=="__copy",...Zr[t]}),kn=~It,nt=(t)=>{let[e,s]=O(t);return e>=0&&s<=255},xn=(...t)=>t.every(nt)||t.every((e)=>O(e)[0]>=-128&&O(e)[1]<=127),vs=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,qt=(t)=>{while(t.k==="cast"&&!vs(t)&&t.t.k!=="void")t=t.e;return t},St=(t)=>{while(t.k==="cast"&&z(t.t)===2&&z(t.e.t)===2)t=t.e;return t},$t=(t)=>t.k==="sym"?t.s.narrow!==void 0||z(t.t)===1:z(t.t)===1,_n=0,bt=()=>"l_"+ ++_n,vn=()=>void(_n=0);class ys{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,n){this.prog=t;this.info=e;this.alloc=s;this.compiled=n;this.def=e.def,this.ft=e.sym.t;for(let r of s.values())this.allocMask|=rt[r];for(let r of this.def.locals)if(!r.escaped&&!s.has(r))this.slots.set(r.asm,Se(r))}fail(t){throw new yt(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let n of t){if(!n)continue;let r=Ve(n);if(r<s)e=n,s=r}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(te(t)&Qe(e)&kn)===0}keeps(t,e){return(te(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=cn(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=qt(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[B("a",t.v)];case"addr":return[B("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[b("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:re},g("sbb","a"),Q("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),b("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:U}]:[b("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),g("cma"),g("inr","a")];case"not":return[...this.g8(t.e),g("cma")];case"cast":if(vs(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return[...this.call(t),...this.result(t,1)];case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",j|K,80)];case"sign":return[...this.high(t.e),g("ral"),g("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=St(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let n=(r)=>Array.from({length:Math.abs(s.d)},()=>g(s.d>0?"inx":"dcx",r));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...n("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{...b("a","m"),vol:e},...n("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{...b("a","m"),vol:e}]}high(t){if(t=St(t),this.home(t)==="bc")return[b("a","b")];if(t.k==="sym"&&!$t(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),b("a","h")]}operand(t,e,s){let n=xe[t],r=qt(s),i=[];if(r.k==="num"){let l=r.v&255;if(t==="+"&&l===1&&e.length)i.push([...e,g("inr","a")]);if(t==="+"&&l===255&&e.length)i.push([...e,g("dcr","a")]);return i.push([...e,Q(n.imm,l)]),i}let o=this.home(r);if(o)return[[...e,g(n.reg,o==="bc"?"c":o)]];if(r.k==="reg"&&r.r!=="cy"&&r.r!=="zf"&&r.r!=="sp"){let l=r.r.at(-1);if(l!=="a"&&this.keeps(e,At[l]))return[[...e,g(n.reg,l)]]}if(r.k==="sym")i.push([...e,G("h",this.addrImm(r)),{...g(n.reg,"m"),mem:this.mem(r,1),vol:this.mem(r).vol}]);if(r.k==="deref"){let l=this.g16(r.p);i.push(this.keeps(l,U)&&this.after(e,l)&&[...e,...l,{...g(n.reg,"m"),vol:r.t.vol}])}let a=this.g8(r);if(this.after(a,e))i.push(this.keeps(e,Ht)&&[...a,b("e","a"),...e,g(n.reg,"e")]),i.push(this.keeps(e,gs)&&[...a,b("d","a"),...e,g(n.reg,"d")]),i.push([...a,g("push","psw"),...e,g("pop","d"),g(n.reg,"d")]);if(this.after(e,a))i.push([...e,g("push","psw"),...a,b("e","a"),g("pop","psw"),g(n.reg,"e")]);return i}alu(t,e,s){let n=this.operand(t,this.g8(e),s);if(xe[t].comm&&qt(s).k!=="num")n.push(...this.operand(t,this.g8(s),e));return this.best(n)}byteWise({op:t,l:e,r:s}){if(t in xe||t==="<<")return!0;if(t===">>")return nt(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||O(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return nt(e)&&nt(s)}byteBin(t){let{op:e,l:s,r:n}=t,r=()=>[...this.g16(t),b("a","l")];if(e in xe)return this.alu(e,s,n);if(e==="<<"||e===">>"){if(n.k!=="num"){if(e===">>"&&!nt(s))return r();return[...this.pairAE(s,n),Ct(e==="<<"?"__shl8":"__shr8")]}let i=n.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),B("a",0)]:[...o,...Array.from({length:i},()=>g("add","a"))];if(nt(s))return i>7?[...this.void(s),B("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||O(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return r()}if(e==="*"){let i=[];if(n.k==="num"){let o=n.v&255,a=[...this.g8(s)],l=o.toString(2).slice(1);if(l.includes("1"))a.push(b("e","a"));for(let c of l)if(a.push(g("add","a")),c==="1")a.push(g("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(r());return this.best(i)}if(nt(s)&&nt(n))return[...this.pairAE(s,n),Ct("__div8"),...e==="%"?[b("a","d")]:[]];return r()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>g(e?"rlc":"rrc")),Q("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),n=this.g8(e),r=qt(e),i=r.k==="num"?[B("e",r.v)]:this.home(r)?[b("e",this.home(r).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,Ht)&&this.after(n,s)&&[...n,b("e","a"),...s],this.after(s,n)&&[...s,g("push","psw"),...n,b("e","a"),g("pop","psw")]])}select(t,e){let s=bt(),n=bt();return[...this.cond(t.c,s,!1),...e(t.a),X("",n),ot(s),...e(t.b),ot(n)]}materialize(t){let e=bt(),s=this.cond(t,e,!0),n=s.at(-1);if(n&&Dt(n)&&n.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(n.op==="jc")return[...i,g("sbb","a"),Q("ani",1)];if(n.op==="jnc")return[...i,g("sbb","a"),g("inr","a")];return[...i,B("a",1),n,g("dcr","a"),ot(e)]}let r=bt();return[...s,g("xra","a"),X("",r),ot(e),B("a",1),ot(r)]}g16(t){t=St(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(O(t)[0]>=0)return[b("l","a"),B("h",0)];return[b("l","a"),g("ral"),g("sbb","a"),b("h","a")]}word(t){if($t(t)){let e=this.home(t);if(e&&O(t)[0]>=0)return[b("l",e),B("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&O(t)[0]>=0)s.push([...this.g16(t.p),{...b("l","m"),vol:t.t.vol},B("h",0)]);return this.best(s)}switch(t.k){case"num":return[G("h",t.v)];case"addr":return[G("h",this.addrImm(t))];case"sym":return this.home(t)?[b("h","b"),b("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol,s=[[...this.g16(t.p),{...b("a","m"),vol:e},g("inx","h"),{...b("h","m"),vol:e},b("l","a")]],n=St(t.p);if(n.k==="inc"&&n.post&&n.d===2&&this.home(n.l)==="bc")s.push([{op:"ldax",a:"b",vol:e},g("inx","b"),b("l","a"),{op:"ldax",a:"b",vol:e},g("inx","b"),b("h","a")]);let r=this.popWord(t);if(r)s.push([...r,g("xchg")]);return this.best(s)}case"reg":{if(t.r==="hl")return[{op:"nop",uses:j}];if(t.r==="sp")return[G("h",0),g("dad","sp")];return[b("h",t.r[0]),b("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),g("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return[...this.call(t),...this.result(t,2)];case"sign":return[...this.g8(t),b("l","a"),b("h","a")];case"bin":{let e=this.wordBin(t);if(nt(t)&&this.byteWise(t))e.push([...this.g8(t),b("l","a"),B("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[b("a","h"),g("cma"),b("h","a"),b("a","l"),g("cma"),b("l","a")]}inDE(t){if(t=St(t),t.k==="cast"&&z(t.t)===2){let n=t;while(n.k==="cast"&&z(n.t)===2)n=n.e;if(z(n.t)===1)t=n}if(t.k==="num")return[[G("d",t.v)]];if(t.k==="addr")return[[G("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:K}]];let e=this.home(t);if(e==="bc")return[[b("d","b"),b("e","c")]];if(e&&O(t)[0]>=0)return[[b("e",e),B("d",0)]];let s=[[...this.g16(t),g("xchg")]];if($t(t)&&O(t)[0]>=0)s.push([...this.g8(t),b("e","a"),B("d",0)]);else if($t(t))s.push([...this.g8(t),b("e","a"),g("ral"),g("sbb","a"),b("d","a")]);else if(nt(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),b("e","a"),B("d",0)]);if(t.k==="deref"&&!$t(t)){let n=t.t.vol;s.push([...this.g16(t.p),{...b("e","m"),vol:n},g("inx","h"),{...b("d","m"),vol:n}]);let r=this.popWord(t);if(r)s.push(r)}return s}popWord(t,e="e",s="d"){let n=St(t.p);if(n.k!=="inc"||!n.post||n.d!==2||n.l.k!=="sym"||this.home(n.l))return;let r=t.t.vol,i=this.mem(n.l);return[{op:"lhld",mem:i},{...b(e,"m"),vol:r},g("inx","h"),{...b(s,"m"),vol:r},g("inx","h"),{op:"shld",mem:i}]}two(t,e,s=!1){let n=[],r=(i,o)=>{let a=this.g16(i),l=this.g16(o);for(let c of this.inDE(o))n.push(this.keeps(a,K)&&this.after(c,a)&&[...c,...a]),n.push(this.keeps(c,j)&&this.after(a,c)&&[...a,...c]);n.push(this.after(a,l)&&[...a,g("push","h"),...l,g("xchg"),g("pop","h")]),n.push(this.after(l,a)&&[...l,g("push","h"),...a,g("pop","d")]),n.push(this.keeps(l,K)&&this.after(a,l)&&[...a,g("xchg"),...l,g("xchg")])};if(r(t,e),s)r(e,t);return this.best(n)}wordBin(t){let{op:e,l:s,r:n}=t,r=[],i=n.k==="num"?n.v&65535:-1,o=(a,l=a)=>[b("a","l"),g(a,"e"),b("l","a"),b("a","h"),g(l,"d"),b("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),l=(i^32768)-32768;if(Math.abs(l)<=4)r.push([...a,...Array.from({length:Math.abs(l)},()=>g(l>0?"inx":"dcx","h"))]);if((i&255)===0)r.push([...a,b("a","h"),Q("adi",i>>8),b("h","a")]);return r.push([...a,G("d",i),g("dad","d")]),r}if(this.home(St(n))==="bc")r.push([...this.g16(s),g("dad","b")]);if(this.home(St(s))==="bc")r.push([...this.g16(n),g("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&z(s.s.t)<=256&&nt(n)){let a=this.home(qt(n));r.push([...a?[b("l",a.at(-1))]:[...this.g8(n),b("l","a")],B("h",{...this.addrImm(s),part:"hi"})])}return r.push([...this.two(s,n,!0),g("dad","d")]),r}case"-":return[[...this.two(s,n),...o("sub","sbb")]];case"&":case"|":case"^":{let a=xe[e];if(i<0){if(nt(n)||nt(s)){let[c,f]=nt(n)?[s,n]:[n,s],u=[b("a","l"),g(a.reg,"e"),b("l","a")];if(e!=="&")r.push([...this.two(c,f),...u])}return r.push([...this.two(s,n,!0),...o(a.reg)]),r}let l=(c,f)=>{if(e==="&"?f===255:f===0)return[];if(e==="&"&&f===0)return[B(c,0)];if(e==="|"&&f===255)return[B(c,255)];return[b("a",c),Q(a.imm,f),b(c,"a")]};return[[...this.g16(s),...l("l",i&255),...l("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,n),Ct("__shl")]];if(i>15)return[[...this.void(s),G("h",0)]];if(i>=8)r.push([...this.g8({k:"bin",op:"<<",l:s,r:y(i-8),t:v}),b("h","a"),B("l",0)]);return r.push([...this.g16(s),...Array.from({length:i},()=>g("dad","h"))]),r}case">>":{let a=O(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,n),Ct(a?"__sar":"__shr")]];let l=this.g16(s);if(i>15&&!a)return[[...this.void(s),G("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),b("l","a"),B("h",0)]];if(i===7)r.push([...l,g("dad","h"),b("l","h"),g("sbb","a"),Q("ani",1),b("h","a")]);let c=[b("a","h"),g("ora","a"),g("rar"),b("h","a"),b("a","l"),g("rar"),b("l","a")];if(i<=3)r.push([...l,...Array.from({length:i},()=>c).flat()])}else{if(i===8)r.push([...this.high(s),b("l","a"),g("ral"),g("sbb","a"),b("h","a")]);if(i>=15)r.push([...this.high(s),g("ral"),g("sbb","a"),b("l","a"),b("h","a")]);let c=[b("a","h"),g("ral"),b("a","h"),g("rar"),b("h","a"),b("a","l"),g("rar"),b("l","a")];if(i<=2)r.push([...l,...Array.from({length:i},()=>c).flat()])}return r.push([...l,B("a",Math.min(i,15)),Ct(a?"__sar":"__shr")]),r}case"*":{if(i>0){let c=i.toString(2).slice(1),f=[...this.g16(s)];if(c.includes("1"))f.push(b("d","h"),b("e","l"));for(let u of c)if(f.push(g("dad","h")),u==="1")f.push(g("dad","d"));r.push(f)}let[a,l]=nt(s)?[s,n]:[n,s];if(nt(a)){let c=this.g8(a);for(let f of this.inDE(l)){if(this.keeps(c,K)&&this.after(f,c))r.push([...f,...c,Ct("__mul8")]);if(this.keeps(f,U)&&this.after(c,f))r.push([...c,...f,Ct("__mul8")])}if(this.after(c,this.g16(l)))r.push([...c,g("push","psw"),...this.g16(l),g("xchg"),g("pop","psw"),Ct("__mul8")])}return r.push([...this.two(s,n,!0),Ct("__mul")]),r}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(O(s)[0]<0||O(n)[0]<0),l=this.two(s,n);if(a)return[[...l,Ct(e==="/"?"__sdiv":"__smod")]];return[[...l,Ct("__udiv"),...e==="%"?[g("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),n=this.g8(e);return this.best([this.keeps(s,U)&&this.after(n,s)&&[...n,...s],this.keeps(n,j)&&this.after(s,n)&&[...s,...n],this.after(s,n)&&[...s,g("push","h"),...n,g("pop","h")]])}cond(t,e,s){let n=(r)=>[...r,X(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[X("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let r=bt();return[...this.cond(t.l,r,!s),...this.cond(t.r,e,s),ot(r)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(vs(t)||z(t.t)>=z(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:hs[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:re},X(s?"c":"nc",e)];if(t.r==="zf")return[X(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&$t(t.l))return n(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return n([...this.inc(t,0),b("a","b"),g("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return n([...this.high(t.l),Q("ani",t.r.v>>8&255)]);break}return n(this.test(t))}test(t){if(t=St(t),this.home(t)==="bc")return[b("a","b"),g("ora","c")];if(xn(t)||$t(t))return[...this.g8(t),g("ora","a")];return[...this.g16(t),b("a","h"),g("ora","l")]}compare(t,e,s,n){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,n);if(t==="=="||t==="!="){let a=X(t==="=="?"z":"nz",n);if(s.k==="num"&&s.v===0)return[...this.test(e),a];if(xn(e,s))return[...this.best([this.alu("cmp",e,s),qt(s).k!=="num"&&this.alu("cmp",s,e)]),a];let l=[];if(s.k==="num"){let c=this.g16(e),f=s.v&65535;if(f<256)l.push([...c,b("a","l"),Q("xri",f),g("ora","h")]);if(f===65535)l.push([...c,b("a","h"),g("ana","l"),g("inr","a")]);if(65536-f<=3)l.push([...c,...Array.from({length:65536-f},()=>g("inx","h")),b("a","h"),g("ora","l")]);l.push([...c,G("d",-f),g("dad","d"),b("a","h"),g("ora","l")])}else l.push([...this.two(e,s,!0),b("a","l"),g("xra","e"),b("l","a"),b("a","h"),g("xra","d"),g("ora","l")]);return[...this.best(l),a]}if(s.k==="num"&&(t===">"||t==="<=")){let a=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===a)return t===">"?this.void(e):[...this.void(e),X("",n)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let r=e.t.k==="int"&&e.t.signed&&(O(e)[0]<0||O(s)[0]<0);if(nt(e)&&nt(s)){let a=[];if(t==="<"||t===">=")a.push([...this.alu("cmp",e,s),X(t==="<"?"c":"nc",n)]);else a.push([...this.alu("cmp",s,e),X(t===">"?"c":"nc",n)]);return this.best(a)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,n);let i=this.byteCompare(t,e,s,n),o=this.wideCompare(t,e,s,n,r);return i?this.best([i,o]):o}byteCompare(t,e,s,n){let r=(h)=>{if(nt(h))return{b:h,k:0};let d=St(h);if(d.k!=="bin"||d.op!=="+"&&d.op!=="-"||d.r.k!=="num"||!nt(d.l))return;let m=((d.r.v&65535^32768)-32768)*(d.op==="-"?-1:1);if(Math.abs(m)>255||m<0&&!(h.t.k==="int"&&h.t.signed))return;return{b:d.l,k:m}},i=r(e),o=r(s);if(!i||!o||i.k===0&&o.k===0)return;let a=i.k-o.k;if(Math.abs(a)>255)return;let l=bt(),c=X("c",a>0===(t==="<")?l:n),f=[...this.g8(i.b)];if(a!==0)f.push(Q(a>0?"adi":"sui",Math.abs(a)),c);let u=(h)=>{if(!h)return!1;let d=0;for(let m of h){if(m===c)return d===0;if(m.op==="push")d++;if(m.op==="pop")d--}return!0},p=this.operand("cmp",f,o.b).filter(u);if(!p.length)return;return[...this.best(p),X(t==="<"?"c":"nc",n),ot(l)]}wideCompare(t,e,s,n,r){if(s.k==="num"){if(r&&s.v===0)return[...$t(qt(e))&&O(qt(e))[0]<0&&O(e)[0]>=-128&&O(e)[1]<=127?this.g8(e):this.high(e),g("ora","a"),X(t==="<"?"m":"p",n)];let u=this.g16(e),p=r?[b("a","h"),Q("xri",128),b("h","a")]:[],h=(s.v^(r?32768:0))&65535;if(h===0)return t==="<"?this.void(e):[...this.void(e),X("",n)];let d=[[...u,...p,G("d",-h),g("dad","d"),X(t==="<"?"nc":"c",n)]],m=X(t==="<"?"c":"nc",n);if(d.push([...u,...p,b("a","l"),Q("sui",h),b("a","h"),Q("sbi",h>>8),m]),(h&255)===0)d.push([...this.high(e),...r?[Q("xri",128)]:[],Q("cpi",h>>8),m]);return this.best(d)}let i=this.two(e,s),o=X(t==="<"?"c":"nc",n),a=(u,p,h=this.two(u,p))=>[...h,b("a","l"),g("sub","e"),b("a","h"),g("sbb","d"),o];if(!r)return a(e,s,i);let l=-Math.min(O(e)[0],O(s)[0]),c=l<=3&&Math.max(O(e)[1],O(s)[1])+l<=65535,f=(u)=>N("+",T(u,v),y(l,v),v);return this.best([[...i,Ct("__scmp"),o],c&&a(f(e),f(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!st(t))return[];let e=bt();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),ot(e)]}}if(!st(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return $t(t)?this.g8(t):this.g16(t);return Ot(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:U|K|j|V,extra:s}}longOp({op:t,l:e,r:s}){let{name:n,r,extra:i}=Jr[t];if(!s)return[...this.g16(e),this.longCall(n,j,i)];if(r==="count")return[...this.shiftArgs(e,s),this.longCall(n,j|U,i)];return[...this.two(e,s),this.longCall(n,j|K,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let n=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[b("b","h"),b("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),Ct(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...n(e),g("xchg"),...n(s)]}divmod(t){let e=(s,n)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let r=this.home(s);if($t(s))return[...n?[]:[b("a","l")],r?b(r,"a"):{op:"sta",mem:this.mem(s)}];if(r)return n?[b("c","a"),B("b",0)]:[b("b","h"),b("c","l")];return[...n?[b("l","a"),B("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&nt(t.l)&&nt(t.r))return[...this.pairAE(t.l,t.r),Ct("__div8"),...e(t.q,!0),b("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),Ct(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...$t(t.m)?[b("a","e"),...e(t.m,!0)]:[g("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r:n}=t,r=$t(s),i=()=>e===0?[]:r?e===1?[]:this.extend(s):e===1?[b("a","l")]:[];if(s.k==="reg")return[...this.toReg(n,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=qt(n);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[B(o,a.v)];return[...this.g8(n),b(o,"a"),...i()]}if(o==="bc"){let p=St(n);if(e===0&&p.k==="num")return[G("b",p.v)];if(e===0&&p.k==="addr")return[G("b",this.addrImm(p))];if(e===0&&$t(St(n.k==="cast"?n.e:n))&&nt(n))return[...this.g8(n),b("c","a"),B("b",0)];if(e===0&&p.k==="deref"&&!$t(p))return this.popWord(p,"c","b")??[...this.g16(p.p),{...b("c","m"),vol:p.t.vol},g("inx","h"),{...b("b","m"),vol:p.t.vol}];return[...this.g16(n),b("b","h"),b("c","l"),...i()]}if(s.k==="sym"){let p=this.mem(s);return r?[...this.g8(n),{op:"sta",mem:p},...i()]:[...this.g16(n),{op:"shld",mem:p},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let l=s.t.vol,c=St(s.p),f=(p)=>({...b("m",p),vol:l});if(r){let p=this.g8(n),h=[],d=this.g16(c);if(this.home(c)==="bc")h.push([...p,{op:"stax",a:"b",vol:l}]);if(c.k==="inc"&&c.post&&Math.abs(c.d)===1){let m=c.d>0?"inx":"dcx";if(this.home(c.l)==="bc")h.push([...p,{op:"stax",a:"b",vol:l},g(m,"b")]);else if(c.l.k==="sym")h.push([...p,{op:"lhld",mem:this.mem(c.l)},f("a"),g(m,"h"),{op:"shld",mem:this.mem(c.l)}])}if(e===0&&a.k==="num")h.push([...d,{...B("m",a.v),vol:l}]);if(e===0&&this.home(a)&&!h.length)h.push([...d,f(this.home(a).at(-1))]);return h.push(this.keeps(p,j)&&this.after(d,p)&&[...d,...p,f("a")]),h.push(this.keeps(d,U)&&this.after(p,d)&&[...p,...d,f("a")]),h.push(this.keeps(d,Ht)&&this.after(p,d)&&[...p,b("e","a"),...d,f("e"),...e?[b("a","e")]:[]]),h.push(this.keeps(p,K)&&this.after(d,p)&&[...d,g("xchg"),...p,{op:"stax",a:"d",vol:l}]),h.push(this.after(p,d)&&[...p,g("push","psw"),...d,g("pop","psw"),f("a")]),h.push(this.after(d,p)&&[...d,g("push","h"),...p,g("pop","h"),f("a")]),[...this.best(h),...i()]}let u=St(n);if(e===0&&u.k==="num")return[...this.g16(c),{...B("m",u.v),vol:l},g("inx","h"),{...B("m",u.v>>8),vol:l}];if(e===0&&u.k==="addr"){let p=this.addrImm(u);return[...this.g16(c),{...B("m",{...p,part:"lo"}),vol:l},g("inx","h"),{...B("m",{...p,part:"hi"}),vol:l}]}if(e===0&&this.home(u)==="bc")return[...this.g16(c),f("c"),g("inx","h"),f("b")];return[...this.two(c,n),f("e"),g("inx","h"),f("d"),...e?[g("xchg")]:[],...i()]}inc(t,e){let{l:s,d:n,post:r}=t,i=$t(s),o=Math.abs(n),a=(d,m,k={})=>Array.from({length:o},()=>({...g(d?n>0?"inr":"dcr":n>0?"inx":"dcx",m),...k})),l=(d)=>e===0?d:i?e===1?d:[...d,...this.extend(s)]:e===1?[...d,b("a","l")]:d,c=this.home(s),f=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let d=(S,x={})=>({...b("a",S),...x});if(c){if(o>2){if(e&&r)return l([b("e",c),b("a","e"),Q("adi",n),b(c,"a"),b("a","e")]);return l([b("a",c),Q("adi",n),b(c,"a")])}if(!e)return a(!0,c);return l(r?[d(c),...a(!0,c)]:[...a(!0,c),d(c)])}let m,k={vol:f};if(s.k==="sym"){let S=this.mem(s,1);if(k={vol:f,mem:S},o>2){if(e&&r)return l([{op:"lda",mem:S},b("e","a"),Q("adi",n),{op:"sta",mem:S},b("a","e")]);return l([{op:"lda",mem:S},Q("adi",n),{op:"sta",mem:S}])}m=[G("h",this.addrImm(s))]}else if(s.k==="deref")m=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[...m,...a(!0,"m",k)];return l(r?[...m,d("m",k),...a(!0,"m",k)]:[...m,...a(!0,"m",k),d("m",k)])}if(c){let d=[b("h","b"),b("l","c")],m=o<=4?a(!1,"b"):[b("a","c"),Q("adi",n),b("c","a"),b("a","b"),Q("aci",n>>8),b("b","a")];if(!e)return m;return l(r?[...d,...m]:[...m,...d])}if(s.k!=="sym")return this.fail("internal error: increment target");let u=this.mem(s),p=o<=4?a(!1,"h"):[G("d",n),g("dad","d")],h=[{op:"lhld",mem:u},...p,{op:"shld",mem:u}];if(!e||!r)return l(h);if(o<=2)return l([...h,...Array.from({length:o},()=>g(n>0?"dcx":"inx","h"))]);return l([...h,G("d",-n),g("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let n=e.t.vol,r=xe[s],i=this.g16(e.p),o=qt(t.r),a={...b("a","m"),vol:n},l={...b("m","a"),vol:n},c=[],f=o.k==="num"?Q(r.imm,o.v):this.home(o)?g(r.reg,this.home(o).at(-1)):void 0;if(f){if(this.home(St(e.p))==="bc")c.push([{op:"ldax",a:"b",vol:n},f,{op:"stax",a:"b",vol:n}]);c.push([...i,a,f,l])}let u=this.g8(o);if(r.comm)c.push(this.keeps(i,U)&&this.after(u,i)&&[...u,...i,{...g(r.reg,"m"),vol:n},l]);return c.push(this.keeps(i,Ht)&&this.after(u,i)&&[...u,b("e","a"),...i,a,g(r.reg,"e"),l]),c.push(this.after(u,i)&&[...u,g("push","psw"),...i,g("pop","d"),a,g(r.reg,"d"),l]),this.best(c)}copy(t){let{l:e,r:s,n}=t,r=()=>{let a=(n>>8)+(n&255?1:0),l=[...this.two(e,s),G("b",a<<8|n&255),{...Ct("__copy"),extra:39*n}];if(!this.allocMask)return l;let c=++this.saveIds;return[{op:"save",id:c,list:["bc"]},...l,{op:"restore",id:c,list:["bc"],ret:0}]},i=()=>{if(n>8)return;let a=this.two(e,s);for(let l=0;l<n;l++)a.push(g("ldax","d"),b("m","a"),...l<n-1?[g("inx","h"),g("inx","d")]:[]);return a},o=()=>{if(n>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(c,f,u)=>({...this.addrImm(c,f),size:u}),l=[];for(let c=0;c+1<n;c+=2)l.push({op:"lhld",mem:a(s,c,2)},{op:"shld",mem:a(e,c,2)});if(n%2)l.push({op:"lda",mem:a(s,n-1,1)},{op:"sta",mem:a(e,n-1,1)});return l};return this.best([r(),i(),o()])}toReg(t,e){let s=rt[e];if(e.length===1){let r=qt(t);if(e==="a")return this.g8(t);if(r.k==="num")return[B(e,r.v)];if(r.k==="reg"&&r.r===e)return[{op:"nop",uses:s}];if(this.home(r))return[b(e,this.home(r).at(-1))];return[...this.g8(t),b(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let n=St(t);if(n.k==="num")return[G("b",n.v)];if(n.k==="addr")return[G("b",this.addrImm(n))];if(this.home(n)==="bc"||n.k==="reg"&&n.r==="bc")return[{op:"nop",uses:It}];if(nt(t))return this.best([[...this.g8(t),b("c","a"),B("b",0)],[...this.g16(t),b("b","h"),b("c","l")]]);return[...this.g16(t),b("b","h"),b("c","l")]}result(t,e){let s=ts(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(z(t.ft.ret)===1){let r=s==="a"?[]:s==="cy"?[g("sbb","a"),Q("ani",1)]:[b("a",s.at(-1))];return e===1?r:[...r,...this.extend(t)]}if(e===1)return[b("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[g("xchg")]:[b("h",s[0]),b("l",s[1])]}call(t){let{f:e,ft:s}=t,n=bn(s,e),r=e&&this.compiled.get(e),i=e?this.prog.byName.get(e)?.scc===this.info.scc:this.info.recursive,o=this.info.recursive&&i,a=s.params.length,l=t.args.slice(a).reverse().flatMap((L)=>[...this.g16(L),g("push","h")]),c=t.args.length-a,f=t.args.slice(0,a).map((L,A)=>{let W=n[A],Y=z(s.params[A].t)===1,it=Y?[...this.g8(L),g("push","psw")]:[...this.g16(L),g("push","h")];if("slot"in W){if(!W.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let E={sym:W.slot.asm,n:0,size:Y?1:2},I={op:Y?"sta":"shld",mem:E};return{code:[...Y?this.g8(L):this.g16(L),I],push:it,pop:[g("pop",Y?"psw":"h"),I],target:ge,bc:!1}}let{r:zt}=W,Ft=Y?zt==="a"?[g("pop","psw")]:(()=>{let E="bc".includes(zt)?"b":"de".includes(zt)?"d":"h";return zt===E?[g("pop",E)]:[g("pop",E),b(zt,E)]})():[g("pop",{hl:"h",de:"d",bc:"b"}[zt])];return{code:this.toReg(L,zt),push:it,pop:Ft,target:rt[zt],bc:(rt[zt]&It)!==0}});if(t.p){let L={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},A=this.g16(t.p);f.push({code:[...A,L],push:[...A,g("push","h")],pop:[g("pop","h"),L],target:ge,bc:!1})}let u=(L)=>{let A=o?L.filter((Y)=>Y.target===ge&&!t.p):[];if(A.length)A.push(...L.filter((Y)=>!A.includes(Y)));let W=L.filter((Y)=>!A.includes(Y));for(;;){let Y=[],it=W.slice();while(it.length){let Ft=it.findIndex((E)=>[...it,...A].every((I)=>{if(I===E)return!0;let wt=A.includes(I)?I.pop:I.code;return(te(E.code)&I.target)===0&&(te(wt)&Qe(E.code))===0}));if(Ft<0)break;Y.unshift(...it.splice(Ft,1))}if(!it.length){let Ft=[...A.filter((E)=>E.target===ge),...A.filter((E)=>E.target!==ge)];return[...[...Ft].reverse().flatMap((E)=>E.push),...Ft.flatMap((E)=>E.pop),...Y.flatMap((E)=>E.code)]}let zt=it.reduce((Ft,E)=>Ve(E.code)>Ve(Ft.code)?E:Ft);A.push(zt),W=W.filter((Ft)=>Ft!==zt)}},p=this.pins,h=[];n.forEach((L)=>{if("r"in L)p|=rt[L.r];else if(L.slot)h.push(L.slot.asm)});let d=e?.at,m=s.clobbers!==void 0?s.clobbers|V:r&&!o?r.defs:Kt,k=ts(s);if(k)m|=rt[k];if(c)m|=K|(k?0:j);let S={op:"call",to:t.p?"__jump":d!==void 0?gt(d):e.asm,uses:p,defs:m,reenters:o,argSlots:h,extra:60,stackArgs:c>0},x=()=>{if(c>4&&(!k||k==="hl"||k==="a"))return[g("xchg"),G("h",c*2),g("dad","sp"),g("sphl"),g("xchg")];if(!k||k==="hl"||k==="a")return Array.from({length:c},()=>g("pop","d"));return Array.from({length:c*2},()=>g("inx","sp"))},w=o?[...this.slots.keys()]:[],C=u(f);if(c&&te(l)&Qe(C)&kn)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let M=[...l,...C],_=k?rt[k]&~It:0,F=this.allocMask&&((te(M)|m)&this.allocMask)!==0;if(!F&&!w.length)return[...M,S,...x()];let R=++this.saveIds,D=(L,A,W)=>[...L,{op:"save",id:R,list:W},...A,S,...x(),{op:"restore",id:R,list:W,ret:_}],kt=t.args.some((L)=>this.changesBC(L))||t.p&&this.changesBC(t.p);if(!F)return D([],M,w);if(w.push("bc"),!kt)return D([],M,w);if(c)throw new ee;if(w.length>1)throw new ee;if(!f.filter((L)=>L.bc).length)return D(M,[],w);if(f.length===1&&!t.p){let L=z(s.params[0].t)===1,A=n[0].r;if(L)return D(this.g8(t.args[0]),[b(A,"a")],w);return D(this.g16(t.args[0]),[b("b","h"),b("c","l")],w)}throw new ee}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||Ot(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return Ot(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?rt[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((n,r)=>{if(n.k!=="expr"&&n.k!=="asm"){s=0,e.push(...this.stmt(n));return}let i=n.k==="expr"&&n.e.k==="assign"&&n.e.l.k==="reg"?rt[n.e.l.r]:0,o=n.k==="asm"||!i&&n.e.k==="call",a=i?s&~i:0;if(!o&&n.k==="expr"&&(i||this.regsRead(n.e)))for(let f=r+1;f<t.length;f++){let u=t[f];if(u.k!=="expr"||u.e.k!=="assign")break;let p=this.regsRead(u.e.r);if(!p)break;a|=p&~i}this.pins=o?s:0;let l=n.k==="expr"?this.void(n.e):this.stmt(n);this.pins=0;let c=te(l)&a&~V;if(c){let f=[[U,"psw"],[j,"h"],[K,"d"],[It,"b"]],u=f.filter(([p])=>c&p).map(([,p])=>p);if(f.some(([p])=>c&p&&i&p))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...u.map((p)=>g("push",p)),...l,...[...u].reverse().map((p)=>g("pop",p))]))}else e.push(...this.mark(l));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=bt());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=bt(),s=this.mark(this.cond(t.c,e,!1)),n=this.stmt(t.a);if(!t.b)return[...s,...n,ot(e)];let r=bt();return[...s,...n,...this.mark([X("",r)]),ot(e),...this.stmt(t.b),ot(r)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=bt(),s=bt(),n=bt();this.breaks.push(n),this.continues.push(s);let r=this.inLoop(()=>[ot(e),...this.stmt(t.body),ot(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...r,ot(n)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=ts(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[X("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([X("",this.breaks.at(-1))]);case"continue":return this.mark([X("",this.continues.at(-1))]);case"goto":return this.mark([X("",this.caseLabel(t.name))]);case"label":return[ot(this.caseLabel(t.name))];case"case":return[ot(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=ts(this.ft);return t?rt[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),g("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,n){let r=bt(),i=bt(),o=e?bt():i,a=bt();this.breaks.push(a),this.continues.push(o);let l=!t||t.k==="num"&&t.v!==0,c=this.inLoop(()=>[ot(r),...this.stmt(s),...e?[ot(o),...this.mark(this.void(e))]:[],ot(i),...this.mark(l?[X("",r)]:this.cond(t,r,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...n||l?[]:this.mark([X("",i)]),...c,ot(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=St(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let r=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":r<i,"<=":r<=i,">":r>i,">=":r>=i,"==":r===i,"!=":r!==i}[t.c.op]}switch(t){let e=bt();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let n=t.def?this.caseLabel(t.def):e,[r,i]=O(t.e),o=t.cases.filter((u)=>u.v>=r&&u.v<=i).map((u)=>({v:u.v,to:this.caseLabel(u.label)})),a=[],l=o.map((u)=>u.v),c=Math.min(...l),f=Math.max(...l);if(o.length>=7&&f-c<128&&o.length*2>=f-c+1){let u=bt(),p=Array.from({length:f-c+1},(h,d)=>o.find((m)=>m.v===c+d)?.to??n);if(this.tables.push({label:u,targets:p}),nt(t.e)){if(a.push(...this.g8(t.e)),c)a.push(Q("sui",c));if(!(r>=c&&i<=f))a.push(Q("cpi",f-c+1),X("nc",n));a.push(b("l","a"),B("h",0))}else a.push(...this.g16(t.e),G("d",-c),g("dad","d"),b("a","h"),g("ora","a"),X("nz",n),b("a","l"),Q("cpi",f-c+1),X("nc",n));a.push(g("dad","h"),G("d",{sym:u,n:0}),g("dad","d"),b("e","m"),g("inx","h"),b("d","m"),g("xchg"),{op:"pchl",targets:p})}else if(nt(t.e)||r>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let u of o)a.push(Q("cpi",u.v),X("z",u.to));a.push(X("",n))}else{a.push(...this.g16(t.e));let u=0;for(let p of o){let h=(u-p.v&65535^32768)-32768;if(Math.abs(h)<=4)for(let d=0;d<Math.abs(h);d++)a.push(g(h>0?"inx":"dcx","h"));else a.push(G("d",h),g("dad","d"));u=p.v,a.push(b("a","h"),g("ora","l"),X("z",p.to))}a.push(X("",n))}return[...this.mark(a),...s,ot(e)]}asm(t){let e=++this.asmBlocks,s=new Map,n=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let r=[];for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)r.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(h)=>s.get(h.toLowerCase())??h),i=i.replace(/\u0001(\d+)\u0002/g,(h,d)=>{let m=t.args[+d];return m.k==="num"?gt(m.v):Ge(this.addrImm(m))});let[,a,l]=/^(\S+)\s*(.*)$/.exec(i),c=a.toLowerCase(),f=l.split(",").map((h)=>h.trim()),u=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(c),p={op:u?c:"raw",asm:i};if(u){if(f[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(c))p.a=f[0].toLowerCase();if(c==="mvi"||c==="lxi")p.a=f[0].toLowerCase();if(c==="mov")p.b=f[1]?.toLowerCase();if(c==="jmp"||/^j/.test(c))p.to=f[0];if(c==="call"){p.to=f[0],p.uses=Kt;let h=[...this.compiled.values()].find((d)=>d.info.sym.asm.toLowerCase()===f[0].toLowerCase());p.defs=h?h.defs|V:Kt}if(c==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(c))p.uses=Kt}r.push(p)}if(this.allocMask&&r.some((i)=>Et(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...r,{op:"restore",id:i,list:["bc"],ret:Kt&~It}]}return r}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],n=bn(this.ft,e.sym),r=n.reduce((f,u)=>f|("r"in u?rt[u.r]:0),0),i=(f)=>f==="a"?0:f.length===1?1:["hl","de","bc"].indexOf(f)+2,o=t.params.map((f,u)=>({s:f,p:n[u]})).filter((f)=>"r"in f.p).sort((f,u)=>i(f.p.r)-i(u.p.r));for(let{s:f,p:u}of o){let p=this.alloc.get(f),h={sym:f.asm,n:0,size:z(f.t)};if(p){if(p===u.r)continue;if(rt[p]&r)throw new ee;if(p==="bc")s.push(b("b",u.r[0]),b("c",u.r[1]));else s.push(b(p,u.r))}else if(u.r.length===1)s.push(...u.r==="a"?[]:[b("a",u.r)],{op:"sta",mem:h});else if(u.r==="hl")s.push({op:"shld",mem:h});else if(u.r==="de")s.push(g("xchg"),{op:"shld",mem:h});else s.push(b("h","b"),b("l","c"),{op:"shld",mem:h})}t.params.forEach((f,u)=>{let p=this.alloc.get(f);if(!p||"r"in n[u])return;if(rt[p]&r)throw new ee;let h={sym:f.asm,n:0,size:z(f.t)};if(p==="bc")s.push({op:"lhld",mem:h},b("b","h"),b("c","l"));else s.push({op:"lda",mem:h},b(p,"a"))});let{va:a}=t;if(a)if(s.push(G("h",2),g("dad","sp")),this.alloc.has(a))s.push(b("b","h"),b("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let l=e.frame;if(l)if(this.exit=bt(),s.push(G("h",-l.size),g("dad","sp"),g("sphl")),this.alloc.has(l.fp))s.push(b("b","h"),b("c","l"));else s.push({op:"shld",mem:{sym:l.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let c=this.retUses();if(l){let f=this.ft.wide,u=!f&&(c&j)!==0,p={sym:"__lret",n:0,size:2};if(f)s.push(ot(this.exit),{op:"shld",mem:p},G("h",l.size),g("dad","sp"),g("sphl"),{op:"lhld",mem:p});else s.push(ot(this.exit),...u?[g("xchg")]:[],G("h",l.size),g("dad","sp"),g("sphl"),...u?[g("xchg")]:[])}return s.push({op:"ret",uses:c}),s}}var ae=(t)=>H(t.t)||Ot(t).some(ae),yn=(t)=>t.k==="sym"||t.k==="deref",ws=(t)=>t.k==="num",Sn={k:"cast",t:mt,e:y(0)},Yt=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):Sn,jt=(t,e)=>Yt([...t,e]),ut=(t,e)=>({k:"assign",t:t.t,l:t,r:T(e,t.t)}),_e=(t)=>O(t)[0]>=0&&O(t)[1]<=65535,wn=(t)=>O(t)[0]>=-32768&&O(t)[1]<=32767;function Es(t,e,s=v){let n=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:n}:{k:"deref",p:N("+",T(t.p,v),y(e),v),t:n}}var at=(t)=>Es(t,0),ct=(t,e)=>Es(t,2,e),oe=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:v}:T(t.p,v);function Zt(t,e){if(t.k==="cast"&&z(t.t)===2&&z(t.e.t)===2)return Zt(t.e,e);if(e.k==="cast"&&z(e.t)===2&&z(e.e.t)===2)return Zt(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return Zt(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&Zt(t.l,e.l)&&Zt(t.r,e.r)}function Tn(t){if(!H(t.ret)&&!t.params.some((e)=>H(e.t)))return t;return{...t,params:t.params.flatMap((e)=>H(e.t)?[{t:v},{t:v}]:[e]),...H(t.ret)?{ret:v,wide:!0}:{}}}var En=new WeakMap,Vr={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class Ln{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let n=(r)=>void(r.k==="addr"&&this.taken.add(r.s));ft(t.body,n)}temp(t){let e=H(t)?"long":String(z(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;if(this.used.set(e,n+1),!s[n])this.own.add(s[n]=this.newTemp(t));return{k:"sym",s:s[n],off:0,t}}constant(t,e){let s=En.get(this.unit);if(!s)En.set(this.unit,s=new Map);let n=t>>>0,r=s.get(n);if(!r)r={name:"",asm:this.unit.asmName(`long_${n.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:n>>>i&65535}))},s.set(n,r),this.unit.globals.push(r),this.own.add(r);return this.own.add(r),{k:"sym",s:r,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!st(r)||r.k==="cast"&&z(r.t)===2&&z(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(v);return{pre:[ut(n,e)],at:{...t,p:{...n}}}}mayAlias(t,e){for(let n of[t,e])if(n.k==="sym"&&this.own.has(n.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let r=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...r.pre],at:r.at}}if(t.k==="cast"&&H(t.e.t))return this.place(t.e,e,s);if(yn(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let n=this.temp(t.t);return{pre:this.into(n,t),at:n}}lop(t,e,s){return{k:"lop",op:t,l:oe(e),r:s,t:mt}}copy(t,e){return Zt(t,e)?[]:[ut(at(t),at(e)),ut(ct(t),ct(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),n=t.k==="assign"?t.r:t.k==="inc"?N("+",s,y(t.d,t.t),t.t):N(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,n)],at:s}}into(t,e){switch(e.k){case"num":return[ut(at(t),y(e.v&65535,v)),ut(ct(t),y(e.v>>>16,v))];case"sym":case"deref":{if(Zt(e,t))return[];let{pre:s,at:n}=this.stable(e);return[...s,...this.copy(t,n)]}case"cast":{if(H(e.e.t))return this.into(t,e.e);let s=T(this.value(e.e),v);if(O(e.e)[0]>=0)return[ut(at(t),s),ut(ct(t),y(0,v))];let n=t.t.vol?this.temp(v):at(t);return[ut(n,s),...t.t.vol?[ut(at(t),n)]:[],ut(ct(t),{k:"sign",e:{...n,t:P},t:v})]}case"assign":case"rmw":{let{pre:s,at:n}=this.store(e);return[...s,...this.copy(t,n)]}case"inc":{if(!e.post){let{pre:r,at:i}=this.store(e);return[...r,...this.copy(t,i)]}let{pre:s,at:n}=this.stable(e.l);return[...s,...this.copy(t,n),...this.store({...e,l:n,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:Yt(this.into(t,e.a)),b:Yt(this.into(t,e.b)),t:mt}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:at(t),hi:ct(t),t:mt}];let s=this.temp(t.t);return[{k:"lcall",e,lo:at(s),hi:ct(s),t:mt},...this.copy(t,s)]}operand(t,e,s){t=T(this.value(t),s);let n=!st(t);if(Gt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||z(i.s.t)>2)))n=!1}),n)return{pre:[],v:t};let r=this.temp(s);return{pre:[ut(r,t)],v:{...r}}}shift(t,e){let{op:s,l:n,r}=e,i=vt(e.t),o=s===">>"&&!i?"u>>":s;if(r.k!=="num"){let f=this.operand(r,t,Z);return[...f.pre,...this.into(t,n),this.lop(o,t,f.v)]}let a=r.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(n),...this.into(t,y(0,e.t))];a=31}if(a<16)return[...this.into(t,n),...a?[this.lop(o,t,y(a,Z))]:[]];let{pre:l,at:c}=this.place(n,!0);if(s==="<<")return[...l,ut(ct(t),N("<<",at(c),y(a-16),v)),ut(at(t),y(0,v))];if(!i)return[...l,ut(at(t),N(">>",ct(c),y(a-16),v)),ut(ct(t),y(0,v))];return[...l,ut(at(t),N(">>",ct(c,P),y(a-16),P)),ut(ct(t),{k:"sign",e:ct(c,P),t:v})]}arith(t,e){let{op:s,t:n}=e,{l:r,r:i}=e,o=vt(n);if(s==="*"&&(_e(r)&&_e(i)||wn(r)&&wn(i))){let u=_e(r)&&_e(i),p=u?v:P;return this.fetch(t,{k:"mulw",l:this.value(T(r,p)),r:this.value(T(i,p)),signed:!u,t:v})}let a=(u)=>yn(u)||_e(u);if("+*&|^".includes(s)&&i.k!=="num"&&a(r)&&!a(i)&&!st(r)&&!Zt(r,t))[r,i]=[i,r];if("&|^".includes(s)&&ws(i)){let u=i.v,p=(h,d)=>{if(d===(s==="&"?65535:0))return[];return[ut(h,s==="&"&&d===0?y(0,v):N(s,h,y(d,v),v))]};return[...this.into(t,r),...p(at(t),u&65535),...p(ct(t),u>>>16)]}if("+-".includes(s)&&ws(i)){let u=(s==="+"?i.v:-i.v)|0;if(Math.abs(u)<=65535){let p=this.into(t,r);if(Math.abs(u)===1)return[...p,this.lop(u>0?"++":"--",t)];return u?[...p,this.lop(u>0?"+w":"-w",t,y(Math.abs(u),v))]:p}}else if("+-&|^".includes(s)&&_e(i)){let u=this.operand(T(i,v),t,v),p=[...u.pre,...this.into(t,r)];if(s==="+"||s==="-")return[...p,this.lop(s+"w",t,u.v)];return[...p,ut(at(t),N(s,at(t),u.v,v)),...s==="&"?[ut(ct(t),y(0,v))]:[]]}if(s==="*"&&ws(i)){let u=i.v>>>0;if(u===0)return[...this.effects(r),...this.into(t,i)];let p=u.toString(2).slice(1),h=p.split("1").length-1;if(p.length+h<=5){let d=this.temp(t.t),m=[...this.into(t,r),...this.copy(d,t)];for(let k of p)if(m.push(this.lop("+",t,oe(t))),k==="1")m.push(this.lop("+",t,oe(d)));return m}}let l=this.place(i,!st(r)),c="/%".includes(s)&&!o?"u"+s:s;if(Zt(r,t)||!this.mayAlias(l.at,t))return[...l.pre,...this.into(t,r),this.lop(c,t,oe(l.at))];let f=this.temp(t.t);return[...l.pre,...this.into(f,r),this.lop(c,f,oe(l.at)),...this.copy(t,f)]}compare(t,e,s){let n=vt(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let f=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(f===0)return jt(this.effects(e),y(t==="=="?1:0));let{pre:u,at:p}=this.place(f===4294967295?e:e.l,!0),h=[f&65535?N("&",at(p),y(f&65535,v),v):void 0,f>>>16?N("&",ct(p),y(f>>>16,v),v):void 0],[d,m]=h.filter((k)=>k!==void 0);return jt(u,_t(t,m?{k:"bin",op:"|",l:d,r:m,t:v}:d,y(0,v)))}let{pre:l,at:c}=this.place(e,!0);return jt(l,{k:t==="=="?"land":"lor",l:_t(t,at(c),y(a,v)),r:_t(t,ct(c),y(o,v)),t:P})}if(a===0&&(t==="<"||t===">=")){let l=n?P:v,{pre:c,at:f}=this.place(e,!0);return jt(c,_t(t,ct(f,l),y(o,l)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let r=this.place(e,!st(s)),i=this.place(s,!0);return jt([...r.pre,...i.pre],{k:"cmp",op:t,l:T({k:"lcmp",l:oe(r.at),r:oe(i.at),signed:n,t:Ke},P),r:y(0),t:P})}call(t){let e=[],s=t.args.flatMap((r,i)=>{if(!H(r.t))return[this.value(r)];let o=t.args.some((l,c)=>c!==i&&st(l))||!!(t.p&&st(t.p)),a=this.place(r,!o,!0);return e.push(...a.pre),[at(a.at),ct(a.at)]}),n=Tn(t.ft);return jt(e,{...t,ft:n,p:t.p&&this.value(t.p),args:s,t:n.ret})}cond(t){if(!ae(t))return t;if(H(t.t))return this.compare("!=",t,y(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return T(at(t),e);if(t.k==="deref")return T({...t,p:this.value(t.p),t:t.t.vol?{...v,vol:!0}:v},e);if(t.k==="cast")return H(t.e.t)?this.low(t.e,e):T(this.value(t.e),e);if(t.k==="call"){let r=this.call(t);return T(r,e)}if(t.k==="comma")return jt(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let r=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(r>=16){let a=vt(t.t)?P:v;return jt(i,T(N(">>",ct(o,a),y(r-16),a),e))}if(r===8)return jt(i,T(Es(o,1),e))}let{pre:s,at:n}=this.place(t,!0);return jt(s,T(at(n),e))}value(t){if(!ae(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return Yt([...this.effects(t.e),Sn]);return H(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return H(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return Ce(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:Yt(this.effects(t.a)),b:Yt(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return jt(this.effects(t.l),t.t.k==="void"?Yt(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!H(t.ct))break;let{pre:s,at:n}=this.stable(t.l);return jt(s,ut(n,e(T(N(t.op,T(n,t.ct),t.r,t.ct),t.l.t))))}}return Le(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),n=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(n<0)throw Error("internal error: long divmod");let r=s[n];return s[n]={...r,op:r.op+"r"},[...s,...this.into(t.m,{k:"sym",s:Vr,off:0,t:t.m.t})]}effects(t){if(!ae(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!H(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:Yt(this.effects(t.a)),b:Yt(this.effects(t.b)),t:mt}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return st(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.cond(r)),n=(r)=>(this.used.clear(),ae(r)?Yt(this.effects(r)):r);switch(t.k){case"expr":return ae(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&n(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!ae(t.e))return t;if(!H(t.e.t))return{...t,e:this.value(t.e)};let{pre:r,at:i}=this.place(t.e,!0);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:at(i),r:ct(i),t:v}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!H(t.e.t)){let l=this.value(t.e);return{...t,e:l,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),n=e.map((l)=>({k:"expr",e:l})),r=[...new Set(t.cases.map((l)=>l.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((l)=>({...l,v:l.v&65535}));if(r.length===1){n.push({k:"if",c:_t("!=",ct(s),y(r[0],v)),a:o});let l=at(s);n.push({...t,e:l,cases:a,body:this.stmt(t.body)})}else{for(let l of r){let c=t.cases.filter((f)=>f.v>>>16===l).map((f)=>({k:"if",c:_t("==",at(s),y(f.v&65535,v)),a:{k:"goto",name:f.label}}));n.push({k:"if",c:_t("==",ct(s),y(l,v)),a:{k:"block",list:[...c,o]}})}n.push({...t,e:y(0),cases:[],body:this.stmt(t.body)})}if(!t.def)n.push({k:"label",name:i});return{k:"block",list:n}}}function Cn(t,e,s){let n=t.sym.t,r=Tn(n),i=r!==n||t.locals.some((h)=>H(h.t)),o=!1;if(ft(t.body,(h)=>void(i||=H(h.t)||h.k==="rmw"&&H(h.ct)),(h)=>void(o||=h.k==="asm")),!i)return;t.body=new Ln(t,e,s).stmt(t.body),t.sym.t=r;let a=new Set;ft(t.body,(h)=>{if(h.k==="addr"||h.k==="sym"&&(h.off!==0&&h.off!==2||H(h.t)))a.add(h.s)});let l=new Map,c=[],f=(h,d)=>({...h,asm:e.asmName(`${h.asm}_${d}`),t:h.t.vol?{...v,vol:!0}:v}),u=[];for(let h of t.locals){let d=H(h.t)&&!a.has(h)&&!o;if(!H(h.t)){u.push(h);continue}if(d||h.param){let m=[f(h,"lo"),f(h,"hi")];if(u.push(...m),d)l.set(h,m);if(h.param)t.params=t.params.flatMap((k)=>k===h?m:[k]);if(!d)h.param=!1,m.forEach((k,S)=>c.push({k:"expr",e:ut({k:"sym",s:h,off:S*2,t:v},{k:"sym",s:k,off:0,t:v})}))}if(!d)h.escaped=!0,u.push(h)}t.locals=u;let p=(h)=>{let d=h.k==="sym"?l.get(h.s):void 0;return d?{...h,s:d[h.off/2],off:0}:h};if(t.body=Ut(t.body,p),c.length)t.body={k:"block",list:[...c,t.body]}}var Mt=(t)=>t.k==="struct",se=(t)=>Mt(t)&&z(t)<=2,ve=(t)=>{let e=z(t)===1?Z:v;return t.vol?{...e,vol:!0}:e},Ae=(t)=>Mt(t.t)||t.k==="call"&&Mt(t.ft.ret)||Ot(t).some(Ae),An={k:"cast",t:mt,e:y(0)},ce=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):An,zn=(t,e)=>ce([...t,e]),Qr=(t,e)=>{let s=!1;return Gt(t,(n)=>void((n.k==="sym"||n.k==="addr")&&n.s===e&&(s=!0))),s};function $n(t){if(!Mt(t.ret)&&!t.params.some((n)=>Mt(n.t)))return t;let e=Mt(t.ret)&&!se(t.ret),s=t.params.map((n)=>!Mt(n.t)?n:{...n,t:se(n.t)?ve(n.t):Tt(n.t)});if(!Mt(t.ret))return{...t,params:s};if(!e)return{...t,params:s,ret:ve(t.ret),returns:void 0};return{...t,params:[{t:Tt(t.ret)},...s],ret:mt,returns:void 0}}var Fn=new WeakSet,Ss=new WeakMap;function ti(t){let e=Ss.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;Ss.set(t,!1);let n=On(t.def);return Ss.set(t,n),n}function On(t,e){let s=!0,n=(i)=>i.k==="sym"&&!!i.s.local,r=(i)=>i.k==="cast"?r(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&Fn.has(i.s);return ft(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!n(i.l))s=!1;break;case"copy":case"lop":if(!r(i.l))s=!1;break;case"lcall":if(!n(i.lo)||!n(i.hi))s=!1;break;case"divmod":if(!n(i.q)||!n(i.m))s=!1;break;case"call":if(!i.f||!ti(i.f))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}class In{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;ft(t.body,(n)=>void(n.k==="addr"&&this.taken.add(n.s)))}temp(t){let e=t.k==="struct"?t.tag:z(t),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;return this.used.set(e,n+1),s[n]??=this.newTemp(t),{k:"sym",s:s[n],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!st(r)||r.k==="cast"&&z(r.t)===2&&z(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(v);return{pre:[{k:"assign",t:v,l:n,r:T(e,v)}],at:{...t,p:{...n}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:Tt(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:mt,l:s,r:e,n:z(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;return s.k==="sym"&&s.s===this.ret}return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!Qr(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(se(e.t))return[{k:"assign",t:ve(e.t),l:{...t,t:ve(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:n}=this.assign(e);return[...s,...this.copy(t,this.address(n))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:ce(this.store(t,e.a)),b:ce(this.store(t,e.b)),t:mt}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:n,at:r}=this.stable(s);return{pre:[...n,...this.store(r,t.r)],at:r}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:n}=this.assign(t);return{pre:s,p:this.address(n)}}case"sel":{let s=this.addressOf(t.a),n=this.addressOf(t.b);if(!s.pre.length&&!n.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:n.p,t:Tt(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=ve(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let n=this.bits(t.r);return{pre:[...this.effects(t.l),...n.pre],e:n.e}}case"assign":{let{pre:n,at:r}=this.assign(t);return{pre:n,e:{...r,t:e}}}}let s=this.temp(t.t);return{pre:this.store(s,t),e:{...s,t:e}}}call(t,e){let s=[],n=t.args.map((i)=>{if(!Mt(i.t))return this.value(i);if(se(i.t)){let a=this.bits(i);return s.push(...a.pre),a.e}let o=this.addressOf(i);return s.push(...o.pre),o.p});if(Mt(t.ft.ret)&&!se(t.ft.ret))n.unshift(e??this.address(this.temp(t.t)));let r=$n(t.ft);return zn(s,{...t,ft:r,p:t.p&&this.value(t.p),args:n,t:r.ret})}value(t){if(!Ae(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return zn(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return ce([...this.effects(t.e),An])}return Le(t,(e)=>this.value(e))}effects(t){if(!Ae(t))return[t];if(!Mt(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:ce(this.effects(t.a)),b:ce(this.effects(t.b)),t:mt}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.value(n));switch(t.k){case"expr":return Ae(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),ce(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!Mt(t.e.t))return{...t,e:this.value(t.e)};if(se(t.e.t)){let{pre:r,e:i}=this.bits(t.e);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let n={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(n,t.e).map((r)=>({k:"expr",e:r})),{k:"return"}]}}default:return t}}}function Mn(t,e,s){let n=t.sym.t,r=$n(n),i=r!==n;if(ft(t.body,(f)=>void(i||=Ae(f))),!i)return;let o;if(Mt(n.ret)&&!se(n.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:Tt(n.ret),local:!0,param:!0,scope:[0,1/0]},Fn.add(o),t.locals.push(o);let a=new In(t,o,s);t.body=a.stmt(t.body),t.sym.t=r;let l=[],c=o?[o]:[];for(let f of t.params){if(!Mt(f.t)){c.push(f);continue}if(se(f.t)){let d=ve(f.t),m={name:f.name,asm:e.asmName(`${f.asm}_w`),kind:"var",t:d,local:!0,param:!0,scope:f.scope};c.push(m),t.locals.push(m),f.param=!1,l.push({k:"expr",e:{k:"assign",t:d,l:{k:"sym",s:f,off:0,t:d},r:{k:"sym",s:m,off:0,t:d}}});continue}let u={name:f.name,asm:e.asmName(`${f.asm}_p`),kind:"var",t:Tt(f.t),local:!0,param:!0,scope:f.scope};c.push(u),t.locals.push(u),f.param=!1;let p={k:"sym",s:u,off:0,t:u.t};if(!(!f.t.vol&&!a.written.has(f)&&On(t,(d)=>!(d.k==="assign"||d.k==="inc"||d.k==="rmw"?d.l.k==="sym"&&d.l.s===f:!1))&&ei(t.body,f))){l.push({k:"expr",e:{k:"copy",t:mt,l:{k:"addr",s:f,off:0,t:u.t},r:p,n:z(f.t)}});continue}t.locals=t.locals.filter((d)=>d!==f),t.body=Ut(t.body,(d)=>{if(d.k!=="sym"&&d.k!=="addr"||d.s!==f)return d;let m=N("+",T({...p},v),y(d.off),v);return d.k==="addr"?T(m,d.t):{k:"deref",p:m,t:d.t}})}if(t.params=c,l.length)t.body={k:"block",list:[...l,t.body]}}function ei(t,e){let s=!0,n=(r,i)=>{if(r.k==="addr"&&r.s===e&&!i)s=!1;if(r.k==="copy"){n(r.l,!1),n(r.r,!0);return}if(r.k==="call"){if(r.p)n(r.p,!1);for(let o of r.args)n(o,!0);return}for(let o of Ot(r))n(o,!1)};return ft(t,()=>{},(r)=>{let i=(o)=>o&&n(o,!1);switch(r.k){case"expr":i(r.e);break;case"if":case"while":case"do":i(r.c);break;case"for":i(r.c),i(r.step);break;case"return":i(r.e);break;case"switch":i(r.e);break;case"asm":r.args.forEach(i);break}}),s}class ue extends Error{}var si={k:"int",size:1,signed:!1},ni=(t)=>t.k==="call"?t.f:void 0;function Ts(t,e){if(!t)return!1;let s=!1,n=(r)=>{if((r.k==="sym"||r.k==="addr")&&r.s===e)s=!0};if("t"in t)Gt(t,n);else ft(t,n);return s}var Nn=(t)=>t?.k==="block"&&t.list.length===1?Nn(t.list[0]):t;function ri(t){let e=Nn(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var es=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Hn(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=es(t.step.l);if(!e||z(e.t)>2||es(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function ii(t){if(t.k!=="for")return t;let e=ri(t.init),s=Hn(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let n=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||Ts(t.body,n))return t;let r=s.limit-e.v;if(z(n.t)===1&&r>256)return t;let i=n.t;if(r<=256&&z(i)===2)n.narrow=255;let o={k:"sym",s:n,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:y(r<=256?r&255:r,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function oi(t){let e=new Map,s=new Map,n=new Set;ft(t.body,()=>{},(r)=>{if(r.k!=="for")return;let i=Hn(r);if(i&&i.limit<=254&&r.c?.k==="cmp"&&r.c.op==="<")e.set(r.step,i.limit);if(r.step?.k==="inc"&&r.step.d===-1&&r.c?.k==="cmp"&&r.c.r.k==="num"){let o=es(r.step.l);if(o&&es(r.c.l)===o&&(r.c.op===">="&&r.c.r.v>=1||r.c.op==="!="&&r.c.r.v===0))e.set(r.step,0)}}),ft(t.body,(r)=>{if(r.k==="addr")n.add(r.s);if(r.k==="lcall"){for(let a of[r.lo,r.hi])if(a.k==="sym")n.add(a.s)}if(r.k!=="assign"&&r.k!=="inc"&&r.k!=="rmw")return;if(r.l.k!=="sym")return;let i=r.l.s,o;if(r.k==="assign"&&r.r.k==="num"&&r.r.v>=0&&r.r.v<=254)o=r.r.v;else if(r.k==="inc")o=e.get(r);if(o===void 0)n.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[r,i]of s)if(r.local&&!r.param&&r.narrow===void 0&&!n.has(r)&&r.t.k==="int"&&r.t.size===2&&!r.t.vol)r.narrow=i}function ye(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:ye(t.l,!0),r:ye(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:ye(t.e,!0)}}return t}function le(t){switch(t.k){case"expr":return{...t,e:ye(t.e,!0)};case"if":return{...t,a:le(t.a),b:t.b&&le(t.b)};case"while":case"do":case"switch":return{...t,body:le(t.body)};case"for":return ii({...t,init:t.init&&le(t.init),step:t.step&&ye(t.step,!0),body:le(t.body)});case"block":return{...t,list:t.list.map(le)};default:return t}}var Rn=(t)=>Te(t,(e)=>e),jn=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||Ot(t).some(jn);function ai(t,e){if(!Ts(t,e.longFormat.s))return t;let s=(n)=>{switch(n.k){case"if":if(n.c.k==="land"&&n.c.l.k==="num")return s({...n,c:n.c.l.v?n.c.r:n.c.l});return n.c.k==="num"?s(n.c.v?n.a:n.b??{k:"block",list:[]}):{...n,a:s(n.a),b:n.b&&s(n.b)};case"while":case"do":case"for":case"switch":return{...n,body:s(n.body)};case"block":return{...n,list:n.list.map(s)};default:return n}};return s(Ut(t,(n)=>n.k==="sym"&&n.s===e.longFormat.s?y(e.longFormat.used?1:0,n.t):n))}function fe(t,e,s){let n={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(n),n}function Pn(t,e){if(t.k==="comma")return t={...t,l:ye(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,n=t.l,r;if(n.k==="deref"&&(st(n.p)||t.k==="rmw"&&st(t.r)||jn(n.p)&&z(n.t)===2)){let a={k:"sym",s:e(v),off:0,t:v};r={k:"assign",t:v,l:a,r:T(n.p,v)},n={...n,p:{...a}}}let i=(o)=>r?{k:"comma",l:r,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(n.k==="sym"||o&&z(n.t)===1))return i({...t,l:n});let a=T(N("+",T(Rn(n),v),y(t.d),v),n.t),l={k:"assign",t:n.t,l:n,r:a};return i(t.post?T(N("+",T(l,v),y(-t.d),v),t.t):l)}if(n.k==="deref"&&z(n.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:n});return i({k:"assign",t:n.t,l:n,r:T(N(t.op,T(Rn(n),t.ct),t.r,t.ct),n.t)})}function Dn(t,e,s=!1){let n=(c)=>{while(c.k==="cast"&&c.t.k==="int"&&!c.t.bool&&O(c.e)[0]>=O(c)[0]&&O(c.e)[1]<=O(c)[1])c=c.e;return c},r=new Set;if(s)ft(t.def.body,(c)=>void(c.k==="addr"&&r.add(c.s)));let i=(c)=>c.k==="sym"&&c.off===0&&!!c.s.local&&!c.s.escaped&&!r.has(c.s)&&!c.s.t.vol&&c.s.t.k==="int"&&!c.s.t.bool,o=(c,f)=>c.k==="num"&&f.k==="num"?c.v===f.v:c.k==="sym"&&f.k==="sym"&&c.s===f.s,a=(c,f,u)=>{if(c.k!=="expr"||f.k!=="expr"&&(f.k!=="return"||!u)||!f.e)return;let p=s&&c.e.k==="rmw"&&c.e.op==="/";if(c.e.k!=="assign"&&!p)return;let h=c.e.l,d=p?{k:"bin",op:"/",l:h,r:c.e.r,t:c.e.ct}:c.e.r;while(!s&&d.k==="cast"&&d.t.k==="int"&&!d.t.bool)d=d.e;if(!i(h)||h.k!=="sym"||h.s.narrow!==void 0||d.k!=="bin"||d.op!=="/")return;if(s&&!(H(d.t)&&H(h.t)&&vt(h.t)===vt(d.t)))return;let{l:m,r:k}=d,S=d.t.k==="int"&&d.t.signed&&d.t.size===(s?4:2)&&(O(m)[0]<0||O(k)[0]<0);if(!S&&(O(m)[0]<0&&!(m.t.k==="int"&&!m.t.signed)))return;if(!S&&O(k)[0]<0||!i(n(m))||k.k!=="num"&&!i(n(k)))return;let x=n(m),w=n(k);if(u&&(o(h,x)||o(h,w)))return;let C=!s&&!S&&O(k)[1]<=255,M,_=Te(f.e,(D)=>{if(D.k!=="bin"||D.op!=="%"||!o(n(D.l),x)||!o(n(D.r),w))return D;if(s!==H(D.t))return D;if(S?!(D.t.k==="int"&&D.t.signed&&D.t.size===(s?4:2)):O(D.l)[0]<0||O(D.r)[0]<0)return D;return M??=fe(t,e,s?S?Qt:Xt:S?P:C?si:v),T({k:"sym",s:M,off:0,t:M.t},D.t)});if(!M)return;let F=(D)=>{let kt=!1;return Gt(_,(ht)=>{if((ht.k==="assign"||ht.k==="inc"||ht.k==="rmw")&&ht.l.k==="sym"&&ht.l.s===D)kt=!0;if(ht.k==="lcall"&&[ht.lo,ht.hi].some((L)=>L.k==="sym"&&L.s===D))kt=!0}),kt};if(Ts(_,h.s)||x.k==="sym"&&F(x.s)||w.k==="sym"&&F(w.s)){t.def.locals=t.def.locals.filter((D)=>D!==M);return}let R={k:"sym",s:M,off:0,t:M.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:m,r:k,q:h,m:R,signed:S,t:v}},{...f,e:_}]}},l=(c)=>{switch(c.k){case"if":return{...c,a:l(c.a),b:c.b&&l(c.b)};case"while":case"do":case"for":case"switch":return{...c,body:l(c.body)};case"block":{let f=[];for(let u of c.list){let p=f.at(-1),h=p&&(a(u,p,!1)??a(p,u,!0));if(h)f[f.length-1]=h;else f.push(l(u))}return{...c,list:f}}default:return c}};t.def.body=l(t.def.body)}function Un(t,e="main"){let s=t.names.get(e);if(s?.kind!=="func"||!s.def)throw new ue(`${e}() is not defined`);let n=new Map;for(let k of t.globals)n.set(k.asm.toLowerCase(),k);let r=new Map,i=new Set,o=new Set,a=[s],l=(k)=>{if(k.kind==="func"){o.add(k),a.push(k);return}if(i.has(k))return;i.add(k);for(let S of k.init??[])if(S.sym)l(S.sym)};while(a.length){let k=a.pop();if(r.has(k)||k.at!==void 0)continue;if(!k.def)throw new ue(`${k.name}() is declared but not defined`);let S=k.def,x={sym:k,def:S,calls:new Set,indirect:!1,scc:0,recursive:!1};r.set(k,x),S.body=le(ai(S.body,t)),Mn(S,t,(w)=>fe(x,t,w)),Dn(x,t,!0),Cn(S,t,(w)=>fe(x,t,w)),oi(S),S.body=Ut(S.body,(w)=>Pn(w,(C)=>fe(x,t,C))),ft(S.body,(w)=>{let C=ni(w);if(C)x.calls.add(C),a.push(C);else if(w.k==="call")x.indirect=!0;if(w.k==="addr"||w.k==="sym"){if(!w.s.local)l(w.s);if(w.k==="addr")w.s.escaped=!0}},(w)=>{if(w.k!=="asm")return;for(let C of w.text.match(/\b_\w+/g)??[]){let M=n.get(C.toLowerCase());if(!M)continue;if(M.kind==="func")x.calls.add(M),a.push(M);else l(M)}for(let C of w.args)if(C.k==="addr"&&C.s.kind==="func")o.delete(C.s),x.calls.add(C.s),a.push(C.s)})}for(let k of r.values()){Dn(k,t);for(let S of[...k.calls])if(!r.has(S))k.calls.delete(S);if(k.indirect){for(let S of o)if(r.has(S))k.calls.add(S)}}for(let k of o)k.addressTaken=!0;let c=[],f=new Map,u=new Map,p=[],h=0,d=0,m=(k)=>{f.set(k,h),u.set(k,h++),p.push(k);for(let x of k.calls){let w=r.get(x);if(!f.has(w))m(w),u.set(k,Math.min(u.get(k),u.get(w)));else if(p.includes(w))u.set(k,Math.min(u.get(k),f.get(w)))}if(u.get(k)!==f.get(k))return;d++;let S=p.splice(p.indexOf(k));for(let x of S)x.scc=d,x.recursive=S.length>1||x.calls.has(x.sym),c.push(x)};for(let k of r.values())if(!f.has(k))m(k);for(let k of c){if(!k.recursive)continue;ci(k,t),li(k,t)}return{funcs:c,byName:r,unit:t}}function ci(t,e){let s=(n)=>(n.k==="assign"||n.k==="inc"||n.k==="rmw")&&n.l.k==="sym"&&!!n.l.s.local||n.k==="lcall"||Ot(n).some(s);t.def.body=Ut(t.def.body,(n)=>{if(n.k!=="call"||!n.args.some(s))return n;let r=[],i=n.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let l={k:"sym",s:fe(t,e,o.t),off:0,t:o.t};return r.push({k:"assign",t:o.t,l,r:o}),{...l}});return r.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...n,args:i})})}function li(t,e){let{def:s}=t,n=s.locals.filter((c)=>c.escaped||c.t.k==="arr"||c.t.k==="struct");if(!n.length)return;let r={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:v,local:!0,scope:[0,1/0]};s.locals.push(r);let i=0,o=[],a=new Map;for(let c of n)a.set(c,i),i+=z(c.t);let l={k:"sym",s:r,off:0,t:v};s.body=Ut(s.body,(c)=>{if(c.k!=="sym"&&c.k!=="addr"||!a.has(c.s))return c;let f=N("+",{...l},y(a.get(c.s)+c.off),c.k==="addr"?c.t:v);return c.k==="addr"?f:{k:"deref",p:f,t:c.t}}),s.body=Ut(s.body,(c)=>{if(c.k!=="lcall"||c.lo.k!=="deref")return Pn(c,(h)=>fe(t,e,h));let[f,u]=[0,1].map(()=>({k:"sym",s:fe(t,e,v),off:0,t:v})),p=(h,d)=>({k:"assign",t:h.t,l:h,r:{...d}});return{k:"comma",l:{...c,lo:f,hi:u},r:{k:"comma",l:p(c.lo,f),r:p(c.hi,u),t:c.t},t:c.t}});for(let c of n){if(c.onStack={fp:r,off:a.get(c)},c.narrow=void 0,!c.param)continue;c.escaped=!1,o.push({k:"expr",e:{k:"assign",t:c.t,l:{k:"deref",p:N("+",{...l},y(a.get(c)),v),t:c.t},r:{k:"sym",s:c,off:0,t:c.t}}})}s.locals=s.locals.filter((c)=>!a.has(c)||c.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:r,size:i}}var fi=(t)=>t.a==="m"||t.b==="m";function Ls(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,l)=>a.op==="label"&&s.set(a.to,l));let n=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},r=[],i=!1;for(let a=0;a<t.length;a++){let l=t[a];if(l.op==="label")i=!1;else if(i&&l.asm===void 0){e=!0;continue}if(l.asm!==void 0){i=!1,r.push(l);continue}if((l.op==="jmp"||Dt(l))&&s.has(l.to)){let c=n(s.get(l.to)),f=t[c];if(c===n(a+1)||f===l){if(f!==l){e=!0;continue}}else if(f&&f.asm===void 0){if(f.op==="jmp"&&f.to!==l.to)l={...l,to:f.to,uses:f.uses,defs:f.defs},e=!0;else if(f.op==="ret")l=l.op==="jmp"?{...f}:{op:"r"+l.op.slice(1),uses:f.uses},e=!0}let u=t[a+1];if(Dt(l)&&u?.op==="jmp"&&u.asm===void 0&&!u.defs&&n(a+2)===n(s.get(l.to)??-1)&&s.has(l.to))l={...l,op:"j"+ks[l.op.slice(1)],to:u.to},a++,e=!0;else if(Dt(l)&&u?.op==="ret"&&u.asm===void 0&&n(a+2)===n(s.get(l.to)??-1)&&s.has(l.to))l={op:"r"+ks[l.op.slice(1)],uses:u.uses},a++,e=!0}if(r.push(l),ze(l))i=!0}let o=new Set;for(let a of r){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((l)=>o.add(l))}t=r.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class Ie{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let r of e.slots.keys())this.bit.set(r,1n<<BigInt(s++));let n=!0;while(n){n=!1;let r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(r=this.out(o,r),this.after[i]=r,r=this.before(o,r),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==r.regs||a.slots!==r.slots)this.labels.set(o.to,r),n=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let n of t.targets??[]){let r=this.target(n);s={regs:s.regs|r.regs,slots:s.slots|r.slots}}return s}if(Dt(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let n of t.list)if(n==="bc")s|=It;else e|=this.bit.get(n)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:n}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~Et(t).defs|(t.ret??0),slots:n&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:n|a.slots&o.slots}}s=_s(t,s);let r=t.mem,i=r?.sym!==void 0?this.bit.get(r.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))n|=i;else if(r.n===0&&r.size>=this.ctx.slots.get(r.sym))n&=~i}for(let o of t.argSlots??[])n|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=Kt;return{regs:s,slots:n}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var Cs=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function Bn(t,e){let s=new Ie(t,e),n=[],r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,r);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let l=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",c=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,f=Et(o);if(l?c&&(f.defs&a.regs)===0&&o.op!=="call":Cs.has(o.op)&&(f.defs&a.regs)===0){r=a;continue}if(o.op==="mov"&&o.a===o.b){r=a;continue}}n.push(o),r=s.before(o,a)}return n.reverse()}var ui=0,tt=()=>"v"+ ++ui,he=["a","b","c","d","e","h","l"],Nt={b:["b","c"],d:["d","e"],h:["h","l"]},$e=()=>({r:Object.fromEntries(he.map((t)=>[t,tt()])),mem:new Map,stack:[],cy0:!1}),qn=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function Wn(t,e){let s=new Map,n=(a,l)=>{if(a===l)return a;let c=`${a} ${l}`,f=s.get(c);if(f===void 0)s.set(c,f=tt());return f},r={};for(let a of he)r[a]=n(t.r[a],e.r[a]);let i=new Map;for(let[a,l]of t.mem){let c=e.mem.get(a);if(c!==void 0)i.set(a,n(l,c))}let o=[];if(t.stack.length===e.stack.length)t.stack.forEach((a,l)=>o.push([n(a[0],e.stack[l][0]),n(a[1],e.stack[l][1])]));return{r,mem:i,stack:o,z:t.z!==void 0&&e.z!==void 0?n(t.z,e.z):void 0,cy0:t.cy0&&e.cy0}}var Oe=(t)=>"#"+(t&255);function Kn(t){return t.sym===void 0?[Oe(t.n>>8),Oe(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function hi(t){if(t.sym===void 0)return Oe(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function Fe(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,n]=e.slice(1).split("|");return{sym:s,n:+n}}}var we=(t,e=0)=>`${t.sym??""}|${t.n+e}`;function pi(t,e){let s=new Ie(t,e),n=new Map;t.forEach((f,u)=>f.op==="label"&&n.set(f.to,u));let r=new Set;t.forEach((f,u)=>{if(f.op==="label")return;if(f.to!==void 0&&n.has(f.to)&&n.get(f.to)<=u)r.add(f.to);if(f.asm!==void 0&&f.to!==void 0)r.add(f.to);f.targets?.forEach((p)=>r.add(p))});let i=new Map,o=new Map,a=$e(),l=[],c=(f)=>e.slots.has(f.slice(0,f.indexOf("|")));for(let f=0;f<t.length;f++){let u=t[f];if(u.op==="label"){let _=i.get(u.to);if(u.asm!==void 0||r.has(u.to))a=$e();else if(_)a=a?Wn(a,_):_;else if(!a)a=$e();l.push(u);continue}if(!a)a=$e();let p=a,h=p.r,d=s.after[f].regs,m=(_)=>(d&_)===0,k=(_,F=!1)=>{p.z=_,p.cy0=F},S=()=>{for(let _ of[...p.mem.keys()])if(!c(_))p.mem.delete(_)},x=(_,F)=>{if(!_)return S();if(_.sym===void 0)S();F.forEach((R,D)=>_.vol?p.mem.delete(we(_,D)):p.mem.set(we(_,D),R))},w=(_,F=0)=>{if(!_||_.vol)return tt();let R=we(_,F),D=p.mem.get(R);if(D===void 0)p.mem.set(R,D=tt());return D},C=()=>u.mem??(()=>{let _=Fe(h.h,h.l);return _&&_.sym!==void 0?{sym:_.sym,n:_.n,size:1,vol:u.vol}:void 0})(),M=(_,F)=>he.find((R)=>R!==F&&h[R]===_);if(u.asm!==void 0||u.op==="raw"){let _=Et(u);for(let F of he)if(_.defs&At[F])h[F]=tt();if(k(void 0),S(),p.stack=[],u.to!==void 0&&n.has(u.to))i.set(u.to,$e());if(l.push(u),ze(u))a=null;continue}switch(u.op){case"mov":{if(u.a==="m"){x(C(),[h[u.b]]);break}let _=u.b==="m"?w(C()):h[u.b];if(h[u.a]===_&&!u.vol)continue;if(u.b==="m"&&!u.vol){let F=M(_);if(F){h[u.a]=_,l.push(b(u.a,F));continue}}h[u.a]=_;break}case"mvi":{let _=hi(u.imm);if(u.a==="m"){x(C(),[_]);let R=M(_);if(R&&!u.vol){l.push({...b("m",R),mem:u.mem});continue}break}if(h[u.a]===_)continue;let F=M(_);if(h[u.a]=_,F){l.push(b(u.a,F));continue}break}case"lxi":{if(u.a==="sp")break;let[_,F]=Kn(u.imm),[R,D]=Nt[u.a],kt=Fe(h[R],h[D]),ht=[h[R],h[D]];if(h[R]=_,h[D]=F,ht[0]===_&&ht[1]===F)continue;if(kt&&kt.sym===u.imm.sym){let L=u.imm.n-kt.n<<16>>16;if(L!==0&&Math.abs(L)<=2){for(let A=0;A<Math.abs(L);A++)l.push(g(L>0?"inx":"dcx",u.a));continue}}if(ht[0]===_||F[0]==="#"&&_[0]==="#"&&ht[1]===F){let[L,A,W]=ht[0]===_?[D,F,"lo"]:[R,_,"hi"];h[L]="";let Y=M(A);h[L]=A,l.push(Y?b(L,Y):u.imm.sym===void 0?B(L,+A.slice(1)):B(L,{...u.imm,part:W}));continue}break}case"lda":{let _=w(u.mem);if(h.a===_)continue;let F=M(_);if(h.a=_,F){l.push(b("a",F));continue}let R=Fe(h.h,h.l);if(R&&R.sym===u.mem.sym&&R.n===u.mem.n){l.push({...b("a","m"),mem:u.mem,vol:u.mem.vol});continue}break}case"sta":{if(!u.mem.vol&&p.mem.get(we(u.mem))===h.a)continue;x(u.mem,[h.a]);break}case"lhld":{let _=w(u.mem),F=w(u.mem,1);if(h.l===_&&h.h===F)continue;if(h.d===F&&h.e===_){if(m(K)||h.h===h.d&&h.l===h.e)[h.d,h.e,h.h,h.l]=[h.h,h.l,F,_],l.push(g("xchg"));else h.h=F,h.l=_,l.push(b("h","d"),b("l","e"));continue}if(h.b===F&&h.c===_){h.h=F,h.l=_,l.push(b("h","b"),b("l","c"));continue}let R=Fe(F,_);if(h.h=F,h.l=_,R){l.push(G("h",R));continue}break}case"shld":{if(!u.mem.vol&&p.mem.get(we(u.mem))===h.l&&p.mem.get(we(u.mem,1))===h.h)continue;x(u.mem,[h.l,h.h]);break}case"ldax":h.a=tt();break;case"stax":S();break;case"xchg":if([h.d,h.e,h.h,h.l]=[h.h,h.l,h.d,h.e],h.d===h.h&&h.e===h.l)continue;break;case"xra":case"sub":if(u.a==="a"){if(h.a==="#0"&&m(V))continue;h.a="#0",k("#0",!0)}else{if(u.a==="m")w(C());h.a=tt(),k(h.a,u.op==="xra")}break;case"ora":case"ana":if(u.a==="a"){if(p.z===h.a&&(m(re)||p.cy0))continue;k(h.a,!0)}else h.a=tt(),k(h.a,!0);break;case"ani":case"ori":case"xri":h.a=tt(),k(h.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":h.a=tt(),k(h.a);break;case"cmp":case"cpi":k(void 0);break;case"inr":case"dcr":{let _=p.cy0,F=tt();if(u.a==="m")x(C(),[F]);else{let R=u.op==="inr"?1:-1;h[u.a]=h[u.a][0]==="#"?Oe(+h[u.a].slice(1)+R):F}k(u.a==="m"?F:h[u.a],_);break}case"inx":case"dcx":{if(u.a==="sp"){p.stack=[];break}let[_,F]=Nt[u.a],R=Fe(h[_],h[F]);if(R)[h[_],h[F]]=Kn({...R,n:R.n+(u.op==="inx"?1:-1)});else h[_]=tt(),h[F]=tt();break}case"dad":h.h=tt(),h.l=tt(),p.cy0=!1;break;case"rlc":case"rrc":case"ral":case"rar":h.a=tt(),p.cy0=!1;break;case"cma":h.a=h.a[0]==="#"?Oe(~+h.a.slice(1)):tt();break;case"push":p.stack.push(u.a==="psw"?[h.a,tt()]:[h[Nt[u.a][0]],h[Nt[u.a][1]]]);break;case"pop":{let _=p.stack.pop()??[tt(),tt()];if(u.a==="psw")h.a=_[0],k(void 0);else h[Nt[u.a][0]]=_[0],h[Nt[u.a][1]]=_[1];break}case"save":if(o.set(u.id,qn(p)),u.list.some((_)=>_!=="bc"))h.h=tt(),h.l=tt();break;case"restore":{let _=o.get(u.id),F=Et(u).defs;for(let R of he)if(F&At[R])h[R]=tt();for(let R of u.list)if(R==="bc")h.b=_?.r.b??tt(),h.c=_?.r.c??tt();else for(let D of[0,1]){let kt=_?.mem.get(`${R}|${D}`);if(kt)p.mem.set(`${R}|${D}`,kt);else p.mem.delete(`${R}|${D}`)}p.stack=_?.stack.slice()??[];break}case"call":{let _=Et(u).defs;for(let F of he)if(_&At[F])h[F]=tt();if(k(void 0),u.stackArgs)p.stack=[];if(!u.pure)S();if(u.reenters)p.mem.clear();break}default:{if(Dt(u)||Je(u))break;let _=Et(u).defs;for(let F of he)if(_&At[F])h[F]=tt();if(_&V)k(void 0);if(u.op==="sphl"||u.op==="xthl")p.stack=[]}}if(l.push(u),u.to!==void 0&&(u.op==="jmp"||Dt(u))&&!r.has(u.to)){let _=i.get(u.to);i.set(u.to,_?Wn(_,p):qn(p))}if(ze(u))a=null}return l}var ss=["b","c","d","e","h","l"],di=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),mi={b:"bc",d:"de",h:"hl"},gi=new Set(["sta","shld","stax"]);function bi(t,e,s,n){let r=new Set(Object.keys(n)),i=[],o=(l)=>[...l].reduce((c,f)=>c|At[f],0),a=()=>[...r].reduce((l,c)=>l|At[n[c]],0);for(let l=s;l<t.length&&l<s+12;l++){let c=t[l];if(c.asm!==void 0||!(Cs.has(c.op)||gi.has(c.op))||c.op==="nop")return;let f=Et(c),u=c;if(f.uses&o(r)){if(di.has(c.op)&&c.a&&r.has(c.a))u={...c,a:n[c.a]};else if(c.op==="mov"&&c.b&&r.has(c.b)&&!r.has(c.a))u={...c,b:n[c.b]};else if((c.op==="dad"||c.op==="ldax"||c.op==="stax")&&c.a&&mi[c.a]){let[p,h]=Nt[c.a],d=r.has(p)&&r.has(h)?Object.entries(Nt).find(([,m])=>m[0]===n[p]&&m[1]===n[h]):void 0;if(!d||c.op!=="dad"&&d[0]==="h"||c.op==="dad"&&c.a==="h")return;u={...c,a:d[0]}}else return;if(Et(u).uses&o(r))return}if(f.defs&a())return;i.push(u);for(let p of[...r])if(f.defs&At[p]||(e.after[l].regs&At[p])===0)r.delete(p);if(!r.size)return{code:i,end:l}}return}function ki(t,e){let s=new Ie(t,e),n=[],r=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!r(o)){n.push(o);continue}let a=t[i+1],l=t[i+2],c=(f,u)=>(s.after[i+f].regs&u)===0;if(r(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&c(1,K))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&c(1,j)){n.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&c(1,j)){n.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let f=Object.entries(Nt).find(([,u])=>u[0]===o.a&&u[1]===a.a||u[1]===o.a&&u[0]===a.a);if(f){let[u,p]=f[1][0]===o.a?[o,a]:[a,o];n.push(G(f[0],(u.imm.n&255)<<8|p.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&r(l)&&l.op==="mov"&&l.a===o.b&&l.b==="a"){if(n.push(g(a.op,o.b)),!c(2,U))n.push(b("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&r(l)&&l.op==="mov"&&l.a==="a"&&l.b==="m"&&o.a==="h"&&a.a==="l"&&c(2,j)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){n.push({op:"ldax",a:f,vol:l.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&r(l)&&l.op==="mov"&&l.a==="m"&&l.b==="a"&&o.a==="h"&&a.a==="l"&&c(2,j)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){n.push({op:"stax",a:f,vol:l.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&fi(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(r(l)&&l.op==="xchg"){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(c(1,K|j)){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&c(1,U)&&!o.mem?.vol){n.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&c(1,U)){n.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&c(1,At[o.a])){n.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="mov"&&ss.includes(o.a)&&ss.includes(o.b)&&o.a!==o.b){let f=a.op==="mov"&&ss.includes(a.a)&&ss.includes(a.b)&&a.a!==a.b&&a.a!==o.b&&a.b!==o.a,u=f?{[o.a]:o.b,[a.a]:a.b}:{[o.a]:o.b},p=f?i+2:i+1,h=bi(t,s,p,u);if(h){n.push(...h.code),i=h.end;continue}}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[f,u]=Nt[o.a],[p,h]=Nt[a.a];n.push(b(p,f),b(h,u))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let f=i+1,u=0,p=0;while(f<t.length&&r(t[f])&&t[f].op!=="push"&&t[f].op!=="pop"&&Cs.has(t[f].op)&&f-i<12)u|=Et(t[f]).defs,p|=Et(t[f]).uses,f++;let h=t[f];if(r(h)&&h.op==="pop"&&h.a!=="psw"){let d=Bt[h.a];if(h.a===o.a&&(u&d)===0){t[f]=g("nop");continue}if(h.a!==o.a&&((u|p)&d)===0){let[m,k]=Nt[o.a],[S,x]=Nt[h.a];if((o.a==="h"&&h.a==="d"||o.a==="d"&&h.a==="h")&&(s.after[i].regs&Bt[o.a])===0)n.push(g("xchg"));else n.push(b(S,m),b(x,k));t[f]=g("nop");continue}}}if(o.op==="nop")continue;if(o.op==="cpi"&&o.imm.n===0){n.push(g("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&o.imm.n===0&&!o.imm.sym&&c(0,V)){n.push(g("xra","a"));continue}if(o.op==="adi"&&o.imm.n===1||o.op==="sui"&&o.imm.n===1){if(c(0,re)){n.push(g(o.op==="adi"?"inr":"dcr","a"));continue}}if(o.op==="adi"&&o.imm.n===255||o.op==="sui"&&o.imm.n===255){if(c(0,re)){n.push(g(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&o.imm.n===255||(o.op==="ori"||o.op==="xri")&&o.imm.n===0)&&c(0,V))continue;n.push(o)}return n}var xi=(t)=>t.reduce((e,s)=>e+be(s),0),_i=(t)=>t.length*1e5+xi(t);function zs(t,e){t=t.map((n)=>({...n}));let s=-1;for(let n=0;n<12;n++){t=Ls(t),t=pi(t,e),t=Bn(t,e),t=ki(t,e);let r=_i(t);if(r===s)break;s=r}return Ls(Bn(t,e))}function As(t,e,s){let n=new Ie(t,e),r=new Map;for(let o of t){if(o.op!=="restore")continue;let a=n.restores.get(o.id);r.set(o.id,o.list.filter((l)=>l==="bc"?(a.regs&It)!==0:(a.slots&(n.bit.get(l)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of r.get(o.id)??[])if(a==="bc")i.push(g("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},g("push","h"));else if(o.op==="restore"){let a=[...r.get(o.id)].reverse(),c=a.some((p)=>p!=="bc")&&((o.ret??0)&j)!==0,f=c&&((o.ret??0)&K)!==0,u=(p,h)=>({op:p,mem:{sym:"__lret",n:h,size:2}});if(f)i.push(u("shld",0),g("xchg"),u("shld",2));else if(c)i.push(g("xchg"));for(let p of a)if(p==="bc")i.push(g("pop","b"));else i.push(g("pop","h"),{op:"shld",mem:{sym:p,n:0,size:2}});if(f)i.push(u("lhld",2),g("xchg"),u("lhld",0));else if(c)i.push(g("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return Ls(i)}var Yn=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),Xn=new Set(["const","volatile","restrict","register","auto","inline","__inline"]),vi=new Set(["typedef","static","extern"]),Gn=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),yi={A:Z,B:Z,C:Z,D:Z,E:Z,H:Z,L:Z,BC:v,DE:v,HL:v,SP:v,CY:Ye,ZF:Ye},wi={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},Ei=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class $s{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:Z},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new yt(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Yn.has(e.s)||Xn.has(e.s)||vi.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:P},s=[],n,r=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")r=!0;else if(a.s==="const")i=!0;else if(Xn.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,n=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,n=this.enumType();continue}else if(Yn.has(a.s))s.push(a.s);else{let l=this.find(a.s);if(l?.kind!=="typedef"||n||s.length)break;n=l.t}this.p++}if(s.length){if(n)this.fail("conflicting types",o);let a=(l)=>s.includes(l);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((l)=>l==="long").length>1)this.fail("long long is not supported",o);if(a("void"))n=mt;else if(a("_Bool"))n=Ye;else if(a("char"))n=a("signed")?Ke:Z;else if(a("long"))n=a("unsigned")?Xt:Qt;else n=a("unsigned")?v:P}if(!n){if(!t&&!e.static&&!e.extern&&!e.typedef&&!r&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);n=P}return e.t=r||i?{...n,vol:r||n.vol,konst:i||n.konst}:n,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),n=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!n){if(n={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,n)}if(this.is("{")){if(n.fields)this.fail(`${e} is already defined`);this.p++;let r=[],i=0,o=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let a=this.specifiers();do{let l=(c,f)=>{if(f.k==="func"||f.k==="void"||f.k==="arr"&&f.n<0||f.k==="struct"&&!f.tag.fields)this.fail(`field ${c} has an incomplete type`);if(r.some((u)=>u.name===c))this.fail(`duplicate field ${c}`);r.push({name:c,t:f,off:t?0:i}),i+=z(f),o=t?Math.max(o,z(f)):i};if(this.is(";")&&a.t.k==="struct"&&a.t.tag.fields){let c=t?0:i;for(let f of a.t.tag.fields)r.push({...f,off:c+f.off});i+=z(a.t),o=t?Math.max(o,z(a.t)):i}else{let c=this.declarator(a.t);if(this.is(":"))this.fail("bit-fields are not supported");l(c.name,c.t)}}while(this.accept(","));this.expect(";")}n.fields=r,n.size=o}return{k:"struct",tag:n}}enumType(){if(this.tok.k==="id")this.p++;if(this.accept("{")){let t=0;while(!this.accept("}")){let e=this.tok,s=this.ident();if(this.accept("="))t=this.constant();if(this.declare({name:s,asm:"",kind:"enum",t:P,v:Xe(t,P)},e),t++,!this.is("}"))this.expect(",")}}return P}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in rt))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&Gn.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=rt.psw&-2;while(!this.is(")"))if(t.clobbers|=rt[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,n="",r=()=>{if(this.accept("*")){let f=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))f=this.toks[this.p++].s==="volatile"||f;let u=r();return(p)=>u(f?{k:"ptr",to:p,vol:f}:Tt(p))}let a=(f)=>f;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=r(),this.expect(")");else if(this.tok.k==="id"&&!Gn.has(this.tok.s))n=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let l=()=>{if(this.accept("[")){let f=this.is("]")?-1:this.constant();if(f===0)this.fail("an array cannot be empty");this.expect("]");let u=l();return(p)=>{let h=u(p);if(h.k==="func"||h.k==="void")this.fail(`array of ${q(h)}`,s);return{k:"arr",of:h,n:f,vol:h.vol,konst:h.konst}}}if(this.accept("(")){let f=this.params(),u=l();return(p)=>{let h=u(p);if(h.k==="arr"||h.k==="func")this.fail(`a function cannot return ${q(h)}`,s);return{k:"func",ret:h,...f}}}return(f)=>f},c=l();return(f)=>a(c(f))},i=r()(t),o=this.attributes();if(i.k==="func"&&H(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:n,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:P});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let n=this.declarator(s.t),r=t.find((i)=>i.name===n.name)??this.fail(`${n.name} is not a parameter`,n.at);r.t=this.decay(n.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),n=this.declarator(s.t,!0),r=this.decay(n.t);if(r.k==="struct"&&n.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",n.at);if(r.k==="void")this.fail("a parameter cannot be void",n.at);if(H(r)&&n.attrs.reg)this.fail("a long does not fit in one register pair",n.at);t.push({name:n.name||void 0,t:r,reg:n.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return Tt(t.of);if(t.k==="func")return Tt(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let n=this.declareFunction(s);if(this.is("{"))return this.functionBody(n,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],n=s.names.get(t.name);if(n){if(n.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=n.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>z(o.t)!==z(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);return n.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},n.naked||=t.attrs.naked,n.format||=t.attrs.format,n.at=n.t.at,n}let r={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,r),this.globals.push(r),r}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let n={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=n,t.defined=!0,this.fn=n,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,n.params.push(o)}this.expect("{"),n.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let r=++this.clock;for(let i of n.params)i.scope=[0,r];this.fn=void 0}local(t,e,s){let n={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(n),this.declare(n,s)}globalVar(t,e,s=!1){let n=this.scopes.at(-1),r=n.names.get(e.name);if(r){if(r.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(z(r.t)!==z(e.t)&&r.t.k==="arr"&&r.t.n<0)r.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;r={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},n.names.set(e.name,r),this.globals.push(r)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(r.align&&(r.align&r.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(r.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(r.init)this.fail(`${e.name} is already initialized`,e.at);let i=[],o=this.initializer(r.t,(a,l,c,f)=>i.push(...this.dataItem(a,l,c,f)));if(r.t.k==="arr"&&r.t.n<0)r.t={...r.t,n:o};r.init=i,r.defined=!0}else if(!t.extern)r.defined=!0;if(r.defined&&r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return r}dataItem(t,e,s,n){let r=T(s,e),i=z(e);if(r.k==="num"&&H(e))return[{off:t,size:2,n:r.v&65535},{off:t+2,size:2,n:r.v>>>16&65535}];if(r.k==="num")return[{off:t,size:i,n:r.v}];let o=r;while(o.k==="cast")o=o.e;if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",n);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",n)}initializer(t,e){let s,n=(a,l)=>{let c=s?.at??this.tok;if(a.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){s??={e:this.assignment(),at:c};let p=s.e;if(p.t.k==="struct"&&p.t.tag===a.tag)return s=void 0,e(l,a,p,c),1}if(a.k==="arr"&&!s){let p=this.is("{")&&this.toks[this.p+1].k==="str"&&a.of.k==="int"&&a.of.size===1;if(p)this.p++;if(this.tok.k==="str"&&a.of.k==="int"&&a.of.size===1){let h=this.stringBytes();if(p)this.accept(","),this.expect("}");let d=a.n<0?h.length+1:a.n;if(h.length>d)this.fail("the string is longer than the array",c);for(let m=0;m<Math.min(d,h.length+1);m++)e(l+m,a.of,y(h[m]??0,Z),c);return d}}if(a.k==="arr"||a.k==="struct"){let p=!s&&this.accept("{");if(!p&&l===0&&this.depthOfInit===0)this.fail("expected { in the initializer");this.depthOfInit++;let h=r(a,l,p);return this.depthOfInit--,h}let f=!s&&this.accept("{"),u=this.value(s?.e??this.assignment());if(s=void 0,f)this.accept(","),this.expect("}");return this.checkAssign(a,u,c),e(l,a,u,c),1},r=(a,l,c)=>{let f=a.k==="struct"?a.tag.fields:void 0,u=f?a.k==="struct"&&a.tag.union?1:f.length:a.n,p=0,h=0;while(s||!this.is("}")){if(s);else if(c&&this.is("[")&&!f)this.p++,p=this.constant(),this.expect("]"),this.expect("=");else if(c&&this.is(".")&&f){this.p++;let d=this.ident();if(p=f.findIndex((m)=>m.name===d),p<0)this.fail(`no field ${d}`);this.expect("=")}else if(u>=0&&p>=u){if(!c)return h;this.fail("too many initializers")}if(f)n(f[p].t,l+f[p].off);else{let d=a.of;n(d,l+p*z(d))}if(p++,h=Math.max(h,p),!c&&u>=0&&p>=u)return h;if(!s&&!this.is("}"))this.expect(",")}if(c)this.expect("}");return h},i=this.depthOfInit;this.depthOfInit=0;let o=n(t,0);return this.depthOfInit=i,o}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:Z,n:t.length+1},defined:!0,init:[...t,0].map((n,r)=>({off:r,size:1,n}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&this.scopes[0].names.has(s.name))this.scopes.at(-1).names.set(s.name,this.scopes[0].names.get(s.name));else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let n=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(n).map((r)=>({k:"expr",e:r})))}while(this.accept(","));this.expect(";")}initialize(t){if(Lt(t.t)){let a=this.accept("{"),l=this.tok,c=this.value(this.assignment());if(a)this.accept(","),this.expect("}");return this.checkAssign(t.t,c,l),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:T(c,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let a=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),a)]}let e=[],s=[],n=[],r=new Set,i=this.initializer(t.t,(a,l,c,f)=>{if(l.k==="struct"){n.push(this.assignTo({k:"sym",s:t,off:a,t:l},c,f));for(let p=0;p<z(l);p++)r.add(a+p);return}let u=T(c,l);if(u.k==="num"||u.k==="addr"&&!u.s.local)s.push(...this.dataItem(a,l,u,f));else{n.push({k:"assign",t:l,l:{k:"sym",s:t,off:a,t:l},r:u});for(let p=0;p<z(l);p++)r.add(a+p)}});if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let o=z(t.t);if(s.length===0&&r.size>=o);else if(o<=2)for(let a=0;a<o;a++){let l=s.find((c)=>c.off===a&&c.size===1);if(l)e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:y(l.n,Z)});else if(!s.some((c)=>c.off===a)&&!r.has(a)&&!s.some((c)=>c.off===a-1&&c.size===2))e.push({k:"assign",t:Z,l:{k:"sym",s:t,off:a,t:Z},r:y(0,Z)});else s.filter((c)=>c.off===a).forEach((c)=>e.push({k:"assign",t:v,l:{k:"sym",s:t,off:a,t:v},r:c.sym?{k:"addr",s:c.sym,off:c.n,t:v}:y(c.n,v)}))}else{let a={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(a),e.push({k:"copy",t:mt,l:{k:"addr",s:t,off:0,t:v},r:{k:"addr",s:a,off:0,t:v},n:o})}return[...e,...n]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),n=this.statement(),r=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:n,b:r}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let n=this.condition();return this.expect(";"),{k:"do",c:n,body:s}}case"for":{this.p++,this.expect("("),this.push();let s;if(this.startsType()){let o=[];this.localDecl(o),s={k:"block",list:o}}else if(!this.accept(";"))s={k:"expr",e:this.expression()},this.expect(";");let n=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let r=this.is(")")?void 0:this.expression();this.expect(")");let i=this.loopBody();return this.pop(),{k:"for",init:s,c:n,step:r,body:i}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let n={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(n),n.body=this.statement(),this.switches.pop(),n}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let n=[],r=this.newLabel();if(t.s==="case"){let i=Xe(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:r})}else{if(s.def)this.fail("default is repeated",t);s.def=r}if(this.expect(":"),n.push({k:"case",label:r}),!this.is("}"))this.item(n);return{k:"block",list:n}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let n=this.fn.sym.t.ret;if(n.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(n,s,t),{k:"return",e:this.convert(s,n)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((n)=>n.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(r,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(n,r)=>{let i=this.expandMacros(ie(r,e.file).map((l)=>({...l,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${r}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:v};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${r}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=Tt(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:T(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),n={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(n);let r=this.lvalueOf(n);return{k:"comma",l:{k:"assign",t:t.t,l:r,r:t},r:{...r},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!Lt(t.t))this.fail(`${q(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${q(t.t)}`);return t.t.size===1?T(t,P):t}count(t){return t=this.promote(t),H(t.t)?T(t,v):t}common(t,e){t=this.promote(t),e=this.promote(e);let n=H(t.t)||H(e.t)?[t,e].some((r)=>H(r.t)&&!vt(r.t))?Xt:Qt:vt(t.t)&&vt(e.t)?P:v;return[T(t,n),T(e,n),n]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let n=this.value(e).t;if(n.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||n.k==="struct"){if(t.k!=="struct"||n.k!=="struct"||t.tag!==n.tag)this.fail(`${q(n)} cannot be converted to ${q(t)}`,s)}if(t.k==="ptr"&&n.k==="int"&&e.k!=="num")this.warn(`${q(n)} used as ${q(t)} without a cast`,s);if(t.k==="int"&&n.k==="ptr")this.warn(`${q(n)} used as ${q(t)} without a cast`,s);if(t.k==="ptr"&&n.k==="ptr"&&t.to.k!=="void"&&n.to.k!=="void"&&t.to.k!=="func"&&q(t.to).replace("signed ","")!==q(n.to).replace("signed ",""))this.warn(`${q(n)} used as ${q(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.assignTo(n,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:T(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(rt[t.toLowerCase()]&It)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!Ei.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let n=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.compoundAssign(n,r,s,e));return this.compoundAssign(n,t,s,e)}compoundAssign(t,e,s,n){if(!this.isLvalue(e)||!Lt(e.t))this.fail("this cannot be assigned to",n);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",n);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,n),n);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${n.s}`,n);let a=N("*",T(this.promote(s),P),y(z(e.t.to)),P);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:v,t:e.t}}let r=t==="<<"||t===">>",[,i,o]=r?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let n=this.value(this.ternary()),r=this.truth(t),i;if(s.t.k==="int"&&n.t.k==="int")[s,n,i]=this.common(s,n);else if(s.t.k==="ptr")i=s.t,n=T(n,i);else if(n.t.k==="ptr")i=n.t,s=T(s,i);else if(s.t.k==="void"&&n.t.k==="void")i=mt;else if(s.t.k==="struct"&&n.t.k==="struct"&&s.t.tag===n.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(r.k==="num")return r.v?s:n;return{k:"sel",c:r,a:s,b:n,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,n=s.k==="op"?wi[s.s]:void 0;if(!n||n<t)return e;this.p++;let r=this.binaryExpr(n+1);e=this.binaryOp(s.s,e,r,s)}}binaryOp(t,e,s,n){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return y(t==="&&"?0:1);return _t("!=",s,y(0,s.t.k==="ptr"?v:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:P}}e=this.value(e),s=this.value(s);let r=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(r){if(!Lt(e.t)||!Lt(s.t))this.fail(`bad operands of ${t}`,n);return _t(t,T(e,v),T(s,v))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return y((e.off-s.off)/z(e.t.to));let l=N("-",T(e,v),T(s,v),P);return N("/",l,y(z(e.t.to)),P)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${q(e.t.to)} is incomplete`,n);let l=N("*",T(this.promote(s),P),y(z(e.t.to)),P);return N(t,e,l,e.t)}this.fail(`bad operands of ${t}: ${q(e.t)} and ${q(s.t)}`,n)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${q(e.t)} and ${q(s.t)}`,n);if(t==="<<"||t===">>")return e=this.promote(e),N(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",n);return r?_t(t,i,o):N(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:Tt(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:Tt(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${q(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?y(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?y(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,Ce(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!Lt(e)||!Lt(s.t))this.fail(`${q(s.t)} cannot be converted to ${q(e)}`,t);return T(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${q(e)} is not known`,t);return y(z(e),v)}return this.postfix()}increment(t,e,s,n){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,n));if(!this.isLvalue(t)||!Lt(t.t))this.fail("this cannot be incremented",n);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",n);let r=e*(t.t.k==="ptr"?z(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,n);return this.assignTo(t,N("+",T(t,z(t.t)===1?P:v),y(r),v),n)}return{k:"inc",l:t,d:r,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${q(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},o=[],a=this.initializer(t,(l,c,f,u)=>o.push(...this.dataItem(l,c,f,u)));if(t.k==="arr"&&t.n<0)i.t={...t,n:a};return i.init=o,this.globals.push(i),this.lvalueOf(i)}let n={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(n),this.literals.add(n),{k:"comma",l:this.initialize(n).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(n),t:n.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${q(t.t)} has no fields`,e);let n=t.t.tag.fields?.find((o)=>o.name===s);if(!n)return this.fail(`${q(t.t)} has no field ${s}`,e);let r=t.t.vol?{...n.t,vol:!0}:n.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+n.off,t:r};if(o.k==="deref")return{k:"deref",p:N("+",o.p,y(n.off),o.p.t),t:r};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:r};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],n=[];if(!this.accept(")")){do n.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let r=this.value(t),i=r.t.k==="ptr"&&r.t.to.k==="func"?r.t.to:r.t.k==="func"?r.t:void 0;if(!i)return this.fail(`${q(t.t)} is not a function`,e);let o=r.k==="addr"&&r.s.kind==="func"?r.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:r,ft:{...i,params:s.map((l)=>({t:l.t.k==="int"?this.promote(l).t:l.t}))},args:s.map((l)=>l.t.k==="int"?this.promote(l):l),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((l,c)=>{if(c>=i.params.length){if(!Lt(l.t))this.fail(`${q(l.t)} cannot be a variable argument`,n[c]);return l.t.k==="int"?this.promote(l):l}return this.checkAssign(i.params[c].t,l,n[c]),this.convert(l,i.params[c].t)});return{k:"call",f:o,p:o?void 0:r,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],n=[];for(let r=0;r<t.length;r++){if(t[r]!==37){n.push(t[r]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(r+1,r+24)))??this.fail("bad printf format",e);if(r+=i[0].length,i[5]==="%"){n.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(n,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),n=[]}return[...s,n]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((n)=>n.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,n){let r=e.params.findIndex((c)=>c.name==="format"),i=this.literal(s[r]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,n).filter((c)=>!Array.isArray(c));if(o.some((c)=>c.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,l=(c,f,u)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,n);if(!f(s[a]))this.fail(`${c} does not fit ${q(s[a].t)}`,n);if(u)s[a]=T(s[a],u);a++};for(let c of o){for(let u of[c.width,c.precision])if(u==="*")l("*",(p)=>p.t.k==="int",P);let f="di".includes(c.kind);if(c.kind==="s")l("%s",(u)=>u.t.k==="ptr");else{let u=s[a];if(u&&H(u.t)&&!c.long&&u.k!=="num")this.warn(`%${c.kind} prints only the low 16 bits of a long: use %l${c.kind}`,n);l("%"+c.kind,(p)=>Lt(p.t),c.long?f?Qt:Xt:f||c.kind==="c"?P:v)}}if(a<s.length)this.fail(`${t} has too many arguments`,n)}printf(t,e){let s=this.literal(t[0]),n=s&&this.conversions(s,e),r=(f)=>!/[-+ ]/.test(f.flags)&&f.width!=="*"&&+f.width<256&&f.precision===void 0&&f.kind!=="p"&&f.kind!=="o"&&!(f.kind==="c"&&f.width)&&!(f.kind==="x"&&!f.long&&!["","2","4"].includes(f.width)),i=(f)=>this.scopes[0].names.get(f)??this.fail(`${f} is missing: include <stdio.h>`,e);if(!n||!n.every((f)=>Array.isArray(f)||r(f))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let f=i("__pf_printf"),u=f.t;this.format("printf",u,t,e);let p=t.slice(1).map((h)=>{if(!Lt(h.t))this.fail(`${q(h.t)} cannot be a variable argument`,e);return h.t.k==="int"?this.promote(h):h});return{k:"call",f,ft:u,args:[T(t[0],u.params[0].t),...p],t:u.ret}}t.shift();let o=[],a=(f,...u)=>{let p=i(f),h=p.t;o.push({k:"call",f:p,ft:h,args:u.map((d,m)=>T(d,h.params[m].t)),t:h.ret})},l=[],c=()=>{if(l.length===1)a("__pf_chr",y(l[0],Z));else if(l.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(l))));l=[]};for(let f of n){if(Array.isArray(f)){for(let x of f)x===10?l.push(13,10):l.push(x);continue}let{kind:u}=f,p=t.shift()??this.fail("printf has too few arguments",e),h=+f.width,d=y(f.flags.includes("0")?48:32,Z),m=y(h,Z);if("diux".includes(u)&&p.t.k!=="int"&&p.t.k!=="ptr")this.fail(`%${u} needs an integer`,e);let k=p.t.k==="int"?this.promote(p):p,S="di".includes(u);if(H(k.t)&&!f.long&&k.k!=="num"&&"dixu".includes(u))this.warn(`%${u} prints only the low 16 bits of a long: use %l${u}`,e);if(f.long)if(c(),u==="x")a("__pf_hexl",T(k,Xt),m,d);else if(S&&!(vt(k.t)&&O(k)[0]>=0))a("__pf_long",T(k,Qt),m,d);else a("__pf_ulong",T(k,Xt),m,d,y(0,Z));else if("diu".includes(u)){c();let x=S&&vt(k.t)&&O(k)[0]>=0;if(S&&!x)h?a("__pf_intw",T(k,P),m,d):a("__pf_int",T(k,P));else h?a("__pf_unsw",T(k,v),m,d):a("__pf_uns",T(k,v))}else if(u==="x")if(c(),h===2)a("__pf_hex2",T(k,Z));else if(h===4)a("__pf_hex4",T(k,v));else a("__pf_hex",T(k,v));else if(u==="c"){if(p.t.k!=="int")this.fail("%c needs a character",e);if(p.k==="num")l.push(p.v&255);else c(),a("__pf_chr",T(p,Z))}else{if(p.t.k!=="ptr")this.fail("%s needs a string",e);c(),h?a("__pf_strw",p,m):a("__pf_str",p)}}if(c(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:mt,e:y(0)};return o.reduce((f,u)=>({k:"comma",l:f,r:u,t:mt}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,y(t.v,t.long?t.uns?Xt:Qt:t.uns?v:P);if(t.k==="chr")return this.p++,y(t.v,P);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__va_start"){let n=this.fn;if(!n||!n.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(n.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!n.va)n.va={name:"",asm:this.asmName(`_${n.sym.name}__va`),kind:"var",t:Tt(Z),local:!0,scope:[0,1/0]},n.locals.push(n.va);return this.lvalueOf(n.va)}let s=yi[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return y(e.v,P);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:Tt(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}class Fs{reader;opts;macros=new Map;once=new Set;depth=0;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:ie(e,"<command line>",this.opts)})}run(t,e){if(++this.depth>40)throw new yt("includes are nested too deeply",e,1);let s=ie(t,e,this.opts),n=[],r=[],i=()=>r.every((c)=>c.on),o=0,a=[],l=()=>{n.push(...this.expand(a)),a=[]};while(o<s.length){let c=s[o];if(!(c.first&&c.k==="op"&&c.s==="#")){if(i())a.push(c);o++;continue}o++;let f=[];while(o<s.length&&!s[o].first)f.push(s[o++]);let u=f.shift();if(!u)continue;let p=(h)=>{throw new yt(h,u.file,u.line)};switch(u.s){case"ifdef":case"ifndef":{let d=this.macros.has(f[0]?.s??p("macro name expected"))===(u.s==="ifdef");r.push({on:d,taken:d,parent:i(),at:u});continue}case"if":{let h=i(),d=h&&this.evaluate(f,u)!==0;r.push({on:d,taken:d,parent:h,at:u});continue}case"elif":case"else":{let h=r.at(-1)??p(`#${u.s} without #if`);if(h.taken)h.on=!1;else h.on=h.parent&&(u.s==="else"||this.evaluate(f,u)!==0),h.taken=h.on;continue}case"endif":if(!r.pop())p("#endif without #if");continue}if(!i())continue;switch(l(),u.s){case"define":this.defineMacro(f,p);break;case"undef":this.macros.delete(f[0]?.s);break;case"include":{let h="",d=!1;if(f[0]?.k==="id")f.splice(0,f.length,...this.expand(f));let m=f[0];if(m?.k==="str")h=m.s.slice(1,-1);else if(m?.s==="<"){d=!0;for(let S of f.slice(1)){if(S.s===">")break;h+=S.s}}else p("file name expected after #include");let k=this.reader.read(h,u.file,d)??p(`cannot find ${h}`);if(!this.once.has(k.file))n.push(...this.run(k.text,k.file));break}case"pragma":if(f[0]?.s==="once")this.once.add(u.file);break;case"error":p("#error "+f.map((h)=>h.s).join(" "));break;case"warning":case"line":break;default:p(`unknown directive #${u.s}`)}}if(r.length)throw new yt("#if is not closed",r.at(-1).at.file,r.at(-1).at.line);return l(),this.depth--,n}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let n={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),n.params=[];while(t.length&&t[0].s!==")"){let r=t.shift();if(r.s==="...")n.variadic=!0;else if(r.k==="id")n.params.push(r.s);else if(r.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(n.variadic)n.params.push("__VA_ARGS__")}this.macros.set(s.s,n)}expand(t){let e=[],s=t.slice().reverse();while(s.length){let n=s.pop(),r=n.k==="id"?this.macros.get(n.s):void 0;if(n.k==="id"&&n.s==="__LINE__"){e.push({...n,k:"num",s:String(n.line),v:n.line});continue}if(n.k==="id"&&n.s==="__FILE__"){e.push({...n,k:"str",s:JSON.stringify(n.file),data:[...n.file].map((l)=>l.charCodeAt(0)&127)});continue}if(!r||n.hide?.has(n.s)){e.push(n);continue}let i=new Set(n.hide);if(i.add(n.s),!r.params){this.pushBody(s,this.substitute(r,[],n),n,i);continue}if(s.at(-1)?.s!=="("){e.push(n);continue}s.pop();let o=[[]],a=0;for(;;){let l=s.pop();if(!l)throw new yt(`missing ) in the call of macro ${n.s}`,n.file,n.line);if(l.k==="op"&&(l.s==="("||l.s==="["||l.s==="{"))a++;if(l.k==="op"&&l.s===")"&&a===0)break;if(l.k==="op"&&(l.s===")"||l.s==="]"||l.s==="}"))a--;if(l.k==="op"&&l.s===","&&a===0&&!(r.variadic&&o.length>=r.params.length))o.push([]);else o.at(-1).push(l)}if(r.params.length===0&&o.length===1&&o[0].length===0)o.pop();if(r.variadic&&o.length===r.params.length-1)o.push([]);if(o.length!==r.params.length)throw new yt(`macro ${n.s} takes ${r.params.length} arguments, got ${o.length}`,n.file,n.line);this.pushBody(s,this.substitute(r,o,n),n,i)}return e}pushBody(t,e,s,n){for(let r=e.length-1;r>=0;r--){let i=e[r],o=i.hide?new Set([...i.hide,...n]):n;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let n=[],r=(o)=>o?.k==="id"&&t.params?t.params.indexOf(o.s):-1,i=(o,a)=>{if(!o)return a?[a]:[];if(!a)return[o];return ie(o.s+a.s,s.file,this.opts).map((l)=>({...l,line:s.line,first:!1}))};for(let o=0;o<t.body.length;o++){let a=t.body[o];if(a.s==="#"&&t.params&&r(t.body[o+1])>=0){let c=e[r(t.body[++o])].map((f,u)=>(u&&f.space?" ":"")+f.s).join("");n.push(...ie(JSON.stringify(c),s.file,this.opts));continue}if(a.s==="##"&&a.k==="op"&&o>0&&o+1<t.body.length){let c=t.body[++o],f=r(c),u=f>=0?e[f].slice():[c];n.push(...i(n.pop(),u.shift()),...u);continue}let l=r(a);if(l<0)n.push(a);else if(t.body[o+1]?.s==="##")n.push(...e[l]);else n.push(...this.expand(e[l]))}return n}evaluate(t,e){let s=[];for(let u=0;u<t.length;u++)if(t[u].s==="defined"){let p=t[u+1]?.s==="(",h=t[u+(p?2:1)];s.push({...t[u],k:"num",v:this.macros.has(h?.s)?1:0}),u+=p?3:1}else s.push(t[u]);let n=this.expand(s),r=0,i=()=>{throw new yt("bad #if expression",e.file,e.line)},o={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},a=()=>{let u=n[r++]??i();if(u.k==="num"||u.k==="chr")return u.v;if(u.k==="id")return 0;if(u.s==="!")return a()?0:1;if(u.s==="-")return-a();if(u.s==="+")return a();if(u.s==="~")return~a();if(u.s==="("){let p=c();if(n[r++]?.s!==")")i();return p}return i()},l=(u)=>{let p=a();for(;;){let h=n[r]?.s,d=n[r]?.k==="op"?o[h]:void 0;if(!d||d<u)return p;r++;let m=l(d+1);p={"||":()=>+(!!p||!!m),"&&":()=>+(!!p&&!!m),"|":()=>p|m,"^":()=>p^m,"&":()=>p&m,"==":()=>+(p===m),"!=":()=>+(p!==m),"<":()=>+(p<m),">":()=>+(p>m),"<=":()=>+(p<=m),">=":()=>+(p>=m),"<<":()=>p<<m,">>":()=>p>>m,"+":()=>p+m,"-":()=>p-m,"*":()=>p*m,"/":()=>m?Math.trunc(p/m):i(),"%":()=>m?p%m:i()}[h]()}},c=()=>{let u=l(1);if(n[r]?.s!=="?")return u;r++;let p=c();if(n[r++]?.s!==":")i();let h=c();return u?p:h},f=c();if(r!==n.length)i();return f}}var ns={__mul:{code:`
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
    jmp  0`}};var Si=63596;function Ti(t){let e=0,s=1;for(let n of t)s=n.weight??s,e+=s*xs(n)+4*be(n);return e}function Li(t,e,s){let n=(c)=>{try{let f=new ys(t,e,c,s),u={slots:f.slots,retUses:f.retUses()},p=zs(f.run(),u);if(e.sym.naked)return{code:p,cost:0,gen:f,ctx:u};return p=zs(As(p,u,!1),u),{code:As(p,u,!0),cost:Ti(p),gen:f,ctx:u}}catch(f){if(f instanceof ee)return;throw f}},r=n(new Map),i=new Map,{def:o}=e;if(!e.sym.naked&&!o.usesBC){let c=new Map;for(let d of r.code){let m=d.mem?.sym??(d.op==="lxi"?d.imm?.sym:void 0);if(m)c.set(m,(c.get(m)??0)+(d.weight??1))}let f=o.locals.filter((d)=>!d.escaped&&Lt(d.t)&&z(d.t)<=2&&!d.t.vol&&!(d.onStack&&!d.param)&&c.has(d.asm)).sort((d,m)=>c.get(m.asm)-c.get(d.asm)).slice(0,8),u=(d,m)=>d.scope[0]<m.scope[1]&&m.scope[0]<d.scope[1],p=(d)=>{let m=new Map,k=h;for(let S of d)for(let x of Se(S)===1?["b","c"]:["bc"]){if([...m].some(([M,_])=>u(M,S)&&rt[_]&rt[x]))continue;if(m.has(S))continue;let w=new Map(m).set(S,x),C=n(w);if(C&&C.cost<k.cost)k=C,m=w}if(k.cost<r.cost)r=k,i=m},h=r;for(let d=0;d<Math.min(f.length,4);d++)p([f[d],...f.filter((m,k)=>k!==d)])}let a=0;for(let c of r.code)a|=Et(c).defs|(c.op==="jmp"?c.defs??0:0);let l=e.sym.t;if(l.clobbers!==void 0)a=l.clobbers|V;return{info:e,code:r.code,defs:a&Kt,slots:r.gen.slots,tables:r.gen.tables,alloc:i}}function Ci(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),n=0,r=(i)=>{if(i>n)e.push(`    ds   ${i-n}`);n=Math.max(n,i)};for(let i=0;i<s.length;){let o=s[i];r(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===n&&a.length<(o.size===1?32:8))a.push(s[i++]),n+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((l)=>l.sym?l.n?`${l.sym.asm}+${l.n}`:l.sym.asm:gt(l.n)).join(", "));else{let l=[],c="",f=()=>{if(c.length>1)l.push(`"${c}"`);else if(c)l.push(gt(c.charCodeAt(0)));c=""};for(let u of a){let p=u.n&255;if(p>=32&&p<127&&p!==34&&p!==39&&p!==92&&p!==59&&p!==47)c+=String.fromCharCode(p);else f(),l.push(gt(p))}f(),e.push("    db   "+l.join(", "))}}return r(z(t.t)),e}function Zn(t,e,s={}){vn();let n=s.org??0,r=s.stack??30208,i=new Fs(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__");for(let[E,I]of Object.entries(s.defines??{}))i.define(E,I);let o=new $s(i.run(t,e),(E)=>i.expand(E)),a=o.parse(),l=Un(a),c=new Map;for(let E of l.funcs)c.set(E.sym,Li(l,E,c));let f=new Set,u=(E)=>{if(E.imm?.sym)f.add(E.imm.sym);if(E.mem?.sym)f.add(E.mem.sym);if(E.to&&E.op!=="label")f.add(E.to);if(E.argSlots?.forEach((I)=>f.add(I)),E.asm)for(let I of E.asm.match(/\b_\w+/g)??[])f.add(I)};for(let E of c.values())E.code.forEach(u);let p=new Set,h=(E)=>{if(p.has(E))return;p.add(E),ns[E].needs?.forEach(h)};for(let E of f)if(E in ns)h(E);let d=a.globals.filter((E)=>E.kind==="var"&&E.at===void 0),m=new Set([...f].map((E)=>E.toLowerCase())),k=new Set,S=(E)=>{if(k.has(E)||E.kind!=="var"||E.at!==void 0)return;k.add(E),E.init?.forEach((I)=>I.sym&&S(I.sym))};for(let E of d)if(m.has(E.asm.toLowerCase()))S(E);for(let E of k)if(!E.defined)throw new ue(`${E.name} is declared extern but not defined`);let x=new Map,w=new Map,C=0,M=[...l.funcs].reverse();for(let E=0;E<M.length;){let I=M.filter((pt)=>pt.scc===M[E].scc);E+=I.length;let wt=Math.max(0,...I.map((pt)=>w.get(pt)??0));for(let pt of I)for(let Rt of pt.def.locals){if(!m.has(Rt.asm.toLowerCase())||x.has(Rt.asm))continue;x.set(Rt.asm,wt),wt+=pt.recursive?Math.max(2,z(Rt.t)):Se(Rt)===1?1:z(Rt.t)}C=Math.max(C,wt);for(let pt of I)for(let Rt of pt.calls){let ne=l.byName.get(Rt);if(ne.scc!==pt.scc)w.set(ne,Math.max(w.get(ne)??0,wt))}}let _=[...k].filter((E)=>E.init),F=[...k].filter((E)=>!E.init).sort((E,I)=>(E.align??1)-(I.align??1)),R=c.get(a.names.get("main")),D=[R,...[...c.values()].filter((E)=>E!==R).reverse()],kt=(E)=>{let I=[],wt=[],pt=E;for(let et of F){let Jt=et.align??1;pt=Math.ceil(pt/Jt)*Jt,wt.push({name:et.asm,address:pt,size:z(et.t)}),pt+=z(et.t)}let Rt=pt,ne=wt.map((et)=>`${et.name}: equ ${gt(et.address)}`);for(let[et,Jt]of x)ne.push(`${et}: equ ${gt(Rt+Jt)}`);if(ne.push(`__heap: equ ${gt(Rt+C)}`),I.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${gt(n)}`,"","__start:"),r)I.push(`    lxi  sp, ${gt(r)}`);if(I.push(`    lxi  h, ${gt(s.exit??Si)}`,"    push h"),F.length){let et=Rt-E;if(et<=256)I.push(`    lxi  h, ${gt(E)}`,`    mvi  b, ${et&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else I.push(`    lxi  h, ${gt(E)}`,`    lxi  b, ${gt(et)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let et of D){I.push("",`${et.info.sym.asm}:`,...et.code.map(mn));for(let Jt of et.tables)if(f.has(Jt.label))I.push(`${Jt.label}:`,...Jt.targets.map((kr)=>`    dw   ${kr}`))}for(let et of p)I.push("",`${et}:${ns[et].code}`);if(_.length)I.push("");for(let et of _){if(et.align&&et.align>1)I.push(`    ds   (0-$)&${gt(et.align-1)}`);I.push(`${et.asm}:`,...Ci(et))}return I.push("","; variables","__end:",...ne,""),{asm:I.join(`
`),end:Rt+C,bss:wt}},ht=(E)=>{let I=sn(E).filter((pt)=>pt.data.length),wt=new Uint8Array(I.at(-1).end-n+1);for(let pt of I)wt.set(pt.data,pt.start-n);return wt},L=ht(kt(16384).asm).length,A=kt(n+L),W=ht(A.asm),Y=new Map;for(let E of us(A.asm).split(`
`)){let I=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(E);if(I)Y.set(I[2],parseInt(I[1],16))}let it=[...o.warnings],zt=r||30208;if(A.end>zt-64)it.push(`${e}: warning: the program and its variables end at ${gt(A.end)}, too close to the stack at ${gt(zt)}`);let Ft={b:"B",c:"C",bc:"BC"};return{asm:A.asm,start:n,code:W,end:A.end,warnings:it,functions:D.map((E)=>({name:E.info.sym.name,size:E.code.reduce((I,wt)=>I+be(wt),0),registers:[...E.alloc].map(([I,wt])=>`${I.name||"(temp)"}=${Ft[wt]}`).join(" "),frame:E.info.recursive?"recursive":""})),map:[...[...Y].filter(([E])=>!/^l_\d+$/.test(E)).map(([E,I])=>({name:E,address:I,size:0})),...A.bss,...[...x].map(([E,I])=>({name:E,address:A.end-C+I,size:0}))].sort((E,I)=>E.address-I.address),file:(E)=>E==="bin"?W:an(W,n,n+W.length-1,E),listing:()=>us(A.asm)}}var zi=(t)=>t.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,(e)=>e.replace(/[^\n]/g," "));function Ai(t,e){let s=new RegExp(`(?<![A-Za-z0-9_])${e}(?![A-Za-z0-9_])`),n=zi(t).split(`
`).findIndex((r)=>s.test(r));return n<0?null:n+1}function $i(t,e){let s=(i)=>i.replace(/(;|\/\/).*/,"").replace(/\s+/g,"").toLowerCase(),n=s(e);if(!n)return null;let r=t.split(`
`).findIndex((i)=>s(i.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/,"").replace(/[})]\s*;?\s*$/,""))===n);return r<0?null:r+1}function Fi(t,e){let s=t.trimEnd().split(`
`).length;return Math.min(Math.max(e,1),s)}function Jn(t,e,s){if(s instanceof yt)return s.file===e?Fi(t,s.line):null;if(s instanceof ue){let n=/^(\w+)(?:\(\))? is declared/.exec(s.message)?.[1];return n?Ai(t,n):null}return s instanceof J?$i(t,s.source):null}var Ee=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),Pt=(t,e)=>`<span class="t-${t}">${Ee(e)}</span>`,rs=(t)=>new Set(t.split(" ")),Oi=rs("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),Ii=rs("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),Mi=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function Vn(t){let e="",s=0;for(let n of t.matchAll(Mi)){let r=n[0];e+=Ee(t.slice(s,n.index)),s=n.index+r.length;let i=r[0];if(i==="/")e+=Pt("com",r);else if(/^[ \t]*#/.test(r)){let o=r.indexOf("<");e+=o<0?Pt("pp",r):Pt("pp",r.slice(0,o))+Pt("str",r.slice(o))}else if(i==='"'||i==="'")e+=Pt("str",r);else if(/[0-9]/.test(i))e+=Pt("num",r);else if(Oi.has(r))e+=Pt("kw",r);else if(Ii.has(r))e+=Pt("type",r);else if(/^\s*\(/.test(t.slice(s,s+40)))e+=Pt("fn",r);else e+=Ee(r)}return e+Ee(t.slice(s))}var Ri=rs("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),Di=rs("a b c d e h l m sp psw");function Ni(t){let e="",s=t,n=(i,o)=>{let a=i.exec(s);if(!a)return!1;return e+=o?Pt(o,a[0]):Ee(a[0]),s=s.slice(a[0].length),!0};if(!n(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))n(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");n(/^\s+/);let r=/^[A-Za-z_.][\w.]*/.exec(s);if(r)e+=Pt(Ri.has(r[0].toLowerCase())?"dir":"op",r[0]),s=s.slice(r[0].length);while(s){if(n(/^;.*/,"com"))break;if(n(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(n(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(s);if(i){e+=Di.has(i[0].toLowerCase())?Pt("reg",i[0]):Ee(i[0]),s=s.slice(i[0].length);continue}n(/^[^;"'A-Za-z_.$?@0-9]+/)||n(/^./)}return e}var Qn=(t)=>t.split(`
`).map(Ni).join(`
`);var tr=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var er=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var sr=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var nr=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var rr=`#pragma once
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
`;var ir=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
`;var or=`#pragma once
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
`;var ar=`#pragma once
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
`;var cr=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var lr=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var fr=`// Register variables, inline assembler and functions with a register interface.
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
`;var ur=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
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
`;var hr=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var Vi={"rk86.h":tr,"stdarg.h":er,"stdbool.h":sr,"stddef.h":nr,"stdint.h":rr,"stdio.h":ir,"stdlib.h":or,"string.h":ar},is={hello:cr,snake:hr,lantern:lr,sieve:ur,registers:fr},Qi={read(t){let e=Vi[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function to(t){let e=performance.now();try{return{output:Zn(t,"source.c",{reader:Qi}),error:null,errorLine:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof yt?s.toString():s.message,errorLine:Jn(t,"source.c",s),ms:performance.now()-e}}}var eo=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),os=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function so(t,e){let s=[];for(let n=0;n<t.length;n+=16){let r=[...t.slice(n,n+16)],i=r.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${os(e+n)}  ${r.map(eo).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var pr="rk86cc-playground-source",gr="rk86cc-playground-theme";function no(){try{return localStorage.getItem(gr)==="light"?"light":"dark"}catch{return"dark"}}function ro(t){try{localStorage.setItem(gr,t)}catch{}}var dr=(t)=>document.body.classList.toggle("theme-light",t==="light");function io(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function oo(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var ao=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",br="rk86cc-handoff:",co=36e5;function lo(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(br))continue;try{let{ts:n}=JSON.parse(localStorage.getItem(s)??"{}");if(!n||t-n>co)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var fo=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function mr(){let t=(L)=>document.getElementById(L),e=t("source"),s=t("source-colors").firstElementChild,n=t("asm"),r=t("error-line"),i=t("error"),o=t("status"),a=t("bytes"),l=t("run"),c=t("download"),f=t("download-format"),u=t("example"),p=t("reset"),h=t("theme"),d=t("confirm-modal"),m=t("confirm-message"),k=t("confirm-ok"),S=t("confirm-cancel"),x=null,w=(L)=>(m.textContent=L,d.hidden=!1,k.focus(),new Promise((A)=>x=A)),C=(L)=>{d.hidden=!0;let A=x;x=null,A?.(L)};k.addEventListener("click",()=>C(!0)),S.addEventListener("click",()=>C(!1)),d.addEventListener("click",(L)=>L.target===d&&C(!1)),window.addEventListener("keydown",(L)=>{if(d.hidden)return;if(L.key==="Escape")C(!1);if(L.key==="Enter")C(!0)});let M=()=>{s.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`,r.style.transform=`translateY(${-e.scrollTop}px)`},_=()=>{s.innerHTML=Vn(e.value)+`
`,M()};e.addEventListener("scroll",M),dr(no()),h.addEventListener("click",()=>{let L=document.body.classList.contains("theme-light")?"dark":"light";dr(L),ro(L)});let F=async(L,A)=>{if(e.value!==L&&!await w(`Replace the editor contents with ${A}? Your current edits will be lost.`))return;e.value=L,_(),kt(),e.focus()};p.addEventListener("click",()=>void F(is.hello,"the hello example"));for(let L of Object.keys(is)){let A=document.createElement("option");A.value=L,A.textContent=`${L}.c`,u.append(A)}u.addEventListener("change",async()=>{let L=u.value;if(u.value="",L)await F(is[L],`examples/${L}.c`)});let R=null,D=(L,A,W="application/octet-stream")=>{let Y=URL.createObjectURL(new Blob([A],{type:W})),it=document.createElement("a");it.href=Y,it.download=L,document.body.appendChild(it),it.click(),it.remove(),setTimeout(()=>URL.revokeObjectURL(Y),1e3)};c.addEventListener("click",()=>{let L=f.value,A="rk86cc-playground";if(L==="c")return D("rk86cc-playground.c",e.value,"text/plain");let W=R?.output;if(!W)return;if(L==="asm")return D("rk86cc-playground.asm",W.asm,"text/plain");if(L==="lst")return D("rk86cc-playground.lst",W.listing(),"text/plain");if(L==="bin"||L==="rk"||L==="rkr"||L==="pki"||L==="gam")D(`rk86cc-playground.${L}`,W.file(L))}),e.value=localStorage.getItem(pr)??is.hello,l.addEventListener("click",()=>{let L=R?.output;if(!L)return;let A=`data:;name=rk86cc-playground.rk;base64,${oo(L.file("rk"))}`,W=new URL(ao,location.href);if(W.origin===location.origin){lo();let Y=fo();try{localStorage.setItem(br+Y,JSON.stringify({ts:Date.now(),url:A}))}catch(it){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${it.message}`);return}W.searchParams.set("handoff",Y)}else W.searchParams.set("run",A);window.open(W.toString(),"_blank","noopener")});let kt=()=>{let L=to(e.value);R=L;let{output:A,error:W}=L;if(A)n.innerHTML=Qn(A.asm);else n.textContent="(no output)";let Y=A?.warnings??[];i.textContent=W??Y.join(`
`),r.hidden=L.errorLine===null,r.style.setProperty("--line",String(L.errorLine??1)),i.hidden=!W&&Y.length===0,i.classList.toggle("warning",!W);let it=[`${L.ms.toFixed(1)} ms`];if(A)it.push(`${A.code.length} bytes, ${os(A.start)}h–${os(A.start+A.code.length-1)}h, variables up to ${os(A.end-1)}h`);if(Y.length)it.push(`${Y.length} warning${Y.length===1?"":"s"}`);o.textContent=it.join(" · "),a.textContent=A?so(A.code,A.start):"",a.hidden=!A,l.disabled=!A,localStorage.setItem(pr,e.value)},ht=io(kt,()=>Math.max(150,R?.ms??0));e.addEventListener("input",()=>{_(),ht()}),_(),kt()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mr);else mr();
