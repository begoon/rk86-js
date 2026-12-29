var{readFileSync:Ya,writeFileSync:qa,mkdirSync:Ka}=(()=>({}));function oe(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function Os(t,e){var n="",s=0,r=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(r===a-1||i===1);else if(r!==a-1&&i===2){if(n.length<2||s!==2||n.charCodeAt(n.length-1)!==46||n.charCodeAt(n.length-2)!==46){if(n.length>2){var c=n.lastIndexOf("/");if(c!==n.length-1){if(c===-1)n="",s=0;else n=n.slice(0,c),s=n.length-1-n.lastIndexOf("/");r=a,i=0;continue}}else if(n.length===2||n.length===1){n="",s=0,r=a,i=0;continue}}if(e){if(n.length>0)n+="/..";else n="..";s=2}}else{if(n.length>0)n+="/"+t.slice(r+1,a);else n=t.slice(r+1,a);s=a-r-1}r=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return n}function zi(t,e){var n=e.dir||e.root,s=e.base||(e.name||"")+(e.ext||"");if(!n)return s;if(n===e.root)return n+s;return n+t+s}function un(){var t="",e=!1,n;for(var s=arguments.length-1;s>=-1&&!e;s--){var r;if(s>=0)r=arguments[s];else{if(n===void 0)n=process.cwd();r=n}if(oe(r),r.length===0)continue;t=r+"/"+t,e=r.charCodeAt(0)===47}if(t=Os(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function Cs(t){if(oe(t),t.length===0)return".";var e=t.charCodeAt(0)===47,n=t.charCodeAt(t.length-1)===47;if(t=Os(t,!e),t.length===0&&!e)t=".";if(t.length>0&&n)t+="/";if(e)return"/"+t;return t}function As(t){return oe(t),t.length>0&&t.charCodeAt(0)===47}function Rs(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var n=arguments[e];if(oe(n),n.length>0)if(t===void 0)t=n;else t+="/"+n}if(t===void 0)return".";return Cs(t)}function Fi(t,e){if(oe(t),oe(e),t===e)return"";if(t=un(t),e=un(e),t===e)return"";var n=1;for(;n<t.length;++n)if(t.charCodeAt(n)!==47)break;var s=t.length,r=s-n,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,c=r<a?r:a,l=-1,f=0;for(;f<=c;++f){if(f===c){if(a>c){if(e.charCodeAt(i+f)===47)return e.slice(i+f+1);else if(f===0)return e.slice(i+f)}else if(r>c){if(t.charCodeAt(n+f)===47)l=f;else if(f===0)l=0}break}var h=t.charCodeAt(n+f),p=e.charCodeAt(i+f);if(h!==p)break;else if(h===47)l=f}var u="";for(f=n+l+1;f<=s;++f)if(f===s||t.charCodeAt(f)===47)if(u.length===0)u+="..";else u+="/..";if(u.length>0)return u+e.slice(i+l);else{if(i+=l,e.charCodeAt(i)===47)++i;return e.slice(i)}}function Ni(t){return t}function Is(t){if(oe(t),t.length===0)return".";var e=t.charCodeAt(0),n=e===47,s=-1,r=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!r){s=i;break}}else r=!1;if(s===-1)return n?"/":".";if(n&&s===1)return"//";return t.slice(0,s)}function Ms(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');oe(t);var n=0,s=-1,r=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var c=t.charCodeAt(i);if(c===47){if(!r){n=i+1;break}}else{if(a===-1)r=!1,a=i+1;if(o>=0)if(c===e.charCodeAt(o)){if(--o===-1)s=i}else o=-1,s=a}}if(n===s)s=a;else if(s===-1)s=t.length;return t.slice(n,s)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!r){n=i+1;break}}else if(s===-1)r=!1,s=i+1;if(s===-1)return"";return t.slice(n,s)}}function Di(t){oe(t);var e=-1,n=0,s=-1,r=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!r){n=o+1;break}continue}if(s===-1)r=!1,s=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||s===-1||i===0||i===1&&e===s-1&&e===n+1)return"";return t.slice(e,s)}function $i(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return zi("/",t)}function Hi(t){oe(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var n=t.charCodeAt(0),s=n===47,r;if(s)e.root="/",r=1;else r=0;var i=-1,o=0,a=-1,c=!0,l=t.length-1,f=0;for(;l>=r;--l){if(n=t.charCodeAt(l),n===47){if(!c){o=l+1;break}continue}if(a===-1)c=!1,a=l+1;if(n===46){if(i===-1)i=l;else if(f!==1)f=1}else if(i!==-1)f=-1}if(i===-1||a===-1||f===0||f===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&s)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&s)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(s)e.dir="/";return e}var Ui="/",Pi=":",Ba=((t)=>(t.posix=t,t))({resolve:un,normalize:Cs,isAbsolute:As,join:Rs,relative:Fi,_makeLong:Ni,dirname:Is,basename:Ms,extname:Di,format:$i,parse:Hi,sep:Ui,delimiter:Pi,win32:null,posix:null});class ht extends Error{line;column;source;file;constructor(t,e,n,s=1,r){super(t),this.name="AsmError",this.line=e,this.source=n,this.column=s,this.file=r}}function Tt(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var Wi={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},pn={B:0,D:1,H:2,SP:3},zs={B:0,D:1,H:2,PSW:3},dn={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},mn={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},gn={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},kn={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},Xn=new Set([...Object.keys(dn),...Object.keys(mn),...Object.keys(gn),...Object.keys(kn),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),Bi={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},Xi=new Set(["PSW","B","D","H"]);function ji(t,e,n){let s=[];for(let r=t.length-1;r>=0;r--)s.push({text:`	POP ${t[r]}`,orig:e,file:n});return s.push({text:"\tRET",orig:e,file:n}),s}function Ps(t,e){let n={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return Ws(t,e?.file,n)}function Ws(t,e,n){let s=t.split(`
`),r=[],i=[],o=null;for(let a=0;a<s.length;a++){let c=s[a],l=a+1,f=jn(c).trim(),h=f.match(/^\.?include\s+(.+)$/i);if(h){let m=h[1].trim(),k=m.match(/^"([^"]*)"$/),y=m.match(/^'([^']*)'$/),g=k?.[1]??y?.[1];if(g===void 0)throw new ht('include requires a quoted filename, e.g. include "foo.inc"',l,c,Tt(c),e);if(!n.readInclude)throw new ht("include is not supported in this environment",l,c,Tt(c),e);let d;try{d=n.readInclude(g,e)}catch(E){throw new ht(`cannot read include "${g}": ${E.message}`,l,c,Tt(c),e)}if(n.includeStack.includes(d.resolvedFile)){let E=[...n.includeStack,d.resolvedFile].join(" -> ");throw new ht(`circular include: ${E}`,l,c,Tt(c),e)}n.includeStack.push(d.resolvedFile);let _=Ws(d.source,d.resolvedFile,n);n.includeStack.pop(),r.push(..._);continue}let p=f.match(/^\.?if\s+(\S+)\s*$/i);if(p){let m=p[1].toUpperCase(),k=Bi[m];if(!k)throw new ht(`unknown .if condition: ${p[1]}`,l,c,Tt(c),e);let y=n.counter.n++;i.push({id:y,sawElse:!1,line:l,source:c}),r.push({text:`	${k} @_if_${y}_else`,orig:l,file:e});continue}if(/^\.?else\s*$/i.test(f)){let m=i[i.length-1];if(!m)throw new ht(".else without .if",l,c,Tt(c),e);if(m.sawElse)throw new ht("duplicate .else",l,c,Tt(c),e);m.sawElse=!0,r.push({text:`	JMP @_if_${m.id}_exit`,orig:l,file:e}),r.push({text:`@_if_${m.id}_else:`,orig:l,file:e});continue}if(/^\.?endif\s*$/i.test(f)){let m=i.pop();if(!m)throw new ht(".endif without .if",l,c,Tt(c),e);let k=m.sawElse?"exit":"else";r.push({text:`@_if_${m.id}_${k}:`,orig:l,file:e});continue}let u=f.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(u&&!Xn.has(u[1].toUpperCase())){if(o)throw new ht("nested .proc not allowed",l,c,Tt(c),e);let m=u[1],k=u[2].trim(),y=[];if(k)for(let d of k.split(/[,\s]+/)){if(!d)continue;let _=d.toUpperCase();if(!Xi.has(_))throw new ht(`invalid .proc register: ${d} (expected PSW, B, D, or H)`,l,c,Tt(c),e);y.push(_)}let g=n.procCounter.n++;o={regs:y,line:l,source:c,exitLabel:`__proc_${g}_exit`,returnUsed:!1},r.push({text:`${m}:`,orig:l,file:e});for(let d of y)r.push({text:`	PUSH ${d}`,orig:l,file:e});continue}if(/^\.proc(\s|$)/i.test(f)||/^proc\s+\S/i.test(f))throw new ht(".proc requires a label",l,c,Tt(c),e);if(/^\.?endp\s*$/i.test(f)){if(!o)throw new ht(".endp without .proc",l,c,Tt(c),e);if(o.returnUsed)r.push({text:`${o.exitLabel}:`,orig:l,file:e});r.push(...ji(o.regs,l,e)),o=null;continue}if(/^\.?return\s*$/i.test(f)){if(!o)throw new ht(".return outside .proc",l,c,Tt(c),e);if(o.regs.length===0)r.push({text:"\tRET",orig:l,file:e});else o.returnUsed=!0,r.push({text:`	JMP ${o.exitLabel}`,orig:l,file:e});continue}r.push({text:c,orig:l,file:e})}if(i.length){let a=i[i.length-1];throw new ht(".if without .endif",a.line,a.source,Tt(a.source),e)}if(o)throw new ht(".proc without .endp",o.line,o.source,Tt(o.source),e);return r}var Fs=10;function _n(t){let e=jn(t),n=[],s=0,r=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(r){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)r=!1;continue}if(a==='"'||a==="'"){r=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let c=o+3;while(c<e.length&&e[c]===" ")c++;let l=c;if(e[c]===".")c++;let f=c;while(f<e.length&&/\w/.test(e[f]))f++;if(f===c)continue;let h=e.slice(l,f).toUpperCase();if(h.startsWith("."))h=h.slice(1);if(!Xn.has(h))continue;n.push(e.slice(s,o)),s=o+2,o+=2}if(n.push(e.slice(s)),n.length>Fs)throw Error(`too many statements on one line (max ${Fs})`);return n}function Bs(t){if(t in dn)return 1;if(t in mn)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in gn)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in kn)return 3;throw Error(`unknown mnemonic: ${t}`)}var bn={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Xs(t){let e=t.slice(1,-1),n=[];for(let s=0;s<e.length;s++){let r=e[s];if(r==="\\"){if(s+1>=e.length)throw Error("dangling '\\' in string");let i=e[s+1];if(!(i in bn))throw Error(`unknown escape sequence '\\${i}'`);n.push(bn[i]),s++}else n.push(r.charCodeAt(0))}return n}function jn(t){let e=!1,n="";for(let s=0;s<t.length;s++){let r=t[s];if(e){if(r==="\\"&&s+1<t.length){s++;continue}if(r===n)e=!1}else if(r==='"'||r==="'")e=!0,n=r;else if(r===";")return t.slice(0,s)}return t}function Yi(t){let e=[],n="",s=!1,r="";for(let i=0;i<t.length;i++){let o=t[i];if(s){if(n+=o,o==="\\"&&i+1<t.length){n+=t[i+1],i++;continue}if(o===r)s=!1}else if(o==='"'||o==="'")s=!0,r=o,n+=o;else if(o===",")e.push(n.trim()),n="";else n+=o}if(n.trim())e.push(n.trim());return e}var qi=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function js(t){if(t.startsWith(".")&&qi.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Ns=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function Ds(t){return Xn.has(js(t).toUpperCase())}function xn(t){let e=jn(t).trim();if(!e)return{operands:[]};let n,s=e.indexOf(":");if(s>0&&Ns.test(e.slice(0,s).trim()))n=e.slice(0,s).trim(),e=e.slice(s+1).trim();if(!e)return{label:n,operands:[]};let r=e.search(/\s/),i=r<0?e:e.slice(0,r),o=r<0?"":e.slice(r).trim();if(!n&&o&&Ns.test(i)&&!Ds(i)){let c=o.match(/^\S+/)?.[0]??"";if(Ds(c))n=i,r=o.search(/\s/),i=r<0?o:o.slice(0,r),o=r<0?"":o.slice(r).trim()}let a=js(i);if(n&&a.toUpperCase()==="EQU")return{label:n,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:n,mnemonic:a,operands:o?Yi(o):[]}}function Ki(t){let e=[],n=0;while(n<t.length){let s=t[n];if(/\s/.test(s)){n++;continue}if(s==="'"&&n+3<t.length&&t[n+1]==="\\"&&t[n+3]==="'"){let r=t[n+2];if(!(r in bn))throw Error(`unknown escape sequence '\\${r}'`);e.push({kind:"num",val:bn[r]}),n+=4;continue}if(s==="'"&&n+2<t.length&&t[n+2]==="'"){e.push({kind:"num",val:t.charCodeAt(n+1)}),n+=3;continue}if(s==="$"){e.push({kind:"id",val:"$"}),n++;continue}if(s==="@"){let r=n+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===n+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(n,r)}),n=r;continue}if(s==="."){let r=n+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===n+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(n,r)}),n=r;continue}if(/[0-9]/.test(s)){let r=n;while(r<t.length&&/[0-9A-Za-z_]/.test(t[r]))r++;let i=t.slice(n,r);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);n=r;continue}if(/[A-Za-z_]/.test(s)){let r=n;while(r<t.length&&/\w/.test(t[r]))r++;e.push({kind:"id",val:t.slice(n,r)}),n=r;continue}if(s==="<"&&t[n+1]==="<"){e.push({kind:"op",val:"<<"}),n+=2;continue}if(s===">"&&t[n+1]===">"){e.push({kind:"op",val:">>"}),n+=2;continue}if("+-*/%&|^~()".includes(s)){e.push({kind:"op",val:s}),n++;continue}throw Error(`unexpected character in expression: '${s}'`)}return e}function Ct(t,e,n=0,s=""){let r=Ki(t),i=0;function o(){return r[i]}function a(){return r[i++]}function c(d){let _=o();return _!==void 0&&_.kind==="op"&&_.val===d}function l(){let d=o();if(!d)throw Error("unexpected end of expression");if(d.kind==="num")return a(),d.val;if(d.kind==="id"){a();let _=d.val;if(_==="$")return n;let E=_.toUpperCase();if(E==="LOW"||E==="HIGH"){if(!c("("))throw Error(`${E} requires parentheses`);a();let Y=y();if(!c(")"))throw Error("expected ')'");return a(),E==="LOW"?Y&255:Y>>8&255}let S=_;if(S.startsWith("@")||S.startsWith(".")){if(!s)throw Error(`local label without scope: ${_}`);S=s+S}let L=S.toUpperCase();if(e.has(L))return e.get(L);throw Error(`unknown symbol: ${_}`)}if(d.kind==="op"&&d.val==="("){a();let _=y();if(!c(")"))throw Error("expected ')'");return a(),_}throw Error(`unexpected token: ${d.val}`)}function f(){if(c("-"))return a(),-f()&65535;if(c("+"))return a(),f();if(c("~"))return a(),~f()&65535;return l()}function h(){let d=f();while(c("*")||c("/")||c("%")){let _=a().val,E=f();if(_==="*")d=d*E&65535;else if(_==="/")d=Math.trunc(d/E)&65535;else d=d%E&65535}return d}function p(){let d=h();while(c("+")||c("-")){let _=a().val,E=h();d=_==="+"?d+E&65535:d-E&65535}return d}function u(){let d=p();while(c("<<")||c(">>")){let _=a().val,E=p();d=_==="<<"?d<<E&65535:d>>>E&65535}return d}function m(){let d=u();while(c("&"))a(),d=d&u();return d}function k(){let d=m();while(c("^"))a(),d=(d^m())&65535;return d}function y(){let d=k();while(c("|"))a(),d=(d|k())&65535;return d}let g=y();if(i<r.length)throw Error(`unexpected token: ${r[i].val}`);return g}function It(t,e,n){if(e.length!==n)throw Error(`${t} takes ${n} operand${n===1?"":"s"}, got ${e.length}`)}function $e(t,e){let n=Wi[e.toUpperCase()];if(n===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return n}function ge(t,e,n){let s=Object.keys(n).join(" "),r=n[e.toUpperCase()];if(r===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${s})`);return r}function hn(t,e){let n=e>=65280&&e<=65535;if(e<-128||e>255&&!n)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function $s(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var Hs={B:0,D:1};function Ys(t,e,n,s=0,r=""){if(t in dn)return It(t,e,0),[dn[t]];if(t in mn)return It(t,e,1),[mn[t]|$e(t,e[0])];if(t in gn)return It(t,e,1),[gn[t],hn(t,Ct(e[0],n,s,r))];if(t in kn){It(t,e,1);let[i,o]=$s(t,Ct(e[0],n,s,r));return[kn[t],i,o]}if(t==="MOV"){It(t,e,2);let i=$e(t,e[0]),o=$e(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return It(t,e,2),[6|$e(t,e[0])<<3,hn(t,Ct(e[1],n,s,r))];if(t==="INR")return It(t,e,1),[4|$e(t,e[0])<<3];if(t==="DCR")return It(t,e,1),[5|$e(t,e[0])<<3];if(t==="LXI"){It(t,e,2);let[i,o]=$s(t,Ct(e[1],n,s,r));return[1|ge(t,e[0],pn)<<4,i,o]}if(t==="DAD")return It(t,e,1),[9|ge(t,e[0],pn)<<4];if(t==="INX")return It(t,e,1),[3|ge(t,e[0],pn)<<4];if(t==="DCX")return It(t,e,1),[11|ge(t,e[0],pn)<<4];if(t==="PUSH")return It(t,e,1),[197|ge(t,e[0],zs)<<4];if(t==="POP")return It(t,e,1),[193|ge(t,e[0],zs)<<4];if(t==="LDAX")return It(t,e,1),[10|ge(t,e[0],Hs)<<4];if(t==="STAX")return It(t,e,1),[2|ge(t,e[0],Hs)<<4];if(t==="IN")return It(t,e,1),[219,hn(t,Ct(e[0],n,s,r))];if(t==="OUT")return It(t,e,1),[211,hn(t,Ct(e[0],n,s,r))];if(t==="RST"){It(t,e,1);let i=Ct(e[0],n,s,r);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function qs(t,e,n=0,s=""){let r=[];for(let i of t){let o=n+r.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Xs(i))r.push(a);else r.push(Ct(i,e,o,s)&255)}return r}function Ks(t,e,n=0,s=""){let r=[];for(let i of t){let o=Ct(i,e,n+r.length,s)&65535;r.push(o&255,o>>8&255)}return r}function Vs(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Vi(t,e,n=0,s=""){let{count:r,fill:i}=Vs(t),o=Ct(r,e,n,s),a=Ct(i,e,n,s)&255;return Array(o).fill(a)}function Yn(t,e,n=0,s=""){let{count:r}=Vs(t);return Ct(r,e,n,s)}function Gs(t){let e=0;for(let n of t)if(n.startsWith('"')&&n.endsWith('"')&&n.length>=2||n.startsWith("'")&&n.endsWith("'")&&n.length>=2)e+=Xs(n).length;else e++;return e}function Zs(t,e){let n=Ps(t,e),s=new Map,r=[],i=0,o="",a=!1;for(let u=0;u<n.length&&!a;u++){let{text:m,orig:k,file:y}=n[u];try{for(let g of _n(m)){let d=xn(g);if(d.label){let E=d.label;if(E.startsWith("@")||E.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${E}`);E=o+E}else if(!d.isEqu)o=d.label;if(d.isEqu){Qs(s,r,E,d.operands[0],i,o,k,m,y);continue}qn(s,r,E,k,m,y),s.set(E.toUpperCase(),i)}if(!d.mnemonic)continue;let _=d.mnemonic.toUpperCase();if(_==="EQU")continue;if(_==="ORG"){i=Ct(d.operands[0],s,i,o);continue}if(_==="SECTION")continue;if(_==="END"){a=!0;break}if(_==="DB"){i+=Gs(d.operands);continue}if(_==="DW"){i+=d.operands.length*2;continue}if(_==="DS"){i+=Yn(d.operands,s,i,o);continue}i+=Bs(_)}}catch(g){if(g instanceof ht)throw g;throw new ht(g.message,k,m,Tt(m),y)}}tr(s,r);let c=[],l=null,f=new Set,h="",p=!1;for(let u=0;u<n.length&&!p;u++){let{text:m,orig:k,file:y}=n[u];try{for(let g of _n(m)){let d=xn(g);if(d.label&&!d.label.startsWith("@")&&!d.label.startsWith(".")&&!d.isEqu)h=d.label;if(d.isEqu||!d.mnemonic)continue;let _=d.mnemonic.toUpperCase();if(_==="EQU")continue;let E=l?l.start+l.data.length:0;if(_==="ORG"){if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);let L=Ct(d.operands[0],s,E,h);l={start:L,end:L,data:[]};continue}if(_==="SECTION"){if(!l)throw Error("SECTION before ORG");let L=d.operands[0];if(!L)throw Error("SECTION requires a name");if(f.has(L.toUpperCase()))throw Error(`duplicate section name: ${L}`);f.add(L.toUpperCase()),l.name=L;continue}if(_==="END"){p=!0;break}if(!l)throw Error("code before ORG");let S=_==="DB"?qs(d.operands,s,E,h):_==="DW"?Ks(d.operands,s,E,h):_==="DS"?Vi(d.operands,s,E,h):Ys(_,d.operands,s,E,h);l.data.push(...S)}}catch(g){if(g instanceof ht)throw g;throw new ht(g.message,k,m,Tt(m),y)}}if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);return c}var Us=20;function He(t){return t.toString(16).toUpperCase().padStart(4,"0")}function Gi(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Zi(t,e){return((t?t.padEnd(Math.max(Us,t.length+1)):"".padEnd(Us))+e).trimEnd()}function Js(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function qn(t,e,n,s,r,i){let o=n.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new ht(`duplicate symbol: ${n}`,s,r,Tt(r),i)}function Qs(t,e,n,s,r,i,o,a,c){qn(t,e,n,o,a,c);try{t.set(n.toUpperCase(),Ct(s,t,r,i))}catch(l){if(Js(l))e.push({name:n,expr:s,pc:r,lastLabel:i,orig:o,line:a,file:c});else throw l}}function tr(t,e){while(e.length>0){let n=!1,s=[];for(let r of e)try{t.set(r.name.toUpperCase(),Ct(r.expr,t,r.pc,r.lastLabel)),n=!0}catch(i){if(Js(i))s.push(r);else throw new ht(i.message,r.orig,r.line,Tt(r.line),r.file)}if(!n){let r=s[0];try{Ct(r.expr,t,r.pc,r.lastLabel)}catch(i){throw new ht(i.message,r.orig,r.line,Tt(r.line),r.file)}return}e.length=0,e.push(...s)}}function Ji(t){let e=new Map,n=[],s=0,r="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:c,file:l}=t[o];try{for(let f of _n(a)){let h=xn(f);if(h.label){let u=h.label;if(u.startsWith("@")||u.startsWith(".")){if(!r)throw Error(`local label without preceding normal label: ${u}`);u=r+u}else if(!h.isEqu)r=h.label;if(h.isEqu){Qs(e,n,u,h.operands[0],s,r,c,a,l);continue}qn(e,n,u,c,a,l),e.set(u.toUpperCase(),s)}if(!h.mnemonic)continue;let p=h.mnemonic.toUpperCase();if(p==="EQU")continue;if(p==="ORG"){s=Ct(h.operands[0],e,s,r);continue}if(p==="SECTION")continue;if(p==="END"){i=!0;break}if(p==="DB"){s+=Gs(h.operands);continue}if(p==="DW"){s+=h.operands.length*2;continue}if(p==="DS"){s+=Yn(h.operands,e,s,r);continue}s+=Bs(p)}}catch(f){if(f instanceof ht)throw f;throw new ht(f.message,c,a,Tt(a),l)}}return tr(e,n),e}function Qi(t,e){let n=Ps(t,e),s=Ji(n),r=[],i=0,o="",a=!1;for(let c=0;c<n.length;c++){let{text:l,orig:f,file:h}=n[c];if(a){r.push({orig:f,file:h,prefix:"",display:l,bytes:[]});continue}try{let p=_n(l);for(let u=0;u<p.length;u++){let m=p[u],k=u===0?l:"",y=xn(m);if(y.label&&!y.label.startsWith("@")&&!y.label.startsWith(".")&&!y.isEqu)o=y.label;if(y.isEqu){let _=Ct(y.operands[0],s,i,o);r.push({orig:f,file:h,prefix:"="+He(_),display:k,bytes:[]});continue}if(!y.mnemonic){if(y.label)r.push({orig:f,file:h,prefix:He(i)+":",display:k,addr:i,bytes:[]});else if(u===0)r.push({orig:f,file:h,prefix:"",display:k,bytes:[]});continue}let g=y.mnemonic.toUpperCase();if(g==="ORG"){i=Ct(y.operands[0],s,i,o),r.push({orig:f,file:h,prefix:He(i)+":",display:k,addr:i,bytes:[]});continue}if(g==="SECTION"){r.push({orig:f,file:h,prefix:"",display:k,bytes:[]});continue}if(g==="END"){r.push({orig:f,file:h,prefix:"",display:k,bytes:[]}),a=!0;break}if(g==="DS"){let _=Yn(y.operands,s,i,o);r.push({orig:f,file:h,prefix:He(i)+":",display:k,addr:i,bytes:[]}),i+=_;continue}let d=g==="DB"?qs(y.operands,s,i,o):g==="DW"?Ks(y.operands,s,i,o):Ys(g,y.operands,s,i,o);for(let _=0;_<d.length;_+=4){let E=d.slice(_,_+4),S=He(i+_)+": "+E.map(Gi).join(" ");r.push({orig:f,file:h,prefix:S,display:_===0?k:"",addr:i+_,bytes:E})}if(d.length===0)r.push({orig:f,file:h,prefix:He(i)+":",display:k,addr:i,bytes:[]});i+=d.length}}catch(p){if(p instanceof ht)throw p;throw new ht(p.message,f,l,Tt(l),h)}}return r}function Kn(t,e){return Qi(t,e).map((n)=>Zi(n.prefix,n.display)).join(`
`)}function to(t){let e=0,n=0;while(n<t.length-1){let i=t[n];e=e+i+(i<<8)&65535,n+=1}let s=e&65280,r=e&255;return s|r+t[n]&255}function er(t,e,n,s,r=0){if(s==="bin")return t;let i=s==="pki"||s==="gam",o=new Uint8Array((i?5:4)+t.length+r+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=n>>8&255,o[a++]=n&255,o.set(t,a),a+=t.length+r;let c=to(t);return o[a++]=230,o[a++]=c>>8&255,o[a++]=c&255,o}var At={k:"void"},at={k:"int",size:1,signed:!1},en={k:"int",size:1,signed:!0},j={k:"int",size:2,signed:!0},w={k:"int",size:2,signed:!1},_e={k:"int",size:4,signed:!0},ue={k:"int",size:4,signed:!1},yn={k:"int",size:1,signed:!1,bool:!0},$t=(t)=>({k:"ptr",to:t});function R(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return R(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var _t=(t)=>t.k==="int"||t.k==="ptr",K=(t)=>t.k==="int"&&t.size===4,Lt=(t)=>t.k==="int"&&t.signed;function ke(t,e){if(t.k==="int"&&e.k==="int")return t.size===e.size&&t.signed===e.signed&&!t.bool===!e.bool;if(t.k==="ptr"&&e.k==="ptr")return ke(t.to,e.to);if(t.k==="arr"&&e.k==="arr")return ke(t.of,e.of)&&(t.n<0||e.n<0||t.n===e.n);if(t.k==="struct"&&e.k==="struct")return t.tag===e.tag;if(t.k==="func"&&e.k==="func"){if(!ke(t.ret,e.ret))return!1;return!!t.old||!!e.old||!t.variadic===!e.variadic&&t.params.length===e.params.length&&t.params.every((n,s)=>ke(n.t,e.params[s].t))}return t.k===e.k}function st(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return st(t.to)+"*";case"arr":return`${st(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${st(t.ret)}(${t.params.map((e)=>st(e.t)).join(", ")})`}}function Pe(t,e){if(K(e))return Lt(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(Lt(e))return(t&65535^32768)-32768;return t&65535}var O=(t,e=j)=>({k:"num",t:e,v:Pe(t,e)}),nn=(t)=>t.narrow!==void 0?1:R(t.t),nr=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||R(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function D(t,e){let n=t.t,s=n.k==="int"?n.bool?[0,1]:n.size===4?n.signed?[-2147483648,2147483647]:[0,4294967295]:n.size===1?n.signed?[-128,127]:[0,255]:n.signed?[-32768,32767]:[0,65535]:[0,65535],r=(i,o)=>i>=s[0]&&o<=s[1]?[i,o]:s;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:t.off===0&&e?.has(t.s)?r(...e.get(t.s)):s;case"cast":return r(...D(t.e,e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return r(...D(t.r,e));case"sel":{let[i,o]=D(t.a,e),[a,c]=D(t.b,e);return r(Math.min(i,a),Math.max(o,c))}case"neg":{let[i,o]=D(t.e,e);return r(-o,-i)}case"lcmp":return[-1,1];case"bin":{let[i,o]=D(t.l,e),[a,c]=D(t.r,e);switch(t.op){case"+":return r(i+a,o+c);case"-":return r(i-c,o-a);case"*":{let l=[i*a,i*c,o*a,o*c];return r(Math.min(...l),Math.max(...l))}case"&":if(a>=0&&i>=0)return[0,Math.min(o,c)];if(a>=0)return[0,c];if(i>=0)return[0,o];return s;case"|":case"^":{if(i<0||a<0)return s;let l=1;while(l<=Math.max(o,c))l*=2;return r(0,l-1)}case"<<":return a===c&&a>=0&&a<32&&i>=0?r(i*2**a,o*2**a):s;case">>":return i>=0?a===c&&a>=0&&a<32?[Math.floor(i/2**a),Math.floor(o/2**a)]:[0,o]:s;case"/":return i>=0&&a>0?[Math.floor(i/c),Math.floor(o/a)]:s;case"%":return i>=0&&a>0?[0,Math.min(o,c-1)]:s}}}return s}function Ht(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var we=(t,e)=>e(Ee(t,(n)=>we(n,e)));function Ee(t,e){let n=t;switch(t.k){case"deref":n={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":n={...t,l:e(t.l),r:e(t.r)};break;case"lop":n={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":n={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":n={...t,e:e(t.e)};break;case"sel":n={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":n={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":n={...t,l:e(t.l)};break;case"call":n={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:n={...t}}return n}function Wt(t,e){e(t);for(let n of Ht(t))Wt(n,e)}function tt(t,e,n){if(!t)return;n?.(t);let s=(r)=>r&&Wt(r,e);switch(t.k){case"expr":s(t.e);break;case"if":s(t.c),tt(t.a,e,n),tt(t.b,e,n);break;case"while":case"do":s(t.c),tt(t.body,e,n);break;case"for":tt(t.init,e,n),s(t.c),s(t.step),tt(t.body,e,n);break;case"block":t.list.forEach((r)=>tt(r,e,n));break;case"return":s(t.e);break;case"switch":s(t.e),tt(t.body,e,n);break;case"asm":t.args.forEach(s);break}}function Jt(t,e){let n=(r)=>we(r,e),s=(r)=>Jt(r,e);switch(t.k){case"expr":return{...t,e:n(t.e)};case"if":return{...t,c:n(t.c),a:s(t.a),b:t.b&&s(t.b)};case"while":case"do":return{...t,c:n(t.c),body:s(t.body)};case"for":return{...t,init:t.init&&s(t.init),c:t.c&&n(t.c),step:t.step&&n(t.step),body:s(t.body)};case"block":return{...t,list:t.list.map(s)};case"return":return{...t,e:t.e&&n(t.e)};case"switch":return{...t,e:n(t.e),body:s(t.body)};case"asm":return{...t,args:t.args.map(n)};default:return t}}var eo=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function dt(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&_t(t.s.t)))return!0;return eo.has(t.k)||!!(t.t.vol&&t.k==="deref")||Ht(t).some(dt)}function M(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:yt("!=",t,O(0,t.t.k==="ptr"?w:t.t))};if(t.k==="num")return O(t.v,e);if(t.k==="addr"&&R(e)===2)return{...t,t:e};if(R(t.t)===2&&R(e)===2&&t.k==="cast"&&R(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(K(t.t)){if(t.k==="cast"&&K(e))return M(t.e,e);if(!K(e)){if(t.k==="cast"&&_t(t.e.t))return M(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return M(H(t.op,M(t.l,w),M(t.r,w),w),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return M(t.r.v>15&&!dt(t.l)?O(0,w):H("<<",M(t.l,w),t.r,w),e);if(t.k==="neg"||t.k==="not")return M({...t,e:M(t.e,w),t:w},e);if(t.k==="sel")return{...t,a:M(t.a,e),b:M(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function sr(...t){if(t.every(([e,n])=>e>=0&&n<=65535))return w;if(t.every(([e,n])=>e>=-32768&&n<=32767))return j}function Ue(t,e,n,s){let r=t==="<<"||t===">>";if(e.k==="num"&&n.k==="num"){let c=e.v,l=n.v,f=r?l&255:0;switch(t){case"+":return O(c+l,s);case"-":return O(c-l,s);case"*":return O(Math.imul(c,l),s);case"&":return O(c&l,s);case"|":return O(c|l,s);case"^":return O(c^l,s);case"<<":return O(f>31?0:c<<f,s);case">>":return O(Math.floor(c/2**Math.min(f,40)),s);case"/":if(l)return O(Math.trunc(c/l),s);break;case"%":if(l)return O(c%l,s);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,n]=[n,e];let i={k:"bin",op:t,l:e,r:n,t:s},o=n.k==="num"&&n.v>=0&&n.v<16;if(!r||o){let c=sr(D(e),D(i),...r?[]:[D(n)]);if(c&&(c===w||t!=="/"&&t!=="%"||n.k==="num"&&n.v!==-1))return M(H(t,M(e,c),r?n:M(n,c),c),s)}if(n.k!=="num")return i;let a=n.v;if(t==="-")return Ue("+",e,O(-a,s),s);if(t==="+"||t==="|"||t==="^"||r){if(a===0)return M(e,s)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return Ue("+",e.l,O(e.r.v+a,s),s);if(t==="*"&&a===0&&!dt(e))return O(0,s);if((t==="*"||t==="/")&&a===1)return M(e,s);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return Ue("<<",e,O(Math.log2(a)),s);if(D(e)[0]>=0||!Lt(s)){if(t==="/")return Ue(">>",e,O(Math.log2(a)),s);if(t==="%")return Ue("&",e,O(a-1,s),s)}}if(t==="&"&&a===0&&!dt(e))return O(0,s);if(t==="&"&&(a|0)===-1)return M(e,s);return i}function H(t,e,n,s){if(K(s))return Ue(t,e,n,s);if(e.k==="num"&&n.k==="num"){let r=e.v,i=n.v,o=i&65535;switch(t){case"+":return O(r+i,s);case"-":return O(r-i,s);case"*":return O(Math.imul(r,i),s);case"&":return O(r&i,s);case"|":return O(r|i,s);case"^":return O(r^i,s);case"<<":return O(o>15?0:r<<o,s);case">>":return O(o>15?r<0?-1:0:r>>o,s);case"/":if(i)return O(Math.trunc(r/i),s);break;case"%":if(i)return O(r%i,s);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,n]=[n,e];if(t==="-"&&n.k==="num")return H("+",e,O(-n.v,j),s);if(t==="+"&&e.k!=="addr"&&n.k==="addr")[e,n]=[n,e];if(t==="+")if(n.k==="num"){if(n.v===0)return M(e,s);if(e.k==="addr")return{...e,t:s,off:e.off+n.v};let r=vn(e);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return H("+",r.l,O(r.r.v+n.v),s)}else{let r=vn(e),i=vn(n);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return H("+",H("+",e,i.l,s),i.r,s);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return H("+",H("+",r.l,n,s),r.r,s)}if(n.k==="num"){let r=n.v&65535;if(t==="*"){if(r===0)return dt(e)?{k:"comma",l:e,r:O(0,s),t:s}:O(0,s);if(r===1)return M(e,s);let i=vn(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return H("+",H("*",i.l,n,s),O(i.r.v*n.v),s);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return H("*",i.l,O(Math.imul(i.r.v,n.v)),s);if((r&r-1)===0)return H("<<",e,O(Math.log2(r)),s)}if(t==="<<"||t===">>"){if(r===0)return M(e,s);if(t==="<<"&&r>15&&!dt(e))return O(0,s)}if((t==="/"||t==="%")&&n.v>0&&(D(e)[0]>=0||!Lt(s))&&(r&r-1)===0)return t==="/"?H(">>",e,O(Math.log2(r)),s):H("&",e,O(r-1),s);if(t==="&"){if(r===0&&!dt(e))return O(0,s);let[i,o]=D(e);if(r===65535||i>=0&&(r+1&r)===0&&o<=r)return M(e,s)}if((t==="|"||t==="^")&&r===0)return M(e,s);if(t==="/"&&n.v===1)return M(e,s)}return{k:"bin",op:t,l:e,r:n,t:s}}function vn(t){while(t.k==="cast"&&R(t.t)===2&&R(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var no={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},Vn={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function yt(t,e,n){if(e.k==="num"&&n.k!=="num")return yt(no[t],n,e);let[s,r]=D(e),[i,o]=D(n);if(!dt(e)&&!dt(n)){let a=O(1),c=O(0);if(r<i)return t==="<"||t==="<="||t==="!="?a:c;if(s>o)return t===">"||t===">="||t==="!="?a:c;if(r<=i&&t==="<=")return a;if(r<=i&&t===">")return c;if(s>=o&&t===">=")return a;if(s>=o&&t==="<")return c;if(s===r&&i===o&&s===i)return t==="=="||t==="<="||t===">="?a:c}if(K(e.t)){let a=sr([s,r],[i,o]);if(a)return yt(t,M(e,a),M(n,a))}if(n.k==="num"){if(t===">"&&n.v<32767)return yt(">=",e,{...n,v:n.v+1});if(t==="<="&&n.v<32767)return yt("<",e,{...n,v:n.v+1});if(t===">="&&n.v===1&&s>=0)return yt("!=",e,{...n,v:0});if(t==="<"&&n.v===1&&s>=0)return yt("==",e,{...n,v:0});let a=e.k==="cast"?e.e:e;if(n.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:Te(a)}return{k:"cmp",op:t,l:e,r:n,t:j}}function Te(t){if(t.k==="num")return O(t.v?0:1);if(t.k==="cmp")return{...t,op:Vn[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:j}}var Q=1;var Qn=8,Qt=16;var be=256,Se=512,Ut=6,rt=24,q=96,mt=384,ae=511,Bt={a:1,b:2,c:4,d:8,e:16,h:32,l:64},re={b:6,d:24,h:96,sp:0,psw:385},bt={...Bt,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},Ot=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function wn(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return Ot(e)}e=(e&65535^32768)-32768;let n=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${n})`:t.part==="hi"?`HIGH(${n})`:n}var En="m",ar=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),ts=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),Jn={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},es={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},te=(t)=>t.op[0]==="j"&&t.op!=="jmp",Tn=(t)=>t.op[0]==="r"&&t.op.slice(1)in Jn;var sn=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",Gn=(t)=>t===void 0?0:t===En?96:Bt[t]??0,Zn=(t)=>t===void 0||t===En?0:Bt[t]??0,rr=new WeakMap;function Nt(t){let e=rr.get(t);if(!e)rr.set(t,e=so(t));return e}function so(t){let{op:e,a:n,b:s}=t,r=(i,o)=>({uses:i,defs:o});if(e==="nop")return r(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return r(0,0);if(e==="save")return r(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return r(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return r(Gn(s)|(n===En?96:0),Zn(n));if(e==="mvi")return r(n===En?96:0,Zn(n));if(e==="lxi")return r(0,re[n]);if(e==="lda")return r(0,1);if(e==="sta")return r(1,0);if(e==="lhld")return r(0,96);if(e==="shld")return r(96,0);if(e==="ldax")return r(re[n],1);if(e==="stax")return r(1|re[n],0);if(e==="xchg")return r(120,120);if(e==="xthl")return r(96,96);if(ar.has(e)){let i=1|Gn(n);if(n==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return r(i,(e==="cmp"?0:1)|384)}if(ts.has(e))return r(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return r(Gn(n),Zn(n)|128);if(e==="inx"||e==="dcx")return r(re[n],re[n]);if(e==="dad")return r(96|re[n],352);if(e==="rlc"||e==="rrc")return r(1,257);if(e==="ral"||e==="rar")return r(257,257);if(e==="cma")return r(1,1);if(e==="daa")return r(385,385);if(e==="stc")return r(0,256);if(e==="cmc")return r(256,256);if(e==="push")return r(n==="psw"&&t.asm===void 0?1:re[n],0);if(e==="pop")return r(0,re[n]);if(e==="sphl")return r(96,0);if(e==="pchl")return t.targets?r(96,0):r(511,511);if(e==="in")return r(0,1);if(e==="out")return r(1,0);if(e==="jmp")return r(t.uses??0,t.defs??0);if(e==="ret")return r(t.uses??0,0);if(e==="call")return r(t.uses??511,t.defs??511);if(te(t))return r((Jn[e.slice(1)]??384)|(t.uses??0),t.defs??0);if(Tn(t))return r((Jn[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return r(0,0);return r(511,511)}var ir={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function ns(t){if(t.op==="save")return t.list.reduce((e,n)=>e+(n==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,n)=>e+(n==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in ir)return ir[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(ar.has(t.op))return t.a==="m"?7:4;if(ts.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(te(t))return 10;if(Tn(t))return 8;return 4}var ro=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function We(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,n)=>e+(n==="bc"?1:4),0);if(ro.has(t.op)||te(t))return 3;if(t.op==="mvi"||ts.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var io=3,Sn=(t)=>t.reduce((e,n)=>e+ns(n)+io*We(n),0);function ss(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let n=Nt(t);return e&~n.defs|n.uses}var or=new WeakMap;function cr(t){let e=or.get(t);if(!e){e={defs:0,exposed:0};let n=new Map,s=0;for(let r=t.length-1;r>=0;r--){let i=t[r],o=Nt(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")n.set(i.to,s);else if(sn(i))s=n.get(i.to??"")??0;else if(te(i))s|=n.get(i.to)??0;s=ss(i,s)}e.exposed=s,or.set(t,e)}return e}var ce=(t)=>cr(t).defs,Ln=(t)=>cr(t).exposed;function lr(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(wn(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(wn(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var v=(t,e,n)=>({op:t,a:e,b:n}),x=(t,e)=>({op:"mov",a:t,b:e}),it=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),ft=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),gt=(t,e)=>({op:t,imm:{n:e&255}}),vt=(t)=>({op:"label",to:t}),lt=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var Be=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{Be.set(t,96+e),Be.set(t.toLowerCase(),96+e)});Be.set("Ё",101);Be.set("ё",101);var oo={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(oo))Be.set(t,e);function fr(t,e){let n=t.codePointAt(0);if(n<128)return e&&t>="a"&&t<="z"?n-32:n;return Be.get(t)}class Mt extends Error{file;line;constructor(t,e,n){super(t);this.file=e;this.line=n}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var ao=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],co={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63},ur={"<:":"[",":>":"]","<%":"{","%>":"}","%:":"#"};function lo(t){let e=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)$/.exec(t);if(!e)return{bad:/^(\d+\.|\.\d|\d+[eE])/.test(t)?"floating point is not supported":`bad number ${t}`};let n=e[1],s=n.length>1&&/^0\d/.test(n);if(s&&/[89]/.test(n))return{bad:`bad digit in the octal number ${n}`};let r=s?parseInt(n,8):Number(n);if(r>4294967295)return{bad:`${n} does not fit in 32 bits`};if(/ll/i.test(e[2]))return{bad:"long long is not supported"};let i=/u/i.test(e[2]),o=n[0]!=="0"&&!i,a=/l/i.test(e[2])||r>65535||o&&r>32767;return{v:r,uns:i||r>(a?2147483647:32767),long:a}}function xe(t,e,n={}){let s=[],r=t;if(/\\\r?\n/.test(t)){let k=0;r=t.replace(/\\\r?\n/g,(y,g)=>(s.push({at:g-k,size:y.length}),k+=y.length,""))}let i=0,o=0,a=[],c=0,l=1,f=!0,h=!1,p=(k)=>{throw new Mt(k,e,l)},u=(k,y=l)=>{a.push({...k,file:e,line:y,first:f,space:h}),f=!1,h=!1},m=(k)=>{let y=[];for(let g=0;g<k.length;){if(k[g]==="\\"){let E=/^\\(?:x([0-9a-fA-F]{1,2})|([0-7]{1,3})|(.))/.exec(k.slice(g,g+4)),S=E[1]?parseInt(E[1],16):E[2]?parseInt(E[2],8)&255:co[E[3]];if(S===void 0)return{data:y,bad:E[3]==="x"?"bad \\x escape":`unknown escape \\${E[3]}`};y.push(S),g+=E[0].length;continue}let d=String.fromCodePoint(k.codePointAt(g)),_=fr(d,!!n.upper);if(_===void 0)return{data:y,bad:`character "${d}" is not in the RK86 character set`};y.push(_),g+=d.length}return{data:y}};while(c<r.length){for(;i<s.length&&s[i].at<=c;i++)o+=s[i].size,l++;let k=r[c];if(k===`
`){if(!f&&a.at(-1).line!==l)a.at(-1).end=l;c++,l++,f=!0,h=!0;continue}if(k===" "||k==="\t"||k==="\r"||k==="\f"||k==="\uFEFF"){c++,h=!0;continue}if(r.startsWith("//",c)){while(c<r.length&&r[c]!==`
`)c++;continue}if(r.startsWith("/*",c)){let _=r.indexOf("*/",c+2);if(_<0)p("comment is not closed");for(;c<_;c++)if(r[c]===`
`)l++;c=_+2,h=!0;continue}let y=/^[A-Za-z_]\w*/.exec(r.slice(c,c+128));if(y){let _=y[0];c+=_.length;let E=a.at(-1)?.s==="#"&&a.at(-1)?.first;if((_==="asm"||_==="__asm")&&!E){let S=/^\s*\{/.exec(r.slice(c));if(S){let L=c+S[0].length+o;for(let F=i;F<s.length&&s[F].at<=c+S[0].length;F++)L+=s[F].size;let Y=L,ot=1,W="";for(;L<t.length;L++){let F=t[L];if(W){if(F===`
`)W="";else if(F==="\\")L++;else if(F===W)W=""}else if(F===";"||t.startsWith("//",L)){while(L<t.length&&t[L]!==`
`)L++;L--}else if(F==="'"||F==='"')W=F;else if(F==="#"&&/\n[ \t]*$/.test(t.slice(Math.max(Y,L-40),L))&&/^#[ \t]*(if|el|endif)/.test(t.slice(L,L+40)))break;else if(F==="{")ot++;else if(F==="}"&&--ot===0)break}if(ot){u({k:"id",s:_,bad:"asm block is not closed"});continue}let Z=(F,I)=>t.slice(F,I).split(`
`).length-1,et=l+Z(c+o,Y);l=et+Z(Y,L),u({k:"asm",s:t.slice(Y,L).replace(/\\\r?\n/g,`
`)},et);for(;i<s.length&&s[i].at+o<L;i++)o+=s[i].size;c=L+1-o;continue}}u({k:"id",s:_});continue}if(y=/^\.?\d(?:[\w.]|(?<=^[\d.]+[eE])[-+])*/.exec(r.slice(c,c+128)),y){c+=y[0].length,u({k:"num",s:y[0],...lo(y[0])});continue}if(k==='"'||k==="'"){let _=r.indexOf(`
`,c)<0?r.length:r.indexOf(`
`,c),E=c+1;while(E<_&&r[E]!==k)E+=r[E]==="\\"?2:1;if(E>=_){u({k:"op",s:r.slice(c,_),bad:`missing ${k}`}),c=_;continue}let{data:S,bad:L}=m(r.slice(c+1,E)),Y=r.slice(c,++E);if(c=E,k==='"')u({k:"str",s:Y,data:S,bad:L});else u({k:"chr",s:Y,v:S[0],bad:L??(S.length===1?void 0:"a character constant must hold one character")});continue}let g=r.slice(c,c+2),d=ao.find((_)=>r.startsWith(_,c))??(g in ur?g:String.fromCodePoint(r.codePointAt(c)));c+=d.length,u({k:"op",s:ur[d]??d,bad:/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(d)?void 0:`unexpected character "${d}"`})}return a}class ve extends Error{}var fo=["a","e","c","l","d","b"],uo=["hl","de","bc"];function pr(t,e){let n=0;for(let s of t.params)if(s.reg)n|=bt[s.reg];return t.params.map((s,r)=>{if(s.reg)return{r:s.reg};let i=(R(s.t)===1?fo.slice(0,3):uo).find((o)=>!(bt[o]&n));if(!i)return{slot:e?.def?.params[r]};return n|=bt[i],{r:i}})}function rn(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(R(t.ret)===1?"a":"hl")}var Xe={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},po={__mul:{uses:q|rt,defs:Q|q|mt,extra:500},__mul8:{uses:Q|rt,defs:Q|rt|q|mt,extra:300},__udiv:{uses:q|rt,defs:Q|rt|q|mt,extra:750},__sdiv:{uses:q|rt,defs:Q|rt|q|mt,extra:850},__smod:{uses:q|rt,defs:Q|rt|q|mt,extra:850},__sdivmod:{uses:q|rt,defs:Q|rt|q|mt,extra:900},__div8:{uses:Q|Qt,defs:Q|Qn|mt,extra:400},__shl:{uses:q|Q,defs:Q|q|mt,extra:80},__shr:{uses:q|Q,defs:Q|q|Qt|mt,extra:200},__sar:{uses:q|Q,defs:Q|q|Qt|mt,extra:220},__shl8:{uses:Q|Qt,defs:Q|Qt|mt,extra:80},__shr8:{uses:Q|Qt,defs:Q|Qt|mt,extra:100},__scmp:{uses:q|rt,defs:Q|mt,extra:40},__copy:{uses:q|rt|Ut,defs:Q|Ut|rt|q|mt,extra:500},__mulw:{uses:q|rt,defs:Q|rt|q|mt,extra:900},__mulsw:{uses:q|rt,defs:Q|rt|q|mt,extra:1050}},ho={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},Pt=(t)=>({op:"call",to:t,pure:t!=="__copy",...po[t]}),hr=~Ut,xt=(t)=>{let[e,n]=D(t);return e>=0&&n<=255},dr=(...t)=>t.every(xt)||t.every((e)=>D(e)[0]>=-128&&D(e)[1]<=127),rs=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,ie=(t)=>{while(t.k==="cast"&&!rs(t)&&t.t.k!=="void")t=t.e;return t},zt=(t)=>{while(t.k==="cast"&&R(t.t)===2&&R(t.e.t)===2)t=t.e;return t},Xt=(t)=>t.k==="sym"?t.s.narrow!==void 0||R(t.t)===1:R(t.t)===1,mr=0,Rt=()=>"l_"+ ++mr,gr=()=>void(mr=0);class is{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,n,s){this.prog=t;this.info=e;this.alloc=n;this.compiled=s;this.def=e.def,this.ft=e.sym.t;for(let r of n.values())this.allocMask|=bt[r];for(let r of this.def.locals)if(!r.escaped&&!n.has(r))this.slots.set(r.asm,nn(r))}fail(t){throw new Mt(t,this.def.file,this.def.line)}best(t){let e,n=1/0;for(let s of t){if(!s)continue;let r=Sn(s);if(r<n)e=s,n=r}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(ce(t)&Ln(e)&hr)===0}keeps(t,e){return(ce(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let n=nr(t);return e?{...n,size:e}:n}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=ie(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[it("a",t.v)];case"addr":return[it("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[x("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:be},v("sbb","a"),gt("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),x("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:Q}]:[x("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),v("cma"),v("inr","a")];case"not":return[...this.g8(t.e),v("cma")];case"cast":if(rs(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return this.callFor(t,1);case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",q|rt,80)];case"sign":return[...this.high(t.e),v("ral"),v("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,n=zt(t.p);if(this.home(n)==="bc")return[{op:"ldax",a:"b",vol:e}];if(n.k==="inc"&&n.post&&Math.abs(n.d)<=2){let s=(r)=>Array.from({length:Math.abs(n.d)},()=>v(n.d>0?"inx":"dcx",r));if(this.home(n.l)==="bc")return[{op:"ldax",a:"b",vol:e},...s("b")];if(n.l.k==="sym")return[{op:"lhld",mem:this.mem(n.l)},{...x("a","m"),vol:e},...s("h"),{op:"shld",mem:this.mem(n.l)}]}return[...this.g16(n),{...x("a","m"),vol:e}]}high(t){if(t=zt(t),this.home(t)==="bc")return[x("a","b")];if(t.k==="sym"&&!Xt(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),x("a","h")]}operand(t,e,n){let s=Xe[t],r=ie(n),i=[];if(r.k==="num"){let c=r.v&255;if(t==="+"&&c===1&&e.length)i.push([...e,v("inr","a")]);if(t==="+"&&c===255&&e.length)i.push([...e,v("dcr","a")]);return i.push([...e,gt(s.imm,c)]),i}let o=this.home(r);if(o)return[[...e,v(s.reg,o==="bc"?"c":o)]];if(r.k==="reg"&&r.r!=="cy"&&r.r!=="zf"&&r.r!=="sp"){let c=r.r.at(-1);if(c!=="a"&&this.keeps(e,Bt[c]))return[[...e,v(s.reg,c)]]}if(r.k==="sym")i.push([...e,ft("h",this.addrImm(r)),{...v(s.reg,"m"),mem:this.mem(r,1),vol:this.mem(r).vol}]);if(r.k==="deref"){let c=this.g16(r.p);i.push(this.keeps(c,Q)&&this.after(e,c)&&[...e,...c,{...v(s.reg,"m"),vol:r.t.vol}])}let a=this.g8(r);if(this.after(a,e))i.push(this.keeps(e,Qt)&&[...a,x("e","a"),...e,v(s.reg,"e")]),i.push(this.keeps(e,Qn)&&[...a,x("d","a"),...e,v(s.reg,"d")]),i.push([...a,v("push","psw"),...e,v("pop","d"),v(s.reg,"d")]);if(this.after(e,a))i.push([...e,v("push","psw"),...a,x("e","a"),v("pop","psw"),v(s.reg,"e")]);return i}alu(t,e,n){let s=this.operand(t,this.g8(e),n);if(Xe[t].comm&&ie(n).k!=="num")s.push(...this.operand(t,this.g8(n),e));return this.best(s)}byteWise({op:t,l:e,r:n}){if(t in Xe||t==="<<")return!0;if(t===">>")return xt(e)||n.k==="num"&&n.v>=8&&n.v<16&&(n.v===8||D(e)[0]>=0);if(t==="*")return n.k==="num"&&(n.v&255)!==0;return xt(e)&&xt(n)}byteBin(t){let{op:e,l:n,r:s}=t,r=()=>[...this.g16(t),x("a","l")];if(e in Xe)return this.alu(e,n,s);if(e==="<<"||e===">>"){if(s.k!=="num"){if(e===">>"&&!xt(n))return r();return[...this.pairAE(n,s),Pt(e==="<<"?"__shl8":"__shr8")]}let i=s.v&65535,o=this.g8(n);if(e==="<<")return i>7?[...this.void(n),it("a",0)]:[...o,...Array.from({length:i},()=>v("add","a"))];if(xt(n))return i>7?[...this.void(n),it("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||D(n)[0]>=0))return[...this.high(n),...this.shiftRight8(i-8)];return r()}if(e==="*"){let i=[];if(s.k==="num"){let o=s.v&255,a=[...this.g8(n)],c=o.toString(2).slice(1);if(c.includes("1"))a.push(x("e","a"));for(let l of c)if(a.push(v("add","a")),l==="1")a.push(v("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(r());return this.best(i)}if(xt(n)&&xt(s))return[...this.pairAE(n,s),Pt("__div8"),...e==="%"?[x("a","d")]:[]];return r()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>v(e?"rlc":"rrc")),gt("ani",255>>t)]}pairAE(t,e){let n=this.g8(t),s=this.g8(e),r=ie(e),i=r.k==="num"?[it("e",r.v)]:this.home(r)?[x("e",this.home(r).at(-1))]:void 0;return this.best([i&&[...n,...i],this.keeps(n,Qt)&&this.after(s,n)&&[...s,x("e","a"),...n],this.after(n,s)&&[...n,v("push","psw"),...s,x("e","a"),v("pop","psw")]])}select(t,e){let n=Rt(),s=Rt();return[...this.cond(t.c,n,!1),...e(t.a),lt("",s),vt(n),...e(t.b),vt(s)]}materialize(t){let e=Rt(),n=this.cond(t,e,!0),s=n.at(-1);if(s&&te(s)&&s.to===e&&!n.slice(0,-1).some((i)=>i.to===e)){let i=n.slice(0,-1);if(s.op==="jc")return[...i,v("sbb","a"),gt("ani",1)];if(s.op==="jnc")return[...i,v("sbb","a"),v("inr","a")];return[...i,it("a",1),s,v("dcr","a"),vt(e)]}let r=Rt();return[...n,v("xra","a"),lt("",r),vt(e),it("a",1),vt(r)]}g16(t){t=zt(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(D(t)[0]>=0)return[x("l","a"),it("h",0)];return[x("l","a"),v("ral"),v("sbb","a"),x("h","a")]}word(t){if(Xt(t)){let e=this.home(t);if(e&&D(t)[0]>=0)return[x("l",e),it("h",0)];let n=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&D(t)[0]>=0)n.push([...this.g16(t.p),{...x("l","m"),vol:t.t.vol},it("h",0)]);return this.best(n)}switch(t.k){case"num":return[ft("h",t.v)];case"addr":return[ft("h",this.addrImm(t))];case"sym":return this.home(t)?[x("h","b"),x("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol,n=[[...this.g16(t.p),{...x("a","m"),vol:e},v("inx","h"),{...x("h","m"),vol:e},x("l","a")]],s=zt(t.p);if(s.k==="inc"&&s.post&&s.d===2&&this.home(s.l)==="bc")n.push([{op:"ldax",a:"b",vol:e},v("inx","b"),x("l","a"),{op:"ldax",a:"b",vol:e},v("inx","b"),x("h","a")]);let r=this.popWord(t);if(r)n.push([...r,v("xchg")]);return this.best(n)}case"reg":{if(t.r==="hl")return[{op:"nop",uses:q}];if(t.r==="sp")return[ft("h",0),v("dad","sp")];return[x("h",t.r[0]),x("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),v("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return this.callFor(t,2);case"sign":return[...this.g8(t),x("l","a"),x("h","a")];case"bin":{let e=this.wordBin(t);if(xt(t)&&this.byteWise(t))e.push([...this.g8(t),x("l","a"),it("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[x("a","h"),v("cma"),x("h","a"),x("a","l"),v("cma"),x("l","a")]}inDE(t){if(t=zt(t),t.k==="cast"&&R(t.t)===2){let s=t;while(s.k==="cast"&&R(s.t)===2)s=s.e;if(R(s.t)===1)t=s}if(t.k==="num")return[[ft("d",t.v)]];if(t.k==="addr")return[[ft("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:rt}]];let e=this.home(t);if(e==="bc")return[[x("d","b"),x("e","c")]];if(e&&D(t)[0]>=0)return[[x("e",e),it("d",0)]];let n=[[...this.g16(t),v("xchg")]];if(Xt(t)&&D(t)[0]>=0)n.push([...this.g8(t),x("e","a"),it("d",0)]);else if(Xt(t))n.push([...this.g8(t),x("e","a"),v("ral"),v("sbb","a"),x("d","a")]);else if(xt(t)&&(t.k!=="bin"||this.byteWise(t)))n.push([...this.g8(t),x("e","a"),it("d",0)]);if(t.k==="deref"&&!Xt(t)){let s=t.t.vol;n.push([...this.g16(t.p),{...x("e","m"),vol:s},v("inx","h"),{...x("d","m"),vol:s}]);let r=this.popWord(t);if(r)n.push(r)}return n}popWord(t,e="e",n="d"){let s=zt(t.p);if(s.k!=="inc"||!s.post||s.d!==2||s.l.k!=="sym"||this.home(s.l))return;let r=t.t.vol,i=this.mem(s.l);return[{op:"lhld",mem:i},{...x(e,"m"),vol:r},v("inx","h"),{...x(n,"m"),vol:r},v("inx","h"),{op:"shld",mem:i}]}two(t,e,n=!1){let s=[],r=(i,o)=>{let a=this.g16(i),c=this.g16(o);for(let l of this.inDE(o))s.push(this.keeps(a,rt)&&this.after(l,a)&&[...l,...a]),s.push(this.keeps(l,q)&&this.after(a,l)&&[...a,...l]);s.push(this.after(a,c)&&[...a,v("push","h"),...c,v("xchg"),v("pop","h")]),s.push(this.after(c,a)&&[...c,v("push","h"),...a,v("pop","d")]),s.push(this.keeps(c,rt)&&this.after(a,c)&&[...a,v("xchg"),...c,v("xchg")])};if(r(t,e),n)r(e,t);return this.best(s)}wordBin(t){let{op:e,l:n,r:s}=t,r=[],i=s.k==="num"?s.v&65535:-1,o=(a,c=a)=>[x("a","l"),v(a,"e"),x("l","a"),x("a","h"),v(c,"d"),x("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(n),c=(i^32768)-32768;if(Math.abs(c)<=4)r.push([...a,...Array.from({length:Math.abs(c)},()=>v(c>0?"inx":"dcx","h"))]);if((i&255)===0)r.push([...a,x("a","h"),gt("adi",i>>8),x("h","a")]);return r.push([...a,ft("d",i),v("dad","d")]),r}if(this.home(zt(s))==="bc")r.push([...this.g16(n),v("dad","b")]);if(this.home(zt(n))==="bc")r.push([...this.g16(s),v("dad","b")]);if(n.k==="addr"&&(n.s.align??0)>=256&&n.off===0&&R(n.s.t)<=256&&xt(s)){let a=this.home(ie(s));r.push([...a?[x("l",a.at(-1))]:[...this.g8(s),x("l","a")],it("h",{...this.addrImm(n),part:"hi"})])}return r.push([...this.two(n,s,!0),v("dad","d")]),r}case"-":return[[...this.two(n,s),...o("sub","sbb")]];case"&":case"|":case"^":{let a=Xe[e];if(i<0){if(xt(s)||xt(n)){let[l,f]=xt(s)?[n,s]:[s,n],h=[x("a","l"),v(a.reg,"e"),x("l","a")];if(e!=="&")r.push([...this.two(l,f),...h])}return r.push([...this.two(n,s,!0),...o(a.reg)]),r}let c=(l,f)=>{if(e==="&"?f===255:f===0)return[];if(e==="&"&&f===0)return[it(l,0)];if(e==="|"&&f===255)return[it(l,255)];return[x("a",l),gt(a.imm,f),x(l,"a")]};return[[...this.g16(n),...c("l",i&255),...c("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(n,s),Pt("__shl")]];if(i>15)return[[...this.void(n),ft("h",0)]];if(i>=8)r.push([...this.g8({k:"bin",op:"<<",l:n,r:O(i-8),t:w}),x("h","a"),it("l",0)]);return r.push([...this.g16(n),...Array.from({length:i},()=>v("dad","h"))]),r}case">>":{let a=D(n)[0]<0;if(i<0)return[[...this.shiftArgs(n,s),Pt(a?"__sar":"__shr")]];let c=this.g16(n);if(i>15&&!a)return[[...this.void(n),ft("h",0)]];if(!a){if(i>=8)return[[...this.high(n),...this.shiftRight8(i-8),x("l","a"),it("h",0)]];if(i===7)r.push([...c,v("dad","h"),x("l","h"),v("sbb","a"),gt("ani",1),x("h","a")]);let l=[x("a","h"),v("ora","a"),v("rar"),x("h","a"),x("a","l"),v("rar"),x("l","a")];if(i<=3)r.push([...c,...Array.from({length:i},()=>l).flat()])}else{if(i===8)r.push([...this.high(n),x("l","a"),v("ral"),v("sbb","a"),x("h","a")]);if(i>=15)r.push([...this.high(n),v("ral"),v("sbb","a"),x("l","a"),x("h","a")]);let l=[x("a","h"),v("ral"),x("a","h"),v("rar"),x("h","a"),x("a","l"),v("rar"),x("l","a")];if(i<=2)r.push([...c,...Array.from({length:i},()=>l).flat()])}return r.push([...c,it("a",Math.min(i,15)),Pt(a?"__sar":"__shr")]),r}case"*":{if(i>0){let l=i.toString(2).slice(1),f=[...this.g16(n)];if(l.includes("1"))f.push(x("d","h"),x("e","l"));for(let h of l)if(f.push(v("dad","h")),h==="1")f.push(v("dad","d"));r.push(f)}let[a,c]=xt(n)?[n,s]:[s,n];if(xt(a)){let l=this.g8(a);for(let f of this.inDE(c)){if(this.keeps(l,rt)&&this.after(f,l))r.push([...f,...l,Pt("__mul8")]);if(this.keeps(f,Q)&&this.after(l,f))r.push([...l,...f,Pt("__mul8")])}if(this.after(l,this.g16(c)))r.push([...l,v("push","psw"),...this.g16(c),v("xchg"),v("pop","psw"),Pt("__mul8")])}return r.push([...this.two(n,s,!0),Pt("__mul")]),r}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(D(n)[0]<0||D(s)[0]<0),c=this.two(n,s);if(a)return[[...c,Pt(e==="/"?"__sdiv":"__smod")]];return[[...c,Pt("__udiv"),...e==="%"?[v("xchg")]:[]]]}}}shiftArgs(t,e){let n=this.g16(t),s=this.g8(e);return this.best([this.keeps(n,Q)&&this.after(s,n)&&[...s,...n],this.keeps(s,q)&&this.after(n,s)&&[...n,...s],this.after(n,s)&&[...n,v("push","h"),...s,v("pop","h")]])}cond(t,e,n){let s=(r)=>[...r,lt(n?"nz":"z",e)];switch(t.k){case"num":return!!t.v===n?[lt("",e)]:[];case"lnot":return this.cond(t.e,e,!n);case"land":case"lor":{if(t.k==="land"!==n)return[...this.cond(t.l,e,n),...this.cond(t.r,e,n)];let r=Rt();return[...this.cond(t.l,r,!n),...this.cond(t.r,e,n),vt(r)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,n)];case"cast":if(rs(t)||R(t.t)>=R(t.e.t))return this.cond(t.e,e,n);break;case"cmp":return this.compare(n?t.op:Vn[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:be},lt(n?"c":"nc",e)];if(t.r==="zf")return[lt(n?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&Xt(t.l))return s(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return s([...this.inc(t,0),x("a","b"),v("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return s([...this.high(t.l),gt("ani",t.r.v>>8&255)]);break}return s(this.test(t))}test(t){if(t=zt(t),this.home(t)==="bc")return[x("a","b"),v("ora","c")];if(dr(t)||Xt(t))return[...this.g8(t),v("ora","a")];return[...this.g16(t),x("a","h"),v("ora","l")]}compare(t,e,n,s){if(e.k==="num"&&n.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,n,e,s);if(t==="=="||t==="!="){let a=lt(t==="=="?"z":"nz",s);if(n.k==="num"&&n.v===0)return[...this.test(e),a];if(dr(e,n))return[...this.best([this.alu("cmp",e,n),ie(n).k!=="num"&&this.alu("cmp",n,e)]),a];let c=[];if(n.k==="num"){let l=this.g16(e),f=n.v&65535;if(f<256)c.push([...l,x("a","l"),gt("xri",f),v("ora","h")]);if(f===65535)c.push([...l,x("a","h"),v("ana","l"),v("inr","a")]);if(65536-f<=3)c.push([...l,...Array.from({length:65536-f},()=>v("inx","h")),x("a","h"),v("ora","l")]);c.push([...l,ft("d",-f),v("dad","d"),x("a","h"),v("ora","l")])}else{let l=zt(n).k==="addr"?n:e,f=l===n?e:n,[h,p]=this.halves(l,"xri");if(h)c.push([...this.g16(f),x("a","l"),h,x("l","a"),x("a","h"),p,v("ora","l")]);c.push([...this.two(e,n,!0),x("a","l"),v("xra","e"),x("l","a"),x("a","h"),v("xra","d"),v("ora","l")])}return[...this.best(c),a]}if(n.k==="num"&&(t===">"||t==="<=")){let a=e.t.k==="int"&&e.t.signed?32767:65535;if(n.v===a)return t===">"?this.void(e):[...this.void(e),lt("",s)];n={...n,v:n.v+1},t=t===">"?">=":"<"}let r=e.t.k==="int"&&e.t.signed&&(D(e)[0]<0||D(n)[0]<0);if(xt(e)&&xt(n)){let a=[];if(t==="<"||t===">=")a.push([...this.alu("cmp",e,n),lt(t==="<"?"c":"nc",s)]);else a.push([...this.alu("cmp",n,e),lt(t===">"?"c":"nc",s)]);return this.best(a)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",n,e,s);let i=this.byteCompare(t,e,n,s),o=this.wideCompare(t,e,n,s,r);return i?this.best([i,o]):o}halves(t,e,n=e){let s=zt(t);if(s.k!=="addr"||s.s.local)return[void 0,void 0];let r=this.addrImm(s);return[{op:e,imm:{...r,part:"lo"}},{op:n,imm:{...r,part:"hi"}}]}byteCompare(t,e,n,s){let r=(u)=>{if(xt(u))return{b:u,k:0};let m=zt(u);if(m.k!=="bin"||m.op!=="+"&&m.op!=="-"||m.r.k!=="num"||!xt(m.l))return;let k=((m.r.v&65535^32768)-32768)*(m.op==="-"?-1:1);if(Math.abs(k)>255||k<0&&!(u.t.k==="int"&&u.t.signed))return;return{b:m.l,k}},i=r(e),o=r(n);if(!i||!o||i.k===0&&o.k===0)return;let a=i.k-o.k;if(Math.abs(a)>255)return;let c=Rt(),l=lt("c",a>0===(t==="<")?c:s),f=[...this.g8(i.b)];if(a!==0)f.push(gt(a>0?"adi":"sui",Math.abs(a)),l);let h=(u)=>{if(!u)return!1;let m=0;for(let k of u){if(k===l)return m===0;if(k.op==="push")m++;if(k.op==="pop")m--}return!0},p=this.operand("cmp",f,o.b).filter(h);if(!p.length)return;return[...this.best(p),lt(t==="<"?"c":"nc",s),vt(c)]}wideCompare(t,e,n,s,r){if(n.k==="num"){if(r&&n.v===0)return[...Xt(ie(e))&&D(ie(e))[0]<0&&D(e)[0]>=-128&&D(e)[1]<=127?this.g8(e):this.high(e),v("ora","a"),lt(t==="<"?"m":"p",s)];let h=this.g16(e),p=r?[x("a","h"),gt("xri",128),x("h","a")]:[],u=(n.v^(r?32768:0))&65535;if(u===0)return t==="<"?this.void(e):[...this.void(e),lt("",s)];let m=[[...h,...p,ft("d",-u),v("dad","d"),lt(t==="<"?"nc":"c",s)]],k=lt(t==="<"?"c":"nc",s);if(m.push([...h,...p,x("a","l"),gt("sui",u),x("a","h"),gt("sbi",u>>8),k]),(u&255)===0)m.push([...this.high(e),...r?[gt("xri",128)]:[],gt("cpi",u>>8),k]);return this.best(m)}let i=this.two(e,n),o=lt(t==="<"?"c":"nc",s),a=(h,p,u=this.two(h,p))=>[...u,x("a","l"),v("sub","e"),x("a","h"),v("sbb","d"),o];if(!r){let[h,p]=this.halves(n,"sui","sbi");return this.best([a(e,n,i),h&&[...this.g16(e),x("a","l"),h,x("a","h"),p,o]])}let c=-Math.min(D(e)[0],D(n)[0]),l=c<=3&&Math.max(D(e)[1],D(n)[1])+c<=65535,f=(h)=>H("+",M(h,w),O(c,w),w);return this.best([[...i,Pt("__scmp"),o],l&&a(f(e),f(n))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!dt(t))return[];let e=Rt();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),vt(e)]}}if(!dt(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return Xt(t)?this.g8(t):this.g16(t);return Ht(t).flatMap((e)=>this.void(e))}longCall(t,e,n){return{op:"call",to:t,uses:e,defs:Q|rt|q|mt,extra:n}}longOp({op:t,l:e,r:n}){let{name:s,r,extra:i}=ho[t];if(!n)return[...this.g16(e),this.longCall(s,q,i)];if(r==="count")return[...this.shiftArgs(e,n),this.longCall(s,q|Q,i)];return[...this.two(e,n),this.longCall(s,q|rt,i)]}longResult({e:t,lo:e,hi:n}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:n,t:t.t})];let s=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[x("b","h"),x("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),Pt(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...s(e),v("xchg"),...s(n)]}divmod(t){let e=(n,s)=>{if(n.k!=="sym")return this.fail("internal error: divmod target");let r=this.home(n);if(Xt(n))return[...s?[]:[x("a","l")],r?x(r,"a"):{op:"sta",mem:this.mem(n)}];if(r)return s?[x("c","a"),it("b",0)]:[x("b","h"),x("c","l")];return[...s?[x("l","a"),it("h",0)]:[],{op:"shld",mem:this.mem(n)}]};if(!t.signed&&xt(t.l)&&xt(t.r))return[...this.pairAE(t.l,t.r),Pt("__div8"),...e(t.q,!0),x("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),Pt(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...Xt(t.m)?[x("a","e"),...e(t.m,!0)]:[v("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:n,r:s}=t,r=Xt(n),i=()=>e===0?[]:r?e===1?[]:this.extend(n):e===1?[x("a","l")]:[];if(n.k==="reg")return[...this.toReg(s,n.r),...e===1?this.g8(n):e===2?this.g16(n):[]];let o=this.home(n),a=ie(s);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[it(o,a.v)];return[...this.g8(s),x(o,"a"),...i()]}if(o==="bc"){let p=zt(s);if(e===0&&p.k==="num")return[ft("b",p.v)];if(e===0&&p.k==="addr")return[ft("b",this.addrImm(p))];if(e===0&&Xt(zt(s.k==="cast"?s.e:s))&&xt(s))return[...this.g8(s),x("c","a"),it("b",0)];if(e===0&&p.k==="deref"&&!Xt(p))return this.popWord(p,"c","b")??[...this.g16(p.p),{...x("c","m"),vol:p.t.vol},v("inx","h"),{...x("b","m"),vol:p.t.vol}];return[...this.g16(s),x("b","h"),x("c","l"),...i()]}if(n.k==="sym"){let p=this.mem(n);return r?[...this.g8(s),{op:"sta",mem:p},...i()]:[...this.g16(s),{op:"shld",mem:p},...i()]}if(n.k!=="deref")return this.fail("internal error: assignment target");let c=n.t.vol,l=zt(n.p),f=(p)=>({...x("m",p),vol:c});if(r){let p=this.g8(s),u=[],m=this.g16(l);if(this.home(l)==="bc")u.push([...p,{op:"stax",a:"b",vol:c}]);if(l.k==="inc"&&l.post&&Math.abs(l.d)===1){let k=l.d>0?"inx":"dcx";if(this.home(l.l)==="bc")u.push([...p,{op:"stax",a:"b",vol:c},v(k,"b")]);else if(l.l.k==="sym")u.push([...p,{op:"lhld",mem:this.mem(l.l)},f("a"),v(k,"h"),{op:"shld",mem:this.mem(l.l)}])}if(e===0&&a.k==="num")u.push([...m,{...it("m",a.v),vol:c}]);if(e===0&&this.home(a)&&!u.length)u.push([...m,f(this.home(a).at(-1))]);return u.push(this.keeps(p,q)&&this.after(m,p)&&[...m,...p,f("a")]),u.push(this.keeps(m,Q)&&this.after(p,m)&&[...p,...m,f("a")]),u.push(this.keeps(m,Qt)&&this.after(p,m)&&[...p,x("e","a"),...m,f("e"),...e?[x("a","e")]:[]]),u.push(this.keeps(p,rt)&&this.after(m,p)&&[...m,v("xchg"),...p,{op:"stax",a:"d",vol:c}]),u.push(this.after(p,m)&&[...p,v("push","psw"),...m,v("pop","psw"),f("a")]),u.push(this.after(m,p)&&[...m,v("push","h"),...p,v("pop","h"),f("a")]),[...this.best(u),...i()]}let h=zt(s);if(e===0&&h.k==="num")return[...this.g16(l),{...it("m",h.v),vol:c},v("inx","h"),{...it("m",h.v>>8),vol:c}];if(e===0&&h.k==="addr"){let p=this.addrImm(h);return[...this.g16(l),{...it("m",{...p,part:"lo"}),vol:c},v("inx","h"),{...it("m",{...p,part:"hi"}),vol:c}]}if(e===0&&this.home(h)==="bc")return[...this.g16(l),f("c"),v("inx","h"),f("b")];return[...this.two(l,s),f("e"),v("inx","h"),f("d"),...e?[v("xchg")]:[],...i()]}inc(t,e){let{l:n,d:s,post:r}=t,i=Xt(n),o=Math.abs(s),a=(m,k,y={})=>Array.from({length:o},()=>({...v(m?s>0?"inr":"dcr":s>0?"inx":"dcx",k),...y})),c=(m)=>e===0?m:i?e===1?m:[...m,...this.extend(n)]:e===1?[...m,x("a","l")]:m,l=this.home(n),f=n.k==="sym"?this.mem(n).vol:n.t.vol;if(i){let m=(g,d={})=>({...x("a",g),...d});if(l){if(o>2){if(e&&r)return c([x("e",l),x("a","e"),gt("adi",s),x(l,"a"),x("a","e")]);return c([x("a",l),gt("adi",s),x(l,"a")])}if(!e)return a(!0,l);return c(r?[m(l),...a(!0,l)]:[...a(!0,l),m(l)])}let k,y={vol:f};if(n.k==="sym"){let g=this.mem(n,1);if(y={vol:f,mem:g},o>2){if(e&&r)return c([{op:"lda",mem:g},x("e","a"),gt("adi",s),{op:"sta",mem:g},x("a","e")]);return c([{op:"lda",mem:g},gt("adi",s),{op:"sta",mem:g}])}k=[ft("h",this.addrImm(n))]}else if(n.k==="deref")k=this.g16(n.p);else return this.fail("internal error: increment target");if(!e)return[...k,...a(!0,"m",y)];return c(r?[...k,m("m",y),...a(!0,"m",y)]:[...k,...a(!0,"m",y),m("m",y)])}if(l){let m=[x("h","b"),x("l","c")],k=o<=4?a(!1,"b"):[x("a","c"),gt("adi",s),x("c","a"),x("a","b"),gt("aci",s>>8),x("b","a")];if(!e)return k;return c(r?[...m,...k]:[...k,...m])}if(n.k!=="sym")return this.fail("internal error: increment target");let h=this.mem(n),p=o<=4?a(!1,"h"):[ft("d",s),v("dad","d")],u=[{op:"lhld",mem:h},...p,{op:"shld",mem:h}];if(!e||!r)return c(u);if(o<=2)return c([...u,...Array.from({length:o},()=>v(s>0?"dcx":"inx","h"))]);return c([...u,ft("d",-s),v("dad","d")])}rmw(t){let{l:e,op:n}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let s=e.t.vol,r=Xe[n],i=this.g16(e.p),o=ie(t.r),a={...x("a","m"),vol:s},c={...x("m","a"),vol:s},l=[],f=o.k==="num"?gt(r.imm,o.v):this.home(o)?v(r.reg,this.home(o).at(-1)):void 0;if(f){if(this.home(zt(e.p))==="bc")l.push([{op:"ldax",a:"b",vol:s},f,{op:"stax",a:"b",vol:s}]);l.push([...i,a,f,c])}let h=this.g8(o);if(r.comm)l.push(this.keeps(i,Q)&&this.after(h,i)&&[...h,...i,{...v(r.reg,"m"),vol:s},c]);return l.push(this.keeps(i,Qt)&&this.after(h,i)&&[...h,x("e","a"),...i,a,v(r.reg,"e"),c]),l.push(this.after(h,i)&&[...h,v("push","psw"),...i,v("pop","d"),a,v(r.reg,"d"),c]),this.best(l)}copy(t){let{l:e,r:n,n:s}=t,r=()=>{let a=(s>>8)+(s&255?1:0),c=[...this.two(e,n),ft("b",a<<8|s&255),{...Pt("__copy"),extra:39*s}];if(!this.allocMask)return c;let l=++this.saveIds;return[{op:"save",id:l,list:["bc"]},...c,{op:"restore",id:l,list:["bc"],ret:0}]},i=()=>{if(s>8)return;let a=this.two(e,n);for(let c=0;c<s;c++)a.push(v("ldax","d"),x("m","a"),...c<s-1?[v("inx","h"),v("inx","d")]:[]);return a},o=()=>{if(s>16||e.k!=="addr"||n.k!=="addr"||e.s.t.vol||n.s.t.vol)return;let a=(l,f,h)=>({...this.addrImm(l,f),size:h}),c=[];for(let l=0;l+1<s;l+=2)c.push({op:"lhld",mem:a(n,l,2)},{op:"shld",mem:a(e,l,2)});if(s%2)c.push({op:"lda",mem:a(n,s-1,1)},{op:"sta",mem:a(e,s-1,1)});return c};return this.best([r(),i(),o()])}toReg(t,e){let n=bt[e];if(e.length===1){let r=ie(t);if(e==="a")return this.g8(t);if(r.k==="num")return[it(e,r.v)];if(r.k==="reg"&&r.r===e)return[{op:"nop",uses:n}];if(this.home(r))return[x(e,this.home(r).at(-1))];return[...this.g8(t),x(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let s=zt(t);if(s.k==="num")return[ft("b",s.v)];if(s.k==="addr")return[ft("b",this.addrImm(s))];if(this.home(s)==="bc"||s.k==="reg"&&s.r==="bc")return[{op:"nop",uses:Ut}];if(xt(t))return this.best([[...this.g8(t),x("c","a"),it("b",0)],[...this.g16(t),x("b","h"),x("c","l")]]);return[...this.g16(t),x("b","h"),x("c","l")]}result(t,e){let n=rn(t.ft);if(!n)return this.fail("a function without a result is used in an expression");if(R(t.ft.ret)===1){let r=n==="a"?[]:n==="cy"?[v("sbb","a"),gt("ani",1)]:[x("a",n.at(-1))];return e===1?r:[...r,...this.extend(t)]}if(e===1)return[x("a",n.at(-1))];return n==="hl"||n==="dehl"?[]:n==="de"?[v("xchg")]:[x("h",n[0]),x("l",n[1])]}callFor(t,e){let n=rn(t.ft);return n&&bt[n]&Ut?this.call(t,e):[...this.call(t),...this.result(t,e)]}call(t,e){let{f:n,ft:s}=t,r=pr(s,n),i=n&&this.compiled.get(n),o=n?this.prog.byName.get(n)?.scc===this.info.scc:this.info.recursive,a=this.info.recursive&&o,c=s.params.length,l=t.args.slice(c).reverse().flatMap((b)=>[...this.g16(b),v("push","h")]),f=t.args.length-c,h=t.args.slice(0,c).map((b,A)=>{let z=r[A],X=R(s.params[A].t)===1,nt=X?[...this.g8(b),v("push","psw")]:[...this.g16(b),v("push","h")];if("slot"in z){if(!z.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let C={sym:z.slot.asm,n:0,size:X?1:2},N={op:X?"sta":"shld",mem:C};return{code:[...X?this.g8(b):this.g16(b),N],push:nt,pop:[v("pop",X?"psw":"h"),N],target:Se,bc:!1}}let{r:J}=z,V=X?J==="a"?[v("pop","psw")]:(()=>{let C="bc".includes(J)?"b":"de".includes(J)?"d":"h";return J===C?[v("pop",C)]:[v("pop",C),x(J,C)]})():[v("pop",{hl:"h",de:"d",bc:"b"}[J])];return{r:J,code:this.toReg(b,J),push:nt,pop:V,target:bt[J],bc:(bt[J]&Ut)!==0}});if(t.p){let b={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},A=this.g16(t.p);h.push({code:[...A,b],push:[...A,v("push","h")],pop:[v("pop","h"),b],target:Se,bc:!1})}let p=(b)=>{let A=(nt)=>{let J=nt.filter((G)=>G.target!==Se),V=J.some((G)=>J.some((kt)=>G!==kt&&ce(G.pop)&kt.target)),C=(G)=>G.target===Se?0:V&&G.target===Q?2:1,N=new Map,P=0;for(let G of[...nt].sort((kt,Zt)=>C(kt)-C(Zt)))if(N.set(G,ce(G.pop)&P?[v("pop","psw"),x(G.r,"a")]:G.pop),G.target!==Se)P|=G.target;return N},z=a?b.filter((nt)=>nt.target===Se&&!t.p):[];if(z.length)z.push(...b.filter((nt)=>!z.includes(nt)));let X=b.filter((nt)=>!z.includes(nt));for(;;){let nt=[],J=A(z),V=X.slice();while(V.length){let N=V.findIndex((P)=>[...V,...z].every((G)=>{if(G===P)return!0;let kt=J.get(G)??G.code;return(ce(P.code)&G.target)===0&&(ce(kt)&Ln(P.code))===0}));if(N<0)break;nt.unshift(...V.splice(N,1))}if(!V.length)return[...[...J.keys()].reverse().flatMap((N)=>N.push),...[...J.values()].flat(),...nt.flatMap((N)=>N.code)];let C=V.reduce((N,P)=>Sn(P.code)>Sn(N.code)?P:N);z.push(C),X=X.filter((N)=>N!==C)}},u=this.pins,m=[];r.forEach((b)=>{if("r"in b)u|=bt[b.r];else if(b.slot)m.push(b.slot.asm)});let k=n?.at,y=s.clobbers!==void 0?s.clobbers|mt:i&&!a?i.defs:ae,g=rn(s);if(g)y|=bt[g];if(f)y|=rt|(g?0:q);let d={op:"call",to:t.p?"__jump":k!==void 0?Ot(k):n.asm,uses:u,defs:y,reenters:a,argSlots:m,extra:60,stackArgs:f>0},_=()=>{if(f>4&&(!g||g==="hl"||g==="a"))return[v("xchg"),ft("h",f*2),v("dad","sp"),v("sphl"),v("xchg")];if(!g||g==="hl"||g==="a")return Array.from({length:f},()=>v("pop","d"));return Array.from({length:f*2},()=>v("inx","sp"))},E=a?[...this.slots.keys()]:[],S=p(h);if(f&&ce(l)&Ln(S)&hr)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let L=[...l,...S],Y=e?e===1?Q:q:g?bt[g]&~Ut:0,ot=()=>[..._(),...e?this.result(t,e):[]],W=this.allocMask&&((ce(L)|y)&this.allocMask)!==0;if(!W&&!E.length)return[...L,d,...ot()];let Z=++this.saveIds,et=(b,A,z)=>[...b,{op:"save",id:Z,list:z},...A,d,...ot(),{op:"restore",id:Z,list:z,ret:Y}],F=t.args.some((b)=>this.changesBC(b))||t.p&&this.changesBC(t.p);if(!W)return et([],L,E);if(E.push("bc"),!F)return et([],L,E);if(f)throw new ve;if(E.length>1)throw new ve;if(!h.filter((b)=>b.bc).length)return et(L,[],E);if(h.length===1&&!t.p){let b=R(s.params[0].t)===1,A=r[0].r;if(b)return et(this.g8(t.args[0]),[x(A,"a")],E);return et(this.g16(t.args[0]),[x("b","h"),x("c","l")],E)}throw new ve}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||Ht(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let n=t();return this.weight=e,n}regsRead(t){return Ht(t).reduce((e,n)=>e|this.regsRead(n),t.k==="reg"?bt[t.r]??0:0)}list(t){let e=[],n=0;return t.forEach((s,r)=>{if(s.k!=="expr"&&s.k!=="asm"){n=0,e.push(...this.stmt(s));return}let i=s.k==="expr"&&s.e.k==="assign"&&s.e.l.k==="reg"?bt[s.e.l.r]:0,o=s.k==="asm"||!i&&s.e.k==="call",a=i?n&~i:0;if(!o&&s.k==="expr"&&(i||this.regsRead(s.e)))for(let f=r+1;f<t.length;f++){let h=t[f];if(h.k!=="expr"||h.e.k!=="assign")break;let p=this.regsRead(h.e.r);if(!p)break;a|=p&~i}this.pins=o?n:0;let c=s.k==="expr"?this.void(s.e):this.stmt(s);this.pins=0;let l=ce(c)&a&~mt;if(l){let f=[[Q,"psw"],[q,"h"],[rt,"d"],[Ut,"b"]],h=f.filter(([p])=>l&p).map(([,p])=>p);if(f.some(([p])=>l&p&&i&p))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...h.map((p)=>v("push",p)),...c,...[...h].reverse().map((p)=>v("pop",p))]))}else e.push(...this.mark(c));n=i?n|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=Rt());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=Rt(),n=this.mark(this.cond(t.c,e,!1)),s=this.stmt(t.a);if(!t.b)return[...n,...s,vt(e)];let r=Rt();return[...n,...s,...this.mark([lt("",r)]),vt(e),...this.stmt(t.b),vt(r)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=Rt(),n=Rt(),s=Rt();this.breaks.push(s),this.continues.push(n);let r=this.inLoop(()=>[vt(e),...this.stmt(t.body),vt(n),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...r,vt(s)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=rn(this.ft),n=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[lt("",this.exit)]:[{op:"ret",uses:n}])]}case"break":return this.mark([lt("",this.breaks.at(-1))]);case"continue":return this.mark([lt("",this.continues.at(-1))]);case"goto":return this.mark([lt("",this.caseLabel(t.name))]);case"label":return[vt(this.caseLabel(t.name))];case"case":return[vt(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=rn(this.ft);return t?bt[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),v("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,n,s){let r=Rt(),i=Rt(),o=e?Rt():i,a=Rt();this.breaks.push(a),this.continues.push(o);let c=!t||t.k==="num"&&t.v!==0,l=this.inLoop(()=>[vt(r),...this.stmt(n),...e?[vt(o),...this.mark(this.void(e))]:[],vt(i),...this.mark(c?[lt("",r)]:this.cond(t,r,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...s||c?[]:this.mark([lt("",i)]),...l,vt(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let n=zt(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(n.k!=="sym"||n.s!==e.e.l.s||n.off!==e.e.l.off)return!1;let r=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":r<i,"<=":r<=i,">":r>i,">=":r>=i,"==":r===i,"!=":r!==i}[t.c.op]}switch(t){let e=Rt();this.breaks.push(e);let n=this.stmt(t.body);this.breaks.pop();let s=t.def?this.caseLabel(t.def):e,[r,i]=D(t.e),o=t.cases.filter((h)=>h.v>=r&&h.v<=i).map((h)=>({v:h.v,to:this.caseLabel(h.label)})),a=[],c=o.map((h)=>h.v),l=Math.min(...c),f=Math.max(...c);if(o.length>=7&&f-l<128&&o.length*2>=f-l+1){let h=Rt(),p=Array.from({length:f-l+1},(u,m)=>o.find((k)=>k.v===l+m)?.to??s);if(this.tables.push({label:h,targets:p}),xt(t.e)){if(a.push(...this.g8(t.e)),l)a.push(gt("sui",l));if(!(r>=l&&i<=f))a.push(gt("cpi",f-l+1),lt("nc",s));a.push(x("l","a"),it("h",0))}else a.push(...this.g16(t.e),ft("d",-l),v("dad","d"),x("a","h"),v("ora","a"),lt("nz",s),x("a","l"),gt("cpi",f-l+1),lt("nc",s));a.push(v("dad","h"),ft("d",{sym:h,n:0}),v("dad","d"),x("e","m"),v("inx","h"),x("d","m"),v("xchg"),{op:"pchl",targets:p})}else if(xt(t.e)||r>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let h of o)a.push(gt("cpi",h.v),lt("z",h.to));a.push(lt("",s))}else{a.push(...this.g16(t.e));let h=0;for(let p of o){let u=(h-p.v&65535^32768)-32768;if(Math.abs(u)<=4)for(let m=0;m<Math.abs(u);m++)a.push(v(u>0?"inx":"dcx","h"));else a.push(ft("d",u),v("dad","d"));h=p.v,a.push(x("a","h"),v("ora","l"),lt("z",p.to))}a.push(lt("",s))}return[...this.mark(a),...n,vt(e)]}asm(t){let e=++this.asmBlocks,n=new Map,s=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of s){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)n.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let r=[];for(let i of s){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)r.push({op:"label",to:n.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(u)=>n.get(u.toLowerCase())??u),i=i.replace(/\u0001(\d+)\u0002/g,(u,m)=>{let k=t.args[+m];return k.k==="num"?Ot(k.v):wn(this.addrImm(k))});let[,a,c]=/^(\S+)\s*(.*)$/.exec(i),l=a.toLowerCase(),f=c.split(",").map((u)=>u.trim()),h=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(l),p={op:h?l:"raw",asm:i};if(h){if(f[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(l))p.a=f[0].toLowerCase();if(l==="mvi"||l==="lxi")p.a=f[0].toLowerCase();if(l==="mov")p.b=f[1]?.toLowerCase();if(l[0]==="j")p.to=f[0];if(l==="call"||l[0]==="j"&&![...n.values()].includes(f[0])){p.to=f[0],p.uses=ae;let u=[...this.compiled.values()].find((m)=>m.info.sym.asm.toLowerCase()===f[0].toLowerCase());p.defs=u?u.defs|mt:ae}if(l==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(l))p.uses=ae}r.push(p)}if(this.allocMask&&r.some((i)=>Nt(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...r,{op:"restore",id:i,list:["bc"],ret:ae&~Ut}]}return r}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let n=[],s=pr(this.ft,e.sym),r=s.reduce((f,h)=>f|("r"in h?bt[h.r]:0),0),i=(f)=>f==="a"?0:f.length===1?1:["hl","de","bc"].indexOf(f)+2,o=t.params.map((f,h)=>({s:f,p:s[h]})).filter((f)=>"r"in f.p).sort((f,h)=>i(f.p.r)-i(h.p.r));for(let{s:f,p:h}of o){let p=this.alloc.get(f),u={sym:f.asm,n:0,size:R(f.t)};if(p){if(p===h.r)continue;if(bt[p]&r)throw new ve;if(p==="bc")n.push(x("b",h.r[0]),x("c",h.r[1]));else n.push(x(p,h.r))}else if(h.r.length===1)n.push(...h.r==="a"?[]:[x("a",h.r)],{op:"sta",mem:u});else if(h.r==="hl")n.push({op:"shld",mem:u});else if(h.r==="de")n.push(v("xchg"),{op:"shld",mem:u});else n.push(x("h","b"),x("l","c"),{op:"shld",mem:u})}t.params.forEach((f,h)=>{let p=this.alloc.get(f);if(!p||"r"in s[h])return;if(bt[p]&r)throw new ve;let u={sym:f.asm,n:0,size:R(f.t)};if(p==="bc")n.push({op:"lhld",mem:u},x("b","h"),x("c","l"));else n.push({op:"lda",mem:u},x(p,"a"))});let{va:a}=t;if(a)if(n.push(ft("h",2),v("dad","sp")),this.alloc.has(a))n.push(x("b","h"),x("c","l"));else n.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let c=e.frame;if(c)if(this.exit=Rt(),n.push(ft("h",-c.size),v("dad","sp"),v("sphl")),this.alloc.has(c.fp))n.push(x("b","h"),x("c","l"));else n.push({op:"shld",mem:{sym:c.fp.asm,n:0,size:2}});n.push(...this.stmt(t.body));let l=this.retUses();if(c){let f=this.ft.wide,h=!f&&(l&q)!==0,p={sym:"__lret",n:0,size:2};if(f)n.push(vt(this.exit),{op:"shld",mem:p},ft("h",c.size),v("dad","sp"),v("sphl"),{op:"lhld",mem:p});else n.push(vt(this.exit),...h?[v("xchg")]:[],ft("h",c.size),v("dad","sp"),v("sphl"),...h?[v("xchg")]:[])}return n.push({op:"ret",uses:l}),n}}function kr(t){let e=!1;if(tt(t.body,()=>{},(u)=>void(e||=u.k==="asm")),e)return;let n=new Set(t.locals.filter((u)=>!u.escaped&&_t(u.t)&&R(u.t)<=2)),s=[],r=(u=[],m)=>{let k={uses:new Set,sets:new Set,next:u,live:new Set},y=(d)=>{if(d.k==="assign"&&d.l.k==="sym"&&n.has(d.l.s)&&d.l.off===0&&R(d.l.t)===R(d.l.s.t)){if(y(d.r),!k.uses.has(d.l.s))k.sets.add(d.l.s);return}if(d.k==="land"||d.k==="lor"||d.k==="sel")return g(d);if((d.k==="sym"||d.k==="addr")&&n.has(d.s)&&!k.sets.has(d.s))k.uses.add(d.s);Ht(d).forEach(y)},g=(d)=>Wt(d,(_)=>void((_.k==="sym"||_.k==="addr")&&n.has(_.s)&&!k.sets.has(_.s)&&k.uses.add(_.s)));if(m)y(m);return s.push(k),k},i=new Map,o=(u)=>i.get(u)??i.set(u,r()).get(u),a=(u,m)=>{let k=o(u);return k.next=[m],k},c=r(),l=(u,m,k,y)=>{if(!u)return m;switch(u.k){case"expr":return r([m],u.e);case"block":return u.list.reduceRight((g,d)=>l(d,g,k,y),m);case"if":return r([l(u.a,m,k,y),l(u.b,m,k,y)],u.c);case"while":{let g=r([m],u.c);return g.next.push(l(u.body,g,m,g)),g}case"do":{let g=r([m],u.c),d=l(u.body,g,m,g);return g.next.push(d),d}case"for":{let g=r([m],u.c),d=r([g],u.step);return g.next.push(l(u.body,d,m,d)),l(u.init,g,k,y)}case"return":return r([c],u.e);case"break":return k;case"continue":return y;case"goto":return o(u.name);case"label":return a(u.name,m);case"case":return a(u.label,m);case"switch":return l(u.body,m,m,y),r([...u.cases.map((g)=>o(g.label)),u.def?o(u.def):m],u.e);default:return m}},f=r([l(t.body,c,c,c)]);for(let u=!0;u;){u=!1;for(let m=0;m<s.length;m++){let k=s[m],y=k.live.size;for(let g of k.next)g.uses.forEach((d)=>k.live.add(d)),g.live.forEach((d)=>g.sets.has(d)||k.live.add(d));if(k.live.size!==y)u=!0}}let h=new Map,p=(u)=>{for(let m of u){let k=h.get(m)??h.set(m,new Set).get(m);u.forEach((y)=>k.add(y))}};for(let u of s)p(new Set([...u.uses,...u.sets,...u.live]));return p(new Set([...t.params,...f.live])),(u,m)=>h.get(u)?.has(m)??!1}var Oe=(t)=>K(t.t)||Ht(t).some(Oe),_r=(t)=>t.k==="sym"||t.k==="deref",os=(t)=>t.k==="num",vr={k:"cast",t:At,e:O(0)},le=(t)=>t.length?t.reduceRight((e,n)=>({k:"comma",l:n,r:e,t:e.t})):vr,ee=(t,e)=>le([...t,e]),St=(t,e)=>({k:"assign",t:t.t,l:t,r:M(e,t.t)}),je=(t)=>D(t)[0]>=0&&D(t)[1]<=65535,br=(t)=>D(t)[0]>=-32768&&D(t)[1]<=32767;function as(t,e,n=w){let s=t.t.vol?{...n,vol:!0}:n;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:s}:{k:"deref",p:H("+",M(t.p,w),O(e),w),t:s}}var wt=(t)=>as(t,0),Et=(t,e)=>as(t,2,e),Le=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:w}:M(t.p,w);function pe(t,e){if(t.k==="cast"&&R(t.t)===2&&R(t.e.t)===2)return pe(t.e,e);if(e.k==="cast"&&R(e.t)===2&&R(e.e.t)===2)return pe(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return pe(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&pe(t.l,e.l)&&pe(t.r,e.r)}function yr(t){if(!K(t.ret)&&!t.params.some((e)=>K(e.t)))return t;return{...t,params:t.params.flatMap((e)=>K(e.t)?[{t:w},{t:w}]:[e]),...K(t.ret)?{ret:w,wide:!0}:{}}}var xr=new WeakMap,mo={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class wr{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,n){this.unit=e;this.newTemp=n;let s=(r)=>void(r.k==="addr"&&this.taken.add(r.s));tt(t.body,s)}temp(t){let e=K(t)?"long":String(R(t)),n=this.pool.get(e)??[];this.pool.set(e,n);let s=this.used.get(e)??0;if(this.used.set(e,s+1),!n[s])this.own.add(n[s]=this.newTemp(t));return{k:"sym",s:n[s],off:0,t}}constant(t,e){let n=xr.get(this.unit);if(!n)xr.set(this.unit,n=new Map);let s=t>>>0,r=n.get(s);if(!r)r={name:"",asm:this.unit.asmName(`long_${s.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:s>>>i&65535}))},n.set(s,r),this.unit.globals.push(r),this.own.add(r);return this.own.add(r),{k:"sym",s:r,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),n=(r)=>r.k==="addr"||r.k==="sym"&&!dt(r)||r.k==="cast"&&R(r.t)===2&&R(r.e.t)===2&&n(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&n(r.l);if(n(e))return{pre:[],at:{...t,p:e}};let s=this.temp(w);return{pre:[St(s,e)],at:{...t,p:{...s}}}}mayAlias(t,e){for(let s of[t,e])if(s.k==="sym"&&this.own.has(s.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let n=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(n?.local&&!this.taken.has(n))}place(t,e,n=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let r=this.place(t.r,e,n);return{pre:[...this.effects(t.l),...r.pre],at:r.at}}if(t.k==="cast"&&K(t.e.t))return this.place(t.e,e,n);if(_r(t)&&(e||!n))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let s=this.temp(t.t);return{pre:this.into(s,t),at:s}}lop(t,e,n){return{k:"lop",op:t,l:Le(e),r:n,t:At}}copy(t,e){return pe(t,e)?[]:[St(wt(t),wt(e)),St(Et(t),Et(e))]}store(t){let{pre:e,at:n}=this.stable(t.l),s=t.k==="assign"?t.r:t.k==="inc"?H("+",n,O(t.d,t.t),t.t):H(t.op,n,t.r,t.ct);return{pre:[...e,...this.into(n,s)],at:n}}into(t,e){switch(e.k){case"num":return[St(wt(t),O(e.v&65535,w)),St(Et(t),O(e.v>>>16,w))];case"sym":case"deref":{if(pe(e,t))return[];let{pre:n,at:s}=this.stable(e);return[...n,...this.copy(t,s)]}case"cast":{if(K(e.e.t))return this.into(t,e.e);let n=M(this.value(e.e),w);if(D(e.e)[0]>=0)return[St(wt(t),n),St(Et(t),O(0,w))];let s=t.t.vol?this.temp(w):wt(t);return[St(s,n),...t.t.vol?[St(wt(t),s)]:[],St(Et(t),{k:"sign",e:{...s,t:j},t:w})]}case"assign":case"rmw":{let{pre:n,at:s}=this.store(e);return[...n,...this.copy(t,s)]}case"inc":{if(!e.post){let{pre:r,at:i}=this.store(e);return[...r,...this.copy(t,i)]}let{pre:n,at:s}=this.stable(e.l);return[...n,...this.copy(t,s),...this.store({...e,l:s,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:le(this.into(t,e.a)),b:le(this.into(t,e.b)),t:At}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:wt(t),hi:Et(t),t:At}];let n=this.temp(t.t);return[{k:"lcall",e,lo:wt(n),hi:Et(n),t:At},...this.copy(t,n)]}operand(t,e,n){t=M(this.value(t),n);let s=!dt(t);if(Wt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||R(i.s.t)>2)))s=!1}),s)return{pre:[],v:t};let r=this.temp(n);return{pre:[St(r,t)],v:{...r}}}shift(t,e){let{op:n,l:s,r}=e,i=Lt(e.t),o=n===">>"&&!i?"u>>":n;if(r.k!=="num"){let f=this.operand(r,t,at);return[...f.pre,...this.into(t,s),this.lop(o,t,f.v)]}let a=r.v&255;if(a>31){if(n==="<<"||!i)return[...this.effects(s),...this.into(t,O(0,e.t))];a=31}if(a<16)return[...this.into(t,s),...a?[this.lop(o,t,O(a,at))]:[]];let{pre:c,at:l}=this.place(s,!0);if(n==="<<")return[...c,St(Et(t),H("<<",wt(l),O(a-16),w)),St(wt(t),O(0,w))];if(!i)return[...c,St(wt(t),H(">>",Et(l),O(a-16),w)),St(Et(t),O(0,w))];return[...c,St(wt(t),H(">>",Et(l,j),O(a-16),j)),St(Et(t),{k:"sign",e:Et(l,j),t:w})]}arith(t,e){let{op:n,t:s}=e,{l:r,r:i}=e,o=Lt(s);if(n==="*"&&(je(r)&&je(i)||br(r)&&br(i))){let h=je(r)&&je(i),p=h?w:j;return this.fetch(t,{k:"mulw",l:this.value(M(r,p)),r:this.value(M(i,p)),signed:!h,t:w})}let a=(h)=>_r(h)||je(h);if("+*&|^".includes(n)&&i.k!=="num"&&a(r)&&!a(i)&&!dt(r)&&!pe(r,t))[r,i]=[i,r];if("&|^".includes(n)&&os(i)){let h=i.v,p=(u,m)=>{if(m===(n==="&"?65535:0))return[];return[St(u,n==="&"&&m===0?O(0,w):H(n,u,O(m,w),w))]};return[...this.into(t,r),...p(wt(t),h&65535),...p(Et(t),h>>>16)]}if("+-".includes(n)&&os(i)){let h=(n==="+"?i.v:-i.v)|0;if(Math.abs(h)<=65535){let p=this.into(t,r);if(Math.abs(h)===1)return[...p,this.lop(h>0?"++":"--",t)];return h?[...p,this.lop(h>0?"+w":"-w",t,O(Math.abs(h),w))]:p}}else if("+-&|^".includes(n)&&je(i)){let h=this.operand(M(i,w),t,w),p=[...h.pre,...this.into(t,r)];if(n==="+"||n==="-")return[...p,this.lop(n+"w",t,h.v)];return[...p,St(wt(t),H(n,wt(t),h.v,w)),...n==="&"?[St(Et(t),O(0,w))]:[]]}if(n==="*"&&os(i)){let h=i.v>>>0;if(h===0)return[...this.effects(r),...this.into(t,i)];let p=h.toString(2).slice(1),u=p.split("1").length-1;if(p.length+u<=5){let m=this.temp(t.t),k=[...this.into(t,r),...this.copy(m,t)];for(let y of p)if(k.push(this.lop("+",t,Le(t))),y==="1")k.push(this.lop("+",t,Le(m)));return k}}let c=this.place(i,!dt(r)),l="/%".includes(n)&&!o?"u"+n:n;if(pe(r,t)||!this.mayAlias(c.at,t))return[...c.pre,...this.into(t,r),this.lop(l,t,Le(c.at))];let f=this.temp(t.t);return[...c.pre,...this.into(f,r),this.lop(l,f,Le(c.at)),...this.copy(t,f)]}compare(t,e,n){let s=Lt(e.t);if(n.k==="num"){let o=n.v>>>16,a=n.v&65535;if(t==="=="||t==="!="){if(n.v===0){let f=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(f===0)return ee(this.effects(e),O(t==="=="?1:0));let{pre:h,at:p}=this.place(f===4294967295?e:e.l,!0),u=[f&65535?H("&",wt(p),O(f&65535,w),w):void 0,f>>>16?H("&",Et(p),O(f>>>16,w),w):void 0],[m,k]=u.filter((y)=>y!==void 0);return ee(h,yt(t,k?{k:"bin",op:"|",l:m,r:k,t:w}:m,O(0,w)))}let{pre:c,at:l}=this.place(e,!0);return ee(c,{k:t==="=="?"land":"lor",l:yt(t,wt(l),O(a,w)),r:yt(t,Et(l),O(o,w)),t:j})}if(a===0&&(t==="<"||t===">=")){let c=s?j:w,{pre:l,at:f}=this.place(e,!0);return ee(l,yt(t,Et(f,c),O(o,c)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",n,e);let r=this.place(e,!dt(n)),i=this.place(n,!0);return ee([...r.pre,...i.pre],{k:"cmp",op:t,l:M({k:"lcmp",l:Le(r.at),r:Le(i.at),signed:s,t:en},j),r:O(0),t:j})}call(t){let e=[],n=t.args.flatMap((r,i)=>{if(!K(r.t))return[this.value(r)];let o=t.args.some((c,l)=>l!==i&&dt(c))||!!(t.p&&dt(t.p)),a=this.place(r,!o,!0);return e.push(...a.pre),[wt(a.at),Et(a.at)]}),s=yr(t.ft);return ee(e,{...t,ft:s,p:t.p&&this.value(t.p),args:n,t:s.ret})}cond(t){if(!Oe(t))return t;if(K(t.t))return this.compare("!=",t,O(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return M(wt(t),e);if(t.k==="deref")return M({...t,p:this.value(t.p),t:t.t.vol?{...w,vol:!0}:w},e);if(t.k==="cast")return K(t.e.t)?this.low(t.e,e):M(this.value(t.e),e);if(t.k==="call"){let r=this.call(t);return M(r,e)}if(t.k==="comma")return ee(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let r=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(r>=16){let a=Lt(t.t)?j:w;return ee(i,M(H(">>",Et(o,a),O(r-16),a),e))}if(r===8)return ee(i,M(as(o,1),e))}let{pre:n,at:s}=this.place(t,!0);return ee(n,M(wt(s),e))}value(t){if(!Oe(t))return t;let e=(n)=>this.value(n);switch(t.k){case"cast":if(t.t.k==="void")return le([...this.effects(t.e),vr]);return K(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return K(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return Te(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let n=this.cond(t.c);return t.t.k==="void"?{...t,c:n,a:le(this.effects(t.a)),b:le(this.effects(t.b))}:{...t,c:n,a:e(t.a),b:e(t.b)}}case"comma":return ee(this.effects(t.l),t.t.k==="void"?le(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!K(t.ct))break;let{pre:n,at:s}=this.stable(t.l);return ee(n,St(s,e(M(H(t.op,M(s,t.ct),t.r,t.ct),t.l.t))))}}return Ee(t,e)}divmod(t){let e=t.q,n=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),s=n.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(s<0)throw Error("internal error: long divmod");let r=n[s];return n[s]={...r,op:r.op+"r"},[...n,...this.into(t.m,{k:"sym",s:mo,off:0,t:t.m.t})]}effects(t){if(!Oe(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!K(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:le(this.effects(t.a)),b:le(this.effects(t.b)),t:At}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return dt(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),n=(r)=>(this.used.clear(),this.cond(r)),s=(r)=>(this.used.clear(),Oe(r)?le(this.effects(r)):r);switch(t.k){case"expr":return Oe(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:n(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:n(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&n(t.c),step:t.step&&s(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!Oe(t.e))return t;if(!K(t.e.t))return{...t,e:this.value(t.e)};let{pre:r,at:i}=this.place(t.e,!0);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:wt(i),r:Et(i),t:w}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!K(t.e.t)){let c=this.value(t.e);return{...t,e:c,body:this.stmt(t.body)}}let{pre:e,at:n}=this.place(t.e,!0),s=e.map((c)=>({k:"expr",e:c})),r=[...new Set(t.cases.map((c)=>c.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((c)=>({...c,v:c.v&65535}));if(r.length===1){s.push({k:"if",c:yt("!=",Et(n),O(r[0],w)),a:o});let c=wt(n);s.push({...t,e:c,cases:a,body:this.stmt(t.body)})}else{for(let c of r){let l=t.cases.filter((f)=>f.v>>>16===c).map((f)=>({k:"if",c:yt("==",wt(n),O(f.v&65535,w)),a:{k:"goto",name:f.label}}));s.push({k:"if",c:yt("==",Et(n),O(c,w)),a:{k:"block",list:[...l,o]}})}s.push({...t,e:O(0),cases:[],body:this.stmt(t.body)})}if(!t.def)s.push({k:"label",name:i});return{k:"block",list:s}}}function Er(t,e,n){let s=t.sym.t,r=yr(s),i=r!==s||t.locals.some((u)=>K(u.t)),o=!1;if(tt(t.body,(u)=>void(i||=K(u.t)||u.k==="rmw"&&K(u.ct)),(u)=>void(o||=u.k==="asm")),!i)return;t.body=new wr(t,e,n).stmt(t.body),t.sym.t=r;let a=new Set;tt(t.body,(u)=>{if(u.k==="addr"||u.k==="sym"&&(u.off!==0&&u.off!==2||K(u.t)))a.add(u.s)});let c=new Map,l=[],f=(u,m)=>({...u,asm:e.asmName(`${u.asm}_${m}`),t:u.t.vol?{...w,vol:!0}:w}),h=[];for(let u of t.locals){let m=K(u.t)&&!a.has(u)&&!o;if(!K(u.t)){h.push(u);continue}if(m||u.param){let k=[f(u,"lo"),f(u,"hi")];if(h.push(...k),m)c.set(u,k);if(u.param)t.params=t.params.flatMap((y)=>y===u?k:[y]);if(!m)u.param=!1,k.forEach((y,g)=>l.push({k:"expr",e:St({k:"sym",s:u,off:g*2,t:w},{k:"sym",s:y,off:0,t:w})}))}if(!m)u.escaped=!0,h.push(u)}t.locals=h;let p=(u)=>{let m=u.k==="sym"?c.get(u.s):void 0;return m?{...u,s:m[u.off/2],off:0}:u};if(t.body=Jt(t.body,p),l.length)t.body={k:"block",list:[...l,t.body]}}var jt=(t)=>t.k==="struct",ye=(t)=>jt(t)&&R(t)<=2,Ye=(t)=>{let e=R(t)===1?at:w;return t.vol?{...e,vol:!0}:e},on=(t)=>jt(t.t)||t.k==="call"&&jt(t.ft.ret)||Ht(t).some(on),Lr={k:"cast",t:At,e:O(0)},Ce=(t)=>t.length?t.reduceRight((e,n)=>({k:"comma",l:n,r:e,t:e.t})):Lr,Tr=(t,e)=>Ce([...t,e]),go=(t,e)=>{let n=!1;return Wt(t,(s)=>void((s.k==="sym"||s.k==="addr")&&s.s===e&&(n=!0))),n};function Or(t){if(!jt(t.ret)&&!t.params.some((s)=>jt(s.t)))return t;let e=jt(t.ret)&&!ye(t.ret),n=t.params.map((s)=>!jt(s.t)?s:{...s,t:ye(s.t)?Ye(s.t):$t(s.t)});if(!jt(t.ret))return{...t,params:n};if(!e)return{...t,params:n,ret:Ye(t.ret),returns:void 0};return{...t,params:[{t:$t(t.ret)},...n],ret:At,returns:void 0}}var Cr=new WeakSet,cs=new WeakMap;function ko(t){let e=cs.get(t);if(e!==void 0)return e;let n=t.t;if(t.at!==void 0)return n.clobbers!==void 0;if(!t.def||t.naked)return!1;cs.set(t,!1);let s=Ar(t.def);return cs.set(t,s),s}function Ar(t,e){let n=!0,s=(i)=>i.k==="sym"&&!!i.s.local,r=(i)=>i.k==="cast"?r(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&Cr.has(i.s);return tt(t.body,(i)=>{if(!n)return;switch(i.k){case"assign":case"inc":case"rmw":if(!s(i.l))n=!1;break;case"copy":case"lop":if(!r(i.l))n=!1;break;case"lcall":if(!s(i.lo)||!s(i.hi))n=!1;break;case"divmod":if(!s(i.q)||!s(i.m))n=!1;break;case"call":if(!i.f||!ko(i.f)||i.out&&!r(i.args[0]))n=!1;break}if(n&&e&&!e(i))n=!1},(i)=>void(i.k==="asm"&&(n=!1))),n}var Sr=new WeakMap;function Rr(t){let e=Sr.get(t);if(e)return e;let n={own:!0,calls:[]},s=(r)=>{switch(r.k){case"sym":if(!r.s.local||r.s.param)n.own=!1;return;case"call":n.calls.push(r.f);return;case"comma":return s(r.r);case"sel":return s(r.a),s(r.b);default:n.own=!1}};return tt(t.body,()=>{},(r)=>void(r.k==="return"&&r.e&&s(r.e))),Sr.set(t,n),n}function ls(t,e,n=new Set){if(!t?.def||t.naked)return!1;if(n.has(t))return!0;n.add(t);let{own:s,calls:r}=Rr(t.def);return(s||e)&&r.every((i)=>ls(i,e,n))}class Ir{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,n){this.ret=e;this.newTemp=n;tt(t.body,(s)=>void(s.k==="addr"&&this.taken.add(s.s)))}temp(t){let e=t.k==="struct"?t.tag:R(t),n=this.pool.get(e)??[];this.pool.set(e,n);let s=this.used.get(e)??0;return this.used.set(e,s+1),n[s]??=this.newTemp(t),{k:"sym",s:n[s],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),n=(r)=>r.k==="addr"||r.k==="sym"&&!dt(r)||r.k==="cast"&&R(r.t)===2&&R(r.e.t)===2&&n(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&n(r.l);if(n(e))return{pre:[],at:{...t,p:e}};let s=this.temp(w);return{pre:[{k:"assign",t:w,l:s,r:M(e,w)}],at:{...t,p:{...s}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:$t(t.t)}:t.p}copy(t,e){let n=this.address(t);if(e.k==="addr"&&n.k==="addr"&&e.s===n.s&&e.off===n.off)return[];return[{k:"copy",t:At,l:n,r:e,n:R(t.t)}]}direct(t,e){if(t.k==="deref"){let n=t.p.k==="cast"?t.p.e:t.p;if(n.k==="sym"&&n.s===this.ret)return!0;return!t.t.vol&&ls(e.f,!1)}if(!t.t.vol&&!t.s.t.vol&&ls(e.f,t.off===0&&R(t.t)===R(t.s.t)))return!0;return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!go(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(ye(e.t))return[{k:"assign",t:Ye(e.t),l:{...t,t:Ye(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let n=this.temp(e.t);return[this.call(e,this.address(n)),...this.copy(t,this.address(n))]}case"assign":{let{pre:n,at:s}=this.assign(e);return[...n,...this.copy(t,this.address(s))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:Ce(this.store(t,e.a)),b:Ce(this.store(t,e.b)),t:At}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let n=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=n.k==="deref"?{...n,p:this.value(n.p)}:n;return{pre:this.store(i,t.r),at:i}}let{pre:s,at:r}=this.stable(n);return{pre:[...s,...this.store(r,t.r)],at:r}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let n=this.addressOf(t.r);return{pre:[...this.effects(t.l),...n.pre],p:n.p}}case"assign":{let{pre:n,at:s}=this.assign(t);return{pre:n,p:this.address(s)}}case"sel":{let n=this.addressOf(t.a),s=this.addressOf(t.b);if(!n.pre.length&&!s.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:n.p,b:s.p,t:$t(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=Ye(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let s=this.bits(t.r);return{pre:[...this.effects(t.l),...s.pre],e:s.e}}case"assign":{let{pre:s,at:r}=this.assign(t);return{pre:s,e:{...r,t:e}}}}let n=this.temp(t.t);return{pre:this.store(n,t),e:{...n,t:e}}}call(t,e){let n=[],s=t.args.map((o)=>{if(!jt(o.t))return this.value(o);if(ye(o.t)){let c=this.bits(o);return n.push(...c.pre),c.e}let a=this.addressOf(o);return n.push(...a.pre),a.p}),r=jt(t.ft.ret)&&!ye(t.ft.ret);if(r)s.unshift(e??this.address(this.temp(t.t)));let i=Or(t.ft);return Tr(n,{...t,ft:i,p:t.p&&this.value(t.p),args:s,t:i.ret,...r&&{out:r}})}value(t){if(!on(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return Tr(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return Ce([...this.effects(t.e),Lr])}return Ee(t,(e)=>this.value(e))}effects(t){if(!on(t))return[t];if(!jt(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:Ce(this.effects(t.a)),b:Ce(this.effects(t.b)),t:At}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(s)=>this.stmt(s),n=(s)=>(this.used.clear(),this.value(s));switch(t.k){case"expr":return on(t.e)?{k:"block",list:this.effects(t.e).map((s)=>({k:"expr",e:s}))}:t;case"if":return{...t,c:n(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:n(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&n(t.c),step:t.step&&(this.used.clear(),Ce(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:n(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!jt(t.e.t))return{...t,e:this.value(t.e)};if(ye(t.e.t)){let{pre:r,e:i}=this.bits(t.e);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let s={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(s,t.e).map((r)=>({k:"expr",e:r})),{k:"return"}]}}default:return t}}}function Mr(t,e,n){let s=t.sym.t,r=Or(s);if(jt(s.ret))Rr(t);let i=r!==s;if(tt(t.body,(f)=>void(i||=on(f))),!i)return;let o;if(jt(s.ret)&&!ye(s.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:$t(s.ret),local:!0,param:!0,scope:[0,1/0]},Cr.add(o),t.locals.push(o);let a=new Ir(t,o,n);t.body=a.stmt(t.body),t.sym.t=r;let c=[],l=o?[o]:[];for(let f of t.params){if(!jt(f.t)){l.push(f);continue}if(ye(f.t)){let m=Ye(f.t),k={name:f.name,asm:e.asmName(`${f.asm}_w`),kind:"var",t:m,local:!0,param:!0,scope:f.scope};l.push(k),t.locals.push(k),f.param=!1,c.push({k:"expr",e:{k:"assign",t:m,l:{k:"sym",s:f,off:0,t:m},r:{k:"sym",s:k,off:0,t:m}}});continue}let h={name:f.name,asm:e.asmName(`${f.asm}_p`),kind:"var",t:$t(f.t),local:!0,param:!0,scope:f.scope};l.push(h),t.locals.push(h),f.param=!1;let p={k:"sym",s:h,off:0,t:h.t};if(!(!f.t.vol&&!a.written.has(f)&&Ar(t,(m)=>!(m.k==="assign"||m.k==="inc"||m.k==="rmw"?m.l.k==="sym"&&m.l.s===f:!1))&&_o(t.body,f))){c.push({k:"expr",e:{k:"copy",t:At,l:{k:"addr",s:f,off:0,t:h.t},r:p,n:R(f.t)}});continue}t.locals=t.locals.filter((m)=>m!==f),t.body=Jt(t.body,(m)=>{if(m.k!=="sym"&&m.k!=="addr"||m.s!==f)return m;let k=H("+",M({...p},w),O(m.off),w);return m.k==="addr"?M(k,m.t):{k:"deref",p:k,t:m.t}})}if(t.params=l,c.length)t.body={k:"block",list:[...c,t.body]}}function _o(t,e){let n=!0,s=(r,i)=>{if(r.k==="addr"&&r.s===e&&!i)n=!1;if(r.k==="copy"){s(r.l,!1),s(r.r,!0);return}if(r.k==="call"){if(r.p)s(r.p,!1);for(let o of r.args)s(o,!0);return}for(let o of Ht(r))s(o,!1)};return tt(t,()=>{},(r)=>{let i=(o)=>o&&s(o,!1);switch(r.k){case"expr":i(r.e);break;case"if":case"while":case"do":i(r.c);break;case"for":i(r.c),i(r.step);break;case"return":i(r.e);break;case"switch":i(r.e);break;case"asm":r.args.forEach(i);break}}),n}class Ie extends Error{}var bo={k:"int",size:1,signed:!1},xo=(t)=>t.k==="call"?t.f:void 0;function Kt(t,e){if(!t)return!1;let n=!1,s=(r)=>{if((r.k==="sym"||r.k==="addr")&&r.s===e)n=!0};if("t"in t)Wt(t,s);else tt(t,s);return n}function vo(t){for(;;){let e=new Map,n=new Set(t.params);if(t.va)n.add(t.va);let s=(o)=>o.off===0&&R(o.t)===R(o.s.t),r="";tt(t.body,(o)=>{if(o.k==="addr"||o.k==="sym"&&!s(o))n.add(o.s);if(o.k!=="assign"&&o.k!=="inc"&&o.k!=="rmw"||o.l.k!=="sym")return;let{s:a}=o.l;if(!(o.k==="assign"&&(o.r.k==="num"||o.r.k==="addr"&&!o.r.s.local&&o.r.s.kind==="var"))||e.has(a))n.add(a);else e.set(a,o.r)},(o)=>{if(o.k!=="asm")return;r+=o.text;for(let a of o.args)Wt(a,(c)=>void((c.k==="sym"||c.k==="addr")&&n.add(c.s)))});for(let o of e.keys())if(n.has(o)||!o.local||o.param||o.at!==void 0||o.t.vol||!_t(o.t)||R(o.t)>2||r.includes(o.asm))e.delete(o);if(!e.size)return;let i=(o)=>o.k==="num"||o.k==="addr";t.body=Jt(t.body,(o)=>{switch(o.k){case"sym":return e.has(o.s)?M(e.get(o.s),o.t):o;case"assign":return i(o.l)?o.r:o;case"deref":return o.p.k==="addr"&&!o.p.s.local?{k:"sym",s:o.p.s,off:o.p.off,t:o.t}:o;case"bin":return i(o.l)||i(o.r)?H(o.op,o.l,o.r,o.t):o;case"cmp":return i(o.l)||i(o.r)?yt(o.op,o.l,o.r):o;case"cast":return i(o.e)?M(o.e,o.t):o;case"neg":return o.e.k==="num"?O(-o.e.v,o.t):o;case"not":return o.e.k==="num"?O(~o.e.v,o.t):o;case"lnot":return o.e.k==="num"?Te(o.e):o;default:return o}}),t.locals=t.locals.filter((o)=>!e.has(o))}}var Nr=(t)=>t?.k==="block"&&t.list.length===1?Nr(t.list[0]):t;function yo(t){let e=Nr(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var On=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Dr(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=On(t.step.l);if(!e||R(e.t)>2||On(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function wo(t){if(t.k!=="for")return t;let e=yo(t.init),n=Dr(t);if(!e||!n||e.s!==n.s||t.init.k!=="block")return t;let s=n.s;if(e.v<0||e.v>=n.limit||n.limit>32767||Kt(t.body,s))return t;let r=n.limit-e.v;if(R(s.t)===1&&r>256)return t;let i=s.t;if(r<=256&&R(i)===2)s.narrow=255;let o={k:"sym",s,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:O(r<=256?r&255:r,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function Eo(t){let e=new Map,n=new Map,s=new Set;tt(t.body,()=>{},(r)=>{if(r.k!=="for")return;let i=Dr(r);if(i&&i.limit<=254&&r.c?.k==="cmp"&&r.c.op==="<")e.set(r.step,i.limit);if(r.step?.k==="inc"&&r.step.d===-1&&r.c?.k==="cmp"&&r.c.r.k==="num"){let o=On(r.step.l);if(o&&On(r.c.l)===o&&(r.c.op===">="&&r.c.r.v>=1||r.c.op==="!="&&r.c.r.v===0))e.set(r.step,0)}}),tt(t.body,(r)=>{if(r.k==="addr")s.add(r.s);if(r.k==="lcall"){for(let a of[r.lo,r.hi])if(a.k==="sym")s.add(a.s)}if(r.k!=="assign"&&r.k!=="inc"&&r.k!=="rmw")return;if(r.l.k!=="sym")return;let i=r.l.s,o;if(r.k==="assign"&&r.r.k==="num"&&r.r.v>=0&&r.r.v<=254)o=r.r.v;else if(r.k==="inc")o=e.get(r);if(o===void 0)s.add(i);else n.set(i,Math.max(n.get(i)??0,o))});for(let[r,i]of n)if(r.local&&!r.param&&r.narrow===void 0&&!s.has(r)&&r.t.k==="int"&&r.t.size===2&&!r.t.vol)r.narrow=i}function qe(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:qe(t.l,!0),r:qe(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:qe(t.e,!0)}}return t}function Ae(t){switch(t.k){case"expr":return{...t,e:qe(t.e,!0)};case"if":return{...t,a:Ae(t.a),b:t.b&&Ae(t.b)};case"while":case"do":case"switch":return{...t,body:Ae(t.body)};case"for":return wo({...t,init:t.init&&Ae(t.init),step:t.step&&qe(t.step,!0),body:Ae(t.body)});case"block":return{...t,list:t.list.map(Ae)};default:return t}}var zr=(t)=>we(t,(e)=>e),$r=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||Ht(t).some($r);function To(t,e){if(!Kt(t,e.longFormat.s))return t;let n=(s)=>{switch(s.k){case"if":if(s.c.k==="land"&&s.c.l.k==="num")return n({...s,c:s.c.l.v?s.c.r:s.c.l});return s.c.k==="num"?n(s.c.v?s.a:s.b??{k:"block",list:[]}):{...s,a:n(s.a),b:s.b&&n(s.b)};case"while":case"do":case"for":case"switch":return{...s,body:n(s.body)};case"block":return{...s,list:s.list.map(n)};default:return s}};return n(Jt(t,(s)=>s.k==="sym"&&s.s===e.longFormat.s?O(e.longFormat.used?1:0,s.t):s))}function Re(t,e,n){let s={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:n,local:!0,scope:[0,1/0]};return t.def.locals.push(s),s}function Hr(t,e){if(t.k==="comma")return t={...t,l:qe(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let n=t.l.t.k==="int"&&t.l.t.bool,s=t.l,r;if(s.k==="deref"&&(dt(s.p)||t.k==="rmw"&&dt(t.r)||$r(s.p)&&R(s.t)===2)){let a={k:"sym",s:e(w),off:0,t:w};r={k:"assign",t:w,l:a,r:M(s.p,w)},s={...s,p:{...a}}}let i=(o)=>r?{k:"comma",l:r,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!n&&(s.k==="sym"||o&&R(s.t)===1))return i({...t,l:s});let a=M(H("+",M(zr(s),w),O(t.d),w),s.t),c={k:"assign",t:s.t,l:s,r:a};return i(t.post?M(H("+",M(c,w),O(-t.d),w),t.t):c)}if(s.k==="deref"&&R(s.t)===1&&"+-&|^".includes(t.op)&&!n)return i({...t,l:s});return i({k:"assign",t:s.t,l:s,r:M(H(t.op,M(zr(s),t.ct),t.r,t.ct),s.t)})}function Fr(t,e,n=!1){let s=(l)=>{while(l.k==="cast"&&l.t.k==="int"&&!l.t.bool&&D(l.e)[0]>=D(l)[0]&&D(l.e)[1]<=D(l)[1])l=l.e;return l},r=new Set;if(n)tt(t.def.body,(l)=>void(l.k==="addr"&&r.add(l.s)));let i=(l)=>l.k==="sym"&&l.off===0&&!!l.s.local&&!l.s.escaped&&!r.has(l.s)&&!l.s.t.vol&&l.s.t.k==="int"&&!l.s.t.bool,o=(l,f)=>l.k==="num"&&f.k==="num"?l.v===f.v:l.k==="sym"&&f.k==="sym"&&l.s===f.s,a=(l,f,h)=>{if(l.k!=="expr"||f.k!=="expr"&&(f.k!=="return"||!h)||!f.e)return;let p=n&&l.e.k==="rmw"&&l.e.op==="/";if(l.e.k!=="assign"&&!p)return;let u=l.e.l,m=p?{k:"bin",op:"/",l:u,r:l.e.r,t:l.e.ct}:l.e.r;while(!n&&m.k==="cast"&&m.t.k==="int"&&!m.t.bool)m=m.e;if(!i(u)||u.k!=="sym"||u.s.narrow!==void 0||m.k!=="bin"||m.op!=="/")return;if(n&&!(K(m.t)&&K(u.t)&&Lt(u.t)===Lt(m.t)))return;let{l:k,r:y}=m,g=m.t.k==="int"&&m.t.signed&&m.t.size===(n?4:2)&&(D(k)[0]<0||D(y)[0]<0);if(!g&&(D(k)[0]<0&&!(k.t.k==="int"&&!k.t.signed)))return;if(!g&&D(y)[0]<0||!i(s(k))||y.k!=="num"&&!i(s(y)))return;let d=s(k),_=s(y);if(h&&(o(u,d)||o(u,_)))return;let E=!n&&!g&&D(y)[1]<=255,S,L=we(f.e,(W)=>{if(W.k!=="bin"||W.op!=="%"||!o(s(W.l),d)||!o(s(W.r),_))return W;if(n!==K(W.t))return W;if(g?!(W.t.k==="int"&&W.t.signed&&W.t.size===(n?4:2)):D(W.l)[0]<0||D(W.r)[0]<0)return W;return S??=Re(t,e,n?g?_e:ue:g?j:E?bo:w),M({k:"sym",s:S,off:0,t:S.t},W.t)});if(!S)return;let Y=(W)=>{let Z=!1;return Wt(L,(et)=>{if((et.k==="assign"||et.k==="inc"||et.k==="rmw")&&et.l.k==="sym"&&et.l.s===W)Z=!0;if(et.k==="lcall"&&[et.lo,et.hi].some((F)=>F.k==="sym"&&F.s===W))Z=!0}),Z};if(Kt(L,u.s)||d.k==="sym"&&Y(d.s)||_.k==="sym"&&Y(_.s)){t.def.locals=t.def.locals.filter((W)=>W!==S);return}let ot={k:"sym",s:S,off:0,t:S.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:k,r:y,q:u,m:ot,signed:g,t:w}},{...f,e:L}]}},c=(l)=>{switch(l.k){case"if":return{...l,a:c(l.a),b:l.b&&c(l.b)};case"while":case"do":case"for":case"switch":return{...l,body:c(l.body)};case"block":{let f=[];for(let h of l.list){let p=f.at(-1),u=p&&(a(h,p,!1)??a(p,h,!0));if(u)f[f.length-1]=u;else f.push(c(h))}return{...l,list:f}}default:return l}};t.def.body=c(t.def.body)}function Ur(t,e=65535,n="main"){let s=t.names.get(n);if(s?.kind!=="func"||!s.def)throw new Ie(`${n}() is not defined`);let r=new Map;for(let g of t.globals)r.set(g.asm.toLowerCase(),g);let i=new Map,o=new Set,a=new Set,c=[s],l=(g)=>{if(g.kind==="func"){a.add(g),c.push(g);return}if(o.has(g))return;o.add(g);for(let d of g.init??[])if(d.sym)l(d.sym)};while(c.length){let g=c.pop();if(i.has(g)||g.at!==void 0)continue;if(!g.def)throw new Ie(`${g.name}() is declared but not defined`);let d=g.def,_={sym:g,def:d,calls:new Set,indirect:!1,scc:0,recursive:!1};i.set(g,_),vo(d),d.body=Ae(To(d.body,t)),Mr(d,t,(E)=>Re(_,t,E)),Fr(_,t,!0),Er(d,t,(E)=>Re(_,t,E)),Eo(d),d.body=Jt(d.body,(E)=>Hr(E,(S)=>Re(_,t,S))),tt(d.body,(E)=>{let S=xo(E);if(S)_.calls.add(S),c.push(S);else if(E.k==="call")_.indirect=!0;if(E.k==="addr"||E.k==="sym"){if(!E.s.local)l(E.s);if(E.k==="addr")E.s.escaped=!0}},(E)=>{if(E.k!=="asm")return;for(let S of E.text.match(/\b_\w+/g)??[]){let L=r.get(S.toLowerCase());if(!L)continue;if(L.kind==="func")_.calls.add(L),c.push(L);else l(L)}for(let S of E.args)if(S.k==="addr"&&S.s.kind==="func")a.delete(S.s),_.calls.add(S.s),c.push(S.s)})}for(let g of i.values()){Fr(g,t);for(let d of[...g.calls])if(!i.has(d))g.calls.delete(d);if(g.indirect){for(let d of a)if(i.has(d))g.calls.add(d)}}for(let g of a)g.addressTaken=!0;let f=[],h=new Map,p=new Map,u=[],m=0,k=0,y=(g)=>{h.set(g,m),p.set(g,m++),u.push(g);for(let _ of g.calls){let E=i.get(_);if(!h.has(E))y(E),p.set(g,Math.min(p.get(g),p.get(E)));else if(u.includes(E))p.set(g,Math.min(p.get(g),h.get(E)))}if(p.get(g)!==h.get(g))return;k++;let d=u.splice(u.indexOf(g));for(let _ of d)_.scc=k,_.recursive=d.length>1||_.calls.has(_.sym),f.push(_)};for(let g of i.values())if(!h.has(g))y(g);for(let g of f){if(!g.recursive)continue;So(g,t),Lo(g,t)}return{funcs:f,byName:i,unit:t,top:e}}function So(t,e){let n=(s)=>(s.k==="assign"||s.k==="inc"||s.k==="rmw")&&s.l.k==="sym"&&!!s.l.s.local||s.k==="lcall"||Ht(s).some(n);t.def.body=Jt(t.def.body,(s)=>{if(s.k!=="call"||!s.args.some(n))return s;let r=[],i=s.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let c={k:"sym",s:Re(t,e,o.t),off:0,t:o.t};return r.push({k:"assign",t:o.t,l:c,r:o}),{...c}});return r.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...s,args:i})})}function Lo(t,e){let{def:n}=t,s=n.locals.filter((l)=>l.escaped||l.t.k==="arr"||l.t.k==="struct");if(!s.length)return;let r={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:w,local:!0,scope:[0,1/0]};n.locals.push(r);let i=0,o=[],a=new Map;for(let l of s)a.set(l,i),i+=R(l.t);let c={k:"sym",s:r,off:0,t:w};n.body=Jt(n.body,(l)=>{if(l.k!=="sym"&&l.k!=="addr"||!a.has(l.s))return l;let f=H("+",{...c},O(a.get(l.s)+l.off),l.k==="addr"?l.t:w);return l.k==="addr"?f:{k:"deref",p:f,t:l.t}}),n.body=Jt(n.body,(l)=>{if(l.k!=="lcall"||l.lo.k!=="deref")return Hr(l,(u)=>Re(t,e,u));let[f,h]=[0,1].map(()=>({k:"sym",s:Re(t,e,w),off:0,t:w})),p=(u,m)=>({k:"assign",t:u.t,l:u,r:{...m}});return{k:"comma",l:{...l,lo:f,hi:h},r:{k:"comma",l:p(l.lo,f),r:p(l.hi,h),t:l.t},t:l.t}});for(let l of s){if(l.onStack={fp:r,off:a.get(l)},l.narrow=void 0,!l.param)continue;l.escaped=!1,o.push({k:"expr",e:{k:"assign",t:l.t,l:{k:"deref",p:H("+",{...c},O(a.get(l)),w),t:l.t},r:{k:"sym",s:l,off:0,t:l.t}}})}n.locals=n.locals.filter((l)=>!a.has(l)||l.param),n.body={k:"block",list:[...o,n.body]},t.frame={fp:r,size:i}}var Ge=(t,e)=>t.length===e.length&&t.every((n,s)=>n===e[s])?e:t,Oo=(t)=>t.a==="m"||t.b==="m";function Yr(t){let e=t,n=!0;while(n){n=!1;let s=new Map;t.forEach((c,l)=>c.op==="label"&&s.set(c.to,l));let r=(c)=>{while(c<t.length&&t[c].op==="label")c++;return c},i=[],o=!1;for(let c=0;c<t.length;c++){let l=t[c];if(l.op==="label")o=!1;else if(o&&l.asm===void 0){n=!0;continue}if(l.asm!==void 0){o=!1,i.push(l);continue}if((l.op==="jmp"||te(l))&&s.has(l.to)){let f=r(s.get(l.to)),h=t[f];if(f===r(c+1)||h===l){if(h!==l){n=!0;continue}}else if(h&&h.asm===void 0){if(h.op==="jmp"&&h.to!==l.to)l={...l,to:h.to,uses:h.uses,defs:h.defs},n=!0;else if(h.op==="ret")l=l.op==="jmp"?{...h}:{op:"r"+l.op.slice(1),uses:h.uses},n=!0}let p=t[c+1];if(te(l)&&p?.op==="jmp"&&p.asm===void 0&&!p.defs&&s.has(l.to)&&r(c+2)===r(s.get(l.to)))l={...l,op:"j"+es[l.op.slice(1)],to:p.to},c++,n=!0;else if(te(l)&&p?.op==="ret"&&p.asm===void 0&&s.has(l.to)&&r(c+2)===r(s.get(l.to)))l={op:"r"+es[l.op.slice(1)],uses:p.uses},c++,n=!0}if(i.push(l),sn(l))o=!0}let a=new Set;for(let c of i){if(c.op!=="label"&&c.to)a.add(c.to);c.targets?.forEach((l)=>a.add(l))}t=i.filter((c)=>{if(c.op!=="label"||c.asm!==void 0||a.has(c.to))return!0;return n=!0,!1})}return Ge(t,e)}class qr{slots;restores=new Map;bit=new Map;labels=new Map;words=1;after;constructor(t,e){this.slots=e;for(let l of e?.keys()??[])this.bit.set(l,this.bit.size);let n=this.words+=this.bit.size+31>>5,s=this.after=new Int32Array(t.length*n),r=this.none(),i=(l)=>{for(let f=0;f<n;f++)if(s[l+f]!==r[f])return!1;return!0},o=new Int32Array(t.length).fill(-1),a=new Map,c=!0;for(let l=!0;c;l=!1){c=!1,r.fill(0);let f=t.length-1,h=!0;for(let p=f;p>=0;p--){let u=t[p];this.out(u,r);let m=p*n;if(!l&&p===f&&o[p]>=0&&i(m)){p=o[p],r.set(a.get(p)),f=p-1;continue}for(let k=0;k<n;k++)s[m+k]=r[k];if(this.before(u,r),u.op==="save"||u.asm!==void 0)h=!1;if(u.op==="label"){let k=this.labels.get(u.to);if(!k||k.some((y,g)=>y!==r[g]))this.labels.set(u.to,r.slice()),c=!0}if(u.op==="label"||p>0&&Pr.has(t[p-1].op)){if(h)o[f]=p,a.set(p,r.slice());h=!0,f=p-1}}}}none=()=>new Int32Array(this.words);regs(t){return this.after[t*this.words]}has(t,e){let n=this.bit.get(e);return n!==void 0&&(t[1+(n>>5)]&1<<(n&31))!==0}add(t,e){let n=this.bit.get(e);if(n!==void 0)t[1+(n>>5)]|=1<<(n&31)}drop(t,e){let n=this.bit.get(e);if(n!==void 0)t[1+(n>>5)]&=~(1<<(n&31))}join(t,e){let n=e===void 0?void 0:this.labels.get(e);if(n)for(let s=0;s<n.length;s++)t[s]|=n[s]}out(t,e){if(!Pr.has(t.op))return;if(t.op[0]!=="j"||t.op==="jmp")e.fill(0);if(t.op==="pchl")t.targets?.forEach((n)=>this.join(e,n));else if(t.op[0]==="j")this.join(e,t.to)}before(t,e){if(t.op==="restore"){this.restores.set(t.id,e.slice());for(let n of t.list)n==="bc"?e[0]&=~Ut:this.drop(e,n);e[0]=e[0]&~Nt(t).defs|(t.ret??0);return}if(t.op==="save"){let n=this.restores.get(t.id)??e;for(let s of t.list)if(s==="bc")e[0]|=n[0]&Ut;else if(this.has(n,s))this.add(e,s);return}if(e[0]=ss(t,e[0]),this.slots){let n=t.mem;if(n?.sym!==void 0&&this.bit.has(n.sym)){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))this.add(e,n.sym);else if(n.n===0&&n.size>=this.slots.get(n.sym))this.drop(e,n.sym)}t.argSlots?.forEach((s)=>this.add(e,s))}if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))e[0]|=ae}}var Pr=new Set(["jmp","ret","hlt","pchl","jz","jnz","jc","jnc","jm","jp","jpe","jpo"]),ps=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]),Cn;function Mn(t,e){if(Cn?.code===t&&(Cn.slots||!e))return Cn.lv;let n=new qr(t,e);return Cn={code:t,lv:n,slots:e!==void 0},n}function Co(t,e){let n=Mn(t,e.slots),s=[],r=n.none();for(let i=t.length-1;i>=0;i--){let o=t[i];if(n.out(o,r),o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let a=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",c=o.mem?.sym!==void 0&&e.slots.has(o.mem.sym)&&!n.has(r,o.mem.sym),l=Nt(o);if(a?c&&(l.defs&r[0])===0&&o.op!=="call":ps.has(o.op)&&(l.defs&r[0])===0)continue;if(o.op==="mov"&&o.a===o.b)continue}s.push(o),n.before(o,r)}return Ge(s.reverse(),t)}var Kr=0,pt=()=>++Kr,fe=["a","b","c","d","e","h","l"],Ft={b:["b","c"],d:["d","e"],h:["h","l"]},hs=[],fs=new Map;function Me(t,e=0){let n=fs.get(t.sym);if(!n)fs.set(t.sym,n=new Map);let s=n.get(t.n+e);if(s===void 0)n.set(t.n+e,s=hs.push({sym:t.sym,n:t.n+e})-1);return s}var Ke=()=>({r:Object.fromEntries(fe.map((t)=>[t,pt()])),own:new Map,mem:new Map,stack:[],cy0:!1}),An=(t)=>({r:{...t.r},own:new Map(t.own),mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function Rn(t,e){let n=new Map,s=(l,f)=>{if(l===f)return l;let h=l*67108864+f,p=n.get(h);if(p===void 0)n.set(h,p=pt());return p},r={};for(let l of fe)r[l]=s(t.r[l],e.r[l]);let i=(l,f)=>{let h=new Map;for(let[p,u]of l){let m=f.get(p);if(m!==void 0)h.set(p,s(u,m))}return h},o=i(t.own,e.own),a=i(t.mem,e.mem),c=[];if(t.stack.length===e.stack.length)t.stack.forEach((l,f)=>c.push([s(l[0],e.stack[f][0]),s(l[1],e.stack[f][1])]));return{r,own:o,mem:a,stack:c,z:t.z!==void 0&&e.z!==void 0?s(t.z,e.z):void 0,cy0:t.cy0&&e.cy0}}var ds=(t)=>t<0;function Wr(t){let e=new Map,n=(i)=>{if(ds(i))return i;let o=e.get(i);if(o===void 0)e.set(i,o=pt());return o},s={};for(let i of fe)s[i]=n(t.r[i]);let r=(i)=>{let o=new Map;for(let[a,c]of i)o.set(a,n(c));return o};return{r:s,own:r(t.own),mem:r(t.mem),stack:t.stack.map(([i,o])=>[n(i),n(o)]),z:t.z===void 0?void 0:n(t.z),cy0:t.cy0}}function Ao(t){let e=new Set,n=new Set,s=(r)=>void(e.has(r)?n.add(r):e.add(r));for(let r of fe)s(t.r[r]);for(let[r,i]of t.stack)s(r),s(i);if(t.z!==void 0)s(t.z);t.own.forEach(s),t.mem.forEach(s);for(let r of[t.own,t.mem])for(let[i,o]of r)if(!ds(o)&&!n.has(o))r.delete(i)}function Ro(t,e){let n=new Map,s=(i,o)=>{if(o===void 0)return!1;if(ds(i))return i===o;let a=n.get(i);if(a===void 0)n.set(i,o);return a===void 0||a===o},r=(i,o)=>{for(let[a,c]of i)if(!s(c,o.get(a)))return!1;return!0};return fe.every((i)=>s(t.r[i],e.r[i]))&&r(t.own,e.own)&&r(t.mem,e.mem)&&t.stack.length===e.stack.length&&t.stack.every((i,o)=>s(i[0],e.stack[o][0])&&s(i[1],e.stack[o][1]))&&(t.z===void 0||s(t.z,e.z))&&(!t.cy0||e.cy0)}var ze=(t)=>-1-(t&255),Ve=(t)=>t<0&&t>=-256,cn=(t)=>-1-t,us=(t,e)=>-257-2*t-(e==="hi"?1:0);function Br(t){if(t.sym===void 0)return[ze(t.n>>8),ze(t.n)];let e=Me(t);return[us(e,"hi"),us(e,"lo")]}function Io(t){if(t.sym===void 0)return ze(t.part==="hi"?t.n>>8:t.n);return us(Me(t),t.part==="hi"?"hi":"lo")}function an(t,e){if(Ve(t)&&Ve(e))return{n:cn(t)<<8|cn(e)};if(e<-256&&t===e-1&&(-257-e)%2===0)return{...hs[(-257-e)/2]}}var Mo=12;function zo(t,e){Kr=0,hs=[],fs=new Map;let n=Mn(t),s=new Map;for(let r=0;r<Mo;r++){let i=Xr(t,e,n,s);if(i)return Ge(i,t)}return Ge(Xr(t,e,n,void 0),t)}function Xr(t,e,n,s){let r=!1,i=new Map,o=new Map,a=new Map;t.forEach((I,b)=>I.op==="label"&&a.set(I.to,b));let c=new Set,l=new Set;t.forEach((I,b)=>{if(I.op==="label")return;if(I.to!==void 0&&a.has(I.to)&&a.get(I.to)<=b)c.add(I.to);if(I.asm!==void 0&&I.to!==void 0)l.add(I.to);I.targets?.forEach((A)=>l.add(A))});let f=new Map,h=new Map,p=Ke(),u=[],m=(I)=>I.sym!==void 0&&e.slots.has(I.sym),k=new Map;function y(I,b,A,z,X=!0){let[nt,J]=[I*67108864+b,A*67108864+z],[V,C]=nt<J?[nt,J]:[J,nt],N=k.get(V)?.get(C);if(!N&&X){if(!k.has(V))k.set(V,new Map);k.get(V).set(C,N=[pt(),pt()])}return N??[void 0,void 0]}let g=p,d=g.r,_=0,E=(I)=>(_&I)===0,S=(I,b=!1)=>{g.z=I,g.cy0=b},L=()=>g.mem.clear(),Y=(I)=>m(I)?g.own:g.mem,ot=(I,b=0)=>Y(I).get(Me(I,b)),W=(I,b)=>{if(!I)return L();if(I.sym===void 0)L();b.forEach((A,z)=>I.vol?Y(I).delete(Me(I,z)):Y(I).set(Me(I,z),A))},Z=(I,b=0)=>{if(!I||I.vol)return pt();let[A,z]=[Y(I),Me(I,b)],X=A.get(z);if(X===void 0)A.set(z,X=pt());return X},et=(I)=>{if(I.mem)return I.mem;let b=an(d.h,d.l);return b&&b.sym!==void 0?{sym:b.sym,n:b.n,size:1,vol:I.vol}:void 0},F=(I,b)=>fe.find((A)=>A!==b&&d[A]===I);for(let I=0;I<t.length;I++){let b=t[I];if(b.op==="label"){let A=f.get(b.to);if(b.asm!==void 0||l.has(b.to))p=Ke();else if(A)p=p?Rn(p,A):A;if(c.has(b.to)&&!l.has(b.to)){let z=s?.get(b.to);if(!s)p=Ke();else if(z)p=p?Rn(p,z):Wr(z);if(p)Ao(p),o.set(b.to,An(p))}u.push(b);continue}if(!p)if(b.asm!==void 0)p=Ke();else{u.push(b);continue}if([g,d,_]=[p,p.r,n.regs(I)],b.asm!==void 0||b.op==="raw"){let A=Nt(b);for(let z of fe)if(A.defs&Bt[z])d[z]=pt();if(S(void 0),L(),g.stack=[],b.to!==void 0&&a.has(b.to))f.set(b.to,Ke());if(u.push(b),sn(b))p=Ke();continue}switch(b.op){case"mov":{if(b.a==="m"){W(et(b),[d[b.b]]);break}let A=b.b==="m"?Z(et(b)):d[b.b];if(d[b.a]===A&&!b.vol)continue;if(b.b==="m"&&!b.vol){let z=F(A);if(z){d[b.a]=A,u.push(x(b.a,z));continue}}d[b.a]=A;break}case"mvi":{let A=Io(b.imm);if(b.a==="m"){W(et(b),[A]);let X=F(A);if(X&&!b.vol){u.push({...x("m",X),mem:b.mem});continue}break}if(d[b.a]===A)continue;let z=F(A);if(d[b.a]=A,z){u.push(x(b.a,z));continue}break}case"lxi":{if(b.a==="sp")break;let[A,z]=Br(b.imm),[X,nt]=Ft[b.a],J=an(d[X],d[nt]),V=[d[X],d[nt]];if(d[X]=A,d[nt]=z,V[0]===A&&V[1]===z)continue;if(J&&J.sym===b.imm.sym){let C=b.imm.n-J.n<<16>>16;if(C!==0&&Math.abs(C)<=2){for(let N=0;N<Math.abs(C);N++)u.push(v(C>0?"inx":"dcx",b.a));continue}}if(V[0]===A||Ve(z)&&Ve(A)&&V[1]===z){let[C,N,P]=V[0]===A?[nt,z,"lo"]:[X,A,"hi"];d[C]=0;let G=F(N);d[C]=N,u.push(G?x(C,G):b.imm.sym===void 0?it(C,cn(N)):it(C,{...b.imm,part:P}));continue}break}case"lda":{let A=Z(b.mem);if(d.a===A)continue;let z=F(A);if(d.a=A,z){u.push(x("a",z));continue}let X=an(d.h,d.l);if(X&&X.sym===b.mem.sym&&X.n===b.mem.n){u.push({...x("a","m"),mem:b.mem,vol:b.mem.vol});continue}break}case"sta":{if(!b.mem.vol&&ot(b.mem)===d.a)continue;W(b.mem,[d.a]);break}case"lhld":{let A=Z(b.mem),z=Z(b.mem,1),X=t[I+1];if(X?.op==="dad"&&(X.a==="b"||X.a==="d")&&X.asm===void 0&&(n.regs(I+1)&be)===0){let[J,V]=y(z,A,d[Ft[X.a][0]],d[Ft[X.a][1]],!1);if(J!==void 0){let C=["h","d","b"].find((N)=>d[Ft[N][0]]===J&&d[Ft[N][1]]===V);if(C==="h"||C==="d"&&E(rt)&&(n.regs(I+1)&rt)===0||C==="b"){if(C==="d")[d.d,d.e]=[d.h,d.l],u.push(v("xchg"));else if(C==="b")u.push(x("h","b"),x("l","c"));d.h=J,d.l=V,I++;continue}}}if(d.l===A&&d.h===z)continue;if(d.d===z&&d.e===A){if(E(rt)||d.h===d.d&&d.l===d.e)[d.d,d.e,d.h,d.l]=[d.h,d.l,z,A],u.push(v("xchg"));else d.h=z,d.l=A,u.push(x("h","d"),x("l","e"));continue}if(d.b===z&&d.c===A){d.h=z,d.l=A,u.push(x("h","b"),x("l","c"));continue}let nt=an(z,A);if(d.h=z,d.l=A,nt){u.push(ft("h",nt));continue}break}case"shld":{if(!b.mem.vol&&ot(b.mem)===d.l&&ot(b.mem,1)===d.h)continue;W(b.mem,[d.l,d.h]);break}case"ldax":d.a=pt();break;case"stax":L();break;case"xchg":if([d.d,d.e,d.h,d.l]=[d.h,d.l,d.d,d.e],d.d===d.h&&d.e===d.l)continue;break;case"xra":case"sub":if(b.a==="a"){if(d.a===ze(0)&&E(mt))continue;d.a=ze(0),S(d.a,!0)}else{if(b.a==="m")Z(et(b));d.a=pt(),S(d.a,b.op==="xra")}break;case"ora":case"ana":if(b.a==="a"){if(g.z===d.a&&(E(be)||g.cy0))continue;S(d.a,!0)}else d.a=pt(),S(d.a,!0);break;case"ani":case"ori":case"xri":d.a=pt(),S(d.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":d.a=pt(),S(d.a);break;case"cmp":case"cpi":S(void 0);break;case"inr":case"dcr":{let A=g.cy0,z=pt();if(b.a==="m")W(et(b),[z]);else{let X=b.op==="inr"?1:-1;d[b.a]=Ve(d[b.a])?ze(cn(d[b.a])+X):z}S(b.a==="m"?z:d[b.a],A);break}case"inx":case"dcx":{if(b.a==="sp"){g.stack=[];break}let[A,z]=Ft[b.a],X=an(d[A],d[z]);if(X)[d[A],d[z]]=Br({...X,n:X.n+(b.op==="inx"?1:-1)});else d[A]=pt(),d[z]=pt();break}case"dad":{[d.h,d.l]=b.a==="sp"?[pt(),pt()]:y(d.h,d.l,d[Ft[b.a][0]],d[Ft[b.a][1]]),g.cy0=!1;break}case"rlc":case"rrc":case"ral":case"rar":d.a=pt(),g.cy0=!1;break;case"cma":d.a=Ve(d.a)?ze(~cn(d.a)):pt();break;case"push":g.stack.push(b.a==="psw"?[d.a,pt()]:[d[Ft[b.a][0]],d[Ft[b.a][1]]]);break;case"pop":{let A=g.stack.pop()??[pt(),pt()];if(b.a==="psw")d.a=A[0],S(void 0);else d[Ft[b.a][0]]=A[0],d[Ft[b.a][1]]=A[1];break}case"save":if(h.set(b.id,An(g)),b.list.some((A)=>A!=="bc"))d.h=pt(),d.l=pt();break;case"restore":{let A=h.get(b.id),z=Nt(b).defs;for(let X of fe)if(z&Bt[X])d[X]=pt();for(let X of b.list)if(X==="bc")d.b=A?.r.b??pt(),d.c=A?.r.c??pt();else for(let nt of[0,1]){let J=Me({sym:X,n:nt}),V=A?.own.get(J);if(V===void 0)g.own.delete(J);else g.own.set(J,V)}g.stack=A?.stack.slice()??[];break}case"call":{let A=Nt(b).defs;for(let z of fe)if(A&Bt[z])d[z]=pt();if(S(void 0),b.stackArgs)g.stack=[];if(!b.pure)L();if(b.reenters)g.own.clear(),g.mem.clear();break}default:{if(te(b)||Tn(b))break;let A=Nt(b).defs;for(let z of fe)if(A&Bt[z])d[z]=pt();if(A&mt)S(void 0);if(b.op==="sphl"||b.op==="xthl")g.stack=[]}}if(u.push(b),b.to!==void 0&&(b.op==="jmp"||te(b))&&a.has(b.to)&&!l.has(b.to)){if(a.get(b.to)>I){let A=f.get(b.to);f.set(b.to,A?Rn(A,g):b.op==="jmp"?g:An(g))}else if(s){let A=o.get(b.to);if(!A||!Ro(A,g)){let z=i.get(b.to)??A;i.set(b.to,z?Rn(z,g):An(g)),r=!0}}}if(sn(b))p=null}if(!r)return u;for(let[I,b]of i)s.set(I,Wr(b))}var In=["b","c","d","e","h","l"],Fo=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),No={b:"bc",d:"de",h:"hl"},Do=new Set(["sta","shld","stax"]);function $o(t,e,n,s){let r=new Set(Object.keys(s)),i=[],o=(c)=>[...c].reduce((l,f)=>l|Bt[f],0),a=()=>[...r].reduce((c,l)=>c|Bt[s[l]],0);for(let c=n;c<t.length&&c<n+12;c++){let l=t[c];if(l.asm!==void 0||!(ps.has(l.op)||Do.has(l.op))||l.op==="nop")return;let f=Nt(l),h=l;if(f.uses&o(r)){if(Fo.has(l.op)&&l.a&&r.has(l.a))h={...l,a:s[l.a]};else if(l.op==="mov"&&l.b&&r.has(l.b)&&!r.has(l.a))h={...l,b:s[l.b]};else if((l.op==="dad"||l.op==="ldax"||l.op==="stax")&&l.a&&No[l.a]){let[p,u]=Ft[l.a],m=r.has(p)&&r.has(u)?Object.entries(Ft).find(([,k])=>k[0]===s[p]&&k[1]===s[u]):void 0;if(!m||l.op!=="dad"&&m[0]==="h"||l.op==="dad"&&l.a==="h")return;h={...l,a:m[0]}}else return;if(Nt(h).uses&o(r))return}if(f.defs&a())return;i.push(h);for(let p of[...r])if(f.defs&Bt[p]||(e.regs(c)&Bt[p])===0)r.delete(p);if(!r.size)return{code:i,end:c}}return}function Ho(t){let e=Mn(t),n=[],s=(r)=>!!r&&r.asm===void 0&&r.op!=="label";for(let r=0;r<t.length;r++){let i=t[r];if(!s(i)){n.push(i);continue}let o=t[r+1],a=t[r+2],c=(f,h)=>(e.regs(r+f)&h)===0;if(s(o)){if(i.op==="xchg"&&o.op==="xchg"){r++;continue}if(i.op==="xchg"&&o.op==="dad"&&o.a==="d"&&c(1,rt))continue;if(i.op==="lxi"&&i.a==="h"&&o.op==="mov"&&o.b==="m"&&o.a==="a"&&c(1,q)){n.push({op:"lda",mem:o.mem??{...i.imm,size:1,vol:o.vol}}),r++;continue}if(i.op==="lxi"&&i.a==="h"&&o.op==="mov"&&o.a==="m"&&o.b==="a"&&c(1,q)){n.push({op:"sta",mem:o.mem??{...i.imm,size:1,vol:o.vol}}),r++;continue}if(i.op==="mvi"&&o.op==="mvi"&&i.a!=="m"&&o.a!=="m"&&!i.imm.sym&&!o.imm.sym){let f=Object.entries(Ft).find(([,h])=>h[0]===i.a&&h[1]===o.a||h[1]===i.a&&h[0]===o.a);if(f){let[h,p]=f[1][0]===i.a?[i,o]:[o,i];n.push(ft(f[0],(h.imm.n&255)<<8|p.imm.n&255)),r++;continue}}if(i.op==="mov"&&i.a==="a"&&i.b!=="m"&&(o.op==="inr"||o.op==="dcr")&&o.a==="a"&&s(a)&&a.op==="mov"&&a.a===i.b&&a.b==="a"){if(n.push(v(o.op,i.b)),!c(2,Q))n.push(x("a",i.b));r+=2;continue}if(i.op==="mov"&&o.op==="mov"&&s(a)&&a.op==="mov"&&a.a==="a"&&a.b==="m"&&i.a==="h"&&o.a==="l"&&c(2,q)){let f=i.b==="b"&&o.b==="c"?"b":i.b==="d"&&o.b==="e"?"d":"";if(f){n.push({op:"ldax",a:f,vol:a.vol}),r+=2;continue}}if(i.op==="mov"&&o.op==="mov"&&s(a)&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&i.a==="h"&&o.a==="l"&&c(2,q)){let f=i.b==="b"&&o.b==="c"?"b":i.b==="d"&&o.b==="e"?"d":"";if(f){n.push({op:"stax",a:f,vol:a.vol}),r+=2;continue}}if(i.op==="xchg"&&o.op==="mov"&&Oo(o)&&(o.a==="a"||o.b==="a")&&!o.mem){if(s(a)&&a.op==="xchg"){n.push({op:o.a==="a"?"ldax":"stax",a:"d",vol:o.vol}),r+=2;continue}if(c(1,rt|q)){n.push({op:o.a==="a"?"ldax":"stax",a:"d",vol:o.vol}),r++;continue}}if(i.op==="mov"&&i.a==="a"&&o.op==="mov"&&o.b==="a"&&o.a!=="m"&&c(1,Q)&&!i.mem?.vol){n.push({...i,a:o.a}),r++;continue}if(i.op==="mvi"&&i.a==="a"&&o.op==="mov"&&o.b==="a"&&c(1,Q)){n.push({...i,a:o.a,mem:o.mem,vol:o.vol}),r++;continue}if(i.op==="mov"&&i.a!=="a"&&i.a!=="m"&&o.a===i.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(o.op)&&c(1,Bt[i.a])){n.push({...o,a:i.b,mem:i.mem,vol:i.vol}),r++;continue}if(i.op==="mov"&&In.includes(i.a)&&In.includes(i.b)&&i.a!==i.b){let f=o.op==="mov"&&In.includes(o.a)&&In.includes(o.b)&&o.a!==o.b&&o.a!==i.b&&o.b!==i.a,h=f?{[i.a]:i.b,[o.a]:o.b}:{[i.a]:i.b},p=f?r+2:r+1,u=$o(t,e,p,h);if(u){n.push(...u.code),r=u.end;continue}}if(i.op==="push"&&o.op==="pop"&&i.a!=="psw"&&o.a!=="psw"){if(i.a!==o.a){let[f,h]=Ft[i.a],[p,u]=Ft[o.a];n.push(x(p,f),x(u,h))}r++;continue}if(i.op==="push"&&o.op==="pop"&&i.a==="psw"&&o.a==="psw"){r++;continue}}if(i.op==="push"&&i.a!=="psw"){let f=r+1,h=0,p=0;while(f<t.length&&s(t[f])&&t[f].op!=="push"&&t[f].op!=="pop"&&ps.has(t[f].op)&&f-r<12)h|=Nt(t[f]).defs,p|=Nt(t[f]).uses,f++;let u=t[f];if(s(u)&&u.op==="pop"&&u.a!=="psw"){let m=re[u.a];if(u.a===i.a&&(h&m)===0){t[f]=v("nop");continue}if(u.a!==i.a&&((h|p)&m)===0){let[k,y]=Ft[i.a],[g,d]=Ft[u.a];if((i.a==="h"&&u.a==="d"||i.a==="d"&&u.a==="h")&&(e.regs(r)&re[i.a])===0)n.push(v("xchg"));else n.push(x(g,k),x(d,y));t[f]=v("nop");continue}}}if(i.op==="nop")continue;let l=i.imm?.sym===void 0?i.imm?.n:void 0;if(i.op==="cpi"&&l===0){n.push(v("ora","a"));continue}if(i.op==="mvi"&&i.a==="a"&&l===0&&c(0,mt)){n.push(v("xra","a"));continue}if((i.op==="adi"||i.op==="sui")&&l===1){if(c(0,be)){n.push(v(i.op==="adi"?"inr":"dcr","a"));continue}}if((i.op==="adi"||i.op==="sui")&&l===255){if(c(0,be)){n.push(v(i.op==="adi"?"dcr":"inr","a"));continue}}if((i.op==="ani"&&l===255||(i.op==="ori"||i.op==="xri")&&l===0)&&c(0,mt))continue;n.push(i)}return Ge(n,t)}var Uo=(t)=>t.reduce((e,n)=>e+We(n),0),Po=(t)=>t.length*1e5+Uo(t),jr=new WeakSet;function ms(t,e){if(jr.has(t))return t;t=t.map((o)=>({...o}));let n=[Yr,zo,Co,Ho],s=n.map(()=>{return}),r=(o)=>{if(s[o]===t)return;let a=n[o](t,e);if(a===t)s[o]=t;t=a},i=-1;for(let o=0;o<12;o++){n.forEach((c,l)=>r(l));let a=Po(t);if(a===i)break;i=a}if(r(2),r(0),s.every((o)=>o===t))jr.add(t);return t}function gs(t,e,n){let s=Mn(t,e.slots),r=new Map;for(let o of t){if(o.op!=="restore")continue;let a=s.restores.get(o.id);r.set(o.id,o.list.filter((c)=>c==="bc"?(a[0]&Ut)!==0:s.has(a,c)))}let i=[];for(let o of t)if(o.op==="save")for(let a of r.get(o.id)??[])if(a==="bc")i.push(v("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},v("push","h"));else if(o.op==="restore"){let a=[...r.get(o.id)].reverse(),l=a.some((p)=>p!=="bc")&&((o.ret??0)&q)!==0,f=l&&((o.ret??0)&rt)!==0,h=(p,u)=>({op:p,mem:{sym:"__lret",n:u,size:2}});if(f)i.push(h("shld",0),v("xchg"),h("shld",2));else if(l)i.push(v("xchg"));for(let p of a)if(p==="bc")i.push(v("pop","b"));else i.push(v("pop","h"),{op:"shld",mem:{sym:p,n:0,size:2}});if(f)i.push(h("lhld",2),v("xchg"),h("lhld",0));else if(l)i.push(v("xchg"))}else i.push(o);if(n)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return Ge(Yr(i),t)}var Vr=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),ks=new Set(["const","volatile","restrict","register","auto","inline","__inline","_Noreturn"]),Wo=new Set(["typedef","static","extern"]),Gr=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),Bo={A:at,B:at,C:at,D:at,E:at,H:at,L:at,BC:w,DE:w,HL:w,SP:w,CY:yn,ZF:yn},Xo={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},jo=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class _s{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,enums:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;externs=new Map;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:at},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let n=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:n?.file??"",line:n?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Mt(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let n=this.toks[this.p+e];return!!n&&(n.k==="op"||n.k==="id")&&n.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let n=this.scopes[e].names.get(t);if(n)return n}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let n=this.scopes[e].tags.get(t);if(n)return n}}asmName(t){let e=t;for(let n=2;this.labels.has(e.toLowerCase());n++)e=`${t}__${n}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,enums:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),n="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");n=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(n?`static assertion failed: ${n}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Vr.has(e.s)||ks.has(e.s)||Wo.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:j},n=[],s,r=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")r=!0;else if(a.s==="const")i=!0;else if(ks.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,s=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,s=this.enumType();continue}else if(Vr.has(a.s))n.push(a.s);else{let c=this.find(a.s);if(c?.kind!=="typedef"||s||n.length)break;s=c.t}this.p++}if(+!!e.typedef+ +!!e.static+ +!!e.extern>1)this.fail("only one of typedef, static and extern can be used",o);if(n.length){if(s)this.fail("conflicting types",o);let a=(p)=>n.includes(p);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(n.filter((p)=>p==="long").length>1)this.fail("long long is not supported",o);let c=n.filter((p)=>["void","_Bool","char","int"].includes(p)),l=n.filter((p)=>p==="short"||p==="long"),f=n.filter((p)=>p==="signed"||p==="unsigned"),h=a("void")||a("_Bool");if(c.length>1||l.length>1||f.length>1||l.length&&(h||a("char"))||f.length&&h)this.fail(`${n.join(" ")} is not a type`,o);if(a("void"))s=At;else if(a("_Bool"))s=yn;else if(a("char"))s=a("signed")?en:at;else if(a("long"))s=a("unsigned")?ue:_e;else s=a("unsigned")?w:j}if(!s){if(!t&&!e.static&&!e.extern&&!e.typedef&&!r&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);s=j}return e.t=r||i?{...s,vol:r||s.vol,konst:i||s.konst}:s,e}structType(t){let e=this.tok.k==="id"?this.ident():"",n=this.scopes.at(-1),s=e?this.is("{")?n.tags.get(e):this.findTag(e):void 0;if(!s){if(s={name:e||"(unnamed)",size:0,union:t},e)n.tags.set(e,s)}if(this.is("{")){if(s.fields)this.fail(`${e} is already defined`);this.p++;let r=[],i=[],o=0,a=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let c=this.specifiers();do{let l=(f,h)=>{let p=h.k==="arr"&&h.n<0&&!t&&r.length>0&&this.is(";")&&this.toks[this.p+1].s==="}";if(h.k==="func"||h.k==="void"||h.k==="arr"&&h.n<0&&!p||h.k==="struct"&&!h.tag.fields)this.fail(`field ${f} has an incomplete type`);if(r.some((u)=>u.name===f))this.fail(`duplicate field ${f}`);r.push({name:f,t:h,off:t?0:o}),i.push(r.at(-1)),o+=R(h),a=t?Math.max(a,R(h)):o};if(this.is(";")&&c.t.k==="struct"&&c.t.tag.fields){let f=t?0:o;for(let h of c.t.tag.fields)r.push({...h,off:f+h.off});i.push({name:"",t:c.t,off:f}),o+=R(c.t),a=t?Math.max(a,R(c.t)):o}else{let f=this.declarator(c.t);if(this.is(":"))this.fail("bit-fields are not supported");l(f.name,f.t)}}while(this.accept(","));this.expect(";")}s.fields=r,s.members=i,s.size=a}return{k:"struct",tag:s}}enumType(){let t=this.tok.k==="id"?this.ident():"";if(!this.is("{"))return this.scopes.findLast((i)=>i.enums.has(t))?.enums.get(t)??j;let e=0,n=0;this.p++;let s=0;while(!this.accept("}")){let i=this.tok,o=this.ident();if(this.accept("="))s=this.constant();if(this.declare({name:o,asm:"",kind:"enum",t:j,v:Pe(s,j)},i),e=Math.min(e,Pe(s,j)),n=Math.max(n,Pe(s,j)),s++,!this.is("}"))this.expect(",")}let r=e>=0&&n<=255?at:e>=-128&&n<=127?en:j;if(t)this.scopes.at(-1).enums.set(t,r);return r}declare(t,e){let n=this.scopes.at(-1);if(n.names.has(t.name)||this.hidesParam(t.name))this.fail(`${t.name} is already declared`,e);return n.names.set(t.name,t),n.syms.push(t),t}attributes(t={}){let e=()=>{let n=this.ident().toLowerCase();if(!(n in bt))this.fail(`${n} is not a register`);return n};while(this.tok.k==="id"&&Gr.has(this.tok.s)){let n=this.ident();if(n==="__naked")t.naked=!0;else if(n==="__printf")t.printf=!0;else if(n==="__format")t.format=!0;else{if(this.expect("("),n==="__at")t.at=this.constant()&65535;else if(n==="__align")t.align=this.constant();else if(n==="__reg")t.reg=e();else if(n==="__returns")t.returns=e();else{t.clobbers=bt.psw&-2;while(!this.is(")"))if(t.clobbers|=bt[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let n=this.tok,s="",r=()=>{if(this.accept("*")){let f=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))f=this.toks[this.p++].s==="volatile"||f;let h=r();return(p)=>h(f?{k:"ptr",to:p,vol:f}:$t(p))}let a=(f)=>f;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=r(),this.expect(")");else if(this.tok.k==="id"&&!Gr.has(this.tok.s))s=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let c=()=>{if(this.accept("[")){while(this.is("static")||this.tok.k==="id"&&ks.has(this.tok.s))this.p++;let f=this.is("]")?-1:this.constant();if(f===0)this.fail("an array cannot be empty");this.expect("]");let h=c();return(p)=>{let u=h(p);if(u.k==="func"||u.k==="void")this.fail(`array of ${st(u)}`,n);return{k:"arr",of:u,n:f,vol:u.vol,konst:u.konst}}}if(this.accept("(")){let f=this.params(),h=c();return(p)=>{let u=h(p);if(u.k==="arr"||u.k==="func")this.fail(`a function cannot return ${st(u)}`,n);return{k:"func",ret:u,...f}}}return(f)=>f},l=c();return(f)=>a(l(f))},i=r()(t),o=this.attributes();if(i.k==="func"&&K(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:s,t:i,at:n,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:j});while(this.accept(","));this.expect(")");while(this.startsType()){let n=this.specifiers();do{let s=this.declarator(n.t),r=t.find((i)=>i.name===s.name)??this.fail(`${s.name} is not a parameter`,s.at);r.t=this.decay(s.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let n=this.specifiers(),s=this.declarator(n.t,!0),r=this.decay(s.t);if(r.k==="struct"&&s.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",s.at);if(r.k==="void")this.fail("a parameter cannot be void",s.at);if(K(r)&&s.attrs.reg)this.fail("a long does not fit in one register pair",s.at);t.push({name:s.name||void 0,t:r,reg:s.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return $t(t.of);if(t.k==="func")return $t(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let n=this.declarator(e.t);if(n.t.k==="func"&&!e.typedef){let s=this.declareFunction(n);if(this.is("{"))return this.functionBody(s,n)}else if(t)this.fail(`expected a type before "${n.name}"`,n.at);else if(e.typedef)this.declare({name:n.name,asm:"",kind:"typedef",t:n.t},n.at);else this.globalVar(e,n);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,n=this.scopes[0],s=n.names.get(t.name);if(s){if(s.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=s.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>R(o.t)!==R(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);if(!ke(i,e))this.fail(`${t.name} was declared with another type`,t.at);return s.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},s.naked||=t.attrs.naked,s.format||=t.attrs.format,s.at=s.t.at,s}let r={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return n.names.set(t.name,r),this.globals.push(r),r}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let n=t.t;if(n.old)n.old=!1;this.push();let s={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=s,t.defined=!0,this.fn=s,this.gotos=[],this.userLabels=new Set;for(let i of n.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,s.params.push(o)}this.expect("{"),s.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let r=++this.clock;for(let i of s.params)i.scope=[0,r];this.fn=void 0}local(t,e,n){let s={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(s),this.declare(s,n)}externVar(t){let e=this.scopes.at(-1),n=this.scopes[0].names.get(t.name)??this.externs.get(t.name);if(!n)n={name:t.name,asm:this.asmName("_"+t.name),kind:"var",t:t.t},this.externs.set(t.name,n),this.globals.push(n);else if(n.kind!=="var"||!ke(n.t,t.t))this.fail(`${t.name} was declared with another type`,t.at);if(this.hidesParam(t.name)||e.names.has(t.name)&&e.names.get(t.name)!==n)this.fail(`${t.name} is already declared`,t.at);e.names.set(t.name,n)}hidesParam(t){return this.scopes.length===3&&!!this.scopes[1].names.get(t)?.param}globalVar(t,e,n=!1){let s=this.scopes.at(-1),r=s.names.get(e.name);if(n&&this.hidesParam(e.name))this.fail(`${e.name} is already declared`,e.at);if(!r&&!n&&this.externs.has(e.name))r=this.externs.get(e.name),r.at=e.attrs.at,r.align=e.attrs.align,s.names.set(e.name,r);if(r){if(r.kind!=="var"||n)this.fail(`${e.name} is already declared`,e.at);if(!ke(r.t,e.t))this.fail(`${e.name} was declared with another type`,e.at);if(R(r.t)!==R(e.t)&&r.t.k==="arr"&&r.t.n<0)r.t=e.t}else{let i=n?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;r={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},s.names.set(e.name,r),this.globals.push(r)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(r.align&&(r.align&r.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(r.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(r.init)this.fail(`${e.name} is already initialized`,e.at);let{n:i,items:o}=this.initializer(r.t),a=o.flatMap((c)=>this.dataItem(c.off,c.t,c.e,c.at));if(r.t.k==="arr"&&r.t.n<0)r.t={...r.t,n:i};r.init=a,r.defined=!0}else if(!t.extern)r.defined=!0;if(r.defined&&r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return r}dataItem(t,e,n,s){let r=M(n,e),i=R(e);if(r.k==="num"&&K(e))return[{off:t,size:2,n:r.v&65535},{off:t+2,size:2,n:r.v>>>16&65535}];if(r.k==="num")return[{off:t,size:i,n:r.v}];let o=r;while(o.k==="cast")o=o.e;if(o.k==="num")return[{off:t,size:i,n:o.v}];if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",s);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",s)}initializer(t){let e=[],n=(p,u,m,k)=>e.push({off:p,t:u,e:m,at:k}),s=!1,r=(p,u)=>{if(s)e=e.filter((m)=>m.off+R(m.t)<=p||m.off>=p+u)},i=new Map,o,a=(p,u)=>{let m=o?.at??this.tok;if(p.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){o??={e:this.assignment(),at:m};let g=o.e;if(g.t.k==="struct"&&g.t.tag===p.tag)return o=void 0,r(u,R(p)),n(u,p,g,m),1}if(p.k==="arr"&&!o){let g=this.is("{")&&this.toks[this.p+1].k==="str"&&p.of.k==="int"&&p.of.size===1;if(g)this.p++;if(this.tok.k==="str"&&p.of.k==="int"&&p.of.size===1){let d=this.stringBytes();if(g)this.accept(","),this.expect("}");let _=p.n<0?d.length+1:p.n;if(d.length>_)this.fail("the string is longer than the array",m);r(u,_);for(let E=0;E<Math.min(_,d.length+1);E++)n(u+E,p.of,O(d[E]??0,at),m);return _}}if(p.k==="arr"||p.k==="struct"){let g=!o&&this.accept("{");if(!g&&u===0&&this.depthOfInit===0)this.fail("expected { in the initializer");if(g&&!(p.k==="arr"&&p.n<0))r(u,R(p));this.depthOfInit++;let d=c(p,u,g);return this.depthOfInit--,d}let k=!o&&this.accept("{"),y=this.value(o?.e??this.assignment());if(o=void 0,k)this.accept(","),this.expect("}");return this.checkAssign(p,y,m),r(u,R(p)),n(u,p,y,m),1},c=(p,u,m,k=!1)=>{let y=p.k==="struct"?p.tag.members:void 0,g=p.k==="struct"&&p.tag.union,d=y?g?1:y.length:p.n,_=0,E=0;while(o||!this.is("}")){let S=!1;if(o);else if((m||k)&&this.is("[")&&!y){if(this.p++,_=this.constant(),_<0||d>=0&&_>=d)this.fail(`the array has no element ${_}`);this.expect("]"),S=l()}else if((m||k)&&this.is(".")&&y){let ot=this.toks[this.p+1].s;if(_=y.findIndex((W)=>W.name===ot||!W.name&&W.t.k==="struct"&&W.t.tag.fields.some((Z)=>Z.name===ot)),_<0)this.fail(`no field ${ot}`);if(s=!0,y[_].name)this.p+=2,S=l();else S=!0}else if(d>=0&&_>=d){if(!m)return E;this.fail("too many initializers")}k=!1;let L=y?y[_].t:p.of,Y=u+(y?y[_].off:_*R(L));if(y&&L.k==="arr"&&L.n<0)this.fail(`${y[_].name} has no size of its own and cannot be initialized`);if(g){let ot=`${u} ${this.depthOfInit}`;if((i.get(ot)??_)!==_)r(u,R(p));i.set(ot,_)}if(S){if(L.k!=="arr"&&L.k!=="struct")this.fail(`${st(L)} has no members`);this.depthOfInit++,c(L,Y,!1,!0),this.depthOfInit--}else a(L,Y);if(_++,E=Math.max(E,_),!m&&d>=0&&_>=d)return E;if(!m&&!o&&this.is(",")&&(this.is(".",1)||this.is("[",1)))return E;if(!o&&!this.is("}"))this.expect(",")}if(m)this.expect("}");return E},l=()=>{if(s=!0,this.is(".")||this.is("["))return!0;return this.expect("="),!1},f=this.depthOfInit;this.depthOfInit=0;let h=a(t,0);return this.depthOfInit=f,{n:h,items:e}}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),n=this.strings.get(e);if(!n)n={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:at,n:t.length+1},defined:!0,init:[...t,0].map((s,r)=>({off:r,size:1,n:s}))},this.strings.set(e,n),this.globals.push(n);return n}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let n=this.declarator(e.t);if(e.typedef){this.declare({name:n.name,asm:"",kind:"typedef",t:n.t},n.at);continue}if(n.t.k==="func"){this.scopes.at(-1).names.set(n.name,this.declareFunction(n));continue}if(e.static||e.extern||n.attrs.at!==void 0){if(e.extern&&n.attrs.at===void 0)this.externVar(n);else this.globalVar(e,n,!0);continue}if(n.t.k==="void"||n.t.k==="struct"&&!n.t.tag.fields)this.fail(`${n.name} has an incomplete type`,n.at);let s=this.local(n.name,n.t,n.at);if(!this.accept("=")){if(s.t.k==="arr"&&s.t.n<0)this.fail(`the size of ${n.name} is not known`,n.at);continue}t.push(...this.initialize(s).map((r)=>({k:"expr",e:r})))}while(this.accept(","));this.expect(";")}initialize(t){if(_t(t.t)){let c=this.accept("{"),l=this.tok,f=this.value(this.assignment());if(c)this.accept(","),this.expect("}");return this.checkAssign(t.t,f,l),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:M(f,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let c=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),c)]}let e=[],n=[],s=[],r=new Set,{n:i,items:o}=this.initializer(t.t);for(let{off:c,t:l,e:f,at:h}of o){if(l.k==="struct"){s.push(this.assignTo({k:"sym",s:t,off:c,t:l},f,h));for(let u=0;u<R(l);u++)r.add(c+u);continue}let p=M(f,l);if(p.k==="num"||p.k==="addr"&&!p.s.local)n.push(...this.dataItem(c,l,p,h));else{s.push({k:"assign",t:l,l:{k:"sym",s:t,off:c,t:l},r:p});for(let u=0;u<R(l);u++)r.add(c+u)}}if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let a=R(t.t);if(n.length===0&&r.size>=a);else if(a<=2)for(let c=0;c<a;c++){let l=n.find((f)=>f.off===c&&f.size===1);if(l)e.push({k:"assign",t:at,l:{k:"sym",s:t,off:c,t:at},r:O(l.n,at)});else if(!n.some((f)=>f.off===c)&&!r.has(c)&&!n.some((f)=>f.off===c-1&&f.size===2))e.push({k:"assign",t:at,l:{k:"sym",s:t,off:c,t:at},r:O(0,at)});else n.filter((f)=>f.off===c).forEach((f)=>e.push({k:"assign",t:w,l:{k:"sym",s:t,off:c,t:w},r:f.sym?{k:"addr",s:f.sym,off:f.n,t:w}:O(f.n,w)}))}else{let c={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:n};this.globals.push(c),e.push({k:"copy",t:At,l:{k:"addr",s:t,off:0,t:w},r:{k:"addr",s:c,off:0,t:w},n:a})}return[...e,...s]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let n=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(n);return{k:"block",list:n}}switch(t.s){case"if":{this.p++;let n=this.condition(),s=this.statement(),r=this.accept("else")?this.statement():void 0;return{k:"if",c:n,a:s,b:r}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let n=this.loopBody();this.expect("while");let s=this.condition();return this.expect(";"),{k:"do",c:s,body:n}}case"for":{this.p++,this.expect("("),this.push();let n=++this.clock,s;if(this.startsType()){let a=[];this.localDecl(a),s={k:"block",list:a}}else if(!this.accept(";"))s={k:"expr",e:this.expression()},this.expect(";");let r=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let i=this.is(")")?void 0:this.expression();this.expect(")");let o=this.loopBody();return this.pop(),{k:"for",init:s,c:r,step:i,body:o,scope:[n,this.clock]}}case"switch":{this.p++,this.expect("(");let n=this.promote(this.expression());this.expect(")");let s={k:"switch",e:n,body:{k:"block",list:[]},cases:[]};return this.switches.push(s),s.body=this.statement(),this.switches.pop(),s}case"case":case"default":{let n=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let s=[],r=this.newLabel();if(t.s==="case"){let i=Pe(this.constant(),n.e.t);if(n.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);n.cases.push({v:i,label:r})}else{if(n.def)this.fail("default is repeated",t);n.def=r}if(this.expect(":"),s.push({k:"case",label:r}),!this.is("}"))this.item(s);return{k:"block",list:s}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let n=this.ident();return this.expect(";"),{k:"goto",name:"u_"+n}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let n=this.value(this.expression());this.expect(";");let s=this.fn.sym.t.ret;if(s.k==="void"){if(n.t.k==="void")return{k:"block",list:[{k:"expr",e:n},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(s,n,t),{k:"return",e:this.convert(n,s)}}case"asm":case"__asm":{this.p++,this.expect("(");let n="";while(this.tok.k==="str")n+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(n,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let n=[];return t=t.split(`
`).map((s)=>s.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(r,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(s,r)=>{let i=this.expandMacros(xe(r,e.file).map((c)=>({...c,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${r}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:w};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${r}} is not a variable or a constant`,e);return n.push(a),`\x01${n.length-1}\x02`}),{k:"asm",text:t,args:n,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=$t(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:M(t,e)}temporary(t,e){let n=this.fn??this.fail("this struct has no address",e),s={name:"",asm:this.asmName(`_${n.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};n.locals.push(s);let r=this.lvalueOf(s);return{k:"comma",l:{k:"assign",t:t.t,l:r,r:t},r:{...r},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!_t(t.t))this.fail(`${st(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${st(t.t)}`);return t.t.size===1?M(t,j):t}count(t){return t=this.promote(t),K(t.t)?M(t,w):t}common(t,e){t=this.promote(t),e=this.promote(e);let s=K(t.t)||K(e.t)?[t,e].some((r)=>K(r.t)&&!Lt(r.t))?ue:_e:Lt(t.t)&&Lt(e.t)?j:w;return[M(t,s),M(e,s),s]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let n=this.through(t.r,e);return{...t,r:n,t:n.t}}checkAssign(t,e,n){let s=this.value(e).t;if(s.k==="void")this.fail("this expression has no value",n);if(t.k==="struct"||s.k==="struct"){if(t.k!=="struct"||s.k!=="struct"||t.tag!==s.tag)this.fail(`${st(s)} cannot be converted to ${st(t)}`,n)}if(t.k==="ptr"&&s.k==="int"&&e.k!=="num")this.warn(`${st(s)} used as ${st(t)} without a cast`,n);if(t.k==="int"&&s.k==="ptr")this.warn(`${st(s)} used as ${st(t)} without a cast`,n);if(t.k==="ptr"&&s.k==="ptr"&&t.to.k!=="void"&&s.to.k!=="void"&&t.to.k!=="func"&&st(t.to).replace("signed ","")!==st(s.to).replace("signed ",""))this.warn(`${st(s)} used as ${st(t)} without a cast`,n)}assignTo(t,e,n){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.assignTo(s,e,n));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",n);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",n);if(e=this.value(e),this.checkAssign(t.t,e,n),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,n);return{k:"assign",t:t.t,l:t,r:M(e,t.t)}}noteReg(t,e,n){if(!this.fn)this.fail("register variables work only inside functions",n);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,n);if(bt[t.toLowerCase()]&Ut)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!jo.has(e.s))return t;this.p++;let n=this.assignment();if(e.s==="=")return this.assignTo(t,n,e);let s=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.compoundAssign(s,r,n,e));return this.compoundAssign(s,t,n,e)}compoundAssign(t,e,n,s){if(!this.isLvalue(e)||!_t(e.t))this.fail("this cannot be assigned to",s);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",s);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,n,s),s);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${s.s}`,s);let a=H("*",M(this.promote(n),j),O(R(e.t.to)),j);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:w,t:e.t}}let r=t==="<<"||t===">>",[,i,o]=r?[e,this.count(n),this.promote(e).t]:this.common(e,n);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let n=this.value(this.expression());this.expect(":");let s=this.value(this.ternary()),r=this.truth(t),i;if(n.t.k==="int"&&s.t.k==="int")[n,s,i]=this.common(n,s);else if(n.t.k==="ptr")i=n.t,s=M(s,i);else if(s.t.k==="ptr")i=s.t,n=M(n,i);else if(n.t.k==="void"&&s.t.k==="void")i=At;else if(n.t.k==="struct"&&s.t.k==="struct"&&n.t.tag===s.t.tag)i=n.t;else this.fail("the branches of ?: have different types",e);if(r.k==="num")return r.v?n:s;return{k:"sel",c:r,a:n,b:s,t:i}}binaryExpr(t){let e=this.unary();for(;;){let n=this.tok,s=n.k==="op"?Xo[n.s]:void 0;if(!s||s<t)return e;this.p++;let r=this.binaryExpr(s+1);e=this.binaryOp(n.s,e,r,n)}}binaryOp(t,e,n,s){if(t==="&&"||t==="||"){if(e=this.truth(e),n=this.truth(n),e.k==="num"){if(t==="&&"?!e.v:e.v)return O(t==="&&"?0:1);return yt("!=",n,O(0,n.t.k==="ptr"?w:n.t))}return{k:t==="&&"?"land":"lor",l:e,r:n,t:j}}e=this.value(e),n=this.value(n);let r=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||n.t.k==="ptr"){if(r){if(!_t(e.t)||!_t(n.t))this.fail(`bad operands of ${t}`,s);return yt(t,M(e,w),M(n,w))}if(t==="-"&&e.t.k==="ptr"&&n.t.k==="ptr"){if(e.k==="addr"&&n.k==="addr"&&e.s===n.s)return O((e.off-n.off)/R(e.t.to));let c=H("-",M(e,w),M(n,w),j);return H("/",c,O(R(e.t.to)),j)}if(t==="+"&&n.t.k==="ptr")[e,n]=[n,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&n.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${st(e.t.to)} is incomplete`,s);let c=H("*",M(this.promote(n),j),O(R(e.t.to)),j);return H(t,e,c,e.t)}this.fail(`bad operands of ${t}: ${st(e.t)} and ${st(n.t)}`,s)}if(e.t.k!=="int"||n.t.k!=="int")this.fail(`bad operands of ${t}: ${st(e.t)} and ${st(n.t)}`,s);if(t==="<<"||t===">>")return e=this.promote(e),H(t,e,this.count(n),e.t);let[i,o,a]=this.common(e,n);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",s);return r?yt(t,i,o):H(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.address(n,e));if(t.k==="deref")return{...t.p,t:$t(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:$t(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${st(t.t)} is not a pointer`,e);let n=t.t.to;if(n.k==="func")return t;if(n.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:n};return{k:"deref",p:t,t:n}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?O(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?O(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,Te(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let n=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:n};if(!_t(e)||!_t(n.t))this.fail(`${st(n.t)} cannot be converted to ${st(e)}`,t);return M(n,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${st(e)} is not known`,t);return O(R(e),w)}if(t.k==="id"&&t.s==="_Alignof"&&this.is("(",1)&&this.startsType(2))return this.p+=2,this.typeNameHere(),this.expect(")"),O(1,w);return this.postfix()}increment(t,e,n,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,n,s));if(!this.isLvalue(t)||!_t(t.t))this.fail("this cannot be incremented",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);let r=e*(t.t.k==="ptr"?R(t.t.to):1);if(t.k==="reg"){if(n)this.warn(`${t.r}++ gives the new value`,s);return this.assignTo(t,H("+",M(t,R(t.t)===1?j:w),O(r),w),s)}return{k:"inc",l:t,d:r,post:n,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${st(t)} cannot be a compound literal`,e);let n=this.fn;if(!n){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},{n:o,items:a}=this.initializer(t),c=a.flatMap((l)=>this.dataItem(l.off,l.t,l.e,l.at));if(t.k==="arr"&&t.n<0)i.t={...t,n:o};return i.init=c,this.globals.push(i),this.lvalueOf(i)}let s={name:"",asm:this.asmName(`_${n.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return n.locals.push(s),this.literals.add(s),{k:"comma",l:this.initialize(s).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(s),t:s.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let n=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,n,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let n=this.ident();if(t.t.k!=="struct")return this.fail(`${st(t.t)} has no fields`,e);let s=t.t.tag.fields?.find((o)=>o.name===n);if(!s)return this.fail(`${st(t.t)} has no field ${n}`,e);let r=t.t.vol?{...s.t,vol:!0}:s.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+s.off,t:r};if(o.k==="deref")return{k:"deref",p:H("+",o.p,O(s.off),o.p.t),t:r};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:r};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let n=[],s=[];if(!this.accept(")")){do s.push(this.tok),n.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let r=this.value(t),i=r.t.k==="ptr"&&r.t.to.k==="func"?r.t.to:r.t.k==="func"?r.t:void 0;if(!i)return this.fail(`${st(t.t)} is not a function`,e);let o=r.k==="addr"&&r.s.kind==="func"?r.s:void 0;if(o?.printf)return this.printf(n,e);if(o?.format)this.format(o.name,i,n,e);if(i.old&&!o?.defined){if(n.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:r,ft:{...i,params:n.map((c)=>({t:c.t.k==="int"?this.promote(c).t:c.t}))},args:n.map((c)=>c.t.k==="int"?this.promote(c):c),t:i.ret}}if(i.variadic?n.length<i.params.length:n.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${n.length}`,e);let a=n.map((c,l)=>{if(l>=i.params.length){if(!_t(c.t))this.fail(`${st(c.t)} cannot be a variable argument`,s[l]);return c.t.k==="int"?this.promote(c):c}return this.checkAssign(i.params[l].t,c,s[l]),this.convert(c,i.params[l].t)});return{k:"call",f:o,p:o?void 0:r,ft:i,args:a,t:i.ret}}conversions(t,e){let n=[],s=[];for(let r=0;r<t.length;r++){if(t[r]!==37){s.push(t[r]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(r+1,r+24)))??this.fail("bad printf format",e);if(r+=i[0].length,i[5]==="%"){s.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);n.push(s,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),s=[]}return[...n,s]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((s)=>s.n),n=e.indexOf(0);return n<0?e:e.slice(0,n)}format(t,e,n,s){let r=e.params.findIndex((l)=>l.name==="format"),i=this.literal(n[r]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,s).filter((l)=>!Array.isArray(l));if(o.some((l)=>l.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,c=(l,f,h)=>{if(a>=n.length)this.fail(`${t} has too few arguments`,s);if(!f(n[a]))this.fail(`${l} does not fit ${st(n[a].t)}`,s);if(h)n[a]=M(n[a],h);a++};for(let l of o){for(let h of[l.width,l.precision])if(h==="*")c("*",(p)=>p.t.k==="int",j);let f="di".includes(l.kind);if(l.kind==="s")c("%s",(h)=>h.t.k==="ptr");else{let h=n[a];if(h&&K(h.t)&&!l.long&&h.k!=="num")this.warn(`%${l.kind} prints only the low 16 bits of a long: use %l${l.kind}`,s);c("%"+l.kind,(p)=>_t(p.t),l.long?f?_e:ue:f||l.kind==="c"?j:w)}}if(a<n.length)this.fail(`${t} has too many arguments`,s)}printf(t,e){let n=this.literal(t[0]),s=n&&this.conversions(n,e),r=(f)=>!/[-+ ]/.test(f.flags)&&f.width!=="*"&&+f.width<256&&f.precision===void 0&&f.kind!=="p"&&f.kind!=="o"&&!(f.kind==="c"&&f.width)&&!(f.kind==="x"&&!f.long&&!["","2","4"].includes(f.width)),i=(f)=>this.scopes[0].names.get(f)??this.fail(`${f} is missing: include <stdio.h>`,e);if(!s||!s.every((f)=>Array.isArray(f)||r(f))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let f=i("__pf_printf"),h=f.t;this.format("printf",h,t,e);let p=t.slice(1).map((u)=>{if(!_t(u.t))this.fail(`${st(u.t)} cannot be a variable argument`,e);return u.t.k==="int"?this.promote(u):u});return{k:"call",f,ft:h,args:[M(t[0],h.params[0].t),...p],t:h.ret}}t.shift();let o=[],a=(f,...h)=>{let p=i(f),u=p.t;o.push({k:"call",f:p,ft:u,args:h.map((m,k)=>M(m,u.params[k].t)),t:u.ret})},c=[],l=()=>{if(c.length===1)a("__pf_chr",O(c[0],at));else if(c.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(c))));c=[]};for(let f of s){if(Array.isArray(f)){for(let _ of f)_===10?c.push(13,10):c.push(_);continue}let{kind:h}=f,p=t.shift()??this.fail("printf has too few arguments",e),u=+f.width,m=f.flags.includes("0"),k=O(m?48:32,at),y=O(u,at);if("diux".includes(h)&&p.t.k!=="int"&&p.t.k!=="ptr")this.fail(`%${h} needs an integer`,e);let g=p.t.k==="int"?this.promote(p):p,d="di".includes(h);if(K(g.t)&&!f.long&&g.k!=="num"&&"dixu".includes(h))this.warn(`%${h} prints only the low 16 bits of a long: use %l${h}`,e);if(f.long)if(l(),h==="x")a("__pf_hexl",M(g,ue),y,k);else if(d&&!(Lt(g.t)&&D(g)[0]>=0))a("__pf_long",M(g,_e),y,k);else a("__pf_ulong",M(g,ue),y,k,O(0,at));else if("diu".includes(h)){l();let _=d&&Lt(g.t)&&D(g)[0]>=0;if(d&&!_)u?a("__pf_intw",M(g,j),y,k):a("__pf_int",M(g,j));else u?a("__pf_unsw",M(g,w),y,k):a("__pf_uns",M(g,w))}else if(h==="x"){l();let[_,E]=D(g);if(u===2&&m&&_>=0&&E<=255)a("__pf_hex2",M(g,at));else if(u===4&&m)a("__pf_hex4",M(g,w));else u>1?a("__pf_hexw",M(g,w),y,k):a("__pf_hex",M(g,w))}else if(h==="c"){if(p.t.k!=="int")this.fail("%c needs a character",e);if(p.k==="num")c.push(p.v&255);else l(),a("__pf_chr",M(p,at))}else{if(p.t.k!=="ptr")this.fail("%s needs a string",e);l(),u?a("__pf_strw",p,y):a("__pf_str",p)}}if(l(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:At,e:O(0)};return o.reduce((f,h)=>({k:"comma",l:f,r:h,t:At}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,O(t.v,t.long?t.uns?ue:_e:t.uns?w:j);if(t.k==="chr")return this.p++,O(t.v,j);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__func__"&&this.fn)return this.lvalueOf(this.stringSym([...this.fn.sym.name].map((s)=>s.charCodeAt(0))));if(t.s==="__va_start"){let s=this.fn;if(!s||!s.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(s.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!s.va)s.va={name:"",asm:this.asmName(`_${s.sym.name}__va`),kind:"var",t:$t(at),local:!0,scope:[0,1/0]},s.locals.push(s.va);return this.lvalueOf(s.va)}let n=Bo[t.s];if(n)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:n};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return O(e.v,j);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:$t(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}var bs={__LINE__:(t)=>String(t.line),__FILE__:(t)=>JSON.stringify(t.file),__DATE__:(t,e)=>`"${e.toDateString().slice(4,7)} ${String(e.getDate()).padStart(2)} ${e.getFullYear()}"`,__TIME__:(t,e)=>`"${e.toTimeString().slice(0,8)}"`},zn=(t)=>({k:"op",s:"",file:t.file,line:t.line,space:t.space}),ln=(t,e)=>({...t,space:e});class xs{reader;opts;macros=new Map;once=new Set;depth=0;now=new Date;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:xe(e,"<command line>",this.opts)})}isDefined(t){return t!==void 0&&(this.macros.has(t)||(t in bs))}run(t,e){if(++this.depth>40)throw new Mt("includes are nested too deeply",e,1);let n=xe(t,e,this.opts),s=[],r=[],i=()=>r.every((h)=>h.on),o=0,a=[],c=()=>{s.push(...this.expand(a)),a=[]},l,f=()=>{let h=n[o++];return l?{...h,line:h.line+l.by,file:l.file}:h};while(o<n.length){let h=f();if(!(h.first&&h.k==="op"&&h.s==="#")){if(i())a.push(h);continue}let p=[];while(o<n.length&&!n[o].first)p.push(f());let u=p.shift();if(!u)continue;let m=(k)=>{throw new Mt(k,u.file,u.line)};switch(u.s){case"ifdef":case"ifndef":{let k=i();if(k&&!p[0])m("macro name expected");let y=k&&this.isDefined(p[0].s)===(u.s==="ifdef");r.push({on:y,taken:y,parent:k,at:u});continue}case"if":{let k=i(),y=k&&this.evaluate(p,u)!==0;r.push({on:y,taken:y,parent:k,at:u});continue}case"elif":case"else":{let k=r.at(-1)??m(`#${u.s} without #if`);if(k.last)m(`#${u.s} after #else`);if(k.last=u.s==="else",k.taken)k.on=!1;else k.on=k.parent&&(u.s==="else"||this.evaluate(p,u)!==0),k.taken=k.on;continue}case"endif":if(!r.pop())m("#endif without #if");continue}if(!i())continue;switch(c(),u.s){case"define":this.defineMacro(p,m);break;case"undef":this.macros.delete(p[0]?.s);break;case"include":{let k="",y=!1;if(p[0]?.k==="id")p.splice(0,p.length,...this.rescan(p).filter((_)=>_.s));let g=p[0];if(g?.k==="str")k=g.s.slice(1,-1);else if(g?.s==="<"){y=!0;for(let _ of p.slice(1)){if(_.s===">")break;k+=_.s}}else m("file name expected after #include");let d=this.reader.read(k,e,y)??m(`cannot find ${k}`);if(!this.once.has(d.file))s.push(...this.run(d.text,d.file));break}case"pragma":if(p[0]?.s==="once")this.once.add(e);break;case"error":m("#error "+Zr(p));break;case"line":{let[k,y]=this.rescan(p).filter((g)=>g.s);if(k?.k!=="num"||!/^\d+$/.test(k.s)||y&&y.k!=="str")m("#line takes a number and a file name");l={by:Number(k.s)-(n[o-1].end??n[o-1].line)-1,file:y?y.s.slice(1,-1):u.file};break}case"warning":case"ident":break;default:m(`unknown directive #${u.s}`)}}if(r.length)throw new Mt("#if is not closed",r.at(-1).at.file,r.at(-1).at.line);return c(),this.depth--,s}defineMacro(t,e){let n=t.shift();if(n?.k!=="id")return e("macro name expected");let s={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),s.params=[];while(t.length&&t[0].s!==")"){let o=t.shift();if(o.s==="...")s.variadic=!0;else if(o.k==="id"){if(s.params.includes(o.s))e(`duplicate macro parameter ${o.s}`);s.params.push(o.s)}else if(o.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(s.variadic)s.params.push("__VA_ARGS__")}let{body:r}=s,i=(o,a)=>o?.k==="op"&&o.s===a;if(i(r[0],"##")||i(r.at(-1),"##"))e("## needs something on both sides");if(s.params&&r.some((o,a)=>i(o,"#")&&!s.params.includes(r[a+1]?.s)))e("# must be followed by a macro parameter");this.macros.set(n.s,s)}expand(t){let e=[],n=this.rescan(t).filter((s)=>s.s||s.k==="asm");for(let s=0;s<n.length;s++){let r=n[s];if(r.bad)throw new Mt(r.bad,r.file,r.line);if(r.k==="id"&&r.s==="_Pragma"&&n[s+1]?.s==="("&&n[s+2]?.k==="str"&&n[s+3]?.s===")")s+=3;else e.push(r)}return e}rescan(t){let e=[],n=t.slice().reverse(),s=!1;while(n.length){let r=n.pop();if(!r.s&&r.k==="op"){if(e.length)s||=!!r.space;else e.push(r);continue}if(s)r=ln(r,!0);s=!1;let i=r.k==="id"?this.macros.get(r.s):void 0;if(!i&&r.k==="id"&&r.s in bs){e.push({...xe(bs[r.s](r,this.now),r.file,this.opts)[0],line:r.line,first:!1,space:r.space});continue}if(!i||r.hide?.has(r.s)){e.push(r);continue}let o=new Set(r.hide);if(o.add(r.s),!i.params){this.pushBody(n,this.substitute(i,[],r),r,o);continue}let a=n.length-1;while(a>=0&&!n[a].s&&n[a].k==="op")a--;if(n[a]?.s!=="("){e.push(r);continue}n.length=a;let c=[[]],l=0,f=!1;for(;;){let h=n.pop();if(!h)throw new Mt(`missing ) in the call of macro ${r.s}`,r.file,r.line);if(!h.s&&h.k==="op"){if(c.at(-1).length)f||=!!h.space;continue}if(f)h=ln(h,!0);if(f=!1,h.k==="op"&&h.s===")"&&l--===0)break;if(h.k==="op"&&h.s==="(")l++;if(h.k==="op"&&h.s===","&&l===0&&!(i.variadic&&c.length>=i.params.length))c.push([]);else c.at(-1).push(h)}if(i.params.length===0&&c.length===1&&c[0].length===0)c.pop();if(i.variadic&&c.length===i.params.length-1)c.push([]);if(c.length!==i.params.length)throw new Mt(`macro ${r.s} takes ${i.params.length} arguments, got ${c.length}`,r.file,r.line);this.pushBody(n,this.substitute(i,c,r),r,o)}if(s)e.push({...zn(t.at(-1)),space:s});return e}pushBody(t,e,n,s){e=e.length?[ln(e[0],n.space),...e.slice(1)]:[zn(n)];for(let r=e.length-1;r>=0;r--){let i=e[r],o=i.hide?new Set([...i.hide,...s]):s;t.push({...i,file:n.file,line:n.line,first:!1,hide:o})}}substitute(t,e,n){let s=[],{body:r}=t,i=(h)=>h?.k==="id"&&t.params?t.params.indexOf(h.s):-1,o=(h,p)=>r[h]?.k==="op"&&r[h].s===p,a=(h,p)=>{if(!h.s)return[ln(p,h.space)];if(!p.s)return[h];return xe(h.s+p.s,n.file,this.opts).map((u,m)=>({...u,line:n.line,first:!1,space:m?u.space:h.space}))},c=(h,p)=>h.length?[ln(h[0],p.space),...h.slice(1)]:[zn(p)],l=0,f=(h)=>{let p=r[l++];if(t.params&&p.k==="op"&&p.s==="#")return c(xe(`"${Zr(e[i(r[l++])],!0)}"`,n.file,this.opts),p);let u=i(p);if(u<0)return[p];return c(h||o(l,"##")?e[u]:this.rescan(e[u]),p)};while(l<r.length)if(l>0&&o(l,"##")){if(l++,t.variadic&&r[l].s==="__VA_ARGS__"&&o(l-2,",")){let p=e[i(r[l])];if(p.length)s.push(...p);else s.pop();l++;continue}let h=f(!0);s.push(...a(s.pop()??zn(n),h[0]),...h.slice(1))}else s.push(...f(!1));return s}evaluate(t,e){let n=[];for(let g=0;g<t.length;g++)if(t[g].s==="defined"){let d=t[g+1]?.s==="(",_=t[g+(d?2:1)];n.push({...t[g],k:"num",s:this.isDefined(_?.s)?"1":"0"}),g+=d?3:1}else n.push(t[g]);let s=this.rescan(n).filter((g)=>g.s),r=0,i=0,o=(g="bad #if expression")=>{throw new Mt(g,e.file,e.line)},a=(g,d=!1)=>({v:d?BigInt.asUintN(64,g):BigInt.asIntN(64,g),u:d}),c=(g)=>a(g?1n:0n),l=(g,d)=>{if(g)i++;let _=d();if(g)i--;return _},f={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},h=(g)=>{let d=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|0[0-7]*|[1-9][0-9]*)([uU]?(?:l|L|ll|LL)?|(?:l|L|ll|LL)[uU])$/.exec(g.s);if(!d)return o(g.bad);let _=BigInt(/^0[0-7]/.test(d[1])?"0o"+d[1]:d[1]);if(_>>64n)o(`${d[1]} does not fit in 64 bits`);return a(_,/u/i.test(d[2])||_>>63n>0n)},p=()=>{let g=s[r++]??o();if(g.k==="num")return h(g);if(g.bad)o(g.bad);if(g.k==="chr")return a(BigInt(g.v));if(g.k==="id")return a(0n);if(g.s==="("){let E=k();if(s[r++]?.s!==")")o();return E}if(!["!","-","+","~"].includes(g.s))return o();let{v:d,u:_}=p();return g.s==="!"?c(d===0n):a(g.s==="-"?-d:g.s==="~"?~d:d,_)},u=(g,d,_)=>{if(g==="||")return c(d.v!==0n||_.v!==0n);if(g==="&&")return c(d.v!==0n&&_.v!==0n);if(g==="<<"||g===">>"){let Y=_.v<0n?-_.v:_.v,ot=g==="<<"===_.v>=0n;return a(ot?Y>63n?0n:d.v<<Y:d.v>>(Y>63n?64n:Y),d.u)}let E=d.u||_.u,S=a(d.v,E).v,L=a(_.v,E).v;switch(g){case"==":return c(S===L);case"!=":return c(S!==L);case"<":return c(S<L);case">":return c(S>L);case"<=":return c(S<=L);case">=":return c(S>=L);case"|":return a(S|L,E);case"^":return a(S^L,E);case"&":return a(S&L,E);case"+":return a(S+L,E);case"-":return a(S-L,E);case"*":return a(S*L,E)}if(L===0n)return i?a(0n,E):o("division by zero in #if");return a(g==="/"?S/L:S%L,E)},m=(g)=>{let d=p();for(;;){let _=s[r]?.s,E=s[r]?.k==="op"?f[_]:void 0;if(!E||E<g)return d;r++;let S=_==="&&"&&d.v===0n||_==="||"&&d.v!==0n;d=u(_,d,l(S,()=>m(E+1)))}},k=()=>{let g=m(1);if(s[r]?.s!=="?")return g;r++;let d=l(g.v===0n,k);if(s[r++]?.s!==":")o();let _=l(g.v!==0n,k);return a(g.v?d.v:_.v,d.u||_.u)},y=k();if(r!==s.length)o();return y.v?1:0}}function Zr(t,e=!1){return t.map((n,s)=>(s&&n.space?" ":"")+(e&&(n.k==="str"||n.k==="chr")?n.s.replace(/[\\"]/g,"\\$&"):n.s)).join("")}var Fe=(t)=>we(t,(e)=>e),Vt=(t,e=t.t)=>({k:"sym",s:t,off:0,t:e}),vs=(t,e)=>t?{k:"comma",l:t,r:e,t:e.t}:e,qt=(t,e)=>t.k==="sym"&&t.s===e&&t.off===0&&R(t.t)===R(e.t);function Fn(t){if(t.k==="addr")return t.s;if(t.k==="cast")return R(t.t)===2?Fn(t.e):void 0;return t.k==="bin"&&t.op==="+"?Fn(t.l)??Fn(t.r):void 0}function Yo(t,e){let n=(s)=>{let r=new Set,i=new Set,o=[...s];while(o.length){let a=o.pop(),c=t.byName.get(a);if(r.has(a)||!c)continue;r.add(a);for(let l of Ze(c.def.body,t).vars)i.add(l);o.push(...c.calls)}return i};return(s)=>n(s.k==="call"&&s.f?[s.f]:[...e.calls])}function Ze(t,e){let n=new Set,s=!1,r=(c)=>{if(c.k==="sym")n.add(c.s);else if(c.k==="deref")i(c.p);else s=!0},i=(c)=>{let l=Fn(c);if(l)n.add(l);else s=!0},o=(c)=>{switch(c.k){case"assign":case"inc":case"rmw":r(c.l);break;case"divmod":r(c.q),r(c.m);break;case"lcall":r(c.lo),r(c.hi);break;case"lop":case"copy":i(c.l);break}},a=(c)=>{if(c.k!=="asm")return;s=!0;for(let l of e.unit.globals)if(c.text.toLowerCase().includes(l.asm.toLowerCase()))n.add(l);for(let l of c.args)Wt(l,(f)=>void((f.k==="sym"||f.k==="addr")&&n.add(f.s)))};if("t"in t)Wt(t,o);else tt(t,o,a);return{vars:n,memory:s}}function qo(t){let e=new Set;for(let n of t.unit.globals)for(let s of n.init??[])if(s.sym)e.add(s.sym);for(let n of t.funcs)tt(n.def.body,(s)=>void(s.k==="addr"&&e.add(s.s)),(s)=>{if(s.k!=="asm")return;for(let r of t.unit.globals)if(s.text.toLowerCase().includes(r.asm.toLowerCase()))e.add(r)});return e}var Jr=new WeakMap,Ko=(t)=>{let e=!1;return tt(t,()=>{},(n)=>void(e||=n.k==="break"||n.k==="continue"||n.k==="return"||n.k==="goto"||n.k==="label"||n.k==="case")),e};function Gt(t,e){if(!t)return!1;if("t"in t)return t.k==="assign"&&qt(t.l,e)?Kt(t.r,e):Kt(t,e);switch(t.k){case"expr":return Gt(t.e,e);case"block":for(let n of t.list){if(Gt(n,e))return!0;if(Ne(n,e))return!1}return!1;case"if":return Gt(t.c,e)||Gt(t.a,e)||Gt(t.b,e);case"for":return Gt(t.init,e)||!(t.init&&Ne(t.init,e))&&(Gt(t.c,e)||Gt(t.body,e)||Gt(t.step,e));default:return Kt(t,e)}}function Ne(t,e){switch(t.k){case"expr":return t.e.k==="assign"&&qt(t.e.l,e);case"block":return t.list.some((n)=>Ne(n,e));case"if":return!!t.b&&Ne(t.a,e)&&Ne(t.b,e);case"for":return!!t.init&&Ne(t.init,e);default:return!1}}var ys=(t,e)=>{let n=!1;return tt(t,()=>{},(s)=>void(n||=s===e)),n};function Qr(t,e,n){if(!n.local||n.escaped||n.t.vol)return!1;let s=!1,r=!1,i=(a)=>{if(a===e)return{k:"block",list:[]};if(a.k==="goto"||a.k==="label"||a.k==="asm")r=!0;switch(a.k){case"if":return{...a,a:i(a.a),b:a.b&&i(a.b)};case"while":case"do":case"switch":return{...a,body:i(a.body)};case"for":return{...a,init:a.init&&i(a.init),body:i(a.body)};case"block":return{...a,list:a.list.map(i)};default:return a}};if(s=Kt(i(t),n),tt(e,()=>{},(a)=>void(r||=a.k==="goto"||a.k==="asm")),!s)return!0;if(r)return!1;let o=(a)=>{if(a===e)return;switch(a.k){case"block":{let c=a.list.findIndex((f)=>ys(f,e)),l=o(a.list[c]);if(l!==void 0)return l;for(let f of a.list.slice(c+1)){if(Gt(f,n)||Ko(f))return!1;if(Ne(f,n))return!0}return}case"if":return o(ys(a.a,e)?a.a:a.b);case"switch":return o(a.body);case"while":case"do":case"for":{if(a.k==="for"&&ys(a.init,e))return!1;let c=o(a.body);if(c!==void 0)return c;return Gt(a.c,n)||a.k==="for"&&Gt(a.step,n)||Gt(a.body,n)?!1:void 0}default:return!1}};return o(t)??!0}function Nn(t){if(t?.k==="comma")return[...Nn(t.l),...Nn(t.r)];return(t?.k==="inc"||t?.k==="assign")&&t.l.k==="sym"?[t]:[]}var Je=(t)=>{while(t.k==="cast"&&R(t.t)>=R(t.e.t)&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t},Dn=(t)=>!t?[]:t.k==="land"?[...Dn(t.l),...Dn(t.r)]:[t];function Vo(t,[e,n],s,r,i){if(R(t.t)===2)return!0;if(Lt(t.t)||t.t.k==="int"&&t.t.bool||e<0&&n>=0)return!1;return Dn(s).some((o)=>{if(e===-1&&qt(Je(o),t))return!0;if(o.k!=="cmp"||!qt(Je(o.l),t))return!1;let[a,c]=D(o.r,i);if(n<0)return e===-1&&o.op==="!="&&o.r.k==="num"&&o.r.v===0||o.op===">"&&a+1+e>=0||o.op===">="&&a+e>=0;return o.op==="<"&&c-1+n<=255||n===1&&o.op==="!="&&o.r.k==="num"&&r!==void 0&&r<=o.r.v&&o.r.v<=255})}function Go(t){let e=new Map,n=new Set,s=(a,c)=>void(e.get(a)??e.set(a,[]).get(a)).push(c),r=new Set,i=!1;if(tt(t,()=>{},(a)=>{if(a.k==="asm")i=!0;if(a.k!=="for")return;for(let c of Nn(a.step)){let l=c.l,f=c.k==="inc"?c.d:Zo(c),h=Dn(a.c).find((m)=>m.k==="cmp"&&m.op==="<"&&qt(Je(m.l),l.s));if(f===void 0||f<=0||h?.k!=="cmp"||!qt(l,l.s))continue;let p=0,u=(m)=>void((m.k==="assign"||m.k==="inc"||m.k==="rmw")&&m.l.k==="sym"&&m.l.s===l.s&&p++);if(tt({...a,init:void 0},u),p!==1)continue;r.add(c),s(l.s,(m)=>{let[,k]=D(h.r,m);return[0,k-1+f]})}}),i)return new Map;tt(t,(a)=>{if(a.k==="addr")n.add(a.s);let c=a.k==="divmod"?[a.q,a.m]:a.k==="lcall"?[a.lo,a.hi]:(a.k==="inc"||a.k==="rmw")&&!r.has(a)?[a.l]:[];for(let l of c)if(l.k==="sym")n.add(l.s);if(a.k!=="assign"||a.l.k!=="sym"||r.has(a))return;if(qt(a.l,a.l.s))s(a.l.s,(l)=>D(M(a.r,a.l.t),l));else n.add(a.l.s)});let o=new Map;for(let a=0;a<4;a++){let c=new Map;for(let[l,f]of e){if(n.has(l)||!l.local||l.param||l.escaped||l.t.vol||!_t(l.t)||R(l.t)>2)continue;let h=f.map((k)=>k(o)),p=[Math.min(...h.map((k)=>k[0])),Math.max(...h.map((k)=>k[1]))],[u,m]=D(Vt(l));if(p[0]>=u&&p[1]<=m)c.set(l,p)}o=c}return o}function Zo(t){if(t.k!=="assign"||t.l.k!=="sym")return;let e=Je(t.r.k==="cast"?t.r.e:t.r);return e.k==="bin"&&e.op==="+"&&e.r.k==="num"&&qt(Je(e.l),t.l.s)?e.r.v:void 0}function ti(t){let e=[],n=(s)=>{switch(s.k){case"if":return{...s,a:n(s.a),b:s.b&&n(s.b)};case"while":case"do":case"switch":return{...s,body:n(s.body)};case"block":return{...s,list:s.list.map(n)};case"for":{let r=n(s.body);return e.push(e.length),{...s,body:r,id:e.length-1}}default:return s}};return t.def.body=n(t.def.body),e}var ws=new WeakSet;function ei(t,e,n,s){let{def:r}=e,i;if(tt(r.body,()=>{},(S)=>void(S.k==="for"&&S.id===n&&(i=S))),!i)return 0;let o=i,a=!1,c=new Set;if(tt(o.body,()=>{},(S)=>{if(S.k==="switch"){for(let L of[...S.cases.map((Y)=>Y.label),S.def])if(L)c.add(L)}if(S.k==="asm"||S.k==="label")a=!0;if(S.k==="case"&&!c.has(S.label))a=!0}),a)return 0;let l=Ze(o.body,t);for(let S of[o.c,o.step]){if(!S)continue;let L=Ze(S,t);L.vars.forEach((Y)=>l.vars.add(Y)),l.memory||=L.memory}let f=!1,h=Yo(t,e),p=(S)=>{if(S.k!=="call")return;f=!0,h(S).forEach((L)=>l.vars.add(L))};tt({k:"for",c:o.c,step:o.step,body:o.body},p);let u=Jr.get(t);if(!u)Jr.set(t,u=qo(t));let m=(S)=>{let{s:L}=S;if(L.t.vol||S.t.vol||L.at!==void 0||l.vars.has(L))return!1;return(L.local?!L.escaped&&_t(L.t):!u.has(L))||!l.memory&&!f},k=(S)=>{switch(S.k){case"num":case"addr":return!0;case"sym":return _t(S.t)&&m(S);case"cast":case"neg":case"not":return _t(S.t)&&k(S.e);case"bin":return(S.op!=="/"&&S.op!=="%"?!0:S.r.k==="num"&&S.r.v!==0)&&k(S.l)&&k(S.r);default:return!1}},y=Nn(o.step),g=Go(r.body),d=o.init,_=d;while(_?.k==="block")_=_.list.at(-1);let E=(S)=>S?.k==="expr"||S?.k==="block"&&S.list.length===1&&E(S.list[0]);for(let S of y){let L=S.l.s;if(!qt(S.l,L)||!L.local||L.escaped||L.t.vol||!_t(L.t)||R(L.t)>2||ws.has(L))continue;if(y.filter((T)=>qt(T.l,L)).length!==1)continue;let Y=(T,U=o.step)=>U===S?T:U.k==="comma"?{...U,l:Y(T,U.l),r:Y(T,U.r)}:U,ot=Y(O(0));if([Ze(o.body,t),o.c&&Ze(o.c,t),Ze(ot,t)].some((T)=>T?.vars.has(L)))continue;let W=_?.k==="expr"&&_.e.k==="assign"&&qt(_.e.l,L)?_.e.r:void 0,Z=W?.k==="num"?W.v:void 0,et=(T)=>{if(qt(T,L))return{k:1,parts:[],n:0};if(T.k==="num")return{k:0,parts:[],n:T.v};if(T.k==="addr")return{k:0,parts:[{...T,off:0,t:w}],n:T.off};if(R(T.t)!==2||T.t.k==="int"&&T.t.bool)return k(T)?{k:0,parts:[T],n:0}:void 0;if(T.k==="cast"&&(R(T.e.t)===2||qt(T.e,L)))return et(T.e);if(T.k==="bin"&&(T.op==="+"||T.op==="-")){let U=et(T.l),B=et(T.r);if(U&&B&&(T.op==="+"||!B.parts.length)){let ct=T.op==="+"?1:-1;return{k:U.k+ct*B.k,parts:[...U.parts,...B.parts],n:U.n+ct*B.n}}}if(k(T))return{k:0,parts:[T],n:0};if(T.k==="bin"&&(T.op==="<<"||T.op==="*")&&T.r.k==="num"){let U=et(T.l),B=T.op==="*"?T.r.v:T.r.v>=0&&T.r.v<16?1<<T.r.v:0;if(U)return{k:U.k*B,parts:U.parts.map((ct)=>H("*",M(ct,w),O(B,w),w)),n:U.n*B}}},F,I;if(S.k==="inc")I=S.d;else{let T=et(S.r.k==="cast"&&R(S.r.t)===1?S.r.e:S.r);if(!T||(T.k&65535)!==1)continue;if(T.parts.length)F=H("+",T.parts.map((U)=>M(U,w)).reduce((U,B)=>H("+",U,B,w)),O(T.n,w),w);else I=T.n<<16>>16}if(I===0)continue;let b=I!==void 0?[I,I]:D(F,g);if(!Vo(L,b,o.c,Z,g))continue;let A=new Map,z=new Map,X=(T)=>JSON.stringify(T,(U,B)=>{if(U!=="s")return U==="t"?[R(B),Lt(B)]:B;if(!z.has(B))z.set(B,z.size);return z.get(B)}),nt=[],J=(T)=>{let U=et(T);if(!U||!(U.k&65535)||R(T.t)!==2)return T;let B=`${U.k&65535} ${U.parts.map(X).sort().join(" ")}`;if(!nt.includes(B))nt.push(B);if(s!==void 0&&nt.indexOf(B)!==s)return T;let ct=A.get(B);if(!ct){let Dt={name:"",asm:t.unit.asmName(`_${r.sym.name}__p`),kind:"var",t:w,local:!0,scope:o.scope??[0,1/0]};ws.add(Dt),A.set(B,ct={l:U,p:Dt})}return H("+",Vt(ct.p),O(U.n-ct.l.n,w),w)},V=(T)=>{switch(T.k){case"deref":{let U=J(T.p);return U===T.p?{...T,p:V(T.p)}:{...T,p:U}}case"lop":case"copy":case"lcmp":{let U=(B)=>{let ct=R(B.t)===2?J(B):B;return ct===B?V(B):ct};return{...T,l:U(T.l),r:T.r&&U(T.r)}}case"assign":if(T.l.k==="sym"&&ws.has(T.l.s)){let U=J(T.r);if(U!==T.r)return{...T,r:U}}}return Ee(T,V)},C=(T)=>{switch(T.k){case"expr":return{...T,e:V(T.e)};case"if":return{...T,c:V(T.c),a:C(T.a),b:T.b&&C(T.b)};case"while":case"do":return{...T,c:V(T.c),body:C(T.body)};case"for":return{...T,init:T.init&&C(T.init),c:T.c&&V(T.c),step:T.step&&V(T.step),body:C(T.body)};case"block":return{...T,list:T.list.map(C)};case"return":return{...T,e:T.e&&V(T.e)};case"switch":return{...T,e:V(T.e),body:C(T.body)};default:return T}},N=C(o.body),P=o.c&&V(o.c),G=V(ot);if(!A.size)continue;let kt=(T,U)=>({k:"expr",e:{k:"assign",t:T.t,l:Vt(T),r:U}}),Zt=({k:T,parts:U,n:B})=>{let ct=Z!==void 0?O(Z*T,w):H("*",M(Vt(L),w),O(T,w),w);return H("+",[...U.map((Dt)=>M(Fe(Dt),w)),ct].reduce((Dt,Yt)=>H("+",Dt,Yt,w)),O(B,w),w)},he=[...A.values()].map((T)=>kt(T.p,Zt(T.l))),ut=(T,U)=>{let B={name:"",asm:t.unit.asmName(`_${r.sym.name}__${U}`),kind:"var",t:T,local:!0,scope:o.scope??[0,1/0]};return r.locals.push(B),B},se=[...A.values()].map((T)=>{let U=Vt(T.p);if(I!==void 0)return{k:"inc",t:w,l:U,d:T.l.k*I<<16>>16,post:!1};let B=H("*",Fe(F),O(T.l.k,w),w);if(B.k!=="sym"&&B.k!=="cast"){let ct=ut(w,"d");he.push(kt(ct,B)),B=Vt(ct)}return{k:"assign",t:w,l:U,r:H("+",Vt(T.p),B,w)}});r.locals.push(...[...A.values()].map((T)=>T.p));let fn=D(W?M(W,L.t):Vt(L),g),Wn=(T,U)=>{if(P?.k!=="cmp")return;let B=Z!==void 0?yt(P.op,O(Z,P.l.t),Fe(P.r)):Fe(P);if(B.k==="num"&&!B.v)return;let ct=se.reduce((de,me)=>vs(de,me),void 0),Dt={k:"block",list:[...he,...T,{k:"do",c:vs(ct,U),body:N}]},Yt=B.k==="num"?Dt:{k:"if",c:B,a:Dt};return Z!==void 0&&E(d)?Yt:{k:"block",list:[...d?[d]:[],Yt]}},Ts=()=>P?.k==="cmp"&&qt(Je(P.l),L)&&!dt(P.r)&&k(P.r)&&!Kt(P.r,L)&&R(P.r.t)<=2?P.r:void 0,Ai=()=>{let T=Ts();if(!T||P?.k!=="cmp"||I===void 0||I<1)return;let[U]=fn,[B,ct]=D(T,g);if(I>1&&(T.k!=="num"||Z===void 0))return;if(P.op==="!="?I!==1||B<0||Z===void 0||(T.k==="num"?T.v<Z:Z!==0):P.op!=="<")return;if(U<0)return;let Dt=Z!==void 0?O(Z,w):M(Vt(L),w),Yt=I>1?O(Math.ceil((ct-U)/I),w):H("-",M(Fe(T),w),Dt,w),me=((Yt.k==="num"?Yt.v:void 0)??ct-U+1)<=256?at:w,De=ut(me,"n");return Wn([kt(De,M(Yt,me))],{k:"inc",t:me,l:Vt(De),d:-1,post:!1})},Ri=()=>{let T=Ts();if(!T||P?.k!=="cmp"||P.op!=="<"||b[0]<1)return;let[U]=fn,[,B]=D(T,g);for(let{l:ct,p:Dt}of A.values()){let Yt=ct.k<<16>>16,de=ct.parts[0];if(Yt<1||ct.parts.length!==1||de.k!=="addr"||de.s.kind!=="var"||U<0||ct.n+Yt*U<0)continue;let me=de.s.at!==void 0?de.s.at:t.top;if(me+ct.n+Yt*(B-1+b[1])>65535||me+ct.n+Yt*B>65535)continue;let De=H("+",Fe(de),H("+",H("*",M(Fe(T),w),O(Yt,w),w),O(ct.n,w),w),w);if(De.k==="addr")return Wn([],{k:"cmp",op:"<",l:Vt(Dt),r:De,t:j});let Ls=ut(w,"e");return Wn([kt(Ls,De)],{k:"cmp",op:"<",l:Vt(Dt),r:Vt(Ls),t:j})}},Ss=o.step===S&&!Kt(N,L)&&Qr(r.body,o,L),Ii=Ss||!Kt(N,L)&&!Kt(G,L)&&Qr(r.body,o,L),Bn=Ss?Ai()??Ri():void 0;if(!Bn){let T=Ii&&!(P&&Kt(P,L)),U=se.reduce((ct,Dt)=>vs(ct,Dt),T?void 0:{...S}),B={...o,c:P,step:V(Y(U)),body:N};Bn={k:"block",list:Z!==void 0&&E(d)?[...he,{...B,init:T?void 0:d}]:[...d?[d]:[],...he,{...B,init:void 0}]}}let Mi=Bn,tn=(T)=>{if(T===o)return Mi;switch(T.k){case"if":return{...T,a:tn(T.a),b:T.b&&tn(T.b)};case"while":case"do":case"for":case"switch":return{...T,body:tn(T.body)};case"block":return{...T,list:T.list.map(tn)};default:return T}};return r.body=tn(r.body),nt.length}return 0}var $n={__mul:{code:`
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
    jmp  0`}};var Jo=63596,ni=63488;function Qo(t){let e=0,n=1;for(let s of t)n=s.weight??n,e+=n*ns(s)+4*We(s);return e}function ta(t,e,n){let{def:s}=e,r=Es(t,e,n,4);if(e.sym.naked||s.usesBC)return r.func;let i={body:s.body,locals:s.locals},o=ti(e),a={body:s.body,locals:s.locals},c=[],l=r.quick,f=(u)=>(Object.assign(s,{body:a.body,locals:[...a.locals]}),u.reduce((m,k)=>ei(t,e,k.id,k.only),0)),h=(u)=>{let m=f(u);if(!m&&u.length)return 0;let k=u.length?Es(t,e,n,1).cost:r.quick;if(k<l)l=k,c=u;return m};for(let u of o){let m=c,k=h([...m,{id:u}]);if(k>1)for(let y=0;y<Math.min(k,3);y++)h([...m,{id:u,only:y}])}if(c.length>1)for(let u of c)h(c.filter((m)=>m!==u));if(f(c),!c.length)return r.func;let p=Es(t,e,n,4);if(p.cost<r.cost)return p.func;return Object.assign(s,i),r.func}function Es(t,e,n,s){let r=(u)=>{try{let m=new is(t,e,u,n),k={slots:m.slots,retUses:m.retUses()},y=ms(m.run(),k);if(e.sym.naked)return{code:y,cost:0,gen:m,ctx:k};return y=ms(gs(y,k,!1),k),{code:gs(y,k,!0),cost:Qo(y),gen:m,ctx:k}}catch(m){if(m instanceof ve)return;throw m}},i=new Map,o=(u)=>{let m=[...u].map(([k,y])=>`${k.asm}=${y}`).sort().join();if(!i.has(m))i.set(m,r(u));return i.get(m)},a=o(new Map),c=new Map,l=a.cost,{def:f}=e;if(!e.sym.naked&&!f.usesBC){let u=new Map;for(let _ of a.code){let E=_.mem?.sym??(_.op==="lxi"?_.imm?.sym:void 0);if(E)u.set(E,(u.get(E)??0)+(_.weight??1))}let m=f.locals.filter((_)=>!_.escaped&&_t(_.t)&&R(_.t)<=2&&!_.t.vol&&!(_.onStack&&!_.param)&&u.has(_.asm)).sort((_,E)=>u.get(E.asm)-u.get(_.asm)).slice(0,12),k=kr(f),y=(_,E)=>_.scope[0]<E.scope[1]&&E.scope[0]<_.scope[1]&&(!k||k(_,E)),g=(_)=>{let E=new Map,S=d;for(let L of _)for(let Y of nn(L)===1?["b","c"]:["bc"]){if([...E].some(([Z,et])=>y(Z,L)&&bt[et]&bt[Y]))continue;if(E.has(L))continue;let ot=new Map(E).set(L,Y),W=o(ot);if(W&&W.cost<S.cost)S=W,E=ot}if(S.cost<a.cost)a=S,c=E},d=a;for(let _=0;_<Math.min(m.length,s);_++)if(g([m[_],...m.filter((E,S)=>S!==_)]),_===0)l=a.cost}let h=0;for(let u of a.code)h|=Nt(u).defs|(u.op==="jmp"?u.defs??0:0);let p=e.sym.t;if(p.clobbers!==void 0)h=p.clobbers|mt;return{func:{info:e,code:a.code,defs:h&ae,slots:a.gen.slots,tables:a.gen.tables,alloc:c},cost:a.cost,quick:l}}function ea(t){let e=[],n=[...t.init??[]].sort((i,o)=>i.off-o.off),s=0,r=(i)=>{if(i>s)e.push(`    ds   ${i-s}`);s=Math.max(s,i)};for(let i=0;i<n.length;){let o=n[i];r(o.off);let a=[];while(i<n.length&&n[i].size===o.size&&n[i].off===s&&a.length<(o.size===1?32:8))a.push(n[i++]),s+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((c)=>c.sym?c.n?`${c.sym.asm}+${c.n}`:c.sym.asm:Ot(c.n)).join(", "));else{let c=[],l="",f=()=>{if(l.length>1)c.push(`"${l}"`);else if(l)c.push(Ot(l.charCodeAt(0)));l=""};for(let h of a){let p=h.n&255;if(p>=32&&p<127&&p!==34&&p!==39&&p!==92&&p!==59&&p!==47)l+=String.fromCharCode(p);else f(),c.push(Ot(p))}f(),e.push("    db   "+c.join(", "))}}return r(R(t.t)),e}function si(t,e,n={}){gr();let s=n.org??0,r=n.stack??30208,i=new xs(n.reader??{read:()=>{return}},{upper:n.upper});i.define("__RK86__"),i.define("__STDC__"),i.define("__STDC_VERSION__","199901L");for(let[C,N]of Object.entries(n.defines??{}))i.define(C,N);let o=new _s(i.run(t,e),(C)=>i.expand(C)),a=o.parse(),c=Ur(a,s<(r||30208)?r||30208:65535),l=new Map;for(let C of c.funcs)l.set(C.sym,ta(c,C,l));let f=new Set,h=(C)=>{if(C.imm?.sym)f.add(C.imm.sym);if(C.mem?.sym)f.add(C.mem.sym);if(C.to&&C.op!=="label")f.add(C.to);if(C.argSlots?.forEach((N)=>f.add(N)),C.asm)for(let N of C.asm.match(/\b_\w+/g)??[])f.add(N)};for(let C of l.values())C.code.forEach(h);let p=new Set,u=(C)=>{if(p.has(C))return;p.add(C),$n[C].needs?.forEach(u)};for(let C of f)if(C in $n)u(C);let m=a.globals.filter((C)=>C.kind==="var"&&C.at===void 0),k=new Set([...f].map((C)=>C.toLowerCase())),y=new Set,g=(C)=>{if(y.has(C)||C.kind!=="var"||C.at!==void 0)return;y.add(C),C.init?.forEach((N)=>N.sym&&g(N.sym))};for(let C of m)if(k.has(C.asm.toLowerCase()))g(C);for(let C of y)if(!C.defined)throw new Ie(`${C.name} is declared extern but not defined`);let d=new Map,_=new Map,E=0,S=[...c.funcs].reverse();for(let C=0;C<S.length;){let N=S.filter((G)=>G.scc===S[C].scc);C+=N.length;let P=Math.max(0,...N.map((G)=>_.get(G)??0));for(let G of N)for(let kt of G.def.locals){if(!k.has(kt.asm.toLowerCase())||d.has(kt.asm))continue;d.set(kt.asm,P),P+=G.recursive?Math.max(2,R(kt.t)):nn(kt)===1?1:R(kt.t)}E=Math.max(E,P);for(let G of N)for(let kt of G.calls){let Zt=c.byName.get(kt);if(Zt.scc!==G.scc)_.set(Zt,Math.max(_.get(Zt)??0,P))}}let L=[...y].filter((C)=>C.init),Y=[...y].filter((C)=>!C.init).sort((C,N)=>(C.align??1)-(N.align??1)),ot=l.get(a.names.get("main")),W=[ot,...[...l.values()].filter((C)=>C!==ot).reverse()],Z=(C,N)=>{let P=[],G=[],kt=C;for(let ut of Y){let se=ut.align??1;kt=Math.ceil(kt/se)*se,G.push({name:ut.asm,address:kt,size:R(ut.t)}),kt+=R(ut.t)}let Zt=kt,he=G.map((ut)=>`${ut.name}: equ ${Ot(ut.address)}`);for(let[ut,se]of d)he.push(`${ut}: equ ${Ot(Zt+se)}`);if(he.push(`__heap: equ ${Ot(Zt+E)}`),P.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${Ot(s)}`,"","__start:"),r)P.push(`    lxi  sp, ${Ot(r)}`);if(P.push(`    lxi  h, ${Ot(n.exit??Jo)}`,"    push h"),Y.length){let ut=Zt-C;if(N||=ut>256,!N)P.push(`    lxi  h, ${Ot(C)}`,`    mvi  b, ${ut&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else P.push(`    lxi  h, ${Ot(C)}`,`    lxi  b, ${Ot(ut)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let ut of W){P.push("",`${ut.info.sym.asm}:`,...ut.code.map(lr));for(let se of ut.tables)if(f.has(se.label))P.push(`${se.label}:`,...se.targets.map((fn)=>`    dw   ${fn}`))}for(let ut of p)P.push("",`${ut}:${$n[ut].code}`);if(L.length)P.push("");for(let ut of L){if(ut.align&&ut.align>1)P.push(`    ds   (0-$)&${Ot(ut.align-1)}`);P.push(`${ut.asm}:`,...ea(ut))}return P.push("","; variables","__end:",...he,""),{asm:P.join(`
`),end:Zt+E,bss:G,far:N}},et=(C)=>{let N=Zs(C).filter((G)=>G.data.length),P=new Uint8Array(N.at(-1).end-s+1);for(let G of N)P.set(G.data,G.start-s);return P},F=(C)=>Z(s+et(Z(16384,C).asm).length,C),I=F(!1),b=I.far?F(!0):I,A=et(b.asm),z=new Map;for(let C of Kn(b.asm).split(`
`)){let N=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(C);if(N)z.set(N[2],parseInt(N[1],16))}let X=[...o.warnings],nt=r||30208,J=`the program and its variables end at ${Ot(Math.min(b.end,65535))}`;if(s>=nt){if(b.end>ni)X.push(`${e}: warning: ${J}, past the start of the monitor at ${Ot(ni)}`)}else if(b.end>nt-64)X.push(`${e}: warning: ${J}, too close to the stack at ${Ot(nt)}`);let V={b:"B",c:"C",bc:"BC"};return{asm:b.asm,start:s,code:A,end:b.end,warnings:X,functions:W.map((C)=>({name:C.info.sym.name,size:C.code.reduce((N,P)=>N+We(P),0),registers:[...C.alloc].map(([N,P])=>`${N.name||"(temp)"}=${V[P]}`).join(" "),frame:C.info.recursive?"recursive":""})),map:[...[...z].filter(([C])=>!/^l_\d+$/.test(C)).map(([C,N])=>({name:C,address:N,size:0})),...b.bss,...[...d].map(([C,N])=>({name:C,address:b.end-E+N,size:0}))].sort((C,N)=>C.address-N.address),file:(C)=>C==="bin"?A:er(A,s,s+A.length-1,C),listing:()=>Kn(b.asm)}}var na=(t)=>t.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,(e)=>e.replace(/[^\n]/g," "));function sa(t,e){let n=new RegExp(`(?<![A-Za-z0-9_])${e}(?![A-Za-z0-9_])`),s=na(t).split(`
`).findIndex((r)=>n.test(r));return s<0?null:s+1}function ra(t,e){let n=(i)=>i.replace(/(;|\/\/).*/,"").replace(/\s+/g,"").toLowerCase(),s=n(e);if(!s)return null;let r=t.split(`
`).findIndex((i)=>n(i.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/,"").replace(/[})]\s*;?\s*$/,""))===s);return r<0?null:r+1}function ia(t,e){let n=t.trimEnd().split(`
`).length;return Math.min(Math.max(e,1),n)}function ri(t,e,n){if(n instanceof Mt)return n.file===e?ia(t,n.line):null;if(n instanceof Ie){let s=/^(\w+)(?:\(\))? is declared/.exec(n.message)?.[1];return s?sa(t,s):null}return n instanceof ht?ra(t,n.source):null}var Qe=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),ne=(t,e)=>`<span class="t-${t}">${Qe(e)}</span>`,Hn=(t)=>new Set(t.split(" ")),oa=Hn("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),aa=Hn("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),ca=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function ii(t){let e="",n=0;for(let s of t.matchAll(ca)){let r=s[0];e+=Qe(t.slice(n,s.index)),n=s.index+r.length;let i=r[0];if(i==="/")e+=ne("com",r);else if(/^[ \t]*#/.test(r)){let o=r.indexOf("<");e+=o<0?ne("pp",r):ne("pp",r.slice(0,o))+ne("str",r.slice(o))}else if(i==='"'||i==="'")e+=ne("str",r);else if(/[0-9]/.test(i))e+=ne("num",r);else if(oa.has(r))e+=ne("kw",r);else if(aa.has(r))e+=ne("type",r);else if(/^\s*\(/.test(t.slice(n,n+40)))e+=ne("fn",r);else e+=Qe(r)}return e+Qe(t.slice(n))}var la=Hn("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),fa=Hn("a b c d e h l m sp psw");function ua(t){let e="",n=t,s=(i,o)=>{let a=i.exec(n);if(!a)return!1;return e+=o?ne(o,a[0]):Qe(a[0]),n=n.slice(a[0].length),!0};if(!s(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))s(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");s(/^\s+/);let r=/^[A-Za-z_.][\w.]*/.exec(n);if(r)e+=ne(la.has(r[0].toLowerCase())?"dir":"op",r[0]),n=n.slice(r[0].length);while(n){if(s(/^;.*/,"com"))break;if(s(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(s(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(n);if(i){e+=fa.has(i[0].toLowerCase())?ne("reg",i[0]):Qe(i[0]),n=n.slice(i[0].length);continue}s(/^[^;"'A-Za-z_.$?@0-9]+/)||s(/^./)}return e}var oi=(t)=>t.split(`
`).map(ua).join(`
`);var ai=`// assert(x) prints x with its place and returns to the monitor when x is 0.
// With NDEBUG defined it does nothing; the header may be included again.
#ifndef __ASSERT_H
#define __ASSERT_H
#include <rk86.h>

// Small Latin letters would show as Cyrillic.
void __assert_put(const char *s) {
    for (; *s; s++) rk_putc(*s >= 'a' && *s <= 'z' ? *s - 32 : *s);
}
void __assert_fail(const char *what, const char *file, const char *line) {
    __assert_put("\\r\\nASSERT ");
    __assert_put(file);
    rk_putc(':');
    __assert_put(line);
    __assert_put(": ");
    __assert_put(what);
    rk_exit();
}
#define __ASSERT_TEXT(x) #x
#define __ASSERT_LINE(x) __ASSERT_TEXT(x)
#endif

#undef assert
#ifdef NDEBUG
#define assert(x) ((void)0)
#else
#define assert(x) ((x) ? (void)0 : __assert_fail(#x, __FILE__, __ASSERT_LINE(__LINE__)))
#endif
`;var ci=`// Characters of the RK86: digits, Latin capitals and small letters (which
// show as Cyrillic on the screen).
#pragma once

char isdigit(char c) { return (char)(c - '0') < 10; }
char isupper(char c) { return (char)(c - 'A') < 26; }
char islower(char c) { return (char)(c - 'a') < 26; }
char isalpha(char c) { return (char)((c | 0x20) - 'a') < 26; }
char isalnum(char c) { return (char)(c - '0') < 10 || (char)((c | 0x20) - 'a') < 26; }
char isxdigit(char c) { return (char)(c - '0') < 10 || (char)((c | 0x20) - 'a') < 6; }
char isspace(char c) { return c == ' ' || (char)(c - 9) < 5; }
char isprint(char c) { return (char)(c - ' ') < 95; }
char iscntrl(char c) { return c < ' ' || c == 127; }
char isgraph(char c) { return (char)(c - '!') < 94; }
char ispunct(char c) { return isgraph(c) && !isalnum(c); }
char toupper(char c) { return islower(c) ? c - 32 : c; }
char tolower(char c) { return isupper(c) ? c + 32 : c; }
`;var li=`#pragma once
#define CHAR_BIT 8
#define SCHAR_MIN (-128)
#define SCHAR_MAX 127
#define UCHAR_MAX 255
#define CHAR_MIN 0
#define CHAR_MAX 255
#define SHRT_MIN (-32767 - 1)
#define SHRT_MAX 32767
#define USHRT_MAX 65535u
#define INT_MIN (-32767 - 1)
#define INT_MAX 32767
#define UINT_MAX 65535u
#define LONG_MIN (-2147483647L - 1)
#define LONG_MAX 2147483647L
#define ULONG_MAX 4294967295uL
`;var fi=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var ui=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var pi=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var hi=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var di=`#pragma once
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
`;var mi=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
void __pf_hexw(unsigned n, char width, char pad) {
    char shown = 0;
    char left = 4;
    while (width > 4) {
        rk_putc(pad);
        width--;
    }
    do {
        char d = n >> 12;
        n <<= 4;
        if (d || shown || left == 1) {
            shown = 1;
            rk_putc(d < 10 ? d + '0' : d + ('A' - 10));
        } else if (width >= left) rk_putc(pad);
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
`;var gi=`#pragma once
#include <stddef.h>
#include <string.h>
#include <rk86.h>

#define RAND_MAX 0x7FFF
#define abs(x) __abs(x)
#define exit(code) rk_exit()
#define EXIT_SUCCESS 0
#define EXIT_FAILURE 1

int __abs(int x) { return x < 0 ? -x : x; }
long labs(long x) { return x < 0 ? -x : x; }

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
    while (*s == ' ' || (*s >= 9 && *s <= 13)) s++;
    if (*s == '-' || *s == '+') minus = *s++ == '-';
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
void *bsearch(const void *key, const void *base, size_t n, size_t size, int (*compare)(const void *, const void *)) {
    const char *from = base;
    while (n) {
        size_t half = n >> 1;
        const char *p = from + half * size;
        int c = compare(key, p);
        if (!c) return (void *)p;
        if (c > 0) {
            from = p + size;
            n--;
        }
        n = c > 0 ? n - half : half;
    }
    return NULL;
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
`;var ki=`#pragma once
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
    char first = *word, c;
    size_t n;
    if (!first) return (char *)s;
    word++;
    n = strlen(word);
    for (; (c = *s); s++)
        if (c == first && !strncmp(s + 1, word, n)) return (char *)s;
    return NULL;
}
void *memchr(const void *s, char c, size_t n) __naked __clobbers(a, bc, de) {
    asm {
        ; HL = s, A = c, DE = n
        mov  c, a
        mov  a, d
        ora  e
        jz   none
        mov  b, e       ; E bytes, then D passes of 256
        mov  a, e
        ora  a
        mov  a, c
        jz   next
        inr  d
    next:
        cmp  m
        rz
        inx  h
        dcr  b
        jnz  next
        dcr  d
        jnz  next
    none:
        lxi  h, 0
        ret
    }
}
char *strncat(char *to, const char *from, size_t n) {
    char *p = to;
    while (*p) p++;
    for (; n && *from; n--) *p++ = *from++;
    *p = 0;
    return to;
}
size_t strcspn(const char *s, const char *set) {
    const char *p = s;
    while (*p && !strchr(set, *p)) p++;
    return p - s;
}
size_t strspn(const char *s, const char *set) {
    const char *p = s;
    while (*p && strchr(set, *p)) p++;
    return p - s;
}
char *strpbrk(const char *s, const char *set) {
    s += strcspn(s, set);
    return *s ? (char *)s : NULL;
}
char *__strtok_next;
char *strtok(char *s, const char *set) {
    char *end;
    if (!s) s = __strtok_next;
    if (!s) return NULL;
    s += strspn(s, set);
    end = s + strcspn(s, set);
    __strtok_next = NULL;
    if (end == s) return NULL;
    if (*end) {
        *end = 0;
        __strtok_next = end + 1;
    }
    return s;
}
`;var _i=`// Folio: a text editor. Typing inserts, arrows move, TAB opens the menu:
// marking, cutting and pasting, finding and replacing, filling a paragraph,
// undoing, saving to tape. With the control key: A and E go to the ends of the
// line, R and C turn the pages, K deletes the line, T a word, F finds again,
// B marks, V pastes, U undoes.
//
// The text is one block of memory with a gap in it where it was last changed,
// so typing moves nothing. The same source builds with a host compiler
// (test/host/rk86.h), so the test can compare the two.
#include <ctype.h>
#include <rk86.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef uint8_t u8;
typedef uint16_t u16;

#define ROWS 22
#define ROOM 10000     // characters of text
#define CLIP_MAX 2000  // that can be cut, copied or filled
#define UNDO_ROOM 3000 // for what can be undone
#define ENTRY_MAX 40
#define NAME_MAX 16
#define FILL_WIDTH 60 // of a filled paragraph
#define BLOCK 128     // characters in a record on tape
#define NOWHERE 0xFFFF
#define RUBOUT 0x7F // the key next to KEY_LEFT
#define CTRL(c) ((c) - '@')

enum Line { STATUS, ENTRY, TEXT, HELP = TEXT + ROWS };
enum Stale { FRESH, ROW, ALL };

// What a change took away and how much it put there instead.
struct Edit {
    struct Edit *before;
    u16 at, added, removed;
    u8 joined; // undone together with the one before
    char text[];
};
#define EDIT_COST 12 // of an edit, besides its text

char *text;             // ROOM characters and a 0
u16 gap, rest;          // the gap: from here to there
u16 cursor, line;       // where, and in which line, from 0
u16 lines;              // line ends in the text
u16 top, top_line;      // the first line on the screen
u16 left;               // and the first column
u16 wanted;             // the column that moving up and down aims at
u16 mark = NOWHERE;     // the other end of the marked text
char *clip;             // what was cut or copied
u16 clip_size;
struct Edit *last_edit; // the one to undo first
u16 undo_used;
enum Stale stale;       // what the screen does not show yet
u8 changed;             // since it was saved
u8 typing;              // the last edit can take one more character
char name[NAME_MAX + 1] = "UNTITLED";
char needle[ENTRY_MAX + 1];

// ------------------------------------------------------------ the screen

void put_line(u8 y, const char *s) {
    char *to = &SCREEN[TEXT_TOP + y][TEXT_LEFT];
    u8 n = strlen(s);
    if (n > TEXT_WIDTH) n = TEXT_WIDTH;
    memcpy(to, s, n);
    memset(to + n, ' ', TEXT_WIDTH - n);
}

void say(const char *s) { put_line(ENTRY, s); }

// ------------------------------------------------------------ the text

u16 length(void) { return gap + (ROOM - rest); }

char *place(u16 p) { return text + (p < gap ? p : p + (rest - gap)); }

void move_gap(u16 to) {
    u16 n;
    if (to < gap) {
        n = gap - to;
        rest -= n;
        gap = to;
        memmove(text + rest, text + gap, n);
    } else if (to > gap) {
        n = to - gap;
        memmove(text + gap, text + rest, n);
        gap = to;
        rest += n;
    }
}

u16 count_lines(const char *s, u16 n) {
    u16 count = 0;
    for (const char *end = s + n; s < end; s++)
        if (*s == '\\n') count++;
    return count;
}

// Line ends from p to q.
u16 lines_between(u16 p, u16 q) {
    u16 n = q - p;
    if (p >= gap || q <= gap) return count_lines(place(p), n);
    return count_lines(text + p, gap - p) + count_lines(text + rest, q - gap);
}

u16 line_start(u16 p) {
    if (p > gap) {
        const char *from = text + rest, *q = from + (p - gap);
        for (; q > from; q--)
            if (q[-1] == '\\n') return gap + (q - from);
        p = gap;
    }
    const char *q = text + p;
    while (q > text && q[-1] != '\\n') q--;
    return q - text;
}

u16 line_end(u16 p) {
    if (p < gap) {
        const char *end = memchr(text + p, '\\n', gap - p);
        if (end) return end - text;
        p = gap;
    }
    const char *from = text + rest + (p - gap);
    const char *end = memchr(from, '\\n', text + ROOM - from);
    return end ? p + (end - from) : length();
}

void copy_out(char *to, u16 p, u16 n) {
    if (p < gap) {
        u16 before = gap - p < n ? gap - p : n;
        memcpy(to, text + p, before);
        to += before;
        p += before;
        n -= before;
    }
    if (n) memcpy(to, place(p), n);
}

void go(u16 p) {
    if (p > cursor) line += lines_between(cursor, p);
    else line -= lines_between(p, cursor);
    cursor = p;
}

u16 column(void) { return cursor - line_start(cursor); }

// Makes the screen follow the cursor.
void scroll(void) {
    u16 x = column();
    if (line < top_line || line >= top_line + ROWS) {
        // one line more, or a jump: then the cursor goes to the middle
        u8 above = line + 1 == top_line ? 0 : line == top_line + ROWS ? ROWS - 1 : ROWS / 2;
        top = cursor - x;
        top_line = line;
        while (above && top) {
            top = line_start(top - 1);
            top_line--;
            above--;
        }
        stale = ALL;
    }
    if (x < left || x >= left + TEXT_WIDTH) {
        left = x < TEXT_WIDTH ? 0 : (x / 16 - 2) * 16;
        stale = ALL;
    }
}

// ------------------------------------------------------------ changes

void forget_edits(struct Edit **from) {
    struct Edit *e = *from;
    *from = NULL;
    while (e) {
        struct Edit *before = e->before;
        undo_used -= EDIT_COST + e->removed;
        free(e);
        e = before;
    }
}

// Forgets the oldest edits until there is room for one with n characters.
u8 make_room(u16 n) {
    if (n > UNDO_ROOM - EDIT_COST) return 0;
    while (undo_used + EDIT_COST + n > UNDO_ROOM) {
        struct Edit **e = &last_edit;
        while ((*e)->before) e = &(*e)->before;
        forget_edits(e);
    }
    return 1;
}

// Keeps what is about to change.
void remember(u16 at, u16 removed, u16 added, u8 joined) {
    struct Edit *e = last_edit;
    if (typing && e && !joined) {
        if (!removed && added == 1 && !e->removed && e->at + e->added == at) {
            e->added++;
            return;
        }
        // one more character rubbed out, on the left of the others
        if (removed == 1 && !added && !e->added && e->at == at + 1 && undo_used < UNDO_ROOM) {
            e = realloc(e, sizeof(struct Edit) + e->removed + 1);
            if (e) {
                memmove(e->text + 1, e->text, e->removed);
                e->text[0] = *place(at);
                e->removed++;
                e->at = at;
                undo_used++;
                last_edit = e;
                return;
            }
        }
    }
    e = NULL;
    if (make_room(removed)) e = malloc(sizeof(struct Edit) + removed);
    if (!e) {
        forget_edits(&last_edit); // they would undo a text that is gone
        return;
    }
    *e = (struct Edit){ last_edit, at, added, removed, joined };
    copy_out(e->text, at, removed);
    undo_used += EDIT_COST + removed;
    last_edit = e;
}

// Puts n characters in place of some others and the cursor after them.
u8 put(u16 at, u16 removed, const char *s, u16 n) {
    if (n > removed && n - removed > rest - gap) {
        say("NO ROOM LEFT.");
        beep();
        return 0;
    }
    go(at);
    if (at < top) scroll(); // while the lines above are still there
    move_gap(at);
    u16 gone = count_lines(text + rest, removed);
    rest += removed;
    memcpy(text + gap, s, n);
    gap += n;
    u16 come = count_lines(s, n);
    cursor += n;
    line += come;
    lines += come - gone;
    if (mark != NOWHERE && mark > at) mark = mark >= at + removed ? mark + n - removed : at;
    // a second change before the screen is drawn may be in another line
    stale = gone || come || stale != FRESH ? ALL : ROW;
    changed = 1;
    return 1;
}

u8 replace(u16 at, u16 removed, const char *s, u16 n, u8 joined) {
    if (n <= removed || n - removed <= rest - gap) remember(at, removed, n, joined);
    typing = 0;
    return put(at, removed, s, n);
}

void type(char c) {
    if (replace(cursor, 0, &c, 1, 0)) typing = c != '\\n';
}

void rub_out(void) {
    if (!cursor) return;
    if (replace(cursor - 1, 1, "", 0, 0)) typing = 1;
}

void undo(void) {
    u8 more;
    if (!last_edit) {
        say("NOTHING TO UNDO.");
        return;
    }
    do {
        struct Edit *e = last_edit;
        put(e->at, e->added, e->text, e->removed);
        more = e->joined;
        undo_used -= EDIT_COST + e->removed;
        last_edit = e->before;
        free(e);
    } while (more && last_edit);
}

void clear_text(void) {
    gap = cursor = line = lines = top = top_line = left = 0;
    rest = ROOM;
    mark = NOWHERE;
    stale = ALL;
    changed = typing = 0;
    forget_edits(&last_edit);
}

// ------------------------------------------------------------ commands

void new_line(void) {
    char s[TEXT_WIDTH + 1];
    u16 start = line_start(cursor);
    u8 n = 0;
    s[n++] = '\\n'; // and as many spaces as this line starts with
    while (n < TEXT_WIDTH && start < cursor && *place(start) == ' ') {
        s[n++] = ' ';
        start++;
    }
    replace(cursor, 0, s, n, 0);
}

void go_column(u16 start) {
    u16 end = line_end(start);
    go(end - start < wanted ? end : start + wanted);
}

void move_lines(int by) {
    u16 p = line_start(cursor);
    for (; by < 0 && p; by++) p = line_start(p - 1);
    for (; by > 0; by--) {
        u16 end = line_end(p);
        if (end == length()) break;
        p = end + 1;
    }
    go_column(p);
}

u8 is_word(char c) { return isalnum(c) || c >= '\`'; }

void delete_word(void) {
    u16 end = cursor, size = length();
    if (end == size) return;
    if (is_word(*place(end)))
        while (end < size && is_word(*place(end))) end++;
    else end++;
    while (end < size && *place(end) == ' ') end++;
    replace(cursor, end - cursor, "", 0, 0);
}

void delete_line(void) {
    u16 start = line_start(cursor), end = line_end(cursor);
    if (end < length()) end++;
    if (end > start) replace(start, end - start, "", 0, 0);
}

// Copies the marked text; cuts it too if asked.
void take(u8 cut) {
    if (mark == NOWHERE) {
        say("MARK ONE END FIRST: TAB, M.");
        return;
    }
    u16 from = mark < cursor ? mark : cursor;
    u16 n = mark < cursor ? cursor - mark : mark - cursor;
    if (n > CLIP_MAX) {
        say("TOO MUCH TEXT.");
        return;
    }
    free(clip);
    clip = malloc(n + 1);
    clip_size = 0;
    if (!clip) {
        say("NO MEMORY LEFT.");
        return;
    }
    copy_out(clip, from, n);
    clip_size = n;
    mark = NOWHERE;
    if (cut && n) replace(from, n, "", 0, 0);
}

void paste(void) {
    if (clip_size) replace(cursor, 0, clip, clip_size, 0);
}

// Where the needle is, looking from p on.
u16 search(u16 p) {
    move_gap(p);
    const char *found = strstr(text + rest, needle);
    return found ? gap + (found - (text + rest)) : NOWHERE;
}

void find(void) {
    if (!*needle) return;
    u16 p = cursor < length() ? search(cursor + 1) : NOWHERE;
    if (p == NOWHERE) {
        p = search(0);
        if (p == NOWHERE) {
            say("NOT FOUND.");
            return;
        }
        say("FROM THE START.");
    }
    go(p);
}

void replace_all(const char *with) {
    char message[ENTRY_MAX];
    u16 count = 0, p = 0, size = strlen(needle), n = strlen(with);
    while ((p = search(p)) != NOWHERE) {
        if (!replace(p, size, with, n, count != 0)) return;
        p += n;
        count++;
    }
    sprintf(message, "%u REPLACED.", count);
    say(message);
}

// Joins the lines of a paragraph and breaks them again.
void fill(void) {
    u16 from = line_start(cursor), to = line_end(cursor);
    if (from == to) return;
    while (from) {
        u16 p = line_start(from - 1);
        if (p == from - 1) break; // an empty line
        from = p;
    }
    while (to < length()) {
        u16 p = line_end(to + 1);
        if (p == to + 1) break;
        to = p;
    }
    u16 n = to - from;
    if (n > CLIP_MAX) {
        say("TOO MUCH TEXT.");
        return;
    }
    char *old = malloc(n + 1), *new = malloc(n + 1);
    if (old && new) {
        char *out = new, *start = new;
        copy_out(old, from, n);
        old[n] = 0;
        for (char *word = strtok(old, " \\n"); word; word = strtok(NULL, " \\n")) {
            u16 size = strlen(word);
            if (out > new) {
                if (out - start + 1 + size > FILL_WIDTH) {
                    *out++ = '\\n';
                    start = out;
                } else *out++ = ' ';
            }
            strcpy(out, word);
            out += size;
        }
        replace(from, n, new, out - new, 0);
    } else say("NO MEMORY LEFT.");
    free(new);
    free(old);
}

void count_words(void) {
    char message[TEXT_WIDTH + 1];
    u16 words = 0, letters = 0, size = length();
    u8 inside = 0;
    move_gap(size);
    for (const char *p = text, *end = p + size; p < end; p++) {
        u8 now = is_word(*p);
        if (now) {
            letters++;
            if (!inside) words++;
        }
        inside = now;
    }
    snprintf(message, sizeof message, "%u WORDS, %u LETTERS, %u CHARACTERS, %u LINES.", words, letters, size, lines + 1);
    say(message);
}

// ------------------------------------------------------------ the tape

// A file is "TX", the name and 0; then records of up to BLOCK characters, with
// their number before them and their sum after; the last one is empty. Zeros
// and the sync byte before a record give time to put away the one before.
void start_record(u8 zeros) {
    while (zeros--) rk_tape_out(0);
    rk_tape_out(0xE6);
}

void save(void) {
    const char *s = name;
    u16 p = 0, size = length();
    u8 n;
    move_gap(size); // the text is in one piece now
    start_record(255);
    rk_tape_out('T');
    rk_tape_out('X');
    do rk_tape_out(*s);
    while (*s++);
    do {
        u16 sum = 0;
        n = size - p < BLOCK ? size - p : BLOCK;
        start_record(16);
        rk_tape_out(n);
        for (const char *q = text + p, *end = q + n; q < end; q++) {
            sum += *q;
            rk_tape_out(*q);
        }
        rk_tape_out(sum >> 8);
        rk_tape_out(sum);
        p += n;
    } while (n);
    rk_video_init();
    changed = 0;
}

// Reads a file into an empty text.
const char *load(void) {
    const char *result = "TAPE ERROR. THE TEXT ENDS THERE.";
    if (rk_tape_in(0xFF) == 'T' && rk_tape_in(8) == 'X') {
        char *to = name;
        char c;
        do *to++ = c = rk_tape_in(8);
        while (c && to < name + NAME_MAX);
        *to = 0;
        for (;;) {
            u8 n = rk_tape_in(0xFF);
            u16 sum = 0;
            if (n > BLOCK || n > ROOM - gap) break;
            for (char *q = text + gap, *end = q + n; q < end; q++) sum += *q = rk_tape_in(8);
            sum -= rk_tape_in(8) << 8;
            sum -= rk_tape_in(8);
            if (sum) break;
            if (!n) {
                result = "LOADED.";
                break;
            }
            gap += n;
        }
    } else result = "NOT A TEXT OF FOLIO.";
    rk_video_init();
    lines = count_lines(text, gap);
    return result;
}

// ------------------------------------------------------------ drawing

void draw_status(void) {
    char s[TEXT_WIDTH + 1];
    snprintf(s, sizeof s, "%-16s%cLINE %u/%u  COLUMN %u  FREE %u%s", name, changed ? '*' : ' ', line + 1, lines + 1, column() + 1, rest - gap,
             mark == NOWHERE ? "" : "  MARK");
    put_line(STATUS, s);
}

// Shows the line at p and returns where the next one starts, or NOWHERE.
u16 draw_row(u8 y, u16 p) {
    char *to = &SCREEN[TEXT_TOP + TEXT + y][TEXT_LEFT];
    u8 n = 0;
    u16 end = NOWHERE;
    if (p != NOWHERE) {
        end = line_end(p);
        if (end - p > left) {
            u16 shown = end - p - left;
            n = shown < TEXT_WIDTH ? shown : TEXT_WIDTH;
            copy_out(to, p + left, n);
        }
        end = end < length() ? end + 1 : NOWHERE;
    }
    memset(to + n, ' ', TEXT_WIDTH - n);
    return end;
}

void draw(void) {
    scroll();
    if (stale == ALL) {
        u16 p = top;
        for (u8 y = 0; y < ROWS; y++) p = draw_row(y, p);
    } else if (stale == ROW) draw_row(line - top_line, line_start(cursor));
    stale = FRESH;
    draw_status();
}

void help(void) { put_line(HELP, "TAB: MENU   CLEAR: DELETE   CONTROL + A E R C K T F B V U"); }

// ------------------------------------------------------------ the keyboard

// Edits s on the entry line. Returns 0 after ESC.
u8 ask(const char *prompt, char *s, u8 max) {
    char shown[TEXT_WIDTH + 1];
    u8 n = strlen(s);
    for (;;) {
        strcpy(shown, prompt);
        strcat(shown, s);
        say(shown);
        gotoxy(strlen(shown), ENTRY);
        char key = rk_getc();
        switch (key) {
        case KEY_ENTER:
        case KEY_ESC:
            say("");
            return key == KEY_ENTER;
        case KEY_LEFT:
        case RUBOUT:
            if (n) s[--n] = 0;
            break;
        case KEY_CLEAR:
            s[n = 0] = 0;
            break;
        default:
            if (key >= ' ' && key < 0x7F && n < max) {
                s[n++] = key;
                s[n] = 0;
            }
        }
    }
}

const char sample[] =
    "THE LIGHTHOUSE\\n\\n"
    "THE KEEPER WROTE ONE LINE IN THE BOOK EVERY NIGHT: THE WIND, THE SHIPS, THE OIL THAT WAS LEFT. "
    "IN FORTY YEARS HE HAD MISSED TWO NIGHTS, AND HE REMEMBERED BOTH OF THEM BETTER THAN ALL THE OTHERS.\\n\\n"
    "    ONE WAS A WEDDING.\\n"
    "    ONE WAS A STORM.\\n\\n"
    "NOBODY EVER ASKED TO READ THE BOOK.\\n"
    "NOBODY BUT THE SEA,\\n"
    "WHICH TOOK IT IN THE END.\\n";

// Returns 0 to leave.
u8 menu(void) {
    char with[ENTRY_MAX + 1] = "";
    char number[6] = "";
    put_line(ENTRY, "MARK  CUT (X)  COPY  PASTE  FIND  REPLACE  GO TO  JOIN  UNDO");
    put_line(HELP, "WORDS  NEW  EXAMPLE  SAVE  LOAD  QUIT   PRESS THE FIRST LETTER");
    char key = rk_getc();
    say("");
    help();
    typing = 0;
    switch (key) {
    case 'M': mark = cursor; break;
    case 'X': take(1); break;
    case 'C': take(0); break;
    case 'P': paste(); break;
    case 'F':
        if (ask("FIND: ", needle, ENTRY_MAX)) find();
        break;
    case 'R':
        if (ask("REPLACE: ", needle, ENTRY_MAX) && *needle && ask("WITH: ", with, ENTRY_MAX)) replace_all(with);
        break;
    case 'G':
        if (ask("GO TO LINE: ", number, 5)) {
            u16 to = atoi(number);
            if (to) {
                wanted = 0;
                go(0);
                move_lines(to - 1);
            }
        }
        break;
    case 'J': fill(); break;
    case 'U': undo(); break;
    case 'W': count_words(); break;
    case 'N':
    case 'E':
    case 'L':
    case 'Q':
        if (changed) {
            say("THE TEXT IS NOT SAVED. PRESS Y TO LOSE IT.");
            if (rk_getc() != 'Y') {
                say("");
                break;
            }
            say("");
        }
        if (key == 'Q') return 0;
        clear_text();
        strcpy(name, "UNTITLED");
        if (key == 'E') {
            put(0, 0, sample, sizeof sample - 1);
            go(0);
            changed = 0;
        }
        if (key == 'L') {
            draw();
            say("START THE TAPE...");
            say(load());
            stale = ALL;
        }
        break;
    case 'S':
        if (!ask("NAME: ", name, NAME_MAX)) break;
        say("START THE TAPE, THEN PRESS A KEY.");
        rk_getc();
        save();
        say("SAVED.");
    }
    return 1;
}

#ifdef TRACE
void trace(void) {
    for (u8 y = 0; y < TEXT_HEIGHT; y++) {
        for (u8 x = 0; x < TEXT_WIDTH; x++) rk_putc(SCREEN[TEXT_TOP + y][TEXT_LEFT + x]);
        printf("|\\n");
    }
    printf("%u %u %u %u\\n", cursor, line, mark, undo_used);
}
#else
#define trace()
#endif

void main() {
    u8 vertical = 0; // the last key moved up or down
    text = malloc(ROOM + 1);
    if (!text) {
        puts("NO MEMORY");
        return;
    }
    text[ROOM] = 0; // for strstr
    clrscr();
    clear_text();
    say("F O L I O   A TEXT EDITOR. TAB, THEN E SHOWS AN EXAMPLE.");
    help();
    for (;;) {
        draw();
        trace();
        gotoxy(column() - left, TEXT + line - top_line);
        char key = rk_getc();
        say("");
        if (key == KEY_UP || key == KEY_DOWN || key == CTRL('R') || key == CTRL('C')) {
            if (!vertical) wanted = column();
            vertical = 1;
            typing = 0;
            move_lines(key == KEY_UP ? -1 : key == KEY_DOWN ? 1 : key == CTRL('R') ? -(ROWS - 1) : ROWS - 1);
            continue;
        }
        vertical = 0;
        if (key == KEY_LEFT || key == KEY_RIGHT || (key < ' ' && key != KEY_ENTER)) typing = 0;
        switch (key) {
        case KEY_LEFT: if (cursor) go(cursor - 1); break;
        case KEY_RIGHT: if (cursor < length()) go(cursor + 1); break;
        case KEY_HOME: go(0); break;
        case CTRL('A'): go(line_start(cursor)); break;
        case CTRL('E'): go(line_end(cursor)); break;
        case KEY_ENTER: new_line(); break;
        case RUBOUT: rub_out(); break;
        case KEY_CLEAR: if (cursor < length()) replace(cursor, 1, "", 0, 0); break;
        case CTRL('K'): delete_line(); break;
        case CTRL('T'): delete_word(); break;
        case CTRL('F'): find(); break;
        case CTRL('B'): mark = cursor; break;
        case CTRL('V'): paste(); break;
        case CTRL('U'): undo(); break;
        case KEY_TAB:
            if (!menu()) {
                clrscr();
                return;
            }
            break;
        default:
            if (key >= ' ' && key < 0x7F) type(key);
        }
    }
}
`;var bi=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var xi=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var vi=`// Register variables, inline assembler and functions with a register interface.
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
`;var yi=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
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
`;var wi=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var Ei=`// Tally: a spreadsheet. Arrows move, typing fills a cell, ENTER keeps it.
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
`;var Aa={"assert.h":ai,"ctype.h":ci,"limits.h":li,"rk86.h":fi,"stdarg.h":ui,"stdbool.h":pi,"stddef.h":hi,"stdint.h":di,"stdio.h":mi,"stdlib.h":gi,"string.h":ki},Un={hello:bi,snake:wi,lantern:xi,tally:Ei,folio:_i,sieve:yi,registers:vi},Ra={read(t){let e=Aa[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function Ia(t){let e=performance.now();try{return{output:si(t,"source.c",{reader:Ra}),error:null,errorLine:null,ms:performance.now()-e}}catch(n){return{output:null,error:n instanceof Mt?n.toString():n.message,errorLine:ri(t,"source.c",n),ms:performance.now()-e}}}var Ma=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),Pn=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function za(t,e){let n=[];for(let s=0;s<t.length;s+=16){let r=[...t.slice(s,s+16)],i=r.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");n.push(`${Pn(e+s)}  ${r.map(Ma).join(" ").padEnd(47)}  ${i}`)}return n.join(`
`)}var Ti="rk86cc-playground-source",Oi="rk86cc-playground-theme";function Fa(){try{return localStorage.getItem(Oi)==="light"?"light":"dark"}catch{return"dark"}}function Na(t){try{localStorage.setItem(Oi,t)}catch{}}var Si=(t)=>document.body.classList.toggle("theme-light",t==="light");function Da(t,e){let n=null;return()=>{if(n!==null)clearTimeout(n);n=setTimeout(t,e())}}function $a(t){let e="";for(let n of t)e+=String.fromCharCode(n);return btoa(e)}var Ha=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",Ci="rk86cc-handoff:",Ua=36e5;function Pa(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let n=localStorage.key(e);if(!n?.startsWith(Ci))continue;try{let{ts:s}=JSON.parse(localStorage.getItem(n)??"{}");if(!s||t-s>Ua)localStorage.removeItem(n)}catch{localStorage.removeItem(n)}}}catch{}}var Wa=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function Li(){let t=(F)=>document.getElementById(F),e=t("source"),n=t("source-colors").firstElementChild,s=t("asm"),r=t("error-line"),i=t("error"),o=t("status"),a=t("bytes"),c=t("run"),l=t("download"),f=t("download-format"),h=t("example"),p=t("reset"),u=t("theme"),m=t("confirm-modal"),k=t("confirm-message"),y=t("confirm-ok"),g=t("confirm-cancel"),d=null,_=(F)=>(k.textContent=F,m.hidden=!1,y.focus(),new Promise((I)=>d=I)),E=(F)=>{m.hidden=!0;let I=d;d=null,I?.(F)};y.addEventListener("click",()=>E(!0)),g.addEventListener("click",()=>E(!1)),m.addEventListener("click",(F)=>F.target===m&&E(!1)),window.addEventListener("keydown",(F)=>{if(m.hidden)return;if(F.key==="Escape")E(!1);if(F.key==="Enter")E(!0)});let S=()=>{n.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`,r.style.transform=`translateY(${-e.scrollTop}px)`},L=()=>{n.innerHTML=ii(e.value)+`
`,S()};e.addEventListener("scroll",S),Si(Fa()),u.addEventListener("click",()=>{let F=document.body.classList.contains("theme-light")?"dark":"light";Si(F),Na(F)});let Y=async(F,I)=>{if(e.value!==F&&!await _(`Replace the editor contents with ${I}? Your current edits will be lost.`))return;e.value=F,L(),Z(),e.focus()};p.addEventListener("click",()=>void Y(Un.hello,"the hello example"));for(let F of Object.keys(Un)){let I=document.createElement("option");I.value=F,I.textContent=`${F}.c`,h.append(I)}h.addEventListener("change",async()=>{let F=h.value;if(h.value="",F)await Y(Un[F],`examples/${F}.c`)});let ot=null,W=(F,I,b="application/octet-stream")=>{let A=URL.createObjectURL(new Blob([I],{type:b})),z=document.createElement("a");z.href=A,z.download=F,document.body.appendChild(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(A),1e3)};l.addEventListener("click",()=>{let F=f.value,I="rk86cc-playground";if(F==="c")return W("rk86cc-playground.c",e.value,"text/plain");let b=ot?.output;if(!b)return;if(F==="asm")return W("rk86cc-playground.asm",b.asm,"text/plain");if(F==="lst")return W("rk86cc-playground.lst",b.listing(),"text/plain");if(F==="bin"||F==="rk"||F==="rkr"||F==="pki"||F==="gam")W(`rk86cc-playground.${F}`,b.file(F))}),e.value=localStorage.getItem(Ti)??Un.hello,c.addEventListener("click",()=>{let F=ot?.output;if(!F)return;let I=`data:;name=rk86cc-playground.rk;base64,${$a(F.file("rk"))}`,b=new URL(Ha,location.href);if(b.origin===location.origin){Pa();let A=Wa();try{localStorage.setItem(Ci+A,JSON.stringify({ts:Date.now(),url:I}))}catch(z){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${z.message}`);return}b.searchParams.set("handoff",A)}else b.searchParams.set("run",I);window.open(b.toString(),"_blank","noopener")});let Z=()=>{let F=Ia(e.value);ot=F;let{output:I,error:b}=F;if(I)s.innerHTML=oi(I.asm);else s.textContent="(no output)";let A=I?.warnings??[];i.textContent=b??A.join(`
`),r.hidden=F.errorLine===null,r.style.setProperty("--line",String(F.errorLine??1)),i.hidden=!b&&A.length===0,i.classList.toggle("warning",!b);let z=[`${F.ms.toFixed(1)} ms`];if(I)z.push(`${I.code.length} bytes, ${Pn(I.start)}h–${Pn(I.start+I.code.length-1)}h, variables up to ${Pn(I.end-1)}h`);if(A.length)z.push(`${A.length} warning${A.length===1?"":"s"}`);o.textContent=z.join(" · "),a.textContent=I?za(I.code,I.start):"",a.hidden=!I,c.disabled=!I,localStorage.setItem(Ti,e.value)},et=Da(Z,()=>Math.max(150,ot?.ms??0));e.addEventListener("input",()=>{L(),et()}),L(),Z()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",Li);else Li();
