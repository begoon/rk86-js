var{readFileSync:Ao,writeFileSync:Oo,mkdirSync:zo}=(()=>({}));function Xt(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function Ds(t,e){var s="",r=0,n=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(n===a-1||i===1);else if(n!==a-1&&i===2){if(s.length<2||r!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var l=s.lastIndexOf("/");if(l!==s.length-1){if(l===-1)s="",r=0;else s=s.slice(0,l),r=s.length-1-s.lastIndexOf("/");n=a,i=0;continue}}else if(s.length===2||s.length===1){s="",r=0,n=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";r=2}}else{if(s.length>0)s+="/"+t.slice(n+1,a);else s=t.slice(n+1,a);r=a-n-1}n=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function Ln(t,e){var s=e.dir||e.root,r=e.base||(e.name||"")+(e.ext||"");if(!s)return r;if(s===e.root)return s+r;return s+t+r}function De(){var t="",e=!1,s;for(var r=arguments.length-1;r>=-1&&!e;r--){var n;if(r>=0)n=arguments[r];else{if(s===void 0)s=process.cwd();n=s}if(Xt(n),n.length===0)continue;t=n+"/"+t,e=n.charCodeAt(0)===47}if(t=Ds(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function Ns(t){if(Xt(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=Ds(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function Hs(t){return Xt(t),t.length>0&&t.charCodeAt(0)===47}function Ps(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(Xt(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return Ns(t)}function Cn(t,e){if(Xt(t),Xt(e),t===e)return"";if(t=De(t),e=De(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var r=t.length,n=r-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,l=n<a?n:a,c=-1,f=0;for(;f<=l;++f){if(f===l){if(a>l){if(e.charCodeAt(i+f)===47)return e.slice(i+f+1);else if(f===0)return e.slice(i+f)}else if(n>l){if(t.charCodeAt(s+f)===47)c=f;else if(f===0)c=0}break}var u=t.charCodeAt(s+f),h=e.charCodeAt(i+f);if(u!==h)break;else if(u===47)c=f}var p="";for(f=s+c+1;f<=r;++f)if(f===r||t.charCodeAt(f)===47)if(p.length===0)p+="..";else p+="/..";if(p.length>0)return p+e.slice(i+c);else{if(i+=c,e.charCodeAt(i)===47)++i;return e.slice(i)}}function An(t){return t}function Us(t){if(Xt(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,r=-1,n=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!n){r=i;break}}else n=!1;if(r===-1)return s?"/":".";if(s&&r===1)return"//";return t.slice(0,r)}function Bs(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');Xt(t);var s=0,r=-1,n=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var l=t.charCodeAt(i);if(l===47){if(!n){s=i+1;break}}else{if(a===-1)n=!1,a=i+1;if(o>=0)if(l===e.charCodeAt(o)){if(--o===-1)r=i}else o=-1,r=a}}if(s===r)r=a;else if(r===-1)r=t.length;return t.slice(s,r)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!n){s=i+1;break}}else if(r===-1)n=!1,r=i+1;if(r===-1)return"";return t.slice(s,r)}}function On(t){Xt(t);var e=-1,s=0,r=-1,n=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!n){s=o+1;break}continue}if(r===-1)n=!1,r=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||r===-1||i===0||i===1&&e===r-1&&e===s+1)return"";return t.slice(e,r)}function zn(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return Ln("/",t)}function In(t){Xt(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),r=s===47,n;if(r)e.root="/",n=1;else n=0;var i=-1,o=0,a=-1,l=!0,c=t.length-1,f=0;for(;c>=n;--c){if(s=t.charCodeAt(c),s===47){if(!l){o=c+1;break}continue}if(a===-1)l=!1,a=c+1;if(s===46){if(i===-1)i=c;else if(f!==1)f=1}else if(i!==-1)f=-1}if(i===-1||a===-1||f===0||f===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&r)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&r)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(r)e.dir="/";return e}var Rn="/",Mn=":",To=((t)=>(t.posix=t,t))({resolve:De,normalize:Ns,isAbsolute:Hs,join:Ps,relative:Cn,_makeLong:An,dirname:Us,basename:Bs,extname:On,format:zn,parse:In,sep:Rn,delimiter:Mn,win32:null,posix:null});class J extends Error{line;column;source;file;constructor(t,e,s,r=1,n){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=r,this.file=n}}function ht(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var Fn={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},Ne={B:0,D:1,H:2,SP:3},js={B:0,D:1,H:2,PSW:3},Pe={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},Ue={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},Be={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},je={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},ls=new Set([...Object.keys(Pe),...Object.keys(Ue),...Object.keys(Be),...Object.keys(je),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),$n={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},Dn=new Set(["PSW","B","D","H"]);function Nn(t,e,s){let r=[];for(let n=t.length-1;n>=0;n--)r.push({text:`	POP ${t[n]}`,orig:e,file:s});return r.push({text:"\tRET",orig:e,file:s}),r}function Zs(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return Vs(t,e?.file,s)}function Vs(t,e,s){let r=t.split(`
`),n=[],i=[],o=null;for(let a=0;a<r.length;a++){let l=r[a],c=a+1,f=fs(l).trim(),u=f.match(/^\.?include\s+(.+)$/i);if(u){let m=u[1].trim(),k=m.match(/^"([^"]*)"$/),b=m.match(/^'([^']*)'$/),w=k?.[1]??b?.[1];if(w===void 0)throw new J('include requires a quoted filename, e.g. include "foo.inc"',c,l,ht(l),e);if(!s.readInclude)throw new J("include is not supported in this environment",c,l,ht(l),e);let d;try{d=s.readInclude(w,e)}catch(g){throw new J(`cannot read include "${w}": ${g.message}`,c,l,ht(l),e)}if(s.includeStack.includes(d.resolvedFile)){let g=[...s.includeStack,d.resolvedFile].join(" -> ");throw new J(`circular include: ${g}`,c,l,ht(l),e)}s.includeStack.push(d.resolvedFile);let y=Vs(d.source,d.resolvedFile,s);s.includeStack.pop(),n.push(...y);continue}let h=f.match(/^\.?if\s+(\S+)\s*$/i);if(h){let m=h[1].toUpperCase(),k=$n[m];if(!k)throw new J(`unknown .if condition: ${h[1]}`,c,l,ht(l),e);let b=s.counter.n++;i.push({id:b,sawElse:!1,line:c,source:l}),n.push({text:`	${k} @_if_${b}_else`,orig:c,file:e});continue}if(/^\.?else\s*$/i.test(f)){let m=i[i.length-1];if(!m)throw new J(".else without .if",c,l,ht(l),e);if(m.sawElse)throw new J("duplicate .else",c,l,ht(l),e);m.sawElse=!0,n.push({text:`	JMP @_if_${m.id}_exit`,orig:c,file:e}),n.push({text:`@_if_${m.id}_else:`,orig:c,file:e});continue}if(/^\.?endif\s*$/i.test(f)){let m=i.pop();if(!m)throw new J(".endif without .if",c,l,ht(l),e);let k=m.sawElse?"exit":"else";n.push({text:`@_if_${m.id}_${k}:`,orig:c,file:e});continue}let p=f.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(p&&!ls.has(p[1].toUpperCase())){if(o)throw new J("nested .proc not allowed",c,l,ht(l),e);let m=p[1],k=p[2].trim(),b=[];if(k)for(let d of k.split(/[,\s]+/)){if(!d)continue;let y=d.toUpperCase();if(!Dn.has(y))throw new J(`invalid .proc register: ${d} (expected PSW, B, D, or H)`,c,l,ht(l),e);b.push(y)}let w=s.procCounter.n++;o={regs:b,line:c,source:l,exitLabel:`__proc_${w}_exit`,returnUsed:!1},n.push({text:`${m}:`,orig:c,file:e});for(let d of b)n.push({text:`	PUSH ${d}`,orig:c,file:e});continue}if(/^\.proc(\s|$)/i.test(f)||/^proc\s+\S/i.test(f))throw new J(".proc requires a label",c,l,ht(l),e);if(/^\.?endp\s*$/i.test(f)){if(!o)throw new J(".endp without .proc",c,l,ht(l),e);if(o.returnUsed)n.push({text:`${o.exitLabel}:`,orig:c,file:e});n.push(...Nn(o.regs,c,e)),o=null;continue}if(/^\.?return\s*$/i.test(f)){if(!o)throw new J(".return outside .proc",c,l,ht(l),e);if(o.regs.length===0)n.push({text:"\tRET",orig:c,file:e});else o.returnUsed=!0,n.push({text:`	JMP ${o.exitLabel}`,orig:c,file:e});continue}n.push({text:l,orig:c,file:e})}if(i.length){let a=i[i.length-1];throw new J(".if without .endif",a.line,a.source,ht(a.source),e)}if(o)throw new J(".proc without .endp",o.line,o.source,ht(o.source),e);return n}var Ws=10;function We(t){let e=fs(t),s=[],r=0,n=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(n){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)n=!1;continue}if(a==='"'||a==="'"){n=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let l=o+3;while(l<e.length&&e[l]===" ")l++;let c=l;if(e[l]===".")l++;let f=l;while(f<e.length&&/\w/.test(e[f]))f++;if(f===l)continue;let u=e.slice(c,f).toUpperCase();if(u.startsWith("."))u=u.slice(1);if(!ls.has(u))continue;s.push(e.slice(r,o)),r=o+2,o+=2}if(s.push(e.slice(r)),s.length>Ws)throw Error(`too many statements on one line (max ${Ws})`);return s}function Js(t){if(t in Pe)return 1;if(t in Ue)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in Be)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in je)return 3;throw Error(`unknown mnemonic: ${t}`)}var Xe={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Qs(t){let e=t.slice(1,-1),s=[];for(let r=0;r<e.length;r++){let n=e[r];if(n==="\\"){if(r+1>=e.length)throw Error("dangling '\\' in string");let i=e[r+1];if(!(i in Xe))throw Error(`unknown escape sequence '\\${i}'`);s.push(Xe[i]),r++}else s.push(n.charCodeAt(0))}return s}function fs(t){let e=!1,s="";for(let r=0;r<t.length;r++){let n=t[r];if(e){if(n==="\\"&&r+1<t.length){r++;continue}if(n===s)e=!1}else if(n==='"'||n==="'")e=!0,s=n;else if(n===";")return t.slice(0,r)}return t}function Hn(t){let e=[],s="",r=!1,n="";for(let i=0;i<t.length;i++){let o=t[i];if(r){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===n)r=!1}else if(o==='"'||o==="'")r=!0,n=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var Pn=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function tr(t){if(t.startsWith(".")&&Pn.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Xs=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function qs(t){return ls.has(tr(t).toUpperCase())}function qe(t){let e=fs(t).trim();if(!e)return{operands:[]};let s,r=e.indexOf(":");if(r>0&&Xs.test(e.slice(0,r).trim()))s=e.slice(0,r).trim(),e=e.slice(r+1).trim();if(!e)return{label:s,operands:[]};let n=e.search(/\s/),i=n<0?e:e.slice(0,n),o=n<0?"":e.slice(n).trim();if(!s&&o&&Xs.test(i)&&!qs(i)){let l=o.match(/^\S+/)?.[0]??"";if(qs(l))s=i,n=o.search(/\s/),i=n<0?o:o.slice(0,n),o=n<0?"":o.slice(n).trim()}let a=tr(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?Hn(o):[]}}function Un(t){let e=[],s=0;while(s<t.length){let r=t[s];if(/\s/.test(r)){s++;continue}if(r==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let n=t[s+2];if(!(n in Xe))throw Error(`unknown escape sequence '\\${n}'`);e.push({kind:"num",val:Xe[n]}),s+=4;continue}if(r==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(r==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(r==="@"){let n=s+1;while(n<t.length&&/\w/.test(t[n]))n++;if(n===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(r==="."){let n=s+1;while(n<t.length&&/\w/.test(t[n]))n++;if(n===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(/[0-9]/.test(r)){let n=s;while(n<t.length&&/[0-9A-Za-z_]/.test(t[n]))n++;let i=t.slice(s,n);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=n;continue}if(/[A-Za-z_]/.test(r)){let n=s;while(n<t.length&&/\w/.test(t[n]))n++;e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(r==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(r===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(r)){e.push({kind:"op",val:r}),s++;continue}throw Error(`unexpected character in expression: '${r}'`)}return e}function gt(t,e,s=0,r=""){let n=Un(t),i=0;function o(){return n[i]}function a(){return n[i++]}function l(d){let y=o();return y!==void 0&&y.kind==="op"&&y.val===d}function c(){let d=o();if(!d)throw Error("unexpected end of expression");if(d.kind==="num")return a(),d.val;if(d.kind==="id"){a();let y=d.val;if(y==="$")return s;let g=y.toUpperCase();if(g==="LOW"||g==="HIGH"){if(!l("("))throw Error(`${g} requires parentheses`);a();let K=b();if(!l(")"))throw Error("expected ')'");return a(),g==="LOW"?K&255:K>>8&255}let F=y;if(F.startsWith("@")||F.startsWith(".")){if(!r)throw Error(`local label without scope: ${y}`);F=r+F}let D=F.toUpperCase();if(e.has(D))return e.get(D);throw Error(`unknown symbol: ${y}`)}if(d.kind==="op"&&d.val==="("){a();let y=b();if(!l(")"))throw Error("expected ')'");return a(),y}throw Error(`unexpected token: ${d.val}`)}function f(){if(l("-"))return a(),-f()&65535;if(l("+"))return a(),f();if(l("~"))return a(),~f()&65535;return c()}function u(){let d=f();while(l("*")||l("/")||l("%")){let y=a().val,g=f();if(y==="*")d=d*g&65535;else if(y==="/")d=Math.trunc(d/g)&65535;else d=d%g&65535}return d}function h(){let d=u();while(l("+")||l("-")){let y=a().val,g=u();d=y==="+"?d+g&65535:d-g&65535}return d}function p(){let d=h();while(l("<<")||l(">>")){let y=a().val,g=h();d=y==="<<"?d<<g&65535:d>>>g&65535}return d}function m(){let d=p();while(l("&"))a(),d=d&p();return d}function k(){let d=m();while(l("^"))a(),d=(d^m())&65535;return d}function b(){let d=k();while(l("|"))a(),d=(d|k())&65535;return d}let w=b();if(i<n.length)throw Error(`unexpected token: ${n[i].val}`);return w}function vt(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function de(t,e){let s=Fn[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function Qt(t,e,s){let r=Object.keys(s).join(" "),n=s[e.toUpperCase()];if(n===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${r})`);return n}function He(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function Ys(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var Ks={B:0,D:1};function er(t,e,s,r=0,n=""){if(t in Pe)return vt(t,e,0),[Pe[t]];if(t in Ue)return vt(t,e,1),[Ue[t]|de(t,e[0])];if(t in Be)return vt(t,e,1),[Be[t],He(t,gt(e[0],s,r,n))];if(t in je){vt(t,e,1);let[i,o]=Ys(t,gt(e[0],s,r,n));return[je[t],i,o]}if(t==="MOV"){vt(t,e,2);let i=de(t,e[0]),o=de(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return vt(t,e,2),[6|de(t,e[0])<<3,He(t,gt(e[1],s,r,n))];if(t==="INR")return vt(t,e,1),[4|de(t,e[0])<<3];if(t==="DCR")return vt(t,e,1),[5|de(t,e[0])<<3];if(t==="LXI"){vt(t,e,2);let[i,o]=Ys(t,gt(e[1],s,r,n));return[1|Qt(t,e[0],Ne)<<4,i,o]}if(t==="DAD")return vt(t,e,1),[9|Qt(t,e[0],Ne)<<4];if(t==="INX")return vt(t,e,1),[3|Qt(t,e[0],Ne)<<4];if(t==="DCX")return vt(t,e,1),[11|Qt(t,e[0],Ne)<<4];if(t==="PUSH")return vt(t,e,1),[197|Qt(t,e[0],js)<<4];if(t==="POP")return vt(t,e,1),[193|Qt(t,e[0],js)<<4];if(t==="LDAX")return vt(t,e,1),[10|Qt(t,e[0],Ks)<<4];if(t==="STAX")return vt(t,e,1),[2|Qt(t,e[0],Ks)<<4];if(t==="IN")return vt(t,e,1),[219,He(t,gt(e[0],s,r,n))];if(t==="OUT")return vt(t,e,1),[211,He(t,gt(e[0],s,r,n))];if(t==="RST"){vt(t,e,1);let i=gt(e[0],s,r,n);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function sr(t,e,s=0,r=""){let n=[];for(let i of t){let o=s+n.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Qs(i))n.push(a);else n.push(gt(i,e,o,r)&255)}return n}function rr(t,e,s=0,r=""){let n=[];for(let i of t){let o=gt(i,e,s+n.length,r)&65535;n.push(o&255,o>>8&255)}return n}function nr(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Bn(t,e,s=0,r=""){let{count:n,fill:i}=nr(t),o=gt(n,e,s,r),a=gt(i,e,s,r)&255;return Array(o).fill(a)}function us(t,e,s=0,r=""){let{count:n}=nr(t);return gt(n,e,s,r)}function ir(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Qs(s).length;else e++;return e}function or(t,e){let s=Zs(t,e),r=new Map,n=[],i=0,o="",a=!1;for(let p=0;p<s.length&&!a;p++){let{text:m,orig:k,file:b}=s[p];try{for(let w of We(m)){let d=qe(w);if(d.label){let g=d.label;if(g.startsWith("@")||g.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${g}`);g=o+g}else if(!d.isEqu)o=d.label;if(d.isEqu){cr(r,n,g,d.operands[0],i,o,k,m,b);continue}hs(r,n,g,k,m,b),r.set(g.toUpperCase(),i)}if(!d.mnemonic)continue;let y=d.mnemonic.toUpperCase();if(y==="EQU")continue;if(y==="ORG"){i=gt(d.operands[0],r,i,o);continue}if(y==="SECTION")continue;if(y==="END"){a=!0;break}if(y==="DB"){i+=ir(d.operands);continue}if(y==="DW"){i+=d.operands.length*2;continue}if(y==="DS"){i+=us(d.operands,r,i,o);continue}i+=Js(y)}}catch(w){if(w instanceof J)throw w;throw new J(w.message,k,m,ht(m),b)}}lr(r,n);let l=[],c=null,f=new Set,u="",h=!1;for(let p=0;p<s.length&&!h;p++){let{text:m,orig:k,file:b}=s[p];try{for(let w of We(m)){let d=qe(w);if(d.label&&!d.label.startsWith("@")&&!d.label.startsWith(".")&&!d.isEqu)u=d.label;if(d.isEqu||!d.mnemonic)continue;let y=d.mnemonic.toUpperCase();if(y==="EQU")continue;let g=c?c.start+c.data.length:0;if(y==="ORG"){if(c&&c.data.length)c.end=c.start+c.data.length-1,l.push(c);let D=gt(d.operands[0],r,g,u);c={start:D,end:D,data:[]};continue}if(y==="SECTION"){if(!c)throw Error("SECTION before ORG");let D=d.operands[0];if(!D)throw Error("SECTION requires a name");if(f.has(D.toUpperCase()))throw Error(`duplicate section name: ${D}`);f.add(D.toUpperCase()),c.name=D;continue}if(y==="END"){h=!0;break}if(!c)throw Error("code before ORG");let F=y==="DB"?sr(d.operands,r,g,u):y==="DW"?rr(d.operands,r,g,u):y==="DS"?Bn(d.operands,r,g,u):er(y,d.operands,r,g,u);c.data.push(...F)}}catch(w){if(w instanceof J)throw w;throw new J(w.message,k,m,ht(m),b)}}if(c&&c.data.length)c.end=c.start+c.data.length-1,l.push(c);return l}var Gs=20;function me(t){return t.toString(16).toUpperCase().padStart(4,"0")}function jn(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Wn(t,e){return((t?t.padEnd(Math.max(Gs,t.length+1)):"".padEnd(Gs))+e).trimEnd()}function ar(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function hs(t,e,s,r,n,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new J(`duplicate symbol: ${s}`,r,n,ht(n),i)}function cr(t,e,s,r,n,i,o,a,l){hs(t,e,s,o,a,l);try{t.set(s.toUpperCase(),gt(r,t,n,i))}catch(c){if(ar(c))e.push({name:s,expr:r,pc:n,lastLabel:i,orig:o,line:a,file:l});else throw c}}function lr(t,e){while(e.length>0){let s=!1,r=[];for(let n of e)try{t.set(n.name.toUpperCase(),gt(n.expr,t,n.pc,n.lastLabel)),s=!0}catch(i){if(ar(i))r.push(n);else throw new J(i.message,n.orig,n.line,ht(n.line),n.file)}if(!s){let n=r[0];try{gt(n.expr,t,n.pc,n.lastLabel)}catch(i){throw new J(i.message,n.orig,n.line,ht(n.line),n.file)}return}e.length=0,e.push(...r)}}function Xn(t){let e=new Map,s=[],r=0,n="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:l,file:c}=t[o];try{for(let f of We(a)){let u=qe(f);if(u.label){let p=u.label;if(p.startsWith("@")||p.startsWith(".")){if(!n)throw Error(`local label without preceding normal label: ${p}`);p=n+p}else if(!u.isEqu)n=u.label;if(u.isEqu){cr(e,s,p,u.operands[0],r,n,l,a,c);continue}hs(e,s,p,l,a,c),e.set(p.toUpperCase(),r)}if(!u.mnemonic)continue;let h=u.mnemonic.toUpperCase();if(h==="EQU")continue;if(h==="ORG"){r=gt(u.operands[0],e,r,n);continue}if(h==="SECTION")continue;if(h==="END"){i=!0;break}if(h==="DB"){r+=ir(u.operands);continue}if(h==="DW"){r+=u.operands.length*2;continue}if(h==="DS"){r+=us(u.operands,e,r,n);continue}r+=Js(h)}}catch(f){if(f instanceof J)throw f;throw new J(f.message,l,a,ht(a),c)}}return lr(e,s),e}function qn(t,e){let s=Zs(t,e),r=Xn(s),n=[],i=0,o="",a=!1;for(let l=0;l<s.length;l++){let{text:c,orig:f,file:u}=s[l];if(a){n.push({orig:f,file:u,prefix:"",display:c,bytes:[]});continue}try{let h=We(c);for(let p=0;p<h.length;p++){let m=h[p],k=p===0?c:"",b=qe(m);if(b.label&&!b.label.startsWith("@")&&!b.label.startsWith(".")&&!b.isEqu)o=b.label;if(b.isEqu){let y=gt(b.operands[0],r,i,o);n.push({orig:f,file:u,prefix:"="+me(y),display:k,bytes:[]});continue}if(!b.mnemonic){if(b.label)n.push({orig:f,file:u,prefix:me(i)+":",display:k,addr:i,bytes:[]});else if(p===0)n.push({orig:f,file:u,prefix:"",display:k,bytes:[]});continue}let w=b.mnemonic.toUpperCase();if(w==="ORG"){i=gt(b.operands[0],r,i,o),n.push({orig:f,file:u,prefix:me(i)+":",display:k,addr:i,bytes:[]});continue}if(w==="SECTION"){n.push({orig:f,file:u,prefix:"",display:k,bytes:[]});continue}if(w==="END"){n.push({orig:f,file:u,prefix:"",display:k,bytes:[]}),a=!0;break}if(w==="DS"){let y=us(b.operands,r,i,o);n.push({orig:f,file:u,prefix:me(i)+":",display:k,addr:i,bytes:[]}),i+=y;continue}let d=w==="DB"?sr(b.operands,r,i,o):w==="DW"?rr(b.operands,r,i,o):er(w,b.operands,r,i,o);for(let y=0;y<d.length;y+=4){let g=d.slice(y,y+4),F=me(i+y)+": "+g.map(jn).join(" ");n.push({orig:f,file:u,prefix:F,display:y===0?k:"",addr:i+y,bytes:g})}if(d.length===0)n.push({orig:f,file:u,prefix:me(i)+":",display:k,addr:i,bytes:[]});i+=d.length}}catch(h){if(h instanceof J)throw h;throw new J(h.message,f,c,ht(c),u)}}return n}function ps(t,e){return qn(t,e).map((s)=>Wn(s.prefix,s.display)).join(`
`)}function Yn(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let r=e&65280,n=e&255;return r|n+t[s]&255}function fr(t,e,s,r,n=0){if(r==="bin")return t;let i=r==="pki"||r==="gam",o=new Uint8Array((i?5:4)+t.length+n+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+n;let l=Yn(t);return o[a++]=230,o[a++]=l>>8&255,o[a++]=l&255,o}var kt={k:"void"},G={k:"int",size:1,signed:!1},Ce={k:"int",size:1,signed:!0},N={k:"int",size:2,signed:!0},S={k:"int",size:2,signed:!1},te={k:"int",size:4,signed:!0},Gt={k:"int",size:4,signed:!1},Ke={k:"int",size:1,signed:!1,bool:!0},Ot=(t)=>({k:"ptr",to:t});function A(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return A(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var Lt=(t)=>t.k==="int"||t.k==="ptr",H=(t)=>t.k==="int"&&t.size===4,Tt=(t)=>t.k==="int"&&t.signed;function q(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return q(t.to)+"*";case"arr":return`${q(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${q(t.ret)}(${t.params.map((e)=>q(e.t)).join(", ")})`}}function ke(t,e){if(H(e))return Tt(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(Tt(e))return(t&65535^32768)-32768;return t&65535}var T=(t,e=N)=>({k:"num",t:e,v:ke(t,e)}),Ae=(t)=>t.narrow!==void 0?1:A(t.t),ur=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||A(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function R(t){let e=t.t,s=e.k==="int"?e.bool?[0,1]:e.size===4?e.signed?[-2147483648,2147483647]:[0,4294967295]:e.size===1?e.signed?[-128,127]:[0,255]:e.signed?[-32768,32767]:[0,65535]:[0,65535],r=(n,i)=>n>=s[0]&&i<=s[1]?[n,i]:s;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:s;case"cast":return r(...R(t.e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return r(...R(t.r));case"sel":{let[n,i]=R(t.a),[o,a]=R(t.b);return r(Math.min(n,o),Math.max(i,a))}case"neg":{let[n,i]=R(t.e);return r(-i,-n)}case"lcmp":return[-1,1];case"bin":{let[n,i]=R(t.l),[o,a]=R(t.r);switch(t.op){case"+":return r(n+o,i+a);case"-":return r(n-a,i-o);case"*":{let l=[n*o,n*a,i*o,i*a];return r(Math.min(...l),Math.max(...l))}case"&":if(o>=0&&n>=0)return[0,Math.min(i,a)];if(o>=0)return[0,a];if(n>=0)return[0,i];return s;case"|":case"^":{if(n<0||o<0)return s;let l=1;while(l<=Math.max(i,a))l*=2;return r(0,l-1)}case"<<":return o===a&&o>=0&&o<32&&n>=0?r(n*2**o,i*2**o):s;case">>":return n>=0?o===a&&o>=0&&o<32?[Math.floor(n/2**o),Math.floor(i/2**o)]:[0,i]:s;case"/":return n>=0&&o>0?[Math.floor(n/a),Math.floor(i/o)]:s;case"%":return n>=0&&o>0?[0,Math.min(i,a-1)]:s}}}return s}function Ft(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var Oe=(t,e)=>e(ze(t,(s)=>Oe(s,e)));function ze(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function qt(t,e){e(t);for(let s of Ft(t))qt(s,e)}function ot(t,e,s){if(!t)return;s?.(t);let r=(n)=>n&&qt(n,e);switch(t.k){case"expr":r(t.e);break;case"if":r(t.c),ot(t.a,e,s),ot(t.b,e,s);break;case"while":case"do":r(t.c),ot(t.body,e,s);break;case"for":ot(t.init,e,s),r(t.c),r(t.step),ot(t.body,e,s);break;case"block":t.list.forEach((n)=>ot(n,e,s));break;case"return":r(t.e);break;case"switch":r(t.e),ot(t.body,e,s);break;case"asm":t.args.forEach(r);break}}function Ht(t,e){let s=(n)=>Oe(n,e),r=(n)=>Ht(n,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:r(t.a),b:t.b&&r(t.b)};case"while":case"do":return{...t,c:s(t.c),body:r(t.body)};case"for":return{...t,init:t.init&&r(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:r(t.body)};case"block":return{...t,list:t.list.map(r)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:r(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var Kn=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function rt(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&Lt(t.s.t)))return!0;return Kn.has(t.k)||!!(t.t.vol&&t.k==="deref")||Ft(t).some(rt)}function L(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:dt("!=",t,T(0,t.t.k==="ptr"?S:t.t))};if(t.k==="num")return T(t.v,e);if(t.k==="addr"&&A(e)===2)return{...t,t:e};if(A(t.t)===2&&A(e)===2&&t.k==="cast"&&A(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(H(t.t)){if(t.k==="cast"&&H(e))return L(t.e,e);if(!H(e)){if(t.k==="cast"&&Lt(t.e.t))return L(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return L(M(t.op,L(t.l,S),L(t.r,S),S),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return L(t.r.v>15&&!rt(t.l)?T(0,S):M("<<",L(t.l,S),t.r,S),e);if(t.k==="neg"||t.k==="not")return L({...t,e:L(t.e,S),t:S},e);if(t.k==="sel")return{...t,a:L(t.a,e),b:L(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function hr(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return S;if(t.every(([e,s])=>e>=-32768&&s<=32767))return N}function ge(t,e,s,r){let n=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let l=e.v,c=s.v,f=n?c&255:0;switch(t){case"+":return T(l+c,r);case"-":return T(l-c,r);case"*":return T(Math.imul(l,c),r);case"&":return T(l&c,r);case"|":return T(l|c,r);case"^":return T(l^c,r);case"<<":return T(f>31?0:l<<f,r);case">>":return T(Math.floor(l/2**Math.min(f,40)),r);case"/":if(c)return T(Math.trunc(l/c),r);break;case"%":if(c)return T(l%c,r);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:r},o=s.k==="num"&&s.v>=0&&s.v<16;if(!n||o){let l=hr(R(e),R(i),...n?[]:[R(s)]);if(l&&(l===S||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return L(M(t,L(e,l),n?s:L(s,l),l),r)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return ge("+",e,T(-a,r),r);if(t==="+"||t==="|"||t==="^"||n){if(a===0)return L(e,r)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return ge("+",e.l,T(e.r.v+a,r),r);if(t==="*"&&a===0&&!rt(e))return T(0,r);if((t==="*"||t==="/")&&a===1)return L(e,r);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return ge("<<",e,T(Math.log2(a)),r);if(R(e)[0]>=0||!Tt(r)){if(t==="/")return ge(">>",e,T(Math.log2(a)),r);if(t==="%")return ge("&",e,T(a-1,r),r)}}if(t==="&"&&a===0&&!rt(e))return T(0,r);if(t==="&"&&(a|0)===-1)return L(e,r);return i}function M(t,e,s,r){if(H(r))return ge(t,e,s,r);if(e.k==="num"&&s.k==="num"){let n=e.v,i=s.v,o=i&65535;switch(t){case"+":return T(n+i,r);case"-":return T(n-i,r);case"*":return T(Math.imul(n,i),r);case"&":return T(n&i,r);case"|":return T(n|i,r);case"^":return T(n^i,r);case"<<":return T(o>15?0:n<<o,r);case">>":return T(o>15?n<0?-1:0:n>>o,r);case"/":if(i)return T(Math.trunc(n/i),r);break;case"%":if(i)return T(n%i,r);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return M("+",e,T(-s.v,N),r);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return L(e,r);if(e.k==="addr")return{...e,t:r,off:e.off+s.v};let n=Ye(e);if(n.k==="bin"&&n.op==="+"&&n.r.k==="num")return M("+",n.l,T(n.r.v+s.v),r)}else{let n=Ye(e),i=Ye(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return M("+",M("+",e,i.l,r),i.r,r);if(n.k==="bin"&&n.op==="+"&&n.r.k==="num")return M("+",M("+",n.l,s,r),n.r,r)}if(s.k==="num"){let n=s.v&65535;if(t==="*"){if(n===0)return rt(e)?{k:"comma",l:e,r:T(0,r),t:r}:T(0,r);if(n===1)return L(e,r);let i=Ye(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return M("+",M("*",i.l,s,r),T(i.r.v*s.v),r);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return M("*",i.l,T(Math.imul(i.r.v,s.v)),r);if((n&n-1)===0)return M("<<",e,T(Math.log2(n)),r)}if(t==="<<"||t===">>"){if(n===0)return L(e,r);if(t==="<<"&&n>15&&!rt(e))return T(0,r)}if((t==="/"||t==="%")&&s.v>0&&(R(e)[0]>=0||!Tt(r))&&(n&n-1)===0)return t==="/"?M(">>",e,T(Math.log2(n)),r):M("&",e,T(n-1),r);if(t==="&"){if(n===0&&!rt(e))return T(0,r);let[i,o]=R(e);if(n===65535||i>=0&&(n+1&n)===0&&o<=n)return L(e,r)}if((t==="|"||t==="^")&&n===0)return L(e,r);if(t==="/"&&s.v===1)return L(e,r)}return{k:"bin",op:t,l:e,r:s,t:r}}function Ye(t){while(t.k==="cast"&&A(t.t)===2&&A(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var Gn={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},ds={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function dt(t,e,s){if(e.k==="num"&&s.k!=="num")return dt(Gn[t],s,e);let[r,n]=R(e),[i,o]=R(s);if(!rt(e)&&!rt(s)){let a=T(1),l=T(0);if(n<i)return t==="<"||t==="<="||t==="!="?a:l;if(r>o)return t===">"||t===">="||t==="!="?a:l;if(n<=i&&t==="<=")return a;if(n<=i&&t===">")return l;if(r>=o&&t===">=")return a;if(r>=o&&t==="<")return l;if(r===n&&i===o&&r===i)return t==="=="||t==="<="||t===">="?a:l}if(H(e.t)){let a=hr([r,n],[i,o]);if(a)return dt(t,L(e,a),L(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return dt(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return dt("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&r>=0)return dt("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&r>=0)return dt("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:oe(a)}return{k:"cmp",op:t,l:e,r:s,t:N}}function oe(t){if(t.k==="num")return T(t.v?0:1);if(t.k==="cmp")return{...t,op:ds[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:N}}var j=1;var _s=8,Pt=16;var ee=256,_e=512,$t=6,W=24,P=96,Q=384,Yt=511,It={a:1,b:2,c:4,d:8,e:16,h:32,l:64},jt={b:6,d:24,h:96,sp:0,psw:385},it={...It,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},_t=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function Ge(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return _t(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var Ze="m",gr=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),xs=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),ks={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},bs={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},Nt=(t)=>t.op[0]==="j"&&t.op!=="jmp",Ve=(t)=>t.op[0]==="r"&&t.op.slice(1)in ks;var Ie=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",ms=(t)=>t===void 0?0:t===Ze?96:It[t]??0,gs=(t)=>t===void 0||t===Ze?0:It[t]??0,pr=new WeakMap;function At(t){let e=pr.get(t);if(!e)pr.set(t,e=Zn(t));return e}function Zn(t){let{op:e,a:s,b:r}=t,n=(i,o)=>({uses:i,defs:o});if(e==="nop")return n(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return n(0,0);if(e==="save")return n(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return n(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return n(ms(r)|(s===Ze?96:0),gs(s));if(e==="mvi")return n(s===Ze?96:0,gs(s));if(e==="lxi")return n(0,jt[s]);if(e==="lda")return n(0,1);if(e==="sta")return n(1,0);if(e==="lhld")return n(0,96);if(e==="shld")return n(96,0);if(e==="ldax")return n(jt[s],1);if(e==="stax")return n(1|jt[s],0);if(e==="xchg")return n(120,120);if(e==="xthl")return n(96,96);if(gr.has(e)){let i=1|ms(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return n(i,(e==="cmp"?0:1)|384)}if(xs.has(e))return n(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return n(ms(s),gs(s)|128);if(e==="inx"||e==="dcx")return n(jt[s],jt[s]);if(e==="dad")return n(96|jt[s],352);if(e==="rlc"||e==="rrc")return n(1,257);if(e==="ral"||e==="rar")return n(257,257);if(e==="cma")return n(1,1);if(e==="daa")return n(385,385);if(e==="stc")return n(0,256);if(e==="cmc")return n(256,256);if(e==="push")return n(s==="psw"&&t.asm===void 0?1:jt[s],0);if(e==="pop")return n(0,jt[s]);if(e==="sphl")return n(96,0);if(e==="pchl")return n(t.targets?96:511,0);if(e==="in")return n(0,1);if(e==="out")return n(1,0);if(e==="jmp")return n(t.uses??0,t.defs??0);if(e==="ret")return n(t.uses??0,0);if(e==="call")return n(t.uses??511,t.defs??511);if(Nt(t))return n(ks[e.slice(1)]??384,0);if(Ve(t))return n((ks[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return n(0,0);return n(511,511)}var dr={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function vs(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in dr)return dr[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(gr.has(t.op))return t.a==="m"?7:4;if(xs.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(Nt(t))return 10;if(Ve(t))return 8;return 4}var Vn=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function xe(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(Vn.has(t.op)||Nt(t))return 3;if(t.op==="mvi"||xs.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var Jn=3,Je=(t)=>t.reduce((e,s)=>e+vs(s)+Jn*xe(s),0);function ys(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=At(t);return e&~s.defs|s.uses}var mr=new WeakMap;function kr(t){let e=mr.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,r=0;for(let n=t.length-1;n>=0;n--){let i=t[n],o=At(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,r);else if(Ie(i))r=s.get(i.to??"")??0;else if(Nt(i))r|=s.get(i.to)??0;r=ys(i,r)}e.exposed=r,mr.set(t,e)}return e}var se=(t)=>kr(t).defs,Qe=(t)=>kr(t).exposed;function _r(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(Ge(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(Ge(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var x=(t,e,s)=>({op:t,a:e,b:s}),_=(t,e)=>({op:"mov",a:t,b:e}),X=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),Z=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),tt=(t,e)=>({op:t,imm:{n:e&255}}),at=(t)=>({op:"label",to:t}),Y=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var be=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{be.set(t,96+e),be.set(t.toLowerCase(),96+e)});be.set("Ё",101);be.set("ё",101);var Qn={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Qn))be.set(t,e);function xr(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return be.get(t)}class Ct extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var ti=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],ei={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63};function ae(t,e,s={}){let r=[],n=0,i=1,o=!0,a=!1,l=(u)=>{throw new Ct(u,e,i)},c=(u,h=i)=>{r.push({...u,file:e,line:h,first:o,space:a}),o=!1,a=!1},f=(u)=>{let h=[];n++;while(t[n]!==u){if(n>=t.length||t[n]===`
`)l(`missing ${u}`);if(t[n]==="\\"){if(n++,t[n]===`
`)n++,i++;else if(t[n]==="x"){let k=/^[0-9a-fA-F]+/.exec(t.slice(n+1,n+3));if(!k)return l("bad \\x escape");h.push(parseInt(k[0],16)),n+=1+k[0].length}else if(/[0-7]/.test(t[n])){let k=/^[0-7]{1,3}/.exec(t.slice(n,n+3));h.push(parseInt(k[0],8)&255),n+=k[0].length}else{let k=ei[t[n]];if(k===void 0)l(`unknown escape \\${t[n]}`);h.push(k),n++}continue}let p=String.fromCodePoint(t.codePointAt(n)),m=xr(p,!!s.upper);if(m===void 0)l(`character "${p}" is not in the RK86 character set`);h.push(m),n+=p.length}return n++,h};while(n<t.length){let u=t[n];if(u===`
`){n++,i++,o=!0,a=!1;continue}if(u===" "||u==="\t"||u==="\r"||u==="\f"||u==="\uFEFF"){n++,a=!0;continue}if(u==="\\"&&/^\\\r?\n/.test(t.slice(n,n+3))){n=t.indexOf(`
`,n)+1,i++,a=!0;continue}if(t.startsWith("//",n)){while(n<t.length&&t[n]!==`
`)n++;continue}if(t.startsWith("/*",n)){let m=t.indexOf("*/",n+2);if(m<0)l("comment is not closed");for(;n<m;n++)if(t[n]===`
`)i++;n=m+2,a=!0;continue}let h=/^[A-Za-z_]\w*/.exec(t.slice(n,n+128));if(h){let m=h[0];n+=m.length;let k=r.at(-1)?.s==="#"&&r.at(-1)?.first;if((m==="asm"||m==="__asm")&&!k){let b=/^\s*\{/.exec(t.slice(n));if(b){let w=i,d=n+b[0].length,y=d,g=1,F="";for(;d<t.length;d++){let D=t[d];if(F){if(D===`
`)F="";else if(D==="\\")d++;else if(D===F)F=""}else if(D===";"||t.startsWith("//",d)){while(d<t.length&&t[d]!==`
`)d++;d--}else if(D==="'"||D==='"')F=D;else if(D==="{")g++;else if(D==="}"&&--g===0)break}if(g)l("asm block is not closed");for(let D=n;D<d;D++)if(t[D]===`
`)i++;c({k:"asm",s:t.slice(y,d)},w+(b[0].match(/\n/g)?.length??0)),n=d+1;continue}}c({k:"id",s:m});continue}if(h=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)/.exec(t.slice(n,n+64)),h){let m=t[n+h[0].length];if(m&&/[\w.]/.test(m))l(m==="."?"floating point is not supported":`bad number ${h[0]}${m}`);let k=h[1],b=/^0[xXbB]/.test(k)?Number(k):k.length>1&&k[0]==="0"?parseInt(k,8):parseInt(k,10);if(b>4294967295)l(`${k} does not fit in 32 bits`);if(/ll/i.test(h[2]))l("long long is not supported");let w=/u/i.test(h[2]),d=k[0]!=="0"&&!w,y=/l/i.test(h[2])||b>65535||d&&b>32767;n+=h[0].length,c({k:"num",s:h[0],v:b,uns:w||b>(y?2147483647:32767),long:y});continue}if(u==='"'){let m=n,k=i,b=f('"');c({k:"str",s:t.slice(m,n),data:b},k);continue}if(u==="'"){let m=n,k=f("'");if(k.length!==1)l("a character constant must hold one character");c({k:"chr",s:t.slice(m,n),v:k[0]});continue}let p=ti.find((m)=>t.startsWith(m,n))??u;if(!/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(p))l(`unexpected character "${u}"`);n+=p.length,c({k:"op",s:p})}return r}class re extends Error{}var si=["a","e","c","l","d","b"],ri=["hl","de","bc"];function br(t,e){let s=0;for(let r of t.params)if(r.reg)s|=it[r.reg];return t.params.map((r,n)=>{if(r.reg)return{r:r.reg};let i=(A(r.t)===1?si.slice(0,3):ri).find((o)=>!(it[o]&s));if(!i)return{slot:e?.def?.params[n]};return s|=it[i],{r:i}})}function ts(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(A(t.ret)===1?"a":"hl")}var ve={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},ni={__mul:{uses:P|W,defs:j|P|Q,extra:500},__mul8:{uses:j|W,defs:j|W|P|Q,extra:300},__udiv:{uses:P|W,defs:j|W|P|Q,extra:750},__sdiv:{uses:P|W,defs:j|W|P|Q,extra:850},__smod:{uses:P|W,defs:j|W|P|Q,extra:850},__sdivmod:{uses:P|W,defs:j|W|P|Q,extra:900},__div8:{uses:j|Pt,defs:j|_s|Q,extra:400},__shl:{uses:P|j,defs:j|P|Q,extra:80},__shr:{uses:P|j,defs:j|P|Pt|Q,extra:200},__sar:{uses:P|j,defs:j|P|Pt|Q,extra:220},__shl8:{uses:j|Pt,defs:j|Pt|Q,extra:80},__shr8:{uses:j|Pt,defs:j|Pt|Q,extra:100},__scmp:{uses:P|W,defs:j|Q,extra:40},__copy:{uses:P|W|$t,defs:j|$t|W|P|Q,extra:500},__mulw:{uses:P|W,defs:j|W|P|Q,extra:900},__mulsw:{uses:P|W,defs:j|W|P|Q,extra:1050}},ii={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},zt=(t)=>({op:"call",to:t,pure:t!=="__copy",...ni[t]}),vr=~$t,nt=(t)=>{let[e,s]=R(t);return e>=0&&s<=255},yr=(...t)=>t.every(nt)||t.every((e)=>R(e)[0]>=-128&&R(e)[1]<=127),ws=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,Wt=(t)=>{while(t.k==="cast"&&!ws(t)&&t.t.k!=="void")t=t.e;return t},yt=(t)=>{while(t.k==="cast"&&A(t.t)===2&&A(t.e.t)===2)t=t.e;return t},Rt=(t)=>t.k==="sym"?t.s.narrow!==void 0||A(t.t)===1:A(t.t)===1,wr=0,xt=()=>"l_"+ ++wr,Er=()=>void(wr=0);class Es{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,r){this.prog=t;this.info=e;this.alloc=s;this.compiled=r;this.def=e.def,this.ft=e.sym.t;for(let n of s.values())this.allocMask|=it[n];for(let n of this.def.locals)if(!n.escaped&&!s.has(n))this.slots.set(n.asm,Ae(n))}fail(t){throw new Ct(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let r of t){if(!r)continue;let n=Je(r);if(n<s)e=r,s=n}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(se(t)&Qe(e)&vr)===0}keeps(t,e){return(se(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=ur(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=Wt(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[X("a",t.v)];case"addr":return[X("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[_("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:ee},x("sbb","a"),tt("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),_("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:j}]:[_("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),x("cma"),x("inr","a")];case"not":return[...this.g8(t.e),x("cma")];case"cast":if(ws(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return[...this.call(t),...this.result(t,1)];case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",P|W,80)];case"sign":return[...this.high(t.e),x("ral"),x("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=yt(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let r=(n)=>Array.from({length:Math.abs(s.d)},()=>x(s.d>0?"inx":"dcx",n));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...r("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{..._("a","m"),vol:e},...r("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{..._("a","m"),vol:e}]}high(t){if(t=yt(t),this.home(t)==="bc")return[_("a","b")];if(t.k==="sym"&&!Rt(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),_("a","h")]}operand(t,e,s){let r=ve[t],n=Wt(s),i=[];if(n.k==="num"){let l=n.v&255;if(t==="+"&&l===1&&e.length)i.push([...e,x("inr","a")]);if(t==="+"&&l===255&&e.length)i.push([...e,x("dcr","a")]);return i.push([...e,tt(r.imm,l)]),i}let o=this.home(n);if(o)return[[...e,x(r.reg,o==="bc"?"c":o)]];if(n.k==="reg"&&n.r!=="cy"&&n.r!=="zf"&&n.r!=="sp"){let l=n.r.at(-1);if(l!=="a"&&this.keeps(e,It[l]))return[[...e,x(r.reg,l)]]}if(n.k==="sym")i.push([...e,Z("h",this.addrImm(n)),{...x(r.reg,"m"),mem:this.mem(n,1),vol:this.mem(n).vol}]);if(n.k==="deref"){let l=this.g16(n.p);i.push(this.keeps(l,j)&&this.after(e,l)&&[...e,...l,{...x(r.reg,"m"),vol:n.t.vol}])}let a=this.g8(n);if(this.after(a,e))i.push(this.keeps(e,Pt)&&[...a,_("e","a"),...e,x(r.reg,"e")]),i.push(this.keeps(e,_s)&&[...a,_("d","a"),...e,x(r.reg,"d")]),i.push([...a,x("push","psw"),...e,x("pop","d"),x(r.reg,"d")]);if(this.after(e,a))i.push([...e,x("push","psw"),...a,_("e","a"),x("pop","psw"),x(r.reg,"e")]);return i}alu(t,e,s){let r=this.operand(t,this.g8(e),s);if(ve[t].comm&&Wt(s).k!=="num")r.push(...this.operand(t,this.g8(s),e));return this.best(r)}byteWise({op:t,l:e,r:s}){if(t in ve||t==="<<")return!0;if(t===">>")return nt(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||R(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return nt(e)&&nt(s)}byteBin(t){let{op:e,l:s,r}=t,n=()=>[...this.g16(t),_("a","l")];if(e in ve)return this.alu(e,s,r);if(e==="<<"||e===">>"){if(r.k!=="num"){if(e===">>"&&!nt(s))return n();return[...this.pairAE(s,r),zt(e==="<<"?"__shl8":"__shr8")]}let i=r.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),X("a",0)]:[...o,...Array.from({length:i},()=>x("add","a"))];if(nt(s))return i>7?[...this.void(s),X("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||R(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return n()}if(e==="*"){let i=[];if(r.k==="num"){let o=r.v&255,a=[...this.g8(s)],l=o.toString(2).slice(1);if(l.includes("1"))a.push(_("e","a"));for(let c of l)if(a.push(x("add","a")),c==="1")a.push(x("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(n());return this.best(i)}if(nt(s)&&nt(r))return[...this.pairAE(s,r),zt("__div8"),...e==="%"?[_("a","d")]:[]];return n()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>x(e?"rlc":"rrc")),tt("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),r=this.g8(e),n=Wt(e),i=n.k==="num"?[X("e",n.v)]:this.home(n)?[_("e",this.home(n).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,Pt)&&this.after(r,s)&&[...r,_("e","a"),...s],this.after(s,r)&&[...s,x("push","psw"),...r,_("e","a"),x("pop","psw")]])}select(t,e){let s=xt(),r=xt();return[...this.cond(t.c,s,!1),...e(t.a),Y("",r),at(s),...e(t.b),at(r)]}materialize(t){let e=xt(),s=this.cond(t,e,!0),r=s.at(-1);if(r&&Nt(r)&&r.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(r.op==="jc")return[...i,x("sbb","a"),tt("ani",1)];if(r.op==="jnc")return[...i,x("sbb","a"),x("inr","a")];return[...i,X("a",1),r,x("dcr","a"),at(e)]}let n=xt();return[...s,x("xra","a"),Y("",n),at(e),X("a",1),at(n)]}g16(t){t=yt(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(R(t)[0]>=0)return[_("l","a"),X("h",0)];return[_("l","a"),x("ral"),x("sbb","a"),_("h","a")]}word(t){if(Rt(t)){let e=this.home(t);if(e&&R(t)[0]>=0)return[_("l",e),X("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&R(t)[0]>=0)s.push([...this.g16(t.p),{..._("l","m"),vol:t.t.vol},X("h",0)]);return this.best(s)}switch(t.k){case"num":return[Z("h",t.v)];case"addr":return[Z("h",this.addrImm(t))];case"sym":return this.home(t)?[_("h","b"),_("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol,s=[[...this.g16(t.p),{..._("a","m"),vol:e},x("inx","h"),{..._("h","m"),vol:e},_("l","a")]],r=yt(t.p);if(r.k==="inc"&&r.post&&r.d===2&&this.home(r.l)==="bc")s.push([{op:"ldax",a:"b",vol:e},x("inx","b"),_("l","a"),{op:"ldax",a:"b",vol:e},x("inx","b"),_("h","a")]);let n=this.popWord(t);if(n)s.push([...n,x("xchg")]);return this.best(s)}case"reg":{if(t.r==="hl")return[{op:"nop",uses:P}];if(t.r==="sp")return[Z("h",0),x("dad","sp")];return[_("h",t.r[0]),_("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),x("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return[...this.call(t),...this.result(t,2)];case"sign":return[...this.g8(t),_("l","a"),_("h","a")];case"bin":{let e=this.wordBin(t);if(nt(t)&&this.byteWise(t))e.push([...this.g8(t),_("l","a"),X("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[_("a","h"),x("cma"),_("h","a"),_("a","l"),x("cma"),_("l","a")]}inDE(t){if(t=yt(t),t.k==="cast"&&A(t.t)===2){let r=t;while(r.k==="cast"&&A(r.t)===2)r=r.e;if(A(r.t)===1)t=r}if(t.k==="num")return[[Z("d",t.v)]];if(t.k==="addr")return[[Z("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:W}]];let e=this.home(t);if(e==="bc")return[[_("d","b"),_("e","c")]];if(e&&R(t)[0]>=0)return[[_("e",e),X("d",0)]];let s=[[...this.g16(t),x("xchg")]];if(Rt(t)&&R(t)[0]>=0)s.push([...this.g8(t),_("e","a"),X("d",0)]);else if(Rt(t))s.push([...this.g8(t),_("e","a"),x("ral"),x("sbb","a"),_("d","a")]);else if(nt(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),_("e","a"),X("d",0)]);if(t.k==="deref"&&!Rt(t)){let r=t.t.vol;s.push([...this.g16(t.p),{..._("e","m"),vol:r},x("inx","h"),{..._("d","m"),vol:r}]);let n=this.popWord(t);if(n)s.push(n)}return s}popWord(t,e="e",s="d"){let r=yt(t.p);if(r.k!=="inc"||!r.post||r.d!==2||r.l.k!=="sym"||this.home(r.l))return;let n=t.t.vol,i=this.mem(r.l);return[{op:"lhld",mem:i},{..._(e,"m"),vol:n},x("inx","h"),{..._(s,"m"),vol:n},x("inx","h"),{op:"shld",mem:i}]}two(t,e,s=!1){let r=[],n=(i,o)=>{let a=this.g16(i),l=this.g16(o);for(let c of this.inDE(o))r.push(this.keeps(a,W)&&this.after(c,a)&&[...c,...a]),r.push(this.keeps(c,P)&&this.after(a,c)&&[...a,...c]);r.push(this.after(a,l)&&[...a,x("push","h"),...l,x("xchg"),x("pop","h")]),r.push(this.after(l,a)&&[...l,x("push","h"),...a,x("pop","d")]),r.push(this.keeps(l,W)&&this.after(a,l)&&[...a,x("xchg"),...l,x("xchg")])};if(n(t,e),s)n(e,t);return this.best(r)}wordBin(t){let{op:e,l:s,r}=t,n=[],i=r.k==="num"?r.v&65535:-1,o=(a,l=a)=>[_("a","l"),x(a,"e"),_("l","a"),_("a","h"),x(l,"d"),_("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),l=(i^32768)-32768;if(Math.abs(l)<=4)n.push([...a,...Array.from({length:Math.abs(l)},()=>x(l>0?"inx":"dcx","h"))]);if((i&255)===0)n.push([...a,_("a","h"),tt("adi",i>>8),_("h","a")]);return n.push([...a,Z("d",i),x("dad","d")]),n}if(this.home(yt(r))==="bc")n.push([...this.g16(s),x("dad","b")]);if(this.home(yt(s))==="bc")n.push([...this.g16(r),x("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&A(s.s.t)<=256&&nt(r)){let a=this.home(Wt(r));n.push([...a?[_("l",a.at(-1))]:[...this.g8(r),_("l","a")],X("h",{...this.addrImm(s),part:"hi"})])}return n.push([...this.two(s,r,!0),x("dad","d")]),n}case"-":return[[...this.two(s,r),...o("sub","sbb")]];case"&":case"|":case"^":{let a=ve[e];if(i<0){if(nt(r)||nt(s)){let[c,f]=nt(r)?[s,r]:[r,s],u=[_("a","l"),x(a.reg,"e"),_("l","a")];if(e!=="&")n.push([...this.two(c,f),...u])}return n.push([...this.two(s,r,!0),...o(a.reg)]),n}let l=(c,f)=>{if(e==="&"?f===255:f===0)return[];if(e==="&"&&f===0)return[X(c,0)];if(e==="|"&&f===255)return[X(c,255)];return[_("a",c),tt(a.imm,f),_(c,"a")]};return[[...this.g16(s),...l("l",i&255),...l("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,r),zt("__shl")]];if(i>15)return[[...this.void(s),Z("h",0)]];if(i>=8)n.push([...this.g8({k:"bin",op:"<<",l:s,r:T(i-8),t:S}),_("h","a"),X("l",0)]);return n.push([...this.g16(s),...Array.from({length:i},()=>x("dad","h"))]),n}case">>":{let a=R(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,r),zt(a?"__sar":"__shr")]];let l=this.g16(s);if(i>15&&!a)return[[...this.void(s),Z("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),_("l","a"),X("h",0)]];if(i===7)n.push([...l,x("dad","h"),_("l","h"),x("sbb","a"),tt("ani",1),_("h","a")]);let c=[_("a","h"),x("ora","a"),x("rar"),_("h","a"),_("a","l"),x("rar"),_("l","a")];if(i<=3)n.push([...l,...Array.from({length:i},()=>c).flat()])}else{if(i===8)n.push([...this.high(s),_("l","a"),x("ral"),x("sbb","a"),_("h","a")]);if(i>=15)n.push([...this.high(s),x("ral"),x("sbb","a"),_("l","a"),_("h","a")]);let c=[_("a","h"),x("ral"),_("a","h"),x("rar"),_("h","a"),_("a","l"),x("rar"),_("l","a")];if(i<=2)n.push([...l,...Array.from({length:i},()=>c).flat()])}return n.push([...l,X("a",Math.min(i,15)),zt(a?"__sar":"__shr")]),n}case"*":{if(i>0){let c=i.toString(2).slice(1),f=[...this.g16(s)];if(c.includes("1"))f.push(_("d","h"),_("e","l"));for(let u of c)if(f.push(x("dad","h")),u==="1")f.push(x("dad","d"));n.push(f)}let[a,l]=nt(s)?[s,r]:[r,s];if(nt(a)){let c=this.g8(a);for(let f of this.inDE(l)){if(this.keeps(c,W)&&this.after(f,c))n.push([...f,...c,zt("__mul8")]);if(this.keeps(f,j)&&this.after(c,f))n.push([...c,...f,zt("__mul8")])}if(this.after(c,this.g16(l)))n.push([...c,x("push","psw"),...this.g16(l),x("xchg"),x("pop","psw"),zt("__mul8")])}return n.push([...this.two(s,r,!0),zt("__mul")]),n}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(R(s)[0]<0||R(r)[0]<0),l=this.two(s,r);if(a)return[[...l,zt(e==="/"?"__sdiv":"__smod")]];return[[...l,zt("__udiv"),...e==="%"?[x("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),r=this.g8(e);return this.best([this.keeps(s,j)&&this.after(r,s)&&[...r,...s],this.keeps(r,P)&&this.after(s,r)&&[...s,...r],this.after(s,r)&&[...s,x("push","h"),...r,x("pop","h")]])}cond(t,e,s){let r=(n)=>[...n,Y(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[Y("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let n=xt();return[...this.cond(t.l,n,!s),...this.cond(t.r,e,s),at(n)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(ws(t)||A(t.t)>=A(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:ds[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:ee},Y(s?"c":"nc",e)];if(t.r==="zf")return[Y(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&Rt(t.l))return r(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return r([...this.inc(t,0),_("a","b"),x("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return r([...this.high(t.l),tt("ani",t.r.v>>8&255)]);break}return r(this.test(t))}test(t){if(t=yt(t),this.home(t)==="bc")return[_("a","b"),x("ora","c")];if(yr(t)||Rt(t))return[...this.g8(t),x("ora","a")];return[...this.g16(t),_("a","h"),x("ora","l")]}compare(t,e,s,r){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,r);if(t==="=="||t==="!="){let a=Y(t==="=="?"z":"nz",r);if(s.k==="num"&&s.v===0)return[...this.test(e),a];if(yr(e,s))return[...this.best([this.alu("cmp",e,s),Wt(s).k!=="num"&&this.alu("cmp",s,e)]),a];let l=[];if(s.k==="num"){let c=this.g16(e),f=s.v&65535;if(f<256)l.push([...c,_("a","l"),tt("xri",f),x("ora","h")]);if(f===65535)l.push([...c,_("a","h"),x("ana","l"),x("inr","a")]);if(65536-f<=3)l.push([...c,...Array.from({length:65536-f},()=>x("inx","h")),_("a","h"),x("ora","l")]);l.push([...c,Z("d",-f),x("dad","d"),_("a","h"),x("ora","l")])}else{let c=yt(s).k==="addr"?s:e,f=c===s?e:s,[u,h]=this.halves(c,"xri");if(u)l.push([...this.g16(f),_("a","l"),u,_("l","a"),_("a","h"),h,x("ora","l")]);l.push([...this.two(e,s,!0),_("a","l"),x("xra","e"),_("l","a"),_("a","h"),x("xra","d"),x("ora","l")])}return[...this.best(l),a]}if(s.k==="num"&&(t===">"||t==="<=")){let a=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===a)return t===">"?this.void(e):[...this.void(e),Y("",r)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let n=e.t.k==="int"&&e.t.signed&&(R(e)[0]<0||R(s)[0]<0);if(nt(e)&&nt(s)){let a=[];if(t==="<"||t===">=")a.push([...this.alu("cmp",e,s),Y(t==="<"?"c":"nc",r)]);else a.push([...this.alu("cmp",s,e),Y(t===">"?"c":"nc",r)]);return this.best(a)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,r);let i=this.byteCompare(t,e,s,r),o=this.wideCompare(t,e,s,r,n);return i?this.best([i,o]):o}halves(t,e,s=e){let r=yt(t);if(r.k!=="addr"||r.s.local)return[void 0,void 0];let n=this.addrImm(r);return[{op:e,imm:{...n,part:"lo"}},{op:s,imm:{...n,part:"hi"}}]}byteCompare(t,e,s,r){let n=(p)=>{if(nt(p))return{b:p,k:0};let m=yt(p);if(m.k!=="bin"||m.op!=="+"&&m.op!=="-"||m.r.k!=="num"||!nt(m.l))return;let k=((m.r.v&65535^32768)-32768)*(m.op==="-"?-1:1);if(Math.abs(k)>255||k<0&&!(p.t.k==="int"&&p.t.signed))return;return{b:m.l,k}},i=n(e),o=n(s);if(!i||!o||i.k===0&&o.k===0)return;let a=i.k-o.k;if(Math.abs(a)>255)return;let l=xt(),c=Y("c",a>0===(t==="<")?l:r),f=[...this.g8(i.b)];if(a!==0)f.push(tt(a>0?"adi":"sui",Math.abs(a)),c);let u=(p)=>{if(!p)return!1;let m=0;for(let k of p){if(k===c)return m===0;if(k.op==="push")m++;if(k.op==="pop")m--}return!0},h=this.operand("cmp",f,o.b).filter(u);if(!h.length)return;return[...this.best(h),Y(t==="<"?"c":"nc",r),at(l)]}wideCompare(t,e,s,r,n){if(s.k==="num"){if(n&&s.v===0)return[...Rt(Wt(e))&&R(Wt(e))[0]<0&&R(e)[0]>=-128&&R(e)[1]<=127?this.g8(e):this.high(e),x("ora","a"),Y(t==="<"?"m":"p",r)];let u=this.g16(e),h=n?[_("a","h"),tt("xri",128),_("h","a")]:[],p=(s.v^(n?32768:0))&65535;if(p===0)return t==="<"?this.void(e):[...this.void(e),Y("",r)];let m=[[...u,...h,Z("d",-p),x("dad","d"),Y(t==="<"?"nc":"c",r)]],k=Y(t==="<"?"c":"nc",r);if(m.push([...u,...h,_("a","l"),tt("sui",p),_("a","h"),tt("sbi",p>>8),k]),(p&255)===0)m.push([...this.high(e),...n?[tt("xri",128)]:[],tt("cpi",p>>8),k]);return this.best(m)}let i=this.two(e,s),o=Y(t==="<"?"c":"nc",r),a=(u,h,p=this.two(u,h))=>[...p,_("a","l"),x("sub","e"),_("a","h"),x("sbb","d"),o];if(!n){let[u,h]=this.halves(s,"sui","sbi");return this.best([a(e,s,i),u&&[...this.g16(e),_("a","l"),u,_("a","h"),h,o]])}let l=-Math.min(R(e)[0],R(s)[0]),c=l<=3&&Math.max(R(e)[1],R(s)[1])+l<=65535,f=(u)=>M("+",L(u,S),T(l,S),S);return this.best([[...i,zt("__scmp"),o],c&&a(f(e),f(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!rt(t))return[];let e=xt();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),at(e)]}}if(!rt(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return Rt(t)?this.g8(t):this.g16(t);return Ft(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:j|W|P|Q,extra:s}}longOp({op:t,l:e,r:s}){let{name:r,r:n,extra:i}=ii[t];if(!s)return[...this.g16(e),this.longCall(r,P,i)];if(n==="count")return[...this.shiftArgs(e,s),this.longCall(r,P|j,i)];return[...this.two(e,s),this.longCall(r,P|W,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let r=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[_("b","h"),_("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),zt(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...r(e),x("xchg"),...r(s)]}divmod(t){let e=(s,r)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let n=this.home(s);if(Rt(s))return[...r?[]:[_("a","l")],n?_(n,"a"):{op:"sta",mem:this.mem(s)}];if(n)return r?[_("c","a"),X("b",0)]:[_("b","h"),_("c","l")];return[...r?[_("l","a"),X("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&nt(t.l)&&nt(t.r))return[...this.pairAE(t.l,t.r),zt("__div8"),...e(t.q,!0),_("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),zt(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...Rt(t.m)?[_("a","e"),...e(t.m,!0)]:[x("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r}=t,n=Rt(s),i=()=>e===0?[]:n?e===1?[]:this.extend(s):e===1?[_("a","l")]:[];if(s.k==="reg")return[...this.toReg(r,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=Wt(r);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[X(o,a.v)];return[...this.g8(r),_(o,"a"),...i()]}if(o==="bc"){let h=yt(r);if(e===0&&h.k==="num")return[Z("b",h.v)];if(e===0&&h.k==="addr")return[Z("b",this.addrImm(h))];if(e===0&&Rt(yt(r.k==="cast"?r.e:r))&&nt(r))return[...this.g8(r),_("c","a"),X("b",0)];if(e===0&&h.k==="deref"&&!Rt(h))return this.popWord(h,"c","b")??[...this.g16(h.p),{..._("c","m"),vol:h.t.vol},x("inx","h"),{..._("b","m"),vol:h.t.vol}];return[...this.g16(r),_("b","h"),_("c","l"),...i()]}if(s.k==="sym"){let h=this.mem(s);return n?[...this.g8(r),{op:"sta",mem:h},...i()]:[...this.g16(r),{op:"shld",mem:h},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let l=s.t.vol,c=yt(s.p),f=(h)=>({..._("m",h),vol:l});if(n){let h=this.g8(r),p=[],m=this.g16(c);if(this.home(c)==="bc")p.push([...h,{op:"stax",a:"b",vol:l}]);if(c.k==="inc"&&c.post&&Math.abs(c.d)===1){let k=c.d>0?"inx":"dcx";if(this.home(c.l)==="bc")p.push([...h,{op:"stax",a:"b",vol:l},x(k,"b")]);else if(c.l.k==="sym")p.push([...h,{op:"lhld",mem:this.mem(c.l)},f("a"),x(k,"h"),{op:"shld",mem:this.mem(c.l)}])}if(e===0&&a.k==="num")p.push([...m,{...X("m",a.v),vol:l}]);if(e===0&&this.home(a)&&!p.length)p.push([...m,f(this.home(a).at(-1))]);return p.push(this.keeps(h,P)&&this.after(m,h)&&[...m,...h,f("a")]),p.push(this.keeps(m,j)&&this.after(h,m)&&[...h,...m,f("a")]),p.push(this.keeps(m,Pt)&&this.after(h,m)&&[...h,_("e","a"),...m,f("e"),...e?[_("a","e")]:[]]),p.push(this.keeps(h,W)&&this.after(m,h)&&[...m,x("xchg"),...h,{op:"stax",a:"d",vol:l}]),p.push(this.after(h,m)&&[...h,x("push","psw"),...m,x("pop","psw"),f("a")]),p.push(this.after(m,h)&&[...m,x("push","h"),...h,x("pop","h"),f("a")]),[...this.best(p),...i()]}let u=yt(r);if(e===0&&u.k==="num")return[...this.g16(c),{...X("m",u.v),vol:l},x("inx","h"),{...X("m",u.v>>8),vol:l}];if(e===0&&u.k==="addr"){let h=this.addrImm(u);return[...this.g16(c),{...X("m",{...h,part:"lo"}),vol:l},x("inx","h"),{...X("m",{...h,part:"hi"}),vol:l}]}if(e===0&&this.home(u)==="bc")return[...this.g16(c),f("c"),x("inx","h"),f("b")];return[...this.two(c,r),f("e"),x("inx","h"),f("d"),...e?[x("xchg")]:[],...i()]}inc(t,e){let{l:s,d:r,post:n}=t,i=Rt(s),o=Math.abs(r),a=(m,k,b={})=>Array.from({length:o},()=>({...x(m?r>0?"inr":"dcr":r>0?"inx":"dcx",k),...b})),l=(m)=>e===0?m:i?e===1?m:[...m,...this.extend(s)]:e===1?[...m,_("a","l")]:m,c=this.home(s),f=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let m=(w,d={})=>({..._("a",w),...d});if(c){if(o>2){if(e&&n)return l([_("e",c),_("a","e"),tt("adi",r),_(c,"a"),_("a","e")]);return l([_("a",c),tt("adi",r),_(c,"a")])}if(!e)return a(!0,c);return l(n?[m(c),...a(!0,c)]:[...a(!0,c),m(c)])}let k,b={vol:f};if(s.k==="sym"){let w=this.mem(s,1);if(b={vol:f,mem:w},o>2){if(e&&n)return l([{op:"lda",mem:w},_("e","a"),tt("adi",r),{op:"sta",mem:w},_("a","e")]);return l([{op:"lda",mem:w},tt("adi",r),{op:"sta",mem:w}])}k=[Z("h",this.addrImm(s))]}else if(s.k==="deref")k=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[...k,...a(!0,"m",b)];return l(n?[...k,m("m",b),...a(!0,"m",b)]:[...k,...a(!0,"m",b),m("m",b)])}if(c){let m=[_("h","b"),_("l","c")],k=o<=4?a(!1,"b"):[_("a","c"),tt("adi",r),_("c","a"),_("a","b"),tt("aci",r>>8),_("b","a")];if(!e)return k;return l(n?[...m,...k]:[...k,...m])}if(s.k!=="sym")return this.fail("internal error: increment target");let u=this.mem(s),h=o<=4?a(!1,"h"):[Z("d",r),x("dad","d")],p=[{op:"lhld",mem:u},...h,{op:"shld",mem:u}];if(!e||!n)return l(p);if(o<=2)return l([...p,...Array.from({length:o},()=>x(r>0?"dcx":"inx","h"))]);return l([...p,Z("d",-r),x("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let r=e.t.vol,n=ve[s],i=this.g16(e.p),o=Wt(t.r),a={..._("a","m"),vol:r},l={..._("m","a"),vol:r},c=[],f=o.k==="num"?tt(n.imm,o.v):this.home(o)?x(n.reg,this.home(o).at(-1)):void 0;if(f){if(this.home(yt(e.p))==="bc")c.push([{op:"ldax",a:"b",vol:r},f,{op:"stax",a:"b",vol:r}]);c.push([...i,a,f,l])}let u=this.g8(o);if(n.comm)c.push(this.keeps(i,j)&&this.after(u,i)&&[...u,...i,{...x(n.reg,"m"),vol:r},l]);return c.push(this.keeps(i,Pt)&&this.after(u,i)&&[...u,_("e","a"),...i,a,x(n.reg,"e"),l]),c.push(this.after(u,i)&&[...u,x("push","psw"),...i,x("pop","d"),a,x(n.reg,"d"),l]),this.best(c)}copy(t){let{l:e,r:s,n:r}=t,n=()=>{let a=(r>>8)+(r&255?1:0),l=[...this.two(e,s),Z("b",a<<8|r&255),{...zt("__copy"),extra:39*r}];if(!this.allocMask)return l;let c=++this.saveIds;return[{op:"save",id:c,list:["bc"]},...l,{op:"restore",id:c,list:["bc"],ret:0}]},i=()=>{if(r>8)return;let a=this.two(e,s);for(let l=0;l<r;l++)a.push(x("ldax","d"),_("m","a"),...l<r-1?[x("inx","h"),x("inx","d")]:[]);return a},o=()=>{if(r>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(c,f,u)=>({...this.addrImm(c,f),size:u}),l=[];for(let c=0;c+1<r;c+=2)l.push({op:"lhld",mem:a(s,c,2)},{op:"shld",mem:a(e,c,2)});if(r%2)l.push({op:"lda",mem:a(s,r-1,1)},{op:"sta",mem:a(e,r-1,1)});return l};return this.best([n(),i(),o()])}toReg(t,e){let s=it[e];if(e.length===1){let n=Wt(t);if(e==="a")return this.g8(t);if(n.k==="num")return[X(e,n.v)];if(n.k==="reg"&&n.r===e)return[{op:"nop",uses:s}];if(this.home(n))return[_(e,this.home(n).at(-1))];return[...this.g8(t),_(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let r=yt(t);if(r.k==="num")return[Z("b",r.v)];if(r.k==="addr")return[Z("b",this.addrImm(r))];if(this.home(r)==="bc"||r.k==="reg"&&r.r==="bc")return[{op:"nop",uses:$t}];if(nt(t))return this.best([[...this.g8(t),_("c","a"),X("b",0)],[...this.g16(t),_("b","h"),_("c","l")]]);return[...this.g16(t),_("b","h"),_("c","l")]}result(t,e){let s=ts(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(A(t.ft.ret)===1){let n=s==="a"?[]:s==="cy"?[x("sbb","a"),tt("ani",1)]:[_("a",s.at(-1))];return e===1?n:[...n,...this.extend(t)]}if(e===1)return[_("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[x("xchg")]:[_("h",s[0]),_("l",s[1])]}call(t){let{f:e,ft:s}=t,r=br(s,e),n=e&&this.compiled.get(e),i=e?this.prog.byName.get(e)?.scc===this.info.scc:this.info.recursive,o=this.info.recursive&&i,a=s.params.length,l=t.args.slice(a).reverse().flatMap((O)=>[...this.g16(O),x("push","h")]),c=t.args.length-a,f=t.args.slice(0,a).map((O,v)=>{let C=r[v],z=A(s.params[v].t)===1,U=z?[...this.g8(O),x("push","psw")]:[...this.g16(O),x("push","h")];if("slot"in C){if(!C.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let E={sym:C.slot.asm,n:0,size:z?1:2},I={op:z?"sta":"shld",mem:E};return{code:[...z?this.g8(O):this.g16(O),I],push:U,pop:[x("pop",z?"psw":"h"),I],target:_e,bc:!1}}let{r:et}=C,ct=z?et==="a"?[x("pop","psw")]:(()=>{let E="bc".includes(et)?"b":"de".includes(et)?"d":"h";return et===E?[x("pop",E)]:[x("pop",E),_(et,E)]})():[x("pop",{hl:"h",de:"d",bc:"b"}[et])];return{code:this.toReg(O,et),push:U,pop:ct,target:it[et],bc:(it[et]&$t)!==0}});if(t.p){let O={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},v=this.g16(t.p);f.push({code:[...v,O],push:[...v,x("push","h")],pop:[x("pop","h"),O],target:_e,bc:!1})}let u=(O)=>{let v=o?O.filter((z)=>z.target===_e&&!t.p):[];if(v.length)v.push(...O.filter((z)=>!v.includes(z)));let C=O.filter((z)=>!v.includes(z));for(;;){let z=[],U=C.slice();while(U.length){let ct=U.findIndex((E)=>[...U,...v].every((I)=>{if(I===E)return!0;let bt=v.includes(I)?I.pop:I.code;return(se(E.code)&I.target)===0&&(se(bt)&Qe(E.code))===0}));if(ct<0)break;z.unshift(...U.splice(ct,1))}if(!U.length){let ct=[...v.filter((E)=>E.target===_e),...v.filter((E)=>E.target!==_e)];return[...[...ct].reverse().flatMap((E)=>E.push),...ct.flatMap((E)=>E.pop),...z.flatMap((E)=>E.code)]}let et=U.reduce((ct,E)=>Je(E.code)>Je(ct.code)?E:ct);v.push(et),C=C.filter((ct)=>ct!==et)}},h=this.pins,p=[];r.forEach((O)=>{if("r"in O)h|=it[O.r];else if(O.slot)p.push(O.slot.asm)});let m=e?.at,k=s.clobbers!==void 0?s.clobbers|Q:n&&!o?n.defs:Yt,b=ts(s);if(b)k|=it[b];if(c)k|=W|(b?0:P);let w={op:"call",to:t.p?"__jump":m!==void 0?_t(m):e.asm,uses:h,defs:k,reenters:o,argSlots:p,extra:60,stackArgs:c>0},d=()=>{if(c>4&&(!b||b==="hl"||b==="a"))return[x("xchg"),Z("h",c*2),x("dad","sp"),x("sphl"),x("xchg")];if(!b||b==="hl"||b==="a")return Array.from({length:c},()=>x("pop","d"));return Array.from({length:c*2},()=>x("inx","sp"))},y=o?[...this.slots.keys()]:[],g=u(f);if(c&&se(l)&Qe(g)&vr)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let F=[...l,...g],D=b?it[b]&~$t:0,K=this.allocMask&&((se(F)|k)&this.allocMask)!==0;if(!K&&!y.length)return[...F,w,...d()];let Et=++this.saveIds,B=(O,v,C)=>[...O,{op:"save",id:Et,list:C},...v,w,...d(),{op:"restore",id:Et,list:C,ret:D}],St=t.args.some((O)=>this.changesBC(O))||t.p&&this.changesBC(t.p);if(!K)return B([],F,y);if(y.push("bc"),!St)return B([],F,y);if(c)throw new re;if(y.length>1)throw new re;if(!f.filter((O)=>O.bc).length)return B(F,[],y);if(f.length===1&&!t.p){let O=A(s.params[0].t)===1,v=r[0].r;if(O)return B(this.g8(t.args[0]),[_(v,"a")],y);return B(this.g16(t.args[0]),[_("b","h"),_("c","l")],y)}throw new re}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||Ft(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return Ft(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?it[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((r,n)=>{if(r.k!=="expr"&&r.k!=="asm"){s=0,e.push(...this.stmt(r));return}let i=r.k==="expr"&&r.e.k==="assign"&&r.e.l.k==="reg"?it[r.e.l.r]:0,o=r.k==="asm"||!i&&r.e.k==="call",a=i?s&~i:0;if(!o&&r.k==="expr"&&(i||this.regsRead(r.e)))for(let f=n+1;f<t.length;f++){let u=t[f];if(u.k!=="expr"||u.e.k!=="assign")break;let h=this.regsRead(u.e.r);if(!h)break;a|=h&~i}this.pins=o?s:0;let l=r.k==="expr"?this.void(r.e):this.stmt(r);this.pins=0;let c=se(l)&a&~Q;if(c){let f=[[j,"psw"],[P,"h"],[W,"d"],[$t,"b"]],u=f.filter(([h])=>c&h).map(([,h])=>h);if(f.some(([h])=>c&h&&i&h))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...u.map((h)=>x("push",h)),...l,...[...u].reverse().map((h)=>x("pop",h))]))}else e.push(...this.mark(l));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=xt());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=xt(),s=this.mark(this.cond(t.c,e,!1)),r=this.stmt(t.a);if(!t.b)return[...s,...r,at(e)];let n=xt();return[...s,...r,...this.mark([Y("",n)]),at(e),...this.stmt(t.b),at(n)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=xt(),s=xt(),r=xt();this.breaks.push(r),this.continues.push(s);let n=this.inLoop(()=>[at(e),...this.stmt(t.body),at(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...n,at(r)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=ts(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[Y("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([Y("",this.breaks.at(-1))]);case"continue":return this.mark([Y("",this.continues.at(-1))]);case"goto":return this.mark([Y("",this.caseLabel(t.name))]);case"label":return[at(this.caseLabel(t.name))];case"case":return[at(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=ts(this.ft);return t?it[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),x("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,r){let n=xt(),i=xt(),o=e?xt():i,a=xt();this.breaks.push(a),this.continues.push(o);let l=!t||t.k==="num"&&t.v!==0,c=this.inLoop(()=>[at(n),...this.stmt(s),...e?[at(o),...this.mark(this.void(e))]:[],at(i),...this.mark(l?[Y("",n)]:this.cond(t,n,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...r||l?[]:this.mark([Y("",i)]),...c,at(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=yt(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let n=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":n<i,"<=":n<=i,">":n>i,">=":n>=i,"==":n===i,"!=":n!==i}[t.c.op]}switch(t){let e=xt();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let r=t.def?this.caseLabel(t.def):e,[n,i]=R(t.e),o=t.cases.filter((u)=>u.v>=n&&u.v<=i).map((u)=>({v:u.v,to:this.caseLabel(u.label)})),a=[],l=o.map((u)=>u.v),c=Math.min(...l),f=Math.max(...l);if(o.length>=7&&f-c<128&&o.length*2>=f-c+1){let u=xt(),h=Array.from({length:f-c+1},(p,m)=>o.find((k)=>k.v===c+m)?.to??r);if(this.tables.push({label:u,targets:h}),nt(t.e)){if(a.push(...this.g8(t.e)),c)a.push(tt("sui",c));if(!(n>=c&&i<=f))a.push(tt("cpi",f-c+1),Y("nc",r));a.push(_("l","a"),X("h",0))}else a.push(...this.g16(t.e),Z("d",-c),x("dad","d"),_("a","h"),x("ora","a"),Y("nz",r),_("a","l"),tt("cpi",f-c+1),Y("nc",r));a.push(x("dad","h"),Z("d",{sym:u,n:0}),x("dad","d"),_("e","m"),x("inx","h"),_("d","m"),x("xchg"),{op:"pchl",targets:h})}else if(nt(t.e)||n>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let u of o)a.push(tt("cpi",u.v),Y("z",u.to));a.push(Y("",r))}else{a.push(...this.g16(t.e));let u=0;for(let h of o){let p=(u-h.v&65535^32768)-32768;if(Math.abs(p)<=4)for(let m=0;m<Math.abs(p);m++)a.push(x(p>0?"inx":"dcx","h"));else a.push(Z("d",p),x("dad","d"));u=h.v,a.push(_("a","h"),x("ora","l"),Y("z",h.to))}a.push(Y("",r))}return[...this.mark(a),...s,at(e)]}asm(t){let e=++this.asmBlocks,s=new Map,r=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of r){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let n=[];for(let i of r){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)n.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(p)=>s.get(p.toLowerCase())??p),i=i.replace(/\u0001(\d+)\u0002/g,(p,m)=>{let k=t.args[+m];return k.k==="num"?_t(k.v):Ge(this.addrImm(k))});let[,a,l]=/^(\S+)\s*(.*)$/.exec(i),c=a.toLowerCase(),f=l.split(",").map((p)=>p.trim()),u=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(c),h={op:u?c:"raw",asm:i};if(u){if(f[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(c))h.a=f[0].toLowerCase();if(c==="mvi"||c==="lxi")h.a=f[0].toLowerCase();if(c==="mov")h.b=f[1]?.toLowerCase();if(c==="jmp"||/^j/.test(c))h.to=f[0];if(c==="call"){h.to=f[0],h.uses=Yt;let p=[...this.compiled.values()].find((m)=>m.info.sym.asm.toLowerCase()===f[0].toLowerCase());h.defs=p?p.defs|Q:Yt}if(c==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(c))h.uses=Yt}n.push(h)}if(this.allocMask&&n.some((i)=>At(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...n,{op:"restore",id:i,list:["bc"],ret:Yt&~$t}]}return n}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],r=br(this.ft,e.sym),n=r.reduce((f,u)=>f|("r"in u?it[u.r]:0),0),i=(f)=>f==="a"?0:f.length===1?1:["hl","de","bc"].indexOf(f)+2,o=t.params.map((f,u)=>({s:f,p:r[u]})).filter((f)=>"r"in f.p).sort((f,u)=>i(f.p.r)-i(u.p.r));for(let{s:f,p:u}of o){let h=this.alloc.get(f),p={sym:f.asm,n:0,size:A(f.t)};if(h){if(h===u.r)continue;if(it[h]&n)throw new re;if(h==="bc")s.push(_("b",u.r[0]),_("c",u.r[1]));else s.push(_(h,u.r))}else if(u.r.length===1)s.push(...u.r==="a"?[]:[_("a",u.r)],{op:"sta",mem:p});else if(u.r==="hl")s.push({op:"shld",mem:p});else if(u.r==="de")s.push(x("xchg"),{op:"shld",mem:p});else s.push(_("h","b"),_("l","c"),{op:"shld",mem:p})}t.params.forEach((f,u)=>{let h=this.alloc.get(f);if(!h||"r"in r[u])return;if(it[h]&n)throw new re;let p={sym:f.asm,n:0,size:A(f.t)};if(h==="bc")s.push({op:"lhld",mem:p},_("b","h"),_("c","l"));else s.push({op:"lda",mem:p},_(h,"a"))});let{va:a}=t;if(a)if(s.push(Z("h",2),x("dad","sp")),this.alloc.has(a))s.push(_("b","h"),_("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let l=e.frame;if(l)if(this.exit=xt(),s.push(Z("h",-l.size),x("dad","sp"),x("sphl")),this.alloc.has(l.fp))s.push(_("b","h"),_("c","l"));else s.push({op:"shld",mem:{sym:l.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let c=this.retUses();if(l){let f=this.ft.wide,u=!f&&(c&P)!==0,h={sym:"__lret",n:0,size:2};if(f)s.push(at(this.exit),{op:"shld",mem:h},Z("h",l.size),x("dad","sp"),x("sphl"),{op:"lhld",mem:h});else s.push(at(this.exit),...u?[x("xchg")]:[],Z("h",l.size),x("dad","sp"),x("sphl"),...u?[x("xchg")]:[])}return s.push({op:"ret",uses:c}),s}}var le=(t)=>H(t.t)||Ft(t).some(le),Sr=(t)=>t.k==="sym"||t.k==="deref",Ss=(t)=>t.k==="num",Cr={k:"cast",t:kt,e:T(0)},Kt=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):Cr,Ut=(t,e)=>Kt([...t,e]),pt=(t,e)=>({k:"assign",t:t.t,l:t,r:L(e,t.t)}),ye=(t)=>R(t)[0]>=0&&R(t)[1]<=65535,Tr=(t)=>R(t)[0]>=-32768&&R(t)[1]<=32767;function Ts(t,e,s=S){let r=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:r}:{k:"deref",p:M("+",L(t.p,S),T(e),S),t:r}}var ft=(t)=>Ts(t,0),ut=(t,e)=>Ts(t,2,e),ce=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:S}:L(t.p,S);function Zt(t,e){if(t.k==="cast"&&A(t.t)===2&&A(t.e.t)===2)return Zt(t.e,e);if(e.k==="cast"&&A(e.t)===2&&A(e.e.t)===2)return Zt(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return Zt(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&Zt(t.l,e.l)&&Zt(t.r,e.r)}function Ar(t){if(!H(t.ret)&&!t.params.some((e)=>H(e.t)))return t;return{...t,params:t.params.flatMap((e)=>H(e.t)?[{t:S},{t:S}]:[e]),...H(t.ret)?{ret:S,wide:!0}:{}}}var Lr=new WeakMap,oi={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class Or{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let r=(n)=>void(n.k==="addr"&&this.taken.add(n.s));ot(t.body,r)}temp(t){let e=H(t)?"long":String(A(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let r=this.used.get(e)??0;if(this.used.set(e,r+1),!s[r])this.own.add(s[r]=this.newTemp(t));return{k:"sym",s:s[r],off:0,t}}constant(t,e){let s=Lr.get(this.unit);if(!s)Lr.set(this.unit,s=new Map);let r=t>>>0,n=s.get(r);if(!n)n={name:"",asm:this.unit.asmName(`long_${r.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:r>>>i&65535}))},s.set(r,n),this.unit.globals.push(n),this.own.add(n);return this.own.add(n),{k:"sym",s:n,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(n)=>n.k==="addr"||n.k==="sym"&&!rt(n)||n.k==="cast"&&A(n.t)===2&&A(n.e.t)===2&&s(n.e)||n.k==="bin"&&n.op==="+"&&n.r.k==="num"&&s(n.l);if(s(e))return{pre:[],at:{...t,p:e}};let r=this.temp(S);return{pre:[pt(r,e)],at:{...t,p:{...r}}}}mayAlias(t,e){for(let r of[t,e])if(r.k==="sym"&&this.own.has(r.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let n=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...n.pre],at:n.at}}if(t.k==="cast"&&H(t.e.t))return this.place(t.e,e,s);if(Sr(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let r=this.temp(t.t);return{pre:this.into(r,t),at:r}}lop(t,e,s){return{k:"lop",op:t,l:ce(e),r:s,t:kt}}copy(t,e){return Zt(t,e)?[]:[pt(ft(t),ft(e)),pt(ut(t),ut(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),r=t.k==="assign"?t.r:t.k==="inc"?M("+",s,T(t.d,t.t),t.t):M(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,r)],at:s}}into(t,e){switch(e.k){case"num":return[pt(ft(t),T(e.v&65535,S)),pt(ut(t),T(e.v>>>16,S))];case"sym":case"deref":{if(Zt(e,t))return[];let{pre:s,at:r}=this.stable(e);return[...s,...this.copy(t,r)]}case"cast":{if(H(e.e.t))return this.into(t,e.e);let s=L(this.value(e.e),S);if(R(e.e)[0]>=0)return[pt(ft(t),s),pt(ut(t),T(0,S))];let r=t.t.vol?this.temp(S):ft(t);return[pt(r,s),...t.t.vol?[pt(ft(t),r)]:[],pt(ut(t),{k:"sign",e:{...r,t:N},t:S})]}case"assign":case"rmw":{let{pre:s,at:r}=this.store(e);return[...s,...this.copy(t,r)]}case"inc":{if(!e.post){let{pre:n,at:i}=this.store(e);return[...n,...this.copy(t,i)]}let{pre:s,at:r}=this.stable(e.l);return[...s,...this.copy(t,r),...this.store({...e,l:r,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:Kt(this.into(t,e.a)),b:Kt(this.into(t,e.b)),t:kt}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:ft(t),hi:ut(t),t:kt}];let s=this.temp(t.t);return[{k:"lcall",e,lo:ft(s),hi:ut(s),t:kt},...this.copy(t,s)]}operand(t,e,s){t=L(this.value(t),s);let r=!rt(t);if(qt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||A(i.s.t)>2)))r=!1}),r)return{pre:[],v:t};let n=this.temp(s);return{pre:[pt(n,t)],v:{...n}}}shift(t,e){let{op:s,l:r,r:n}=e,i=Tt(e.t),o=s===">>"&&!i?"u>>":s;if(n.k!=="num"){let f=this.operand(n,t,G);return[...f.pre,...this.into(t,r),this.lop(o,t,f.v)]}let a=n.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(r),...this.into(t,T(0,e.t))];a=31}if(a<16)return[...this.into(t,r),...a?[this.lop(o,t,T(a,G))]:[]];let{pre:l,at:c}=this.place(r,!0);if(s==="<<")return[...l,pt(ut(t),M("<<",ft(c),T(a-16),S)),pt(ft(t),T(0,S))];if(!i)return[...l,pt(ft(t),M(">>",ut(c),T(a-16),S)),pt(ut(t),T(0,S))];return[...l,pt(ft(t),M(">>",ut(c,N),T(a-16),N)),pt(ut(t),{k:"sign",e:ut(c,N),t:S})]}arith(t,e){let{op:s,t:r}=e,{l:n,r:i}=e,o=Tt(r);if(s==="*"&&(ye(n)&&ye(i)||Tr(n)&&Tr(i))){let u=ye(n)&&ye(i),h=u?S:N;return this.fetch(t,{k:"mulw",l:this.value(L(n,h)),r:this.value(L(i,h)),signed:!u,t:S})}let a=(u)=>Sr(u)||ye(u);if("+*&|^".includes(s)&&i.k!=="num"&&a(n)&&!a(i)&&!rt(n)&&!Zt(n,t))[n,i]=[i,n];if("&|^".includes(s)&&Ss(i)){let u=i.v,h=(p,m)=>{if(m===(s==="&"?65535:0))return[];return[pt(p,s==="&"&&m===0?T(0,S):M(s,p,T(m,S),S))]};return[...this.into(t,n),...h(ft(t),u&65535),...h(ut(t),u>>>16)]}if("+-".includes(s)&&Ss(i)){let u=(s==="+"?i.v:-i.v)|0;if(Math.abs(u)<=65535){let h=this.into(t,n);if(Math.abs(u)===1)return[...h,this.lop(u>0?"++":"--",t)];return u?[...h,this.lop(u>0?"+w":"-w",t,T(Math.abs(u),S))]:h}}else if("+-&|^".includes(s)&&ye(i)){let u=this.operand(L(i,S),t,S),h=[...u.pre,...this.into(t,n)];if(s==="+"||s==="-")return[...h,this.lop(s+"w",t,u.v)];return[...h,pt(ft(t),M(s,ft(t),u.v,S)),...s==="&"?[pt(ut(t),T(0,S))]:[]]}if(s==="*"&&Ss(i)){let u=i.v>>>0;if(u===0)return[...this.effects(n),...this.into(t,i)];let h=u.toString(2).slice(1),p=h.split("1").length-1;if(h.length+p<=5){let m=this.temp(t.t),k=[...this.into(t,n),...this.copy(m,t)];for(let b of h)if(k.push(this.lop("+",t,ce(t))),b==="1")k.push(this.lop("+",t,ce(m)));return k}}let l=this.place(i,!rt(n)),c="/%".includes(s)&&!o?"u"+s:s;if(Zt(n,t)||!this.mayAlias(l.at,t))return[...l.pre,...this.into(t,n),this.lop(c,t,ce(l.at))];let f=this.temp(t.t);return[...l.pre,...this.into(f,n),this.lop(c,f,ce(l.at)),...this.copy(t,f)]}compare(t,e,s){let r=Tt(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let f=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(f===0)return Ut(this.effects(e),T(t==="=="?1:0));let{pre:u,at:h}=this.place(f===4294967295?e:e.l,!0),p=[f&65535?M("&",ft(h),T(f&65535,S),S):void 0,f>>>16?M("&",ut(h),T(f>>>16,S),S):void 0],[m,k]=p.filter((b)=>b!==void 0);return Ut(u,dt(t,k?{k:"bin",op:"|",l:m,r:k,t:S}:m,T(0,S)))}let{pre:l,at:c}=this.place(e,!0);return Ut(l,{k:t==="=="?"land":"lor",l:dt(t,ft(c),T(a,S)),r:dt(t,ut(c),T(o,S)),t:N})}if(a===0&&(t==="<"||t===">=")){let l=r?N:S,{pre:c,at:f}=this.place(e,!0);return Ut(c,dt(t,ut(f,l),T(o,l)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let n=this.place(e,!rt(s)),i=this.place(s,!0);return Ut([...n.pre,...i.pre],{k:"cmp",op:t,l:L({k:"lcmp",l:ce(n.at),r:ce(i.at),signed:r,t:Ce},N),r:T(0),t:N})}call(t){let e=[],s=t.args.flatMap((n,i)=>{if(!H(n.t))return[this.value(n)];let o=t.args.some((l,c)=>c!==i&&rt(l))||!!(t.p&&rt(t.p)),a=this.place(n,!o,!0);return e.push(...a.pre),[ft(a.at),ut(a.at)]}),r=Ar(t.ft);return Ut(e,{...t,ft:r,p:t.p&&this.value(t.p),args:s,t:r.ret})}cond(t){if(!le(t))return t;if(H(t.t))return this.compare("!=",t,T(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return L(ft(t),e);if(t.k==="deref")return L({...t,p:this.value(t.p),t:t.t.vol?{...S,vol:!0}:S},e);if(t.k==="cast")return H(t.e.t)?this.low(t.e,e):L(this.value(t.e),e);if(t.k==="call"){let n=this.call(t);return L(n,e)}if(t.k==="comma")return Ut(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let n=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(n>=16){let a=Tt(t.t)?N:S;return Ut(i,L(M(">>",ut(o,a),T(n-16),a),e))}if(n===8)return Ut(i,L(Ts(o,1),e))}let{pre:s,at:r}=this.place(t,!0);return Ut(s,L(ft(r),e))}value(t){if(!le(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return Kt([...this.effects(t.e),Cr]);return H(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return H(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return oe(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:Kt(this.effects(t.a)),b:Kt(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return Ut(this.effects(t.l),t.t.k==="void"?Kt(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!H(t.ct))break;let{pre:s,at:r}=this.stable(t.l);return Ut(s,pt(r,e(L(M(t.op,L(r,t.ct),t.r,t.ct),t.l.t))))}}return ze(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),r=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(r<0)throw Error("internal error: long divmod");let n=s[r];return s[r]={...n,op:n.op+"r"},[...s,...this.into(t.m,{k:"sym",s:oi,off:0,t:t.m.t})]}effects(t){if(!le(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!H(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:Kt(this.effects(t.a)),b:Kt(this.effects(t.b)),t:kt}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return rt(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.cond(n)),r=(n)=>(this.used.clear(),le(n)?Kt(this.effects(n)):n);switch(t.k){case"expr":return le(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&r(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!le(t.e))return t;if(!H(t.e.t))return{...t,e:this.value(t.e)};let{pre:n,at:i}=this.place(t.e,!0);return{k:"block",list:[...n.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:ft(i),r:ut(i),t:S}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!H(t.e.t)){let l=this.value(t.e);return{...t,e:l,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),r=e.map((l)=>({k:"expr",e:l})),n=[...new Set(t.cases.map((l)=>l.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((l)=>({...l,v:l.v&65535}));if(n.length===1){r.push({k:"if",c:dt("!=",ut(s),T(n[0],S)),a:o});let l=ft(s);r.push({...t,e:l,cases:a,body:this.stmt(t.body)})}else{for(let l of n){let c=t.cases.filter((f)=>f.v>>>16===l).map((f)=>({k:"if",c:dt("==",ft(s),T(f.v&65535,S)),a:{k:"goto",name:f.label}}));r.push({k:"if",c:dt("==",ut(s),T(l,S)),a:{k:"block",list:[...c,o]}})}r.push({...t,e:T(0),cases:[],body:this.stmt(t.body)})}if(!t.def)r.push({k:"label",name:i});return{k:"block",list:r}}}function zr(t,e,s){let r=t.sym.t,n=Ar(r),i=n!==r||t.locals.some((p)=>H(p.t)),o=!1;if(ot(t.body,(p)=>void(i||=H(p.t)||p.k==="rmw"&&H(p.ct)),(p)=>void(o||=p.k==="asm")),!i)return;t.body=new Or(t,e,s).stmt(t.body),t.sym.t=n;let a=new Set;ot(t.body,(p)=>{if(p.k==="addr"||p.k==="sym"&&(p.off!==0&&p.off!==2||H(p.t)))a.add(p.s)});let l=new Map,c=[],f=(p,m)=>({...p,asm:e.asmName(`${p.asm}_${m}`),t:p.t.vol?{...S,vol:!0}:S}),u=[];for(let p of t.locals){let m=H(p.t)&&!a.has(p)&&!o;if(!H(p.t)){u.push(p);continue}if(m||p.param){let k=[f(p,"lo"),f(p,"hi")];if(u.push(...k),m)l.set(p,k);if(p.param)t.params=t.params.flatMap((b)=>b===p?k:[b]);if(!m)p.param=!1,k.forEach((b,w)=>c.push({k:"expr",e:pt({k:"sym",s:p,off:w*2,t:S},{k:"sym",s:b,off:0,t:S})}))}if(!m)p.escaped=!0,u.push(p)}t.locals=u;let h=(p)=>{let m=p.k==="sym"?l.get(p.s):void 0;return m?{...p,s:m[p.off/2],off:0}:p};if(t.body=Ht(t.body,h),c.length)t.body={k:"block",list:[...c,t.body]}}var Mt=(t)=>t.k==="struct",ne=(t)=>Mt(t)&&A(t)<=2,we=(t)=>{let e=A(t)===1?G:S;return t.vol?{...e,vol:!0}:e},Re=(t)=>Mt(t.t)||t.k==="call"&&Mt(t.ft.ret)||Ft(t).some(Re),Mr={k:"cast",t:kt,e:T(0)},fe=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):Mr,Ir=(t,e)=>fe([...t,e]),ai=(t,e)=>{let s=!1;return qt(t,(r)=>void((r.k==="sym"||r.k==="addr")&&r.s===e&&(s=!0))),s};function Fr(t){if(!Mt(t.ret)&&!t.params.some((r)=>Mt(r.t)))return t;let e=Mt(t.ret)&&!ne(t.ret),s=t.params.map((r)=>!Mt(r.t)?r:{...r,t:ne(r.t)?we(r.t):Ot(r.t)});if(!Mt(t.ret))return{...t,params:s};if(!e)return{...t,params:s,ret:we(t.ret),returns:void 0};return{...t,params:[{t:Ot(t.ret)},...s],ret:kt,returns:void 0}}var $r=new WeakSet,Ls=new WeakMap;function ci(t){let e=Ls.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;Ls.set(t,!1);let r=Dr(t.def);return Ls.set(t,r),r}function Dr(t,e){let s=!0,r=(i)=>i.k==="sym"&&!!i.s.local,n=(i)=>i.k==="cast"?n(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&$r.has(i.s);return ot(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!r(i.l))s=!1;break;case"copy":case"lop":if(!n(i.l))s=!1;break;case"lcall":if(!r(i.lo)||!r(i.hi))s=!1;break;case"divmod":if(!r(i.q)||!r(i.m))s=!1;break;case"call":if(!i.f||!ci(i.f)||i.out&&!n(i.args[0]))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}var Rr=new WeakMap;function Nr(t){let e=Rr.get(t);if(e)return e;let s={own:!0,calls:[]},r=(n)=>{switch(n.k){case"sym":if(!n.s.local||n.s.param)s.own=!1;return;case"call":s.calls.push(n.f);return;case"comma":return r(n.r);case"sel":return r(n.a),r(n.b);default:s.own=!1}};return ot(t.body,()=>{},(n)=>void(n.k==="return"&&n.e&&r(n.e))),Rr.set(t,s),s}function Cs(t,e,s=new Set){if(!t?.def||t.naked)return!1;if(s.has(t))return!0;s.add(t);let{own:r,calls:n}=Nr(t.def);return(r||e)&&n.every((i)=>Cs(i,e,s))}class Hr{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;ot(t.body,(r)=>void(r.k==="addr"&&this.taken.add(r.s)))}temp(t){let e=t.k==="struct"?t.tag:A(t),s=this.pool.get(e)??[];this.pool.set(e,s);let r=this.used.get(e)??0;return this.used.set(e,r+1),s[r]??=this.newTemp(t),{k:"sym",s:s[r],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(n)=>n.k==="addr"||n.k==="sym"&&!rt(n)||n.k==="cast"&&A(n.t)===2&&A(n.e.t)===2&&s(n.e)||n.k==="bin"&&n.op==="+"&&n.r.k==="num"&&s(n.l);if(s(e))return{pre:[],at:{...t,p:e}};let r=this.temp(S);return{pre:[{k:"assign",t:S,l:r,r:L(e,S)}],at:{...t,p:{...r}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:Ot(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:kt,l:s,r:e,n:A(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;if(s.k==="sym"&&s.s===this.ret)return!0;return!t.t.vol&&Cs(e.f,!1)}if(!t.t.vol&&!t.s.t.vol&&Cs(e.f,t.off===0&&A(t.t)===A(t.s.t)))return!0;return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!ai(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(ne(e.t))return[{k:"assign",t:we(e.t),l:{...t,t:we(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:r}=this.assign(e);return[...s,...this.copy(t,this.address(r))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:fe(this.store(t,e.a)),b:fe(this.store(t,e.b)),t:kt}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:r,at:n}=this.stable(s);return{pre:[...r,...this.store(n,t.r)],at:n}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:r}=this.assign(t);return{pre:s,p:this.address(r)}}case"sel":{let s=this.addressOf(t.a),r=this.addressOf(t.b);if(!s.pre.length&&!r.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:r.p,t:Ot(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=we(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let r=this.bits(t.r);return{pre:[...this.effects(t.l),...r.pre],e:r.e}}case"assign":{let{pre:r,at:n}=this.assign(t);return{pre:r,e:{...n,t:e}}}}let s=this.temp(t.t);return{pre:this.store(s,t),e:{...s,t:e}}}call(t,e){let s=[],r=t.args.map((o)=>{if(!Mt(o.t))return this.value(o);if(ne(o.t)){let l=this.bits(o);return s.push(...l.pre),l.e}let a=this.addressOf(o);return s.push(...a.pre),a.p}),n=Mt(t.ft.ret)&&!ne(t.ft.ret);if(n)r.unshift(e??this.address(this.temp(t.t)));let i=Fr(t.ft);return Ir(s,{...t,ft:i,p:t.p&&this.value(t.p),args:r,t:i.ret,...n&&{out:n}})}value(t){if(!Re(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return Ir(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return fe([...this.effects(t.e),Mr])}return ze(t,(e)=>this.value(e))}effects(t){if(!Re(t))return[t];if(!Mt(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:fe(this.effects(t.a)),b:fe(this.effects(t.b)),t:kt}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.value(r));switch(t.k){case"expr":return Re(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),fe(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!Mt(t.e.t))return{...t,e:this.value(t.e)};if(ne(t.e.t)){let{pre:n,e:i}=this.bits(t.e);return{k:"block",list:[...n.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let r={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(r,t.e).map((n)=>({k:"expr",e:n})),{k:"return"}]}}default:return t}}}function Pr(t,e,s){let r=t.sym.t,n=Fr(r);if(Mt(r.ret))Nr(t);let i=n!==r;if(ot(t.body,(f)=>void(i||=Re(f))),!i)return;let o;if(Mt(r.ret)&&!ne(r.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:Ot(r.ret),local:!0,param:!0,scope:[0,1/0]},$r.add(o),t.locals.push(o);let a=new Hr(t,o,s);t.body=a.stmt(t.body),t.sym.t=n;let l=[],c=o?[o]:[];for(let f of t.params){if(!Mt(f.t)){c.push(f);continue}if(ne(f.t)){let m=we(f.t),k={name:f.name,asm:e.asmName(`${f.asm}_w`),kind:"var",t:m,local:!0,param:!0,scope:f.scope};c.push(k),t.locals.push(k),f.param=!1,l.push({k:"expr",e:{k:"assign",t:m,l:{k:"sym",s:f,off:0,t:m},r:{k:"sym",s:k,off:0,t:m}}});continue}let u={name:f.name,asm:e.asmName(`${f.asm}_p`),kind:"var",t:Ot(f.t),local:!0,param:!0,scope:f.scope};c.push(u),t.locals.push(u),f.param=!1;let h={k:"sym",s:u,off:0,t:u.t};if(!(!f.t.vol&&!a.written.has(f)&&Dr(t,(m)=>!(m.k==="assign"||m.k==="inc"||m.k==="rmw"?m.l.k==="sym"&&m.l.s===f:!1))&&li(t.body,f))){l.push({k:"expr",e:{k:"copy",t:kt,l:{k:"addr",s:f,off:0,t:u.t},r:h,n:A(f.t)}});continue}t.locals=t.locals.filter((m)=>m!==f),t.body=Ht(t.body,(m)=>{if(m.k!=="sym"&&m.k!=="addr"||m.s!==f)return m;let k=M("+",L({...h},S),T(m.off),S);return m.k==="addr"?L(k,m.t):{k:"deref",p:k,t:m.t}})}if(t.params=c,l.length)t.body={k:"block",list:[...l,t.body]}}function li(t,e){let s=!0,r=(n,i)=>{if(n.k==="addr"&&n.s===e&&!i)s=!1;if(n.k==="copy"){r(n.l,!1),r(n.r,!0);return}if(n.k==="call"){if(n.p)r(n.p,!1);for(let o of n.args)r(o,!0);return}for(let o of Ft(n))r(o,!1)};return ot(t,()=>{},(n)=>{let i=(o)=>o&&r(o,!1);switch(n.k){case"expr":i(n.e);break;case"if":case"while":case"do":i(n.c);break;case"for":i(n.c),i(n.step);break;case"return":i(n.e);break;case"switch":i(n.e);break;case"asm":n.args.forEach(i);break}}),s}class pe extends Error{}var fi={k:"int",size:1,signed:!1},ui=(t)=>t.k==="call"?t.f:void 0;function As(t,e){if(!t)return!1;let s=!1,r=(n)=>{if((n.k==="sym"||n.k==="addr")&&n.s===e)s=!0};if("t"in t)qt(t,r);else ot(t,r);return s}function hi(t){for(;;){let e=new Map,s=new Set(t.params);if(t.va)s.add(t.va);let r=(o)=>o.off===0&&A(o.t)===A(o.s.t),n="";ot(t.body,(o)=>{if(o.k==="addr"||o.k==="sym"&&!r(o))s.add(o.s);if(o.k!=="assign"&&o.k!=="inc"&&o.k!=="rmw"||o.l.k!=="sym")return;let{s:a}=o.l;if(!(o.k==="assign"&&(o.r.k==="num"||o.r.k==="addr"&&!o.r.s.local&&o.r.s.kind==="var"))||e.has(a))s.add(a);else e.set(a,o.r)},(o)=>{if(o.k!=="asm")return;n+=o.text;for(let a of o.args)qt(a,(l)=>void((l.k==="sym"||l.k==="addr")&&s.add(l.s)))});for(let o of e.keys())if(s.has(o)||!o.local||o.param||o.at!==void 0||o.t.vol||!Lt(o.t)||A(o.t)>2||n.includes(o.asm))e.delete(o);if(!e.size)return;let i=(o)=>o.k==="num"||o.k==="addr";t.body=Ht(t.body,(o)=>{switch(o.k){case"sym":return e.has(o.s)?L(e.get(o.s),o.t):o;case"assign":return i(o.l)?o.r:o;case"deref":return o.p.k==="addr"&&!o.p.s.local?{k:"sym",s:o.p.s,off:o.p.off,t:o.t}:o;case"bin":return i(o.l)||i(o.r)?M(o.op,o.l,o.r,o.t):o;case"cmp":return i(o.l)||i(o.r)?dt(o.op,o.l,o.r):o;case"cast":return i(o.e)?L(o.e,o.t):o;case"neg":return o.e.k==="num"?T(-o.e.v,o.t):o;case"not":return o.e.k==="num"?T(~o.e.v,o.t):o;case"lnot":return o.e.k==="num"?oe(o.e):o;default:return o}}),t.locals=t.locals.filter((o)=>!e.has(o))}}var jr=(t)=>t?.k==="block"&&t.list.length===1?jr(t.list[0]):t;function pi(t){let e=jr(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var es=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Wr(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=es(t.step.l);if(!e||A(e.t)>2||es(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function di(t){if(t.k!=="for")return t;let e=pi(t.init),s=Wr(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let r=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||As(t.body,r))return t;let n=s.limit-e.v;if(A(r.t)===1&&n>256)return t;let i=r.t;if(n<=256&&A(i)===2)r.narrow=255;let o={k:"sym",s:r,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:T(n<=256?n&255:n,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function mi(t){let e=new Map,s=new Map,r=new Set;ot(t.body,()=>{},(n)=>{if(n.k!=="for")return;let i=Wr(n);if(i&&i.limit<=254&&n.c?.k==="cmp"&&n.c.op==="<")e.set(n.step,i.limit);if(n.step?.k==="inc"&&n.step.d===-1&&n.c?.k==="cmp"&&n.c.r.k==="num"){let o=es(n.step.l);if(o&&es(n.c.l)===o&&(n.c.op===">="&&n.c.r.v>=1||n.c.op==="!="&&n.c.r.v===0))e.set(n.step,0)}}),ot(t.body,(n)=>{if(n.k==="addr")r.add(n.s);if(n.k==="lcall"){for(let a of[n.lo,n.hi])if(a.k==="sym")r.add(a.s)}if(n.k!=="assign"&&n.k!=="inc"&&n.k!=="rmw")return;if(n.l.k!=="sym")return;let i=n.l.s,o;if(n.k==="assign"&&n.r.k==="num"&&n.r.v>=0&&n.r.v<=254)o=n.r.v;else if(n.k==="inc")o=e.get(n);if(o===void 0)r.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[n,i]of s)if(n.local&&!n.param&&n.narrow===void 0&&!r.has(n)&&n.t.k==="int"&&n.t.size===2&&!n.t.vol)n.narrow=i}function Ee(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:Ee(t.l,!0),r:Ee(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:Ee(t.e,!0)}}return t}function ue(t){switch(t.k){case"expr":return{...t,e:Ee(t.e,!0)};case"if":return{...t,a:ue(t.a),b:t.b&&ue(t.b)};case"while":case"do":case"switch":return{...t,body:ue(t.body)};case"for":return di({...t,init:t.init&&ue(t.init),step:t.step&&Ee(t.step,!0),body:ue(t.body)});case"block":return{...t,list:t.list.map(ue)};default:return t}}var Ur=(t)=>Oe(t,(e)=>e),Xr=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||Ft(t).some(Xr);function gi(t,e){if(!As(t,e.longFormat.s))return t;let s=(r)=>{switch(r.k){case"if":if(r.c.k==="land"&&r.c.l.k==="num")return s({...r,c:r.c.l.v?r.c.r:r.c.l});return r.c.k==="num"?s(r.c.v?r.a:r.b??{k:"block",list:[]}):{...r,a:s(r.a),b:r.b&&s(r.b)};case"while":case"do":case"for":case"switch":return{...r,body:s(r.body)};case"block":return{...r,list:r.list.map(s)};default:return r}};return s(Ht(t,(r)=>r.k==="sym"&&r.s===e.longFormat.s?T(e.longFormat.used?1:0,r.t):r))}function he(t,e,s){let r={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(r),r}function qr(t,e){if(t.k==="comma")return t={...t,l:Ee(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,r=t.l,n;if(r.k==="deref"&&(rt(r.p)||t.k==="rmw"&&rt(t.r)||Xr(r.p)&&A(r.t)===2)){let a={k:"sym",s:e(S),off:0,t:S};n={k:"assign",t:S,l:a,r:L(r.p,S)},r={...r,p:{...a}}}let i=(o)=>n?{k:"comma",l:n,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(r.k==="sym"||o&&A(r.t)===1))return i({...t,l:r});let a=L(M("+",L(Ur(r),S),T(t.d),S),r.t),l={k:"assign",t:r.t,l:r,r:a};return i(t.post?L(M("+",L(l,S),T(-t.d),S),t.t):l)}if(r.k==="deref"&&A(r.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:r});return i({k:"assign",t:r.t,l:r,r:L(M(t.op,L(Ur(r),t.ct),t.r,t.ct),r.t)})}function Br(t,e,s=!1){let r=(c)=>{while(c.k==="cast"&&c.t.k==="int"&&!c.t.bool&&R(c.e)[0]>=R(c)[0]&&R(c.e)[1]<=R(c)[1])c=c.e;return c},n=new Set;if(s)ot(t.def.body,(c)=>void(c.k==="addr"&&n.add(c.s)));let i=(c)=>c.k==="sym"&&c.off===0&&!!c.s.local&&!c.s.escaped&&!n.has(c.s)&&!c.s.t.vol&&c.s.t.k==="int"&&!c.s.t.bool,o=(c,f)=>c.k==="num"&&f.k==="num"?c.v===f.v:c.k==="sym"&&f.k==="sym"&&c.s===f.s,a=(c,f,u)=>{if(c.k!=="expr"||f.k!=="expr"&&(f.k!=="return"||!u)||!f.e)return;let h=s&&c.e.k==="rmw"&&c.e.op==="/";if(c.e.k!=="assign"&&!h)return;let p=c.e.l,m=h?{k:"bin",op:"/",l:p,r:c.e.r,t:c.e.ct}:c.e.r;while(!s&&m.k==="cast"&&m.t.k==="int"&&!m.t.bool)m=m.e;if(!i(p)||p.k!=="sym"||p.s.narrow!==void 0||m.k!=="bin"||m.op!=="/")return;if(s&&!(H(m.t)&&H(p.t)&&Tt(p.t)===Tt(m.t)))return;let{l:k,r:b}=m,w=m.t.k==="int"&&m.t.signed&&m.t.size===(s?4:2)&&(R(k)[0]<0||R(b)[0]<0);if(!w&&(R(k)[0]<0&&!(k.t.k==="int"&&!k.t.signed)))return;if(!w&&R(b)[0]<0||!i(r(k))||b.k!=="num"&&!i(r(b)))return;let d=r(k),y=r(b);if(u&&(o(p,d)||o(p,y)))return;let g=!s&&!w&&R(b)[1]<=255,F,D=Oe(f.e,(B)=>{if(B.k!=="bin"||B.op!=="%"||!o(r(B.l),d)||!o(r(B.r),y))return B;if(s!==H(B.t))return B;if(w?!(B.t.k==="int"&&B.t.signed&&B.t.size===(s?4:2)):R(B.l)[0]<0||R(B.r)[0]<0)return B;return F??=he(t,e,s?w?te:Gt:w?N:g?fi:S),L({k:"sym",s:F,off:0,t:F.t},B.t)});if(!F)return;let K=(B)=>{let St=!1;return qt(D,(mt)=>{if((mt.k==="assign"||mt.k==="inc"||mt.k==="rmw")&&mt.l.k==="sym"&&mt.l.s===B)St=!0;if(mt.k==="lcall"&&[mt.lo,mt.hi].some((O)=>O.k==="sym"&&O.s===B))St=!0}),St};if(As(D,p.s)||d.k==="sym"&&K(d.s)||y.k==="sym"&&K(y.s)){t.def.locals=t.def.locals.filter((B)=>B!==F);return}let Et={k:"sym",s:F,off:0,t:F.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:k,r:b,q:p,m:Et,signed:w,t:S}},{...f,e:D}]}},l=(c)=>{switch(c.k){case"if":return{...c,a:l(c.a),b:c.b&&l(c.b)};case"while":case"do":case"for":case"switch":return{...c,body:l(c.body)};case"block":{let f=[];for(let u of c.list){let h=f.at(-1),p=h&&(a(u,h,!1)??a(h,u,!0));if(p)f[f.length-1]=p;else f.push(l(u))}return{...c,list:f}}default:return c}};t.def.body=l(t.def.body)}function Yr(t,e="main"){let s=t.names.get(e);if(s?.kind!=="func"||!s.def)throw new pe(`${e}() is not defined`);let r=new Map;for(let b of t.globals)r.set(b.asm.toLowerCase(),b);let n=new Map,i=new Set,o=new Set,a=[s],l=(b)=>{if(b.kind==="func"){o.add(b),a.push(b);return}if(i.has(b))return;i.add(b);for(let w of b.init??[])if(w.sym)l(w.sym)};while(a.length){let b=a.pop();if(n.has(b)||b.at!==void 0)continue;if(!b.def)throw new pe(`${b.name}() is declared but not defined`);let w=b.def,d={sym:b,def:w,calls:new Set,indirect:!1,scc:0,recursive:!1};n.set(b,d),hi(w),w.body=ue(gi(w.body,t)),Pr(w,t,(y)=>he(d,t,y)),Br(d,t,!0),zr(w,t,(y)=>he(d,t,y)),mi(w),w.body=Ht(w.body,(y)=>qr(y,(g)=>he(d,t,g))),ot(w.body,(y)=>{let g=ui(y);if(g)d.calls.add(g),a.push(g);else if(y.k==="call")d.indirect=!0;if(y.k==="addr"||y.k==="sym"){if(!y.s.local)l(y.s);if(y.k==="addr")y.s.escaped=!0}},(y)=>{if(y.k!=="asm")return;for(let g of y.text.match(/\b_\w+/g)??[]){let F=r.get(g.toLowerCase());if(!F)continue;if(F.kind==="func")d.calls.add(F),a.push(F);else l(F)}for(let g of y.args)if(g.k==="addr"&&g.s.kind==="func")o.delete(g.s),d.calls.add(g.s),a.push(g.s)})}for(let b of n.values()){Br(b,t);for(let w of[...b.calls])if(!n.has(w))b.calls.delete(w);if(b.indirect){for(let w of o)if(n.has(w))b.calls.add(w)}}for(let b of o)b.addressTaken=!0;let c=[],f=new Map,u=new Map,h=[],p=0,m=0,k=(b)=>{f.set(b,p),u.set(b,p++),h.push(b);for(let d of b.calls){let y=n.get(d);if(!f.has(y))k(y),u.set(b,Math.min(u.get(b),u.get(y)));else if(h.includes(y))u.set(b,Math.min(u.get(b),f.get(y)))}if(u.get(b)!==f.get(b))return;m++;let w=h.splice(h.indexOf(b));for(let d of w)d.scc=m,d.recursive=w.length>1||d.calls.has(d.sym),c.push(d)};for(let b of n.values())if(!f.has(b))k(b);for(let b of c){if(!b.recursive)continue;ki(b,t),_i(b,t)}return{funcs:c,byName:n,unit:t}}function ki(t,e){let s=(r)=>(r.k==="assign"||r.k==="inc"||r.k==="rmw")&&r.l.k==="sym"&&!!r.l.s.local||r.k==="lcall"||Ft(r).some(s);t.def.body=Ht(t.def.body,(r)=>{if(r.k!=="call"||!r.args.some(s))return r;let n=[],i=r.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let l={k:"sym",s:he(t,e,o.t),off:0,t:o.t};return n.push({k:"assign",t:o.t,l,r:o}),{...l}});return n.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...r,args:i})})}function _i(t,e){let{def:s}=t,r=s.locals.filter((c)=>c.escaped||c.t.k==="arr"||c.t.k==="struct");if(!r.length)return;let n={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:S,local:!0,scope:[0,1/0]};s.locals.push(n);let i=0,o=[],a=new Map;for(let c of r)a.set(c,i),i+=A(c.t);let l={k:"sym",s:n,off:0,t:S};s.body=Ht(s.body,(c)=>{if(c.k!=="sym"&&c.k!=="addr"||!a.has(c.s))return c;let f=M("+",{...l},T(a.get(c.s)+c.off),c.k==="addr"?c.t:S);return c.k==="addr"?f:{k:"deref",p:f,t:c.t}}),s.body=Ht(s.body,(c)=>{if(c.k!=="lcall"||c.lo.k!=="deref")return qr(c,(p)=>he(t,e,p));let[f,u]=[0,1].map(()=>({k:"sym",s:he(t,e,S),off:0,t:S})),h=(p,m)=>({k:"assign",t:p.t,l:p,r:{...m}});return{k:"comma",l:{...c,lo:f,hi:u},r:{k:"comma",l:h(c.lo,f),r:h(c.hi,u),t:c.t},t:c.t}});for(let c of r){if(c.onStack={fp:n,off:a.get(c)},c.narrow=void 0,!c.param)continue;c.escaped=!1,o.push({k:"expr",e:{k:"assign",t:c.t,l:{k:"deref",p:M("+",{...l},T(a.get(c)),S),t:c.t},r:{k:"sym",s:c,off:0,t:c.t}}})}s.locals=s.locals.filter((c)=>!a.has(c)||c.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:n,size:i}}var xi=(t)=>t.a==="m"||t.b==="m";function Os(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,l)=>a.op==="label"&&s.set(a.to,l));let r=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},n=[],i=!1;for(let a=0;a<t.length;a++){let l=t[a];if(l.op==="label")i=!1;else if(i&&l.asm===void 0){e=!0;continue}if(l.asm!==void 0){i=!1,n.push(l);continue}if((l.op==="jmp"||Nt(l))&&s.has(l.to)){let c=r(s.get(l.to)),f=t[c];if(c===r(a+1)||f===l){if(f!==l){e=!0;continue}}else if(f&&f.asm===void 0){if(f.op==="jmp"&&f.to!==l.to)l={...l,to:f.to,uses:f.uses,defs:f.defs},e=!0;else if(f.op==="ret")l=l.op==="jmp"?{...f}:{op:"r"+l.op.slice(1),uses:f.uses},e=!0}let u=t[a+1];if(Nt(l)&&u?.op==="jmp"&&u.asm===void 0&&!u.defs&&s.has(l.to)&&r(a+2)===r(s.get(l.to)))l={...l,op:"j"+bs[l.op.slice(1)],to:u.to},a++,e=!0;else if(Nt(l)&&u?.op==="ret"&&u.asm===void 0&&s.has(l.to)&&r(a+2)===r(s.get(l.to)))l={op:"r"+bs[l.op.slice(1)],uses:u.uses},a++,e=!0}if(n.push(l),Ie(l))i=!0}let o=new Set;for(let a of n){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((l)=>o.add(l))}t=n.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class $e{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let n of e.slots.keys())this.bit.set(n,1n<<BigInt(s++));let r=!0;while(r){r=!1;let n={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(n=this.out(o,n),this.after[i]=n,n=this.before(o,n),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==n.regs||a.slots!==n.slots)this.labels.set(o.to,n),r=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let r of t.targets??[]){let n=this.target(r);s={regs:s.regs|n.regs,slots:s.slots|n.slots}}return s}if(Nt(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let r of t.list)if(r==="bc")s|=$t;else e|=this.bit.get(r)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:r}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~At(t).defs|(t.ret??0),slots:r&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:r|a.slots&o.slots}}s=ys(t,s);let n=t.mem,i=n?.sym!==void 0?this.bit.get(n.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))r|=i;else if(n.n===0&&n.size>=this.ctx.slots.get(n.sym))r&=~i}for(let o of t.argSlots??[])r|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=Yt;return{regs:s,slots:r}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var zs=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function Kr(t,e){let s=new $e(t,e),r=[],n={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,n);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let l=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",c=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,f=At(o);if(l?c&&(f.defs&a.regs)===0&&o.op!=="call":zs.has(o.op)&&(f.defs&a.regs)===0){n=a;continue}if(o.op==="mov"&&o.a===o.b){n=a;continue}}r.push(o),n=s.before(o,a)}return r.reverse()}var bi=0,V=()=>"v"+ ++bi,Vt=["a","b","c","d","e","h","l"],wt={b:["b","c"],d:["d","e"],h:["h","l"]},Se=()=>({r:Object.fromEntries(Vt.map((t)=>[t,V()])),mem:new Map,stack:[],cy0:!1}),ss=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function rs(t,e){let s=new Map,r=(a,l)=>{if(a===l)return a;let c=`${a} ${l}`,f=s.get(c);if(f===void 0)s.set(c,f=V());return f},n={};for(let a of Vt)n[a]=r(t.r[a],e.r[a]);let i=new Map;for(let[a,l]of t.mem){let c=e.mem.get(a);if(c!==void 0)i.set(a,r(l,c))}let o=[];if(t.stack.length===e.stack.length)t.stack.forEach((a,l)=>o.push([r(a[0],e.stack[l][0]),r(a[1],e.stack[l][1])]));return{r:n,mem:i,stack:o,z:t.z!==void 0&&e.z!==void 0?r(t.z,e.z):void 0,cy0:t.cy0&&e.cy0}}var Is=(t)=>t[0]==="#"||t[0]==="<"||t[0]===">";function Gr(t){let e=new Map,s=(n)=>{if(Is(n))return n;let i=e.get(n);if(i===void 0)e.set(n,i=V());return i},r={};for(let n of Vt)r[n]=s(t.r[n]);return{r,mem:new Map([...t.mem].map(([n,i])=>[n,s(i)])),stack:t.stack.map(([n,i])=>[s(n),s(i)]),z:t.z===void 0?void 0:s(t.z),cy0:t.cy0}}function vi(t){let e=new Map,s=[...Object.values(t.r),...t.mem.values(),...t.stack.flat(),...t.z===void 0?[]:[t.z]];for(let r of s)e.set(r,(e.get(r)??0)+1);for(let[r,n]of t.mem)if(!Is(n)&&e.get(n)===1)t.mem.delete(r)}function yi(t,e){let s=new Map,r=(n,i)=>{if(i===void 0)return!1;if(Is(n))return n===i;let o=s.get(n);if(o===void 0)s.set(n,i);return o===void 0||o===i};return Vt.every((n)=>r(t.r[n],e.r[n]))&&[...t.mem].every(([n,i])=>r(i,e.mem.get(n)))&&t.stack.length===e.stack.length&&t.stack.every((n,i)=>r(n[0],e.stack[i][0])&&r(n[1],e.stack[i][1]))&&(t.z===void 0||r(t.z,e.z))&&(!t.cy0||e.cy0)}var Fe=(t)=>"#"+(t&255);function Zr(t){return t.sym===void 0?[Fe(t.n>>8),Fe(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function wi(t){if(t.sym===void 0)return Fe(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function Me(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,r]=e.slice(1).split("|");return{sym:s,n:+r}}}var Te=(t,e=0)=>`${t.sym??""}|${t.n+e}`,Ei=12;function Si(t,e){let s=new $e(t,e),r=new Map;for(let n=0;n<Ei;n++){let i=Vr(t,e,s,r);if(i)return i}return Vr(t,e,s,void 0)}function Vr(t,e,s,r){let n=!1,i=new Map,o=new Map,a=new Map;t.forEach((w,d)=>w.op==="label"&&a.set(w.to,d));let l=new Set,c=new Set;t.forEach((w,d)=>{if(w.op==="label")return;if(w.to!==void 0&&a.has(w.to)&&a.get(w.to)<=d)l.add(w.to);if(w.asm!==void 0&&w.to!==void 0)c.add(w.to);w.targets?.forEach((y)=>c.add(y))});let f=new Map,u=new Map,h=Se(),p=[],m=(w)=>e.slots.has(w.slice(0,w.indexOf("|"))),k=new Map;function b(w,d,y,g,F=!0){let D=[`${w}.${d}`,`${y}.${g}`].sort().join("+"),K=k.get(D);if(!K&&F)k.set(D,K=[V(),V()]);return K??[void 0,void 0]}for(let w=0;w<t.length;w++){let d=t[w];if(d.op==="label"){let v=f.get(d.to);if(d.asm!==void 0||c.has(d.to))h=Se();else if(v)h=h?rs(h,v):v;if(l.has(d.to)&&!c.has(d.to)){let C=r?.get(d.to);if(!r)h=Se();else if(C)h=h?rs(h,C):Gr(C);if(h)vi(h),o.set(d.to,ss(h))}p.push(d);continue}if(!h)if(d.asm!==void 0)h=Se();else{p.push(d);continue}let y=h,g=y.r,F=s.after[w].regs,D=(v)=>(F&v)===0,K=(v,C=!1)=>{y.z=v,y.cy0=C},Et=()=>{for(let v of[...y.mem.keys()])if(!m(v))y.mem.delete(v)},B=(v,C)=>{if(!v)return Et();if(v.sym===void 0)Et();C.forEach((z,U)=>v.vol?y.mem.delete(Te(v,U)):y.mem.set(Te(v,U),z))},St=(v,C=0)=>{if(!v||v.vol)return V();let z=Te(v,C),U=y.mem.get(z);if(U===void 0)y.mem.set(z,U=V());return U},mt=()=>d.mem??(()=>{let v=Me(g.h,g.l);return v&&v.sym!==void 0?{sym:v.sym,n:v.n,size:1,vol:d.vol}:void 0})(),O=(v,C)=>Vt.find((z)=>z!==C&&g[z]===v);if(d.asm!==void 0||d.op==="raw"){let v=At(d);for(let C of Vt)if(v.defs&It[C])g[C]=V();if(K(void 0),Et(),y.stack=[],d.to!==void 0&&a.has(d.to))f.set(d.to,Se());if(p.push(d),Ie(d))h=Se();continue}switch(d.op){case"mov":{if(d.a==="m"){B(mt(),[g[d.b]]);break}let v=d.b==="m"?St(mt()):g[d.b];if(g[d.a]===v&&!d.vol)continue;if(d.b==="m"&&!d.vol){let C=O(v);if(C){g[d.a]=v,p.push(_(d.a,C));continue}}g[d.a]=v;break}case"mvi":{let v=wi(d.imm);if(d.a==="m"){B(mt(),[v]);let z=O(v);if(z&&!d.vol){p.push({..._("m",z),mem:d.mem});continue}break}if(g[d.a]===v)continue;let C=O(v);if(g[d.a]=v,C){p.push(_(d.a,C));continue}break}case"lxi":{if(d.a==="sp")break;let[v,C]=Zr(d.imm),[z,U]=wt[d.a],et=Me(g[z],g[U]),ct=[g[z],g[U]];if(g[z]=v,g[U]=C,ct[0]===v&&ct[1]===C)continue;if(et&&et.sym===d.imm.sym){let E=d.imm.n-et.n<<16>>16;if(E!==0&&Math.abs(E)<=2){for(let I=0;I<Math.abs(E);I++)p.push(x(E>0?"inx":"dcx",d.a));continue}}if(ct[0]===v||C[0]==="#"&&v[0]==="#"&&ct[1]===C){let[E,I,bt]=ct[0]===v?[U,C,"lo"]:[z,v,"hi"];g[E]="";let lt=O(I);g[E]=I,p.push(lt?_(E,lt):d.imm.sym===void 0?X(E,+I.slice(1)):X(E,{...d.imm,part:bt}));continue}break}case"lda":{let v=St(d.mem);if(g.a===v)continue;let C=O(v);if(g.a=v,C){p.push(_("a",C));continue}let z=Me(g.h,g.l);if(z&&z.sym===d.mem.sym&&z.n===d.mem.n){p.push({..._("a","m"),mem:d.mem,vol:d.mem.vol});continue}break}case"sta":{if(!d.mem.vol&&y.mem.get(Te(d.mem))===g.a)continue;B(d.mem,[g.a]);break}case"lhld":{let v=St(d.mem),C=St(d.mem,1),z=t[w+1];if(z?.op==="dad"&&(z.a==="b"||z.a==="d")&&z.asm===void 0&&(s.after[w+1].regs&ee)===0){let[et,ct]=b(C,v,g[wt[z.a][0]],g[wt[z.a][1]],!1);if(et!==void 0){let E=["h","d","b"].find((I)=>g[wt[I][0]]===et&&g[wt[I][1]]===ct);if(E==="h"||E==="d"&&D(W)&&(s.after[w+1].regs&W)===0||E==="b"){if(E==="d")[g.d,g.e]=[g.h,g.l],p.push(x("xchg"));else if(E==="b")p.push(_("h","b"),_("l","c"));g.h=et,g.l=ct,w++;continue}}}if(g.l===v&&g.h===C)continue;if(g.d===C&&g.e===v){if(D(W)||g.h===g.d&&g.l===g.e)[g.d,g.e,g.h,g.l]=[g.h,g.l,C,v],p.push(x("xchg"));else g.h=C,g.l=v,p.push(_("h","d"),_("l","e"));continue}if(g.b===C&&g.c===v){g.h=C,g.l=v,p.push(_("h","b"),_("l","c"));continue}let U=Me(C,v);if(g.h=C,g.l=v,U){p.push(Z("h",U));continue}break}case"shld":{if(!d.mem.vol&&y.mem.get(Te(d.mem))===g.l&&y.mem.get(Te(d.mem,1))===g.h)continue;B(d.mem,[g.l,g.h]);break}case"ldax":g.a=V();break;case"stax":Et();break;case"xchg":if([g.d,g.e,g.h,g.l]=[g.h,g.l,g.d,g.e],g.d===g.h&&g.e===g.l)continue;break;case"xra":case"sub":if(d.a==="a"){if(g.a==="#0"&&D(Q))continue;g.a="#0",K("#0",!0)}else{if(d.a==="m")St(mt());g.a=V(),K(g.a,d.op==="xra")}break;case"ora":case"ana":if(d.a==="a"){if(y.z===g.a&&(D(ee)||y.cy0))continue;K(g.a,!0)}else g.a=V(),K(g.a,!0);break;case"ani":case"ori":case"xri":g.a=V(),K(g.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":g.a=V(),K(g.a);break;case"cmp":case"cpi":K(void 0);break;case"inr":case"dcr":{let v=y.cy0,C=V();if(d.a==="m")B(mt(),[C]);else{let z=d.op==="inr"?1:-1;g[d.a]=g[d.a][0]==="#"?Fe(+g[d.a].slice(1)+z):C}K(d.a==="m"?C:g[d.a],v);break}case"inx":case"dcx":{if(d.a==="sp"){y.stack=[];break}let[v,C]=wt[d.a],z=Me(g[v],g[C]);if(z)[g[v],g[C]]=Zr({...z,n:z.n+(d.op==="inx"?1:-1)});else g[v]=V(),g[C]=V();break}case"dad":{[g.h,g.l]=d.a==="sp"?[V(),V()]:b(g.h,g.l,g[wt[d.a][0]],g[wt[d.a][1]]),y.cy0=!1;break}case"rlc":case"rrc":case"ral":case"rar":g.a=V(),y.cy0=!1;break;case"cma":g.a=g.a[0]==="#"?Fe(~+g.a.slice(1)):V();break;case"push":y.stack.push(d.a==="psw"?[g.a,V()]:[g[wt[d.a][0]],g[wt[d.a][1]]]);break;case"pop":{let v=y.stack.pop()??[V(),V()];if(d.a==="psw")g.a=v[0],K(void 0);else g[wt[d.a][0]]=v[0],g[wt[d.a][1]]=v[1];break}case"save":if(u.set(d.id,ss(y)),d.list.some((v)=>v!=="bc"))g.h=V(),g.l=V();break;case"restore":{let v=u.get(d.id),C=At(d).defs;for(let z of Vt)if(C&It[z])g[z]=V();for(let z of d.list)if(z==="bc")g.b=v?.r.b??V(),g.c=v?.r.c??V();else for(let U of[0,1]){let et=v?.mem.get(`${z}|${U}`);if(et)y.mem.set(`${z}|${U}`,et);else y.mem.delete(`${z}|${U}`)}y.stack=v?.stack.slice()??[];break}case"call":{let v=At(d).defs;for(let C of Vt)if(v&It[C])g[C]=V();if(K(void 0),d.stackArgs)y.stack=[];if(!d.pure)Et();if(d.reenters)y.mem.clear();break}default:{if(Nt(d)||Ve(d))break;let v=At(d).defs;for(let C of Vt)if(v&It[C])g[C]=V();if(v&Q)K(void 0);if(d.op==="sphl"||d.op==="xthl")y.stack=[]}}if(p.push(d),d.to!==void 0&&(d.op==="jmp"||Nt(d))&&a.has(d.to)&&!c.has(d.to)){if(a.get(d.to)>w){let v=f.get(d.to);f.set(d.to,v?rs(v,y):ss(y))}else if(r){let v=o.get(d.to);if(!v||!yi(v,y)){let C=i.get(d.to)??v;i.set(d.to,C?rs(C,y):ss(y)),n=!0}}}if(Ie(d))h=null}if(!n)return p;for(let[w,d]of i)r.set(w,Gr(d))}var ns=["b","c","d","e","h","l"],Ti=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),Li={b:"bc",d:"de",h:"hl"},Ci=new Set(["sta","shld","stax"]);function Ai(t,e,s,r){let n=new Set(Object.keys(r)),i=[],o=(l)=>[...l].reduce((c,f)=>c|It[f],0),a=()=>[...n].reduce((l,c)=>l|It[r[c]],0);for(let l=s;l<t.length&&l<s+12;l++){let c=t[l];if(c.asm!==void 0||!(zs.has(c.op)||Ci.has(c.op))||c.op==="nop")return;let f=At(c),u=c;if(f.uses&o(n)){if(Ti.has(c.op)&&c.a&&n.has(c.a))u={...c,a:r[c.a]};else if(c.op==="mov"&&c.b&&n.has(c.b)&&!n.has(c.a))u={...c,b:r[c.b]};else if((c.op==="dad"||c.op==="ldax"||c.op==="stax")&&c.a&&Li[c.a]){let[h,p]=wt[c.a],m=n.has(h)&&n.has(p)?Object.entries(wt).find(([,k])=>k[0]===r[h]&&k[1]===r[p]):void 0;if(!m||c.op!=="dad"&&m[0]==="h"||c.op==="dad"&&c.a==="h")return;u={...c,a:m[0]}}else return;if(At(u).uses&o(n))return}if(f.defs&a())return;i.push(u);for(let h of[...n])if(f.defs&It[h]||(e.after[l].regs&It[h])===0)n.delete(h);if(!n.size)return{code:i,end:l}}return}function Oi(t,e){let s=new $e(t,e),r=[],n=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!n(o)){r.push(o);continue}let a=t[i+1],l=t[i+2],c=(f,u)=>(s.after[i+f].regs&u)===0;if(n(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&c(1,W))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&c(1,P)){r.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&c(1,P)){r.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let f=Object.entries(wt).find(([,u])=>u[0]===o.a&&u[1]===a.a||u[1]===o.a&&u[0]===a.a);if(f){let[u,h]=f[1][0]===o.a?[o,a]:[a,o];r.push(Z(f[0],(u.imm.n&255)<<8|h.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&n(l)&&l.op==="mov"&&l.a===o.b&&l.b==="a"){if(r.push(x(a.op,o.b)),!c(2,j))r.push(_("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&n(l)&&l.op==="mov"&&l.a==="a"&&l.b==="m"&&o.a==="h"&&a.a==="l"&&c(2,P)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){r.push({op:"ldax",a:f,vol:l.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&n(l)&&l.op==="mov"&&l.a==="m"&&l.b==="a"&&o.a==="h"&&a.a==="l"&&c(2,P)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){r.push({op:"stax",a:f,vol:l.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&xi(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(n(l)&&l.op==="xchg"){r.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(c(1,W|P)){r.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&c(1,j)&&!o.mem?.vol){r.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&c(1,j)){r.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&c(1,It[o.a])){r.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="mov"&&ns.includes(o.a)&&ns.includes(o.b)&&o.a!==o.b){let f=a.op==="mov"&&ns.includes(a.a)&&ns.includes(a.b)&&a.a!==a.b&&a.a!==o.b&&a.b!==o.a,u=f?{[o.a]:o.b,[a.a]:a.b}:{[o.a]:o.b},h=f?i+2:i+1,p=Ai(t,s,h,u);if(p){r.push(...p.code),i=p.end;continue}}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[f,u]=wt[o.a],[h,p]=wt[a.a];r.push(_(h,f),_(p,u))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let f=i+1,u=0,h=0;while(f<t.length&&n(t[f])&&t[f].op!=="push"&&t[f].op!=="pop"&&zs.has(t[f].op)&&f-i<12)u|=At(t[f]).defs,h|=At(t[f]).uses,f++;let p=t[f];if(n(p)&&p.op==="pop"&&p.a!=="psw"){let m=jt[p.a];if(p.a===o.a&&(u&m)===0){t[f]=x("nop");continue}if(p.a!==o.a&&((u|h)&m)===0){let[k,b]=wt[o.a],[w,d]=wt[p.a];if((o.a==="h"&&p.a==="d"||o.a==="d"&&p.a==="h")&&(s.after[i].regs&jt[o.a])===0)r.push(x("xchg"));else r.push(_(w,k),_(d,b));t[f]=x("nop");continue}}}if(o.op==="nop")continue;if(o.op==="cpi"&&o.imm.n===0){r.push(x("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&o.imm.n===0&&!o.imm.sym&&c(0,Q)){r.push(x("xra","a"));continue}if(o.op==="adi"&&o.imm.n===1||o.op==="sui"&&o.imm.n===1){if(c(0,ee)){r.push(x(o.op==="adi"?"inr":"dcr","a"));continue}}if(o.op==="adi"&&o.imm.n===255||o.op==="sui"&&o.imm.n===255){if(c(0,ee)){r.push(x(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&o.imm.n===255||(o.op==="ori"||o.op==="xri")&&o.imm.n===0)&&c(0,Q))continue;r.push(o)}return r}var zi=(t)=>t.reduce((e,s)=>e+xe(s),0),Ii=(t)=>t.length*1e5+zi(t);function Rs(t,e){t=t.map((r)=>({...r}));let s=-1;for(let r=0;r<12;r++){t=Os(t),t=Si(t,e),t=Kr(t,e),t=Oi(t,e);let n=Ii(t);if(n===s)break;s=n}return Os(Kr(t,e))}function Ms(t,e,s){let r=new $e(t,e),n=new Map;for(let o of t){if(o.op!=="restore")continue;let a=r.restores.get(o.id);n.set(o.id,o.list.filter((l)=>l==="bc"?(a.regs&$t)!==0:(a.slots&(r.bit.get(l)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of n.get(o.id)??[])if(a==="bc")i.push(x("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},x("push","h"));else if(o.op==="restore"){let a=[...n.get(o.id)].reverse(),c=a.some((h)=>h!=="bc")&&((o.ret??0)&P)!==0,f=c&&((o.ret??0)&W)!==0,u=(h,p)=>({op:h,mem:{sym:"__lret",n:p,size:2}});if(f)i.push(u("shld",0),x("xchg"),u("shld",2));else if(c)i.push(x("xchg"));for(let h of a)if(h==="bc")i.push(x("pop","b"));else i.push(x("pop","h"),{op:"shld",mem:{sym:h,n:0,size:2}});if(f)i.push(u("lhld",2),x("xchg"),u("lhld",0));else if(c)i.push(x("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return Os(i)}var Jr=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),Qr=new Set(["const","volatile","restrict","register","auto","inline","__inline"]),Ri=new Set(["typedef","static","extern"]),tn=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),Mi={A:G,B:G,C:G,D:G,E:G,H:G,L:G,BC:S,DE:S,HL:S,SP:S,CY:Ke,ZF:Ke},Fi={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},$i=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class Fs{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,enums:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:G},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Ct(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,enums:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Jr.has(e.s)||Qr.has(e.s)||Ri.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:N},s=[],r,n=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")n=!0;else if(a.s==="const")i=!0;else if(Qr.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,r=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,r=this.enumType();continue}else if(Jr.has(a.s))s.push(a.s);else{let l=this.find(a.s);if(l?.kind!=="typedef"||r||s.length)break;r=l.t}this.p++}if(s.length){if(r)this.fail("conflicting types",o);let a=(l)=>s.includes(l);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((l)=>l==="long").length>1)this.fail("long long is not supported",o);if(a("void"))r=kt;else if(a("_Bool"))r=Ke;else if(a("char"))r=a("signed")?Ce:G;else if(a("long"))r=a("unsigned")?Gt:te;else r=a("unsigned")?S:N}if(!r){if(!t&&!e.static&&!e.extern&&!e.typedef&&!n&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);r=N}return e.t=n||i?{...r,vol:n||r.vol,konst:i||r.konst}:r,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),r=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!r){if(r={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,r)}if(this.is("{")){if(r.fields)this.fail(`${e} is already defined`);this.p++;let n=[],i=0,o=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let a=this.specifiers();do{let l=(c,f)=>{let u=f.k==="arr"&&f.n<0&&!t&&n.length>0&&this.is(";")&&this.toks[this.p+1].s==="}";if(f.k==="func"||f.k==="void"||f.k==="arr"&&f.n<0&&!u||f.k==="struct"&&!f.tag.fields)this.fail(`field ${c} has an incomplete type`);if(n.some((h)=>h.name===c))this.fail(`duplicate field ${c}`);n.push({name:c,t:f,off:t?0:i}),i+=A(f),o=t?Math.max(o,A(f)):i};if(this.is(";")&&a.t.k==="struct"&&a.t.tag.fields){let c=t?0:i;for(let f of a.t.tag.fields)n.push({...f,off:c+f.off});i+=A(a.t),o=t?Math.max(o,A(a.t)):i}else{let c=this.declarator(a.t);if(this.is(":"))this.fail("bit-fields are not supported");l(c.name,c.t)}}while(this.accept(","));this.expect(";")}r.fields=n,r.size=o}return{k:"struct",tag:r}}enumType(){let t=this.tok.k==="id"?this.ident():"";if(!this.is("{"))return this.scopes.findLast((i)=>i.enums.has(t))?.enums.get(t)??N;let e=0,s=0;this.p++;let r=0;while(!this.accept("}")){let i=this.tok,o=this.ident();if(this.accept("="))r=this.constant();if(this.declare({name:o,asm:"",kind:"enum",t:N,v:ke(r,N)},i),e=Math.min(e,ke(r,N)),s=Math.max(s,ke(r,N)),r++,!this.is("}"))this.expect(",")}let n=e>=0&&s<=255?G:e>=-128&&s<=127?Ce:N;if(t)this.scopes.at(-1).enums.set(t,n);return n}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in it))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&tn.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=it.psw&-2;while(!this.is(")"))if(t.clobbers|=it[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,r="",n=()=>{if(this.accept("*")){let f=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))f=this.toks[this.p++].s==="volatile"||f;let u=n();return(h)=>u(f?{k:"ptr",to:h,vol:f}:Ot(h))}let a=(f)=>f;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=n(),this.expect(")");else if(this.tok.k==="id"&&!tn.has(this.tok.s))r=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let l=()=>{if(this.accept("[")){let f=this.is("]")?-1:this.constant();if(f===0)this.fail("an array cannot be empty");this.expect("]");let u=l();return(h)=>{let p=u(h);if(p.k==="func"||p.k==="void")this.fail(`array of ${q(p)}`,s);return{k:"arr",of:p,n:f,vol:p.vol,konst:p.konst}}}if(this.accept("(")){let f=this.params(),u=l();return(h)=>{let p=u(h);if(p.k==="arr"||p.k==="func")this.fail(`a function cannot return ${q(p)}`,s);return{k:"func",ret:p,...f}}}return(f)=>f},c=l();return(f)=>a(c(f))},i=n()(t),o=this.attributes();if(i.k==="func"&&H(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:r,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:N});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let r=this.declarator(s.t),n=t.find((i)=>i.name===r.name)??this.fail(`${r.name} is not a parameter`,r.at);n.t=this.decay(r.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),r=this.declarator(s.t,!0),n=this.decay(r.t);if(n.k==="struct"&&r.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",r.at);if(n.k==="void")this.fail("a parameter cannot be void",r.at);if(H(n)&&r.attrs.reg)this.fail("a long does not fit in one register pair",r.at);t.push({name:r.name||void 0,t:n,reg:r.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return Ot(t.of);if(t.k==="func")return Ot(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let r=this.declareFunction(s);if(this.is("{"))return this.functionBody(r,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],r=s.names.get(t.name);if(r){if(r.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=r.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>A(o.t)!==A(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);return r.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},r.naked||=t.attrs.naked,r.format||=t.attrs.format,r.at=r.t.at,r}let n={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,n),this.globals.push(n),n}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let r={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=r,t.defined=!0,this.fn=r,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,r.params.push(o)}this.expect("{"),r.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let n=++this.clock;for(let i of r.params)i.scope=[0,n];this.fn=void 0}local(t,e,s){let r={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(r),this.declare(r,s)}globalVar(t,e,s=!1){let r=this.scopes.at(-1),n=r.names.get(e.name);if(n){if(n.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(A(n.t)!==A(e.t)&&n.t.k==="arr"&&n.t.n<0)n.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;n={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},r.names.set(e.name,n),this.globals.push(n)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(n.align&&(n.align&n.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(n.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(n.init)this.fail(`${e.name} is already initialized`,e.at);let i=[],o=this.initializer(n.t,(a,l,c,f)=>i.push(...this.dataItem(a,l,c,f)));if(n.t.k==="arr"&&n.t.n<0)n.t={...n.t,n:o};n.init=i,n.defined=!0}else if(!t.extern)n.defined=!0;if(n.defined&&n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return n}dataItem(t,e,s,r){let n=L(s,e),i=A(e);if(n.k==="num"&&H(e))return[{off:t,size:2,n:n.v&65535},{off:t+2,size:2,n:n.v>>>16&65535}];if(n.k==="num")return[{off:t,size:i,n:n.v}];let o=n;while(o.k==="cast")o=o.e;if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",r);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",r)}initializer(t,e){let s,r=(a,l)=>{let c=s?.at??this.tok;if(a.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){s??={e:this.assignment(),at:c};let h=s.e;if(h.t.k==="struct"&&h.t.tag===a.tag)return s=void 0,e(l,a,h,c),1}if(a.k==="arr"&&!s){let h=this.is("{")&&this.toks[this.p+1].k==="str"&&a.of.k==="int"&&a.of.size===1;if(h)this.p++;if(this.tok.k==="str"&&a.of.k==="int"&&a.of.size===1){let p=this.stringBytes();if(h)this.accept(","),this.expect("}");let m=a.n<0?p.length+1:a.n;if(p.length>m)this.fail("the string is longer than the array",c);for(let k=0;k<Math.min(m,p.length+1);k++)e(l+k,a.of,T(p[k]??0,G),c);return m}}if(a.k==="arr"||a.k==="struct"){let h=!s&&this.accept("{");if(!h&&l===0&&this.depthOfInit===0)this.fail("expected { in the initializer");this.depthOfInit++;let p=n(a,l,h);return this.depthOfInit--,p}let f=!s&&this.accept("{"),u=this.value(s?.e??this.assignment());if(s=void 0,f)this.accept(","),this.expect("}");return this.checkAssign(a,u,c),e(l,a,u,c),1},n=(a,l,c)=>{let f=a.k==="struct"?a.tag.fields:void 0,u=f?a.k==="struct"&&a.tag.union?1:f.length:a.n,h=0,p=0;while(s||!this.is("}")){if(s);else if(c&&this.is("[")&&!f)this.p++,h=this.constant(),this.expect("]"),this.expect("=");else if(c&&this.is(".")&&f){this.p++;let m=this.ident();if(h=f.findIndex((k)=>k.name===m),h<0)this.fail(`no field ${m}`);this.expect("=")}else if(u>=0&&h>=u){if(!c)return p;this.fail("too many initializers")}if(f){let{t:m,off:k,name:b}=f[h];if(m.k==="arr"&&m.n<0)this.fail(`${b} has no size of its own and cannot be initialized`);r(m,l+k)}else{let m=a.of;r(m,l+h*A(m))}if(h++,p=Math.max(p,h),!c&&u>=0&&h>=u)return p;if(!s&&!this.is("}"))this.expect(",")}if(c)this.expect("}");return p},i=this.depthOfInit;this.depthOfInit=0;let o=r(t,0);return this.depthOfInit=i,o}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:G,n:t.length+1},defined:!0,init:[...t,0].map((r,n)=>({off:n,size:1,n:r}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&this.scopes[0].names.has(s.name))this.scopes.at(-1).names.set(s.name,this.scopes[0].names.get(s.name));else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let r=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(r).map((n)=>({k:"expr",e:n})))}while(this.accept(","));this.expect(";")}initialize(t){if(Lt(t.t)){let a=this.accept("{"),l=this.tok,c=this.value(this.assignment());if(a)this.accept(","),this.expect("}");return this.checkAssign(t.t,c,l),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:L(c,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let a=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),a)]}let e=[],s=[],r=[],n=new Set,i=this.initializer(t.t,(a,l,c,f)=>{if(l.k==="struct"){r.push(this.assignTo({k:"sym",s:t,off:a,t:l},c,f));for(let h=0;h<A(l);h++)n.add(a+h);return}let u=L(c,l);if(u.k==="num"||u.k==="addr"&&!u.s.local)s.push(...this.dataItem(a,l,u,f));else{r.push({k:"assign",t:l,l:{k:"sym",s:t,off:a,t:l},r:u});for(let h=0;h<A(l);h++)n.add(a+h)}});if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let o=A(t.t);if(s.length===0&&n.size>=o);else if(o<=2)for(let a=0;a<o;a++){let l=s.find((c)=>c.off===a&&c.size===1);if(l)e.push({k:"assign",t:G,l:{k:"sym",s:t,off:a,t:G},r:T(l.n,G)});else if(!s.some((c)=>c.off===a)&&!n.has(a)&&!s.some((c)=>c.off===a-1&&c.size===2))e.push({k:"assign",t:G,l:{k:"sym",s:t,off:a,t:G},r:T(0,G)});else s.filter((c)=>c.off===a).forEach((c)=>e.push({k:"assign",t:S,l:{k:"sym",s:t,off:a,t:S},r:c.sym?{k:"addr",s:c.sym,off:c.n,t:S}:T(c.n,S)}))}else{let a={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(a),e.push({k:"copy",t:kt,l:{k:"addr",s:t,off:0,t:S},r:{k:"addr",s:a,off:0,t:S},n:o})}return[...e,...r]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),r=this.statement(),n=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:r,b:n}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let r=this.condition();return this.expect(";"),{k:"do",c:r,body:s}}case"for":{this.p++,this.expect("("),this.push();let s;if(this.startsType()){let o=[];this.localDecl(o),s={k:"block",list:o}}else if(!this.accept(";"))s={k:"expr",e:this.expression()},this.expect(";");let r=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let n=this.is(")")?void 0:this.expression();this.expect(")");let i=this.loopBody();return this.pop(),{k:"for",init:s,c:r,step:n,body:i}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let r={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(r),r.body=this.statement(),this.switches.pop(),r}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let r=[],n=this.newLabel();if(t.s==="case"){let i=ke(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:n})}else{if(s.def)this.fail("default is repeated",t);s.def=n}if(this.expect(":"),r.push({k:"case",label:n}),!this.is("}"))this.item(r);return{k:"block",list:r}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let r=this.fn.sym.t.ret;if(r.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(r,s,t),{k:"return",e:this.convert(s,r)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((r)=>r.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(n,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(r,n)=>{let i=this.expandMacros(ae(n,e.file).map((l)=>({...l,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${n}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:S};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${n}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=Ot(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:L(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),r={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(r);let n=this.lvalueOf(r);return{k:"comma",l:{k:"assign",t:t.t,l:n,r:t},r:{...n},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!Lt(t.t))this.fail(`${q(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${q(t.t)}`);return t.t.size===1?L(t,N):t}count(t){return t=this.promote(t),H(t.t)?L(t,S):t}common(t,e){t=this.promote(t),e=this.promote(e);let r=H(t.t)||H(e.t)?[t,e].some((n)=>H(n.t)&&!Tt(n.t))?Gt:te:Tt(t.t)&&Tt(e.t)?N:S;return[L(t,r),L(e,r),r]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let r=this.value(e).t;if(r.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||r.k==="struct"){if(t.k!=="struct"||r.k!=="struct"||t.tag!==r.tag)this.fail(`${q(r)} cannot be converted to ${q(t)}`,s)}if(t.k==="ptr"&&r.k==="int"&&e.k!=="num")this.warn(`${q(r)} used as ${q(t)} without a cast`,s);if(t.k==="int"&&r.k==="ptr")this.warn(`${q(r)} used as ${q(t)} without a cast`,s);if(t.k==="ptr"&&r.k==="ptr"&&t.to.k!=="void"&&r.to.k!=="void"&&t.to.k!=="func"&&q(t.to).replace("signed ","")!==q(r.to).replace("signed ",""))this.warn(`${q(r)} used as ${q(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.assignTo(r,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:L(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(it[t.toLowerCase()]&$t)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!$i.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let r=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.compoundAssign(r,n,s,e));return this.compoundAssign(r,t,s,e)}compoundAssign(t,e,s,r){if(!this.isLvalue(e)||!Lt(e.t))this.fail("this cannot be assigned to",r);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",r);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,r),r);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${r.s}`,r);let a=M("*",L(this.promote(s),N),T(A(e.t.to)),N);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:S,t:e.t}}let n=t==="<<"||t===">>",[,i,o]=n?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let r=this.value(this.ternary()),n=this.truth(t),i;if(s.t.k==="int"&&r.t.k==="int")[s,r,i]=this.common(s,r);else if(s.t.k==="ptr")i=s.t,r=L(r,i);else if(r.t.k==="ptr")i=r.t,s=L(s,i);else if(s.t.k==="void"&&r.t.k==="void")i=kt;else if(s.t.k==="struct"&&r.t.k==="struct"&&s.t.tag===r.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(n.k==="num")return n.v?s:r;return{k:"sel",c:n,a:s,b:r,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,r=s.k==="op"?Fi[s.s]:void 0;if(!r||r<t)return e;this.p++;let n=this.binaryExpr(r+1);e=this.binaryOp(s.s,e,n,s)}}binaryOp(t,e,s,r){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return T(t==="&&"?0:1);return dt("!=",s,T(0,s.t.k==="ptr"?S:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:N}}e=this.value(e),s=this.value(s);let n=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(n){if(!Lt(e.t)||!Lt(s.t))this.fail(`bad operands of ${t}`,r);return dt(t,L(e,S),L(s,S))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return T((e.off-s.off)/A(e.t.to));let l=M("-",L(e,S),L(s,S),N);return M("/",l,T(A(e.t.to)),N)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${q(e.t.to)} is incomplete`,r);let l=M("*",L(this.promote(s),N),T(A(e.t.to)),N);return M(t,e,l,e.t)}this.fail(`bad operands of ${t}: ${q(e.t)} and ${q(s.t)}`,r)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${q(e.t)} and ${q(s.t)}`,r);if(t==="<<"||t===">>")return e=this.promote(e),M(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",r);return n?dt(t,i,o):M(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:Ot(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:Ot(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${q(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?T(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?T(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,oe(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!Lt(e)||!Lt(s.t))this.fail(`${q(s.t)} cannot be converted to ${q(e)}`,t);return L(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${q(e)} is not known`,t);return T(A(e),S)}return this.postfix()}increment(t,e,s,r){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,r));if(!this.isLvalue(t)||!Lt(t.t))this.fail("this cannot be incremented",r);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",r);let n=e*(t.t.k==="ptr"?A(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,r);return this.assignTo(t,M("+",L(t,A(t.t)===1?N:S),T(n),S),r)}return{k:"inc",l:t,d:n,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${q(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},o=[],a=this.initializer(t,(l,c,f,u)=>o.push(...this.dataItem(l,c,f,u)));if(t.k==="arr"&&t.n<0)i.t={...t,n:a};return i.init=o,this.globals.push(i),this.lvalueOf(i)}let r={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(r),this.literals.add(r),{k:"comma",l:this.initialize(r).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(r),t:r.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${q(t.t)} has no fields`,e);let r=t.t.tag.fields?.find((o)=>o.name===s);if(!r)return this.fail(`${q(t.t)} has no field ${s}`,e);let n=t.t.vol?{...r.t,vol:!0}:r.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+r.off,t:n};if(o.k==="deref")return{k:"deref",p:M("+",o.p,T(r.off),o.p.t),t:n};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:n};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],r=[];if(!this.accept(")")){do r.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let n=this.value(t),i=n.t.k==="ptr"&&n.t.to.k==="func"?n.t.to:n.t.k==="func"?n.t:void 0;if(!i)return this.fail(`${q(t.t)} is not a function`,e);let o=n.k==="addr"&&n.s.kind==="func"?n.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:n,ft:{...i,params:s.map((l)=>({t:l.t.k==="int"?this.promote(l).t:l.t}))},args:s.map((l)=>l.t.k==="int"?this.promote(l):l),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((l,c)=>{if(c>=i.params.length){if(!Lt(l.t))this.fail(`${q(l.t)} cannot be a variable argument`,r[c]);return l.t.k==="int"?this.promote(l):l}return this.checkAssign(i.params[c].t,l,r[c]),this.convert(l,i.params[c].t)});return{k:"call",f:o,p:o?void 0:n,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],r=[];for(let n=0;n<t.length;n++){if(t[n]!==37){r.push(t[n]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(n+1,n+24)))??this.fail("bad printf format",e);if(n+=i[0].length,i[5]==="%"){r.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(r,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),r=[]}return[...s,r]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((r)=>r.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,r){let n=e.params.findIndex((c)=>c.name==="format"),i=this.literal(s[n]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,r).filter((c)=>!Array.isArray(c));if(o.some((c)=>c.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,l=(c,f,u)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,r);if(!f(s[a]))this.fail(`${c} does not fit ${q(s[a].t)}`,r);if(u)s[a]=L(s[a],u);a++};for(let c of o){for(let u of[c.width,c.precision])if(u==="*")l("*",(h)=>h.t.k==="int",N);let f="di".includes(c.kind);if(c.kind==="s")l("%s",(u)=>u.t.k==="ptr");else{let u=s[a];if(u&&H(u.t)&&!c.long&&u.k!=="num")this.warn(`%${c.kind} prints only the low 16 bits of a long: use %l${c.kind}`,r);l("%"+c.kind,(h)=>Lt(h.t),c.long?f?te:Gt:f||c.kind==="c"?N:S)}}if(a<s.length)this.fail(`${t} has too many arguments`,r)}printf(t,e){let s=this.literal(t[0]),r=s&&this.conversions(s,e),n=(f)=>!/[-+ ]/.test(f.flags)&&f.width!=="*"&&+f.width<256&&f.precision===void 0&&f.kind!=="p"&&f.kind!=="o"&&!(f.kind==="c"&&f.width)&&!(f.kind==="x"&&!f.long&&!["","2","4"].includes(f.width)),i=(f)=>this.scopes[0].names.get(f)??this.fail(`${f} is missing: include <stdio.h>`,e);if(!r||!r.every((f)=>Array.isArray(f)||n(f))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let f=i("__pf_printf"),u=f.t;this.format("printf",u,t,e);let h=t.slice(1).map((p)=>{if(!Lt(p.t))this.fail(`${q(p.t)} cannot be a variable argument`,e);return p.t.k==="int"?this.promote(p):p});return{k:"call",f,ft:u,args:[L(t[0],u.params[0].t),...h],t:u.ret}}t.shift();let o=[],a=(f,...u)=>{let h=i(f),p=h.t;o.push({k:"call",f:h,ft:p,args:u.map((m,k)=>L(m,p.params[k].t)),t:p.ret})},l=[],c=()=>{if(l.length===1)a("__pf_chr",T(l[0],G));else if(l.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(l))));l=[]};for(let f of r){if(Array.isArray(f)){for(let d of f)d===10?l.push(13,10):l.push(d);continue}let{kind:u}=f,h=t.shift()??this.fail("printf has too few arguments",e),p=+f.width,m=T(f.flags.includes("0")?48:32,G),k=T(p,G);if("diux".includes(u)&&h.t.k!=="int"&&h.t.k!=="ptr")this.fail(`%${u} needs an integer`,e);let b=h.t.k==="int"?this.promote(h):h,w="di".includes(u);if(H(b.t)&&!f.long&&b.k!=="num"&&"dixu".includes(u))this.warn(`%${u} prints only the low 16 bits of a long: use %l${u}`,e);if(f.long)if(c(),u==="x")a("__pf_hexl",L(b,Gt),k,m);else if(w&&!(Tt(b.t)&&R(b)[0]>=0))a("__pf_long",L(b,te),k,m);else a("__pf_ulong",L(b,Gt),k,m,T(0,G));else if("diu".includes(u)){c();let d=w&&Tt(b.t)&&R(b)[0]>=0;if(w&&!d)p?a("__pf_intw",L(b,N),k,m):a("__pf_int",L(b,N));else p?a("__pf_unsw",L(b,S),k,m):a("__pf_uns",L(b,S))}else if(u==="x")if(c(),p===2)a("__pf_hex2",L(b,G));else if(p===4)a("__pf_hex4",L(b,S));else a("__pf_hex",L(b,S));else if(u==="c"){if(h.t.k!=="int")this.fail("%c needs a character",e);if(h.k==="num")l.push(h.v&255);else c(),a("__pf_chr",L(h,G))}else{if(h.t.k!=="ptr")this.fail("%s needs a string",e);c(),p?a("__pf_strw",h,k):a("__pf_str",h)}}if(c(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:kt,e:T(0)};return o.reduce((f,u)=>({k:"comma",l:f,r:u,t:kt}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,T(t.v,t.long?t.uns?Gt:te:t.uns?S:N);if(t.k==="chr")return this.p++,T(t.v,N);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__va_start"){let r=this.fn;if(!r||!r.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(r.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!r.va)r.va={name:"",asm:this.asmName(`_${r.sym.name}__va`),kind:"var",t:Ot(G),local:!0,scope:[0,1/0]},r.locals.push(r.va);return this.lvalueOf(r.va)}let s=Mi[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return T(e.v,N);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:Ot(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}class $s{reader;opts;macros=new Map;once=new Set;depth=0;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:ae(e,"<command line>",this.opts)})}run(t,e){if(++this.depth>40)throw new Ct("includes are nested too deeply",e,1);let s=ae(t,e,this.opts),r=[],n=[],i=()=>n.every((c)=>c.on),o=0,a=[],l=()=>{r.push(...this.expand(a)),a=[]};while(o<s.length){let c=s[o];if(!(c.first&&c.k==="op"&&c.s==="#")){if(i())a.push(c);o++;continue}o++;let f=[];while(o<s.length&&!s[o].first)f.push(s[o++]);let u=f.shift();if(!u)continue;let h=(p)=>{throw new Ct(p,u.file,u.line)};switch(u.s){case"ifdef":case"ifndef":{let m=this.macros.has(f[0]?.s??h("macro name expected"))===(u.s==="ifdef");n.push({on:m,taken:m,parent:i(),at:u});continue}case"if":{let p=i(),m=p&&this.evaluate(f,u)!==0;n.push({on:m,taken:m,parent:p,at:u});continue}case"elif":case"else":{let p=n.at(-1)??h(`#${u.s} without #if`);if(p.taken)p.on=!1;else p.on=p.parent&&(u.s==="else"||this.evaluate(f,u)!==0),p.taken=p.on;continue}case"endif":if(!n.pop())h("#endif without #if");continue}if(!i())continue;switch(l(),u.s){case"define":this.defineMacro(f,h);break;case"undef":this.macros.delete(f[0]?.s);break;case"include":{let p="",m=!1;if(f[0]?.k==="id")f.splice(0,f.length,...this.expand(f));let k=f[0];if(k?.k==="str")p=k.s.slice(1,-1);else if(k?.s==="<"){m=!0;for(let w of f.slice(1)){if(w.s===">")break;p+=w.s}}else h("file name expected after #include");let b=this.reader.read(p,u.file,m)??h(`cannot find ${p}`);if(!this.once.has(b.file))r.push(...this.run(b.text,b.file));break}case"pragma":if(f[0]?.s==="once")this.once.add(u.file);break;case"error":h("#error "+f.map((p)=>p.s).join(" "));break;case"warning":case"line":break;default:h(`unknown directive #${u.s}`)}}if(n.length)throw new Ct("#if is not closed",n.at(-1).at.file,n.at(-1).at.line);return l(),this.depth--,r}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let r={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),r.params=[];while(t.length&&t[0].s!==")"){let n=t.shift();if(n.s==="...")r.variadic=!0;else if(n.k==="id")r.params.push(n.s);else if(n.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(r.variadic)r.params.push("__VA_ARGS__")}this.macros.set(s.s,r)}expand(t){let e=[],s=t.slice().reverse();while(s.length){let r=s.pop(),n=r.k==="id"?this.macros.get(r.s):void 0;if(r.k==="id"&&r.s==="__LINE__"){e.push({...r,k:"num",s:String(r.line),v:r.line});continue}if(r.k==="id"&&r.s==="__FILE__"){e.push({...r,k:"str",s:JSON.stringify(r.file),data:[...r.file].map((l)=>l.charCodeAt(0)&127)});continue}if(!n||r.hide?.has(r.s)){e.push(r);continue}let i=new Set(r.hide);if(i.add(r.s),!n.params){this.pushBody(s,this.substitute(n,[],r),r,i);continue}if(s.at(-1)?.s!=="("){e.push(r);continue}s.pop();let o=[[]],a=0;for(;;){let l=s.pop();if(!l)throw new Ct(`missing ) in the call of macro ${r.s}`,r.file,r.line);if(l.k==="op"&&(l.s==="("||l.s==="["||l.s==="{"))a++;if(l.k==="op"&&l.s===")"&&a===0)break;if(l.k==="op"&&(l.s===")"||l.s==="]"||l.s==="}"))a--;if(l.k==="op"&&l.s===","&&a===0&&!(n.variadic&&o.length>=n.params.length))o.push([]);else o.at(-1).push(l)}if(n.params.length===0&&o.length===1&&o[0].length===0)o.pop();if(n.variadic&&o.length===n.params.length-1)o.push([]);if(o.length!==n.params.length)throw new Ct(`macro ${r.s} takes ${n.params.length} arguments, got ${o.length}`,r.file,r.line);this.pushBody(s,this.substitute(n,o,r),r,i)}return e}pushBody(t,e,s,r){for(let n=e.length-1;n>=0;n--){let i=e[n],o=i.hide?new Set([...i.hide,...r]):r;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let r=[],n=(o)=>o?.k==="id"&&t.params?t.params.indexOf(o.s):-1,i=(o,a)=>{if(!o)return a?[a]:[];if(!a)return[o];return ae(o.s+a.s,s.file,this.opts).map((l)=>({...l,line:s.line,first:!1}))};for(let o=0;o<t.body.length;o++){let a=t.body[o];if(a.s==="#"&&t.params&&n(t.body[o+1])>=0){let c=e[n(t.body[++o])].map((f,u)=>(u&&f.space?" ":"")+f.s).join("");r.push(...ae(JSON.stringify(c),s.file,this.opts));continue}if(a.s==="##"&&a.k==="op"&&o>0&&o+1<t.body.length){let c=t.body[++o],f=n(c),u=f>=0?e[f].slice():[c];r.push(...i(r.pop(),u.shift()),...u);continue}let l=n(a);if(l<0)r.push(a);else if(t.body[o+1]?.s==="##")r.push(...e[l]);else r.push(...this.expand(e[l]))}return r}evaluate(t,e){let s=[];for(let u=0;u<t.length;u++)if(t[u].s==="defined"){let h=t[u+1]?.s==="(",p=t[u+(h?2:1)];s.push({...t[u],k:"num",v:this.macros.has(p?.s)?1:0}),u+=h?3:1}else s.push(t[u]);let r=this.expand(s),n=0,i=()=>{throw new Ct("bad #if expression",e.file,e.line)},o={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},a=()=>{let u=r[n++]??i();if(u.k==="num"||u.k==="chr")return u.v;if(u.k==="id")return 0;if(u.s==="!")return a()?0:1;if(u.s==="-")return-a();if(u.s==="+")return a();if(u.s==="~")return~a();if(u.s==="("){let h=c();if(r[n++]?.s!==")")i();return h}return i()},l=(u)=>{let h=a();for(;;){let p=r[n]?.s,m=r[n]?.k==="op"?o[p]:void 0;if(!m||m<u)return h;n++;let k=l(m+1);h={"||":()=>+(!!h||!!k),"&&":()=>+(!!h&&!!k),"|":()=>h|k,"^":()=>h^k,"&":()=>h&k,"==":()=>+(h===k),"!=":()=>+(h!==k),"<":()=>+(h<k),">":()=>+(h>k),"<=":()=>+(h<=k),">=":()=>+(h>=k),"<<":()=>h<<k,">>":()=>h>>k,"+":()=>h+k,"-":()=>h-k,"*":()=>h*k,"/":()=>k?Math.trunc(h/k):i(),"%":()=>k?h%k:i()}[p]()}},c=()=>{let u=l(1);if(r[n]?.s!=="?")return u;n++;let h=c();if(r[n++]?.s!==":")i();let p=c();return u?h:p},f=c();if(n!==r.length)i();return f}}var is={__mul:{code:`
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
    jmp  0`}};var Di=63596;function Ni(t){let e=0,s=1;for(let r of t)s=r.weight??s,e+=s*vs(r)+4*xe(r);return e}function Hi(t,e,s){let r=(c)=>{try{let f=new Es(t,e,c,s),u={slots:f.slots,retUses:f.retUses()},h=Rs(f.run(),u);if(e.sym.naked)return{code:h,cost:0,gen:f,ctx:u};return h=Rs(Ms(h,u,!1),u),{code:Ms(h,u,!0),cost:Ni(h),gen:f,ctx:u}}catch(f){if(f instanceof re)return;throw f}},n=r(new Map),i=new Map,{def:o}=e;if(!e.sym.naked&&!o.usesBC){let c=new Map;for(let m of n.code){let k=m.mem?.sym??(m.op==="lxi"?m.imm?.sym:void 0);if(k)c.set(k,(c.get(k)??0)+(m.weight??1))}let f=o.locals.filter((m)=>!m.escaped&&Lt(m.t)&&A(m.t)<=2&&!m.t.vol&&!(m.onStack&&!m.param)&&c.has(m.asm)).sort((m,k)=>c.get(k.asm)-c.get(m.asm)).slice(0,8),u=(m,k)=>m.scope[0]<k.scope[1]&&k.scope[0]<m.scope[1],h=(m)=>{let k=new Map,b=p;for(let w of m)for(let d of Ae(w)===1?["b","c"]:["bc"]){if([...k].some(([F,D])=>u(F,w)&&it[D]&it[d]))continue;if(k.has(w))continue;let y=new Map(k).set(w,d),g=r(y);if(g&&g.cost<b.cost)b=g,k=y}if(b.cost<n.cost)n=b,i=k},p=n;for(let m=0;m<Math.min(f.length,4);m++)h([f[m],...f.filter((k,b)=>b!==m)])}let a=0;for(let c of n.code)a|=At(c).defs|(c.op==="jmp"?c.defs??0:0);let l=e.sym.t;if(l.clobbers!==void 0)a=l.clobbers|Q;return{info:e,code:n.code,defs:a&Yt,slots:n.gen.slots,tables:n.gen.tables,alloc:i}}function Pi(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),r=0,n=(i)=>{if(i>r)e.push(`    ds   ${i-r}`);r=Math.max(r,i)};for(let i=0;i<s.length;){let o=s[i];n(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===r&&a.length<(o.size===1?32:8))a.push(s[i++]),r+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((l)=>l.sym?l.n?`${l.sym.asm}+${l.n}`:l.sym.asm:_t(l.n)).join(", "));else{let l=[],c="",f=()=>{if(c.length>1)l.push(`"${c}"`);else if(c)l.push(_t(c.charCodeAt(0)));c=""};for(let u of a){let h=u.n&255;if(h>=32&&h<127&&h!==34&&h!==39&&h!==92&&h!==59&&h!==47)c+=String.fromCharCode(h);else f(),l.push(_t(h))}f(),e.push("    db   "+l.join(", "))}}return n(A(t.t)),e}function en(t,e,s={}){Er();let r=s.org??0,n=s.stack??30208,i=new $s(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__");for(let[E,I]of Object.entries(s.defines??{}))i.define(E,I);let o=new Fs(i.run(t,e),(E)=>i.expand(E)),a=o.parse(),l=Yr(a),c=new Map;for(let E of l.funcs)c.set(E.sym,Hi(l,E,c));let f=new Set,u=(E)=>{if(E.imm?.sym)f.add(E.imm.sym);if(E.mem?.sym)f.add(E.mem.sym);if(E.to&&E.op!=="label")f.add(E.to);if(E.argSlots?.forEach((I)=>f.add(I)),E.asm)for(let I of E.asm.match(/\b_\w+/g)??[])f.add(I)};for(let E of c.values())E.code.forEach(u);let h=new Set,p=(E)=>{if(h.has(E))return;h.add(E),is[E].needs?.forEach(p)};for(let E of f)if(E in is)p(E);let m=a.globals.filter((E)=>E.kind==="var"&&E.at===void 0),k=new Set([...f].map((E)=>E.toLowerCase())),b=new Set,w=(E)=>{if(b.has(E)||E.kind!=="var"||E.at!==void 0)return;b.add(E),E.init?.forEach((I)=>I.sym&&w(I.sym))};for(let E of m)if(k.has(E.asm.toLowerCase()))w(E);for(let E of b)if(!E.defined)throw new pe(`${E.name} is declared extern but not defined`);let d=new Map,y=new Map,g=0,F=[...l.funcs].reverse();for(let E=0;E<F.length;){let I=F.filter((lt)=>lt.scc===F[E].scc);E+=I.length;let bt=Math.max(0,...I.map((lt)=>y.get(lt)??0));for(let lt of I)for(let Dt of lt.def.locals){if(!k.has(Dt.asm.toLowerCase())||d.has(Dt.asm))continue;d.set(Dt.asm,bt),bt+=lt.recursive?Math.max(2,A(Dt.t)):Ae(Dt)===1?1:A(Dt.t)}g=Math.max(g,bt);for(let lt of I)for(let Dt of lt.calls){let ie=l.byName.get(Dt);if(ie.scc!==lt.scc)y.set(ie,Math.max(y.get(ie)??0,bt))}}let D=[...b].filter((E)=>E.init),K=[...b].filter((E)=>!E.init).sort((E,I)=>(E.align??1)-(I.align??1)),Et=c.get(a.names.get("main")),B=[Et,...[...c.values()].filter((E)=>E!==Et).reverse()],St=(E)=>{let I=[],bt=[],lt=E;for(let st of K){let Jt=st.align??1;lt=Math.ceil(lt/Jt)*Jt,bt.push({name:st.asm,address:lt,size:A(st.t)}),lt+=A(st.t)}let Dt=lt,ie=bt.map((st)=>`${st.name}: equ ${_t(st.address)}`);for(let[st,Jt]of d)ie.push(`${st}: equ ${_t(Dt+Jt)}`);if(ie.push(`__heap: equ ${_t(Dt+g)}`),I.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${_t(r)}`,"","__start:"),n)I.push(`    lxi  sp, ${_t(n)}`);if(I.push(`    lxi  h, ${_t(s.exit??Di)}`,"    push h"),K.length){let st=Dt-E;if(st<=256)I.push(`    lxi  h, ${_t(E)}`,`    mvi  b, ${st&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else I.push(`    lxi  h, ${_t(E)}`,`    lxi  b, ${_t(st)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let st of B){I.push("",`${st.info.sym.asm}:`,...st.code.map(_r));for(let Jt of st.tables)if(f.has(Jt.label))I.push(`${Jt.label}:`,...Jt.targets.map((Tn)=>`    dw   ${Tn}`))}for(let st of h)I.push("",`${st}:${is[st].code}`);if(D.length)I.push("");for(let st of D){if(st.align&&st.align>1)I.push(`    ds   (0-$)&${_t(st.align-1)}`);I.push(`${st.asm}:`,...Pi(st))}return I.push("","; variables","__end:",...ie,""),{asm:I.join(`
`),end:Dt+g,bss:bt}},mt=(E)=>{let I=or(E).filter((lt)=>lt.data.length),bt=new Uint8Array(I.at(-1).end-r+1);for(let lt of I)bt.set(lt.data,lt.start-r);return bt},O=mt(St(16384).asm).length,v=St(r+O),C=mt(v.asm),z=new Map;for(let E of ps(v.asm).split(`
`)){let I=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(E);if(I)z.set(I[2],parseInt(I[1],16))}let U=[...o.warnings],et=n||30208;if(v.end>et-64)U.push(`${e}: warning: the program and its variables end at ${_t(v.end)}, too close to the stack at ${_t(et)}`);let ct={b:"B",c:"C",bc:"BC"};return{asm:v.asm,start:r,code:C,end:v.end,warnings:U,functions:B.map((E)=>({name:E.info.sym.name,size:E.code.reduce((I,bt)=>I+xe(bt),0),registers:[...E.alloc].map(([I,bt])=>`${I.name||"(temp)"}=${ct[bt]}`).join(" "),frame:E.info.recursive?"recursive":""})),map:[...[...z].filter(([E])=>!/^l_\d+$/.test(E)).map(([E,I])=>({name:E,address:I,size:0})),...v.bss,...[...d].map(([E,I])=>({name:E,address:v.end-g+I,size:0}))].sort((E,I)=>E.address-I.address),file:(E)=>E==="bin"?C:fr(C,r,r+C.length-1,E),listing:()=>ps(v.asm)}}var Ui=(t)=>t.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,(e)=>e.replace(/[^\n]/g," "));function Bi(t,e){let s=new RegExp(`(?<![A-Za-z0-9_])${e}(?![A-Za-z0-9_])`),r=Ui(t).split(`
`).findIndex((n)=>s.test(n));return r<0?null:r+1}function ji(t,e){let s=(i)=>i.replace(/(;|\/\/).*/,"").replace(/\s+/g,"").toLowerCase(),r=s(e);if(!r)return null;let n=t.split(`
`).findIndex((i)=>s(i.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/,"").replace(/[})]\s*;?\s*$/,""))===r);return n<0?null:n+1}function Wi(t,e){let s=t.trimEnd().split(`
`).length;return Math.min(Math.max(e,1),s)}function sn(t,e,s){if(s instanceof Ct)return s.file===e?Wi(t,s.line):null;if(s instanceof pe){let r=/^(\w+)(?:\(\))? is declared/.exec(s.message)?.[1];return r?Bi(t,r):null}return s instanceof J?ji(t,s.source):null}var Le=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),Bt=(t,e)=>`<span class="t-${t}">${Le(e)}</span>`,os=(t)=>new Set(t.split(" ")),Xi=os("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),qi=os("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),Yi=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function rn(t){let e="",s=0;for(let r of t.matchAll(Yi)){let n=r[0];e+=Le(t.slice(s,r.index)),s=r.index+n.length;let i=n[0];if(i==="/")e+=Bt("com",n);else if(/^[ \t]*#/.test(n)){let o=n.indexOf("<");e+=o<0?Bt("pp",n):Bt("pp",n.slice(0,o))+Bt("str",n.slice(o))}else if(i==='"'||i==="'")e+=Bt("str",n);else if(/[0-9]/.test(i))e+=Bt("num",n);else if(Xi.has(n))e+=Bt("kw",n);else if(qi.has(n))e+=Bt("type",n);else if(/^\s*\(/.test(t.slice(s,s+40)))e+=Bt("fn",n);else e+=Le(n)}return e+Le(t.slice(s))}var Ki=os("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),Gi=os("a b c d e h l m sp psw");function Zi(t){let e="",s=t,r=(i,o)=>{let a=i.exec(s);if(!a)return!1;return e+=o?Bt(o,a[0]):Le(a[0]),s=s.slice(a[0].length),!0};if(!r(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))r(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");r(/^\s+/);let n=/^[A-Za-z_.][\w.]*/.exec(s);if(n)e+=Bt(Ki.has(n[0].toLowerCase())?"dir":"op",n[0]),s=s.slice(n[0].length);while(s){if(r(/^;.*/,"com"))break;if(r(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(r(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(s);if(i){e+=Gi.has(i[0].toLowerCase())?Bt("reg",i[0]):Le(i[0]),s=s.slice(i[0].length);continue}r(/^[^;"'A-Za-z_.$?@0-9]+/)||r(/^./)}return e}var nn=(t)=>t.split(`
`).map(Zi).join(`
`);var on=`// Characters of the RK86: digits, Latin capitals and small letters (which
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
`;var an=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var cn=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var ln=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var fn=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var un=`#pragma once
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
`;var hn=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
`;var pn=`#pragma once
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
`;var dn=`#pragma once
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
`;var mn=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var gn=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var kn=`// Register variables, inline assembler and functions with a register interface.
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
`;var _n=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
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
`;var xn=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var bn=`// Tally: a spreadsheet. Arrows move, typing fills a cell, ENTER keeps it.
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
`;var ho={"ctype.h":on,"rk86.h":an,"stdarg.h":cn,"stdbool.h":ln,"stddef.h":fn,"stdint.h":un,"stdio.h":hn,"stdlib.h":pn,"string.h":dn},as={hello:mn,snake:xn,lantern:gn,tally:bn,sieve:_n,registers:kn},po={read(t){let e=ho[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function mo(t){let e=performance.now();try{return{output:en(t,"source.c",{reader:po}),error:null,errorLine:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof Ct?s.toString():s.message,errorLine:sn(t,"source.c",s),ms:performance.now()-e}}}var go=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),cs=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function ko(t,e){let s=[];for(let r=0;r<t.length;r+=16){let n=[...t.slice(r,r+16)],i=n.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${cs(e+r)}  ${n.map(go).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var vn="rk86cc-playground-source",En="rk86cc-playground-theme";function _o(){try{return localStorage.getItem(En)==="light"?"light":"dark"}catch{return"dark"}}function xo(t){try{localStorage.setItem(En,t)}catch{}}var yn=(t)=>document.body.classList.toggle("theme-light",t==="light");function bo(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function vo(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var yo=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",Sn="rk86cc-handoff:",wo=36e5;function Eo(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(Sn))continue;try{let{ts:r}=JSON.parse(localStorage.getItem(s)??"{}");if(!r||t-r>wo)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var So=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function wn(){let t=(O)=>document.getElementById(O),e=t("source"),s=t("source-colors").firstElementChild,r=t("asm"),n=t("error-line"),i=t("error"),o=t("status"),a=t("bytes"),l=t("run"),c=t("download"),f=t("download-format"),u=t("example"),h=t("reset"),p=t("theme"),m=t("confirm-modal"),k=t("confirm-message"),b=t("confirm-ok"),w=t("confirm-cancel"),d=null,y=(O)=>(k.textContent=O,m.hidden=!1,b.focus(),new Promise((v)=>d=v)),g=(O)=>{m.hidden=!0;let v=d;d=null,v?.(O)};b.addEventListener("click",()=>g(!0)),w.addEventListener("click",()=>g(!1)),m.addEventListener("click",(O)=>O.target===m&&g(!1)),window.addEventListener("keydown",(O)=>{if(m.hidden)return;if(O.key==="Escape")g(!1);if(O.key==="Enter")g(!0)});let F=()=>{s.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`,n.style.transform=`translateY(${-e.scrollTop}px)`},D=()=>{s.innerHTML=rn(e.value)+`
`,F()};e.addEventListener("scroll",F),yn(_o()),p.addEventListener("click",()=>{let O=document.body.classList.contains("theme-light")?"dark":"light";yn(O),xo(O)});let K=async(O,v)=>{if(e.value!==O&&!await y(`Replace the editor contents with ${v}? Your current edits will be lost.`))return;e.value=O,D(),St(),e.focus()};h.addEventListener("click",()=>void K(as.hello,"the hello example"));for(let O of Object.keys(as)){let v=document.createElement("option");v.value=O,v.textContent=`${O}.c`,u.append(v)}u.addEventListener("change",async()=>{let O=u.value;if(u.value="",O)await K(as[O],`examples/${O}.c`)});let Et=null,B=(O,v,C="application/octet-stream")=>{let z=URL.createObjectURL(new Blob([v],{type:C})),U=document.createElement("a");U.href=z,U.download=O,document.body.appendChild(U),U.click(),U.remove(),setTimeout(()=>URL.revokeObjectURL(z),1e3)};c.addEventListener("click",()=>{let O=f.value,v="rk86cc-playground";if(O==="c")return B("rk86cc-playground.c",e.value,"text/plain");let C=Et?.output;if(!C)return;if(O==="asm")return B("rk86cc-playground.asm",C.asm,"text/plain");if(O==="lst")return B("rk86cc-playground.lst",C.listing(),"text/plain");if(O==="bin"||O==="rk"||O==="rkr"||O==="pki"||O==="gam")B(`rk86cc-playground.${O}`,C.file(O))}),e.value=localStorage.getItem(vn)??as.hello,l.addEventListener("click",()=>{let O=Et?.output;if(!O)return;let v=`data:;name=rk86cc-playground.rk;base64,${vo(O.file("rk"))}`,C=new URL(yo,location.href);if(C.origin===location.origin){Eo();let z=So();try{localStorage.setItem(Sn+z,JSON.stringify({ts:Date.now(),url:v}))}catch(U){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${U.message}`);return}C.searchParams.set("handoff",z)}else C.searchParams.set("run",v);window.open(C.toString(),"_blank","noopener")});let St=()=>{let O=mo(e.value);Et=O;let{output:v,error:C}=O;if(v)r.innerHTML=nn(v.asm);else r.textContent="(no output)";let z=v?.warnings??[];i.textContent=C??z.join(`
`),n.hidden=O.errorLine===null,n.style.setProperty("--line",String(O.errorLine??1)),i.hidden=!C&&z.length===0,i.classList.toggle("warning",!C);let U=[`${O.ms.toFixed(1)} ms`];if(v)U.push(`${v.code.length} bytes, ${cs(v.start)}h–${cs(v.start+v.code.length-1)}h, variables up to ${cs(v.end-1)}h`);if(z.length)U.push(`${z.length} warning${z.length===1?"":"s"}`);o.textContent=U.join(" · "),a.textContent=v?ko(v.code,v.start):"",a.hidden=!v,l.disabled=!v,localStorage.setItem(vn,e.value)},mt=bo(St,()=>Math.max(150,Et?.ms??0));e.addEventListener("input",()=>{D(),mt()}),D(),St()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",wn);else wn();
