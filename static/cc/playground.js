var{readFileSync:Ma,writeFileSync:Ra,mkdirSync:Fa}=(()=>({}));function ie(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function yn(t,e){var s="",n=0,r=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(r===a-1||i===1);else if(r!==a-1&&i===2){if(s.length<2||n!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var c=s.lastIndexOf("/");if(c!==s.length-1){if(c===-1)s="",n=0;else s=s.slice(0,c),n=s.length-1-s.lastIndexOf("/");r=a,i=0;continue}}else if(s.length===2||s.length===1){s="",n=0,r=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";n=2}}else{if(s.length>0)s+="/"+t.slice(r+1,a);else s=t.slice(r+1,a);n=a-r-1}r=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function yi(t,e){var s=e.dir||e.root,n=e.base||(e.name||"")+(e.ext||"");if(!s)return n;if(s===e.root)return s+n;return s+t+n}function as(){var t="",e=!1,s;for(var n=arguments.length-1;n>=-1&&!e;n--){var r;if(n>=0)r=arguments[n];else{if(s===void 0)s=process.cwd();r=s}if(ie(r),r.length===0)continue;t=r+"/"+t,e=r.charCodeAt(0)===47}if(t=yn(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function wn(t){if(ie(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=yn(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function En(t){return ie(t),t.length>0&&t.charCodeAt(0)===47}function Sn(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(ie(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return wn(t)}function wi(t,e){if(ie(t),ie(e),t===e)return"";if(t=as(t),e=as(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var n=t.length,r=n-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,c=r<a?r:a,l=-1,f=0;for(;f<=c;++f){if(f===c){if(a>c){if(e.charCodeAt(i+f)===47)return e.slice(i+f+1);else if(f===0)return e.slice(i+f)}else if(r>c){if(t.charCodeAt(s+f)===47)l=f;else if(f===0)l=0}break}var h=t.charCodeAt(s+f),p=e.charCodeAt(i+f);if(h!==p)break;else if(h===47)l=f}var u="";for(f=s+l+1;f<=n;++f)if(f===n||t.charCodeAt(f)===47)if(u.length===0)u+="..";else u+="/..";if(u.length>0)return u+e.slice(i+l);else{if(i+=l,e.charCodeAt(i)===47)++i;return e.slice(i)}}function Ei(t){return t}function Tn(t){if(ie(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,n=-1,r=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!r){n=i;break}}else r=!1;if(n===-1)return s?"/":".";if(s&&n===1)return"//";return t.slice(0,n)}function Ln(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');ie(t);var s=0,n=-1,r=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var c=t.charCodeAt(i);if(c===47){if(!r){s=i+1;break}}else{if(a===-1)r=!1,a=i+1;if(o>=0)if(c===e.charCodeAt(o)){if(--o===-1)n=i}else o=-1,n=a}}if(s===n)n=a;else if(n===-1)n=t.length;return t.slice(s,n)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!r){s=i+1;break}}else if(n===-1)r=!1,n=i+1;if(n===-1)return"";return t.slice(s,n)}}function Si(t){ie(t);var e=-1,s=0,n=-1,r=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!r){s=o+1;break}continue}if(n===-1)r=!1,n=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||n===-1||i===0||i===1&&e===n-1&&e===s+1)return"";return t.slice(e,n)}function Ti(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return yi("/",t)}function Li(t){ie(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),n=s===47,r;if(n)e.root="/",r=1;else r=0;var i=-1,o=0,a=-1,c=!0,l=t.length-1,f=0;for(;l>=r;--l){if(s=t.charCodeAt(l),s===47){if(!c){o=l+1;break}continue}if(a===-1)c=!1,a=l+1;if(s===46){if(i===-1)i=l;else if(f!==1)f=1}else if(i!==-1)f=-1}if(i===-1||a===-1||f===0||f===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&n)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&n)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(n)e.dir="/";return e}var Ci="/",Ai=":",Oa=((t)=>(t.posix=t,t))({resolve:as,normalize:wn,isAbsolute:En,join:Sn,relative:wi,_makeLong:Ei,dirname:Tn,basename:Ln,extname:Si,format:Ti,parse:Li,sep:Ci,delimiter:Ai,win32:null,posix:null});class ht extends Error{line;column;source;file;constructor(t,e,s,n=1,r){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=n,this.file=r}}function Et(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var Oi={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},cs={B:0,D:1,H:2,SP:3},Cn={B:0,D:1,H:2,PSW:3},fs={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},us={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},hs={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},ps={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},Ds=new Set([...Object.keys(fs),...Object.keys(us),...Object.keys(hs),...Object.keys(ps),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),Ii={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},zi=new Set(["PSW","B","D","H"]);function Mi(t,e,s){let n=[];for(let r=t.length-1;r>=0;r--)n.push({text:`	POP ${t[r]}`,orig:e,file:s});return n.push({text:"\tRET",orig:e,file:s}),n}function Fn(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return $n(t,e?.file,s)}function $n(t,e,s){let n=t.split(`
`),r=[],i=[],o=null;for(let a=0;a<n.length;a++){let c=n[a],l=a+1,f=Hs(c).trim(),h=f.match(/^\.?include\s+(.+)$/i);if(h){let m=h[1].trim(),_=m.match(/^"([^"]*)"$/),y=m.match(/^'([^']*)'$/),k=_?.[1]??y?.[1];if(k===void 0)throw new ht('include requires a quoted filename, e.g. include "foo.inc"',l,c,Et(c),e);if(!s.readInclude)throw new ht("include is not supported in this environment",l,c,Et(c),e);let d;try{d=s.readInclude(k,e)}catch(g){throw new ht(`cannot read include "${k}": ${g.message}`,l,c,Et(c),e)}if(s.includeStack.includes(d.resolvedFile)){let g=[...s.includeStack,d.resolvedFile].join(" -> ");throw new ht(`circular include: ${g}`,l,c,Et(c),e)}s.includeStack.push(d.resolvedFile);let b=$n(d.source,d.resolvedFile,s);s.includeStack.pop(),r.push(...b);continue}let p=f.match(/^\.?if\s+(\S+)\s*$/i);if(p){let m=p[1].toUpperCase(),_=Ii[m];if(!_)throw new ht(`unknown .if condition: ${p[1]}`,l,c,Et(c),e);let y=s.counter.n++;i.push({id:y,sawElse:!1,line:l,source:c}),r.push({text:`	${_} @_if_${y}_else`,orig:l,file:e});continue}if(/^\.?else\s*$/i.test(f)){let m=i[i.length-1];if(!m)throw new ht(".else without .if",l,c,Et(c),e);if(m.sawElse)throw new ht("duplicate .else",l,c,Et(c),e);m.sawElse=!0,r.push({text:`	JMP @_if_${m.id}_exit`,orig:l,file:e}),r.push({text:`@_if_${m.id}_else:`,orig:l,file:e});continue}if(/^\.?endif\s*$/i.test(f)){let m=i.pop();if(!m)throw new ht(".endif without .if",l,c,Et(c),e);let _=m.sawElse?"exit":"else";r.push({text:`@_if_${m.id}_${_}:`,orig:l,file:e});continue}let u=f.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(u&&!Ds.has(u[1].toUpperCase())){if(o)throw new ht("nested .proc not allowed",l,c,Et(c),e);let m=u[1],_=u[2].trim(),y=[];if(_)for(let d of _.split(/[,\s]+/)){if(!d)continue;let b=d.toUpperCase();if(!zi.has(b))throw new ht(`invalid .proc register: ${d} (expected PSW, B, D, or H)`,l,c,Et(c),e);y.push(b)}let k=s.procCounter.n++;o={regs:y,line:l,source:c,exitLabel:`__proc_${k}_exit`,returnUsed:!1},r.push({text:`${m}:`,orig:l,file:e});for(let d of y)r.push({text:`	PUSH ${d}`,orig:l,file:e});continue}if(/^\.proc(\s|$)/i.test(f)||/^proc\s+\S/i.test(f))throw new ht(".proc requires a label",l,c,Et(c),e);if(/^\.?endp\s*$/i.test(f)){if(!o)throw new ht(".endp without .proc",l,c,Et(c),e);if(o.returnUsed)r.push({text:`${o.exitLabel}:`,orig:l,file:e});r.push(...Mi(o.regs,l,e)),o=null;continue}if(/^\.?return\s*$/i.test(f)){if(!o)throw new ht(".return outside .proc",l,c,Et(c),e);if(o.regs.length===0)r.push({text:"\tRET",orig:l,file:e});else o.returnUsed=!0,r.push({text:`	JMP ${o.exitLabel}`,orig:l,file:e});continue}r.push({text:c,orig:l,file:e})}if(i.length){let a=i[i.length-1];throw new ht(".if without .endif",a.line,a.source,Et(a.source),e)}if(o)throw new ht(".proc without .endp",o.line,o.source,Et(o.source),e);return r}var An=10;function ds(t){let e=Hs(t),s=[],n=0,r=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(r){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)r=!1;continue}if(a==='"'||a==="'"){r=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let c=o+3;while(c<e.length&&e[c]===" ")c++;let l=c;if(e[c]===".")c++;let f=c;while(f<e.length&&/\w/.test(e[f]))f++;if(f===c)continue;let h=e.slice(l,f).toUpperCase();if(h.startsWith("."))h=h.slice(1);if(!Ds.has(h))continue;s.push(e.slice(n,o)),n=o+2,o+=2}if(s.push(e.slice(n)),s.length>An)throw Error(`too many statements on one line (max ${An})`);return s}function Nn(t){if(t in fs)return 1;if(t in us)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in hs)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in ps)return 3;throw Error(`unknown mnemonic: ${t}`)}var ms={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Dn(t){let e=t.slice(1,-1),s=[];for(let n=0;n<e.length;n++){let r=e[n];if(r==="\\"){if(n+1>=e.length)throw Error("dangling '\\' in string");let i=e[n+1];if(!(i in ms))throw Error(`unknown escape sequence '\\${i}'`);s.push(ms[i]),n++}else s.push(r.charCodeAt(0))}return s}function Hs(t){let e=!1,s="";for(let n=0;n<t.length;n++){let r=t[n];if(e){if(r==="\\"&&n+1<t.length){n++;continue}if(r===s)e=!1}else if(r==='"'||r==="'")e=!0,s=r;else if(r===";")return t.slice(0,n)}return t}function Ri(t){let e=[],s="",n=!1,r="";for(let i=0;i<t.length;i++){let o=t[i];if(n){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===r)n=!1}else if(o==='"'||o==="'")n=!0,r=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var Fi=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function Hn(t){if(t.startsWith(".")&&Fi.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var On=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function In(t){return Ds.has(Hn(t).toUpperCase())}function gs(t){let e=Hs(t).trim();if(!e)return{operands:[]};let s,n=e.indexOf(":");if(n>0&&On.test(e.slice(0,n).trim()))s=e.slice(0,n).trim(),e=e.slice(n+1).trim();if(!e)return{label:s,operands:[]};let r=e.search(/\s/),i=r<0?e:e.slice(0,r),o=r<0?"":e.slice(r).trim();if(!s&&o&&On.test(i)&&!In(i)){let c=o.match(/^\S+/)?.[0]??"";if(In(c))s=i,r=o.search(/\s/),i=r<0?o:o.slice(0,r),o=r<0?"":o.slice(r).trim()}let a=Hn(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?Ri(o):[]}}function $i(t){let e=[],s=0;while(s<t.length){let n=t[s];if(/\s/.test(n)){s++;continue}if(n==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let r=t[s+2];if(!(r in ms))throw Error(`unknown escape sequence '\\${r}'`);e.push({kind:"num",val:ms[r]}),s+=4;continue}if(n==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(n==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(n==="@"){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="."){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(/[0-9]/.test(n)){let r=s;while(r<t.length&&/[0-9A-Za-z_]/.test(t[r]))r++;let i=t.slice(s,r);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=r;continue}if(/[A-Za-z_]/.test(n)){let r=s;while(r<t.length&&/\w/.test(t[r]))r++;e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(n===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(n)){e.push({kind:"op",val:n}),s++;continue}throw Error(`unexpected character in expression: '${n}'`)}return e}function Ct(t,e,s=0,n=""){let r=$i(t),i=0;function o(){return r[i]}function a(){return r[i++]}function c(d){let b=o();return b!==void 0&&b.kind==="op"&&b.val===d}function l(){let d=o();if(!d)throw Error("unexpected end of expression");if(d.kind==="num")return a(),d.val;if(d.kind==="id"){a();let b=d.val;if(b==="$")return s;let g=b.toUpperCase();if(g==="LOW"||g==="HIGH"){if(!c("("))throw Error(`${g} requires parentheses`);a();let U=y();if(!c(")"))throw Error("expected ')'");return a(),g==="LOW"?U&255:U>>8&255}let L=b;if(L.startsWith("@")||L.startsWith(".")){if(!n)throw Error(`local label without scope: ${b}`);L=n+L}let T=L.toUpperCase();if(e.has(T))return e.get(T);throw Error(`unknown symbol: ${b}`)}if(d.kind==="op"&&d.val==="("){a();let b=y();if(!c(")"))throw Error("expected ')'");return a(),b}throw Error(`unexpected token: ${d.val}`)}function f(){if(c("-"))return a(),-f()&65535;if(c("+"))return a(),f();if(c("~"))return a(),~f()&65535;return l()}function h(){let d=f();while(c("*")||c("/")||c("%")){let b=a().val,g=f();if(b==="*")d=d*g&65535;else if(b==="/")d=Math.trunc(d/g)&65535;else d=d%g&65535}return d}function p(){let d=h();while(c("+")||c("-")){let b=a().val,g=h();d=b==="+"?d+g&65535:d-g&65535}return d}function u(){let d=p();while(c("<<")||c(">>")){let b=a().val,g=p();d=b==="<<"?d<<g&65535:d>>>g&65535}return d}function m(){let d=u();while(c("&"))a(),d=d&u();return d}function _(){let d=m();while(c("^"))a(),d=(d^m())&65535;return d}function y(){let d=_();while(c("|"))a(),d=(d|_())&65535;return d}let k=y();if(i<r.length)throw Error(`unexpected token: ${r[i].val}`);return k}function zt(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function Fe(t,e){let s=Oi[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function de(t,e,s){let n=Object.keys(s).join(" "),r=s[e.toUpperCase()];if(r===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${n})`);return r}function ls(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function zn(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var Mn={B:0,D:1};function Un(t,e,s,n=0,r=""){if(t in fs)return zt(t,e,0),[fs[t]];if(t in us)return zt(t,e,1),[us[t]|Fe(t,e[0])];if(t in hs)return zt(t,e,1),[hs[t],ls(t,Ct(e[0],s,n,r))];if(t in ps){zt(t,e,1);let[i,o]=zn(t,Ct(e[0],s,n,r));return[ps[t],i,o]}if(t==="MOV"){zt(t,e,2);let i=Fe(t,e[0]),o=Fe(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return zt(t,e,2),[6|Fe(t,e[0])<<3,ls(t,Ct(e[1],s,n,r))];if(t==="INR")return zt(t,e,1),[4|Fe(t,e[0])<<3];if(t==="DCR")return zt(t,e,1),[5|Fe(t,e[0])<<3];if(t==="LXI"){zt(t,e,2);let[i,o]=zn(t,Ct(e[1],s,n,r));return[1|de(t,e[0],cs)<<4,i,o]}if(t==="DAD")return zt(t,e,1),[9|de(t,e[0],cs)<<4];if(t==="INX")return zt(t,e,1),[3|de(t,e[0],cs)<<4];if(t==="DCX")return zt(t,e,1),[11|de(t,e[0],cs)<<4];if(t==="PUSH")return zt(t,e,1),[197|de(t,e[0],Cn)<<4];if(t==="POP")return zt(t,e,1),[193|de(t,e[0],Cn)<<4];if(t==="LDAX")return zt(t,e,1),[10|de(t,e[0],Mn)<<4];if(t==="STAX")return zt(t,e,1),[2|de(t,e[0],Mn)<<4];if(t==="IN")return zt(t,e,1),[219,ls(t,Ct(e[0],s,n,r))];if(t==="OUT")return zt(t,e,1),[211,ls(t,Ct(e[0],s,n,r))];if(t==="RST"){zt(t,e,1);let i=Ct(e[0],s,n,r);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function Pn(t,e,s=0,n=""){let r=[];for(let i of t){let o=s+r.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Dn(i))r.push(a);else r.push(Ct(i,e,o,n)&255)}return r}function Bn(t,e,s=0,n=""){let r=[];for(let i of t){let o=Ct(i,e,s+r.length,n)&65535;r.push(o&255,o>>8&255)}return r}function jn(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Ni(t,e,s=0,n=""){let{count:r,fill:i}=jn(t),o=Ct(r,e,s,n),a=Ct(i,e,s,n)&255;return Array(o).fill(a)}function Us(t,e,s=0,n=""){let{count:r}=jn(t);return Ct(r,e,s,n)}function Wn(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Dn(s).length;else e++;return e}function Xn(t,e){let s=Fn(t,e),n=new Map,r=[],i=0,o="",a=!1;for(let u=0;u<s.length&&!a;u++){let{text:m,orig:_,file:y}=s[u];try{for(let k of ds(m)){let d=gs(k);if(d.label){let g=d.label;if(g.startsWith("@")||g.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${g}`);g=o+g}else if(!d.isEqu)o=d.label;if(d.isEqu){Yn(n,r,g,d.operands[0],i,o,_,m,y);continue}Ps(n,r,g,_,m,y),n.set(g.toUpperCase(),i)}if(!d.mnemonic)continue;let b=d.mnemonic.toUpperCase();if(b==="EQU")continue;if(b==="ORG"){i=Ct(d.operands[0],n,i,o);continue}if(b==="SECTION")continue;if(b==="END"){a=!0;break}if(b==="DB"){i+=Wn(d.operands);continue}if(b==="DW"){i+=d.operands.length*2;continue}if(b==="DS"){i+=Us(d.operands,n,i,o);continue}i+=Nn(b)}}catch(k){if(k instanceof ht)throw k;throw new ht(k.message,_,m,Et(m),y)}}Kn(n,r);let c=[],l=null,f=new Set,h="",p=!1;for(let u=0;u<s.length&&!p;u++){let{text:m,orig:_,file:y}=s[u];try{for(let k of ds(m)){let d=gs(k);if(d.label&&!d.label.startsWith("@")&&!d.label.startsWith(".")&&!d.isEqu)h=d.label;if(d.isEqu||!d.mnemonic)continue;let b=d.mnemonic.toUpperCase();if(b==="EQU")continue;let g=l?l.start+l.data.length:0;if(b==="ORG"){if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);let T=Ct(d.operands[0],n,g,h);l={start:T,end:T,data:[]};continue}if(b==="SECTION"){if(!l)throw Error("SECTION before ORG");let T=d.operands[0];if(!T)throw Error("SECTION requires a name");if(f.has(T.toUpperCase()))throw Error(`duplicate section name: ${T}`);f.add(T.toUpperCase()),l.name=T;continue}if(b==="END"){p=!0;break}if(!l)throw Error("code before ORG");let L=b==="DB"?Pn(d.operands,n,g,h):b==="DW"?Bn(d.operands,n,g,h):b==="DS"?Ni(d.operands,n,g,h):Un(b,d.operands,n,g,h);l.data.push(...L)}}catch(k){if(k instanceof ht)throw k;throw new ht(k.message,_,m,Et(m),y)}}if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);return c}var Rn=20;function $e(t){return t.toString(16).toUpperCase().padStart(4,"0")}function Di(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Hi(t,e){return((t?t.padEnd(Math.max(Rn,t.length+1)):"".padEnd(Rn))+e).trimEnd()}function qn(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function Ps(t,e,s,n,r,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new ht(`duplicate symbol: ${s}`,n,r,Et(r),i)}function Yn(t,e,s,n,r,i,o,a,c){Ps(t,e,s,o,a,c);try{t.set(s.toUpperCase(),Ct(n,t,r,i))}catch(l){if(qn(l))e.push({name:s,expr:n,pc:r,lastLabel:i,orig:o,line:a,file:c});else throw l}}function Kn(t,e){while(e.length>0){let s=!1,n=[];for(let r of e)try{t.set(r.name.toUpperCase(),Ct(r.expr,t,r.pc,r.lastLabel)),s=!0}catch(i){if(qn(i))n.push(r);else throw new ht(i.message,r.orig,r.line,Et(r.line),r.file)}if(!s){let r=n[0];try{Ct(r.expr,t,r.pc,r.lastLabel)}catch(i){throw new ht(i.message,r.orig,r.line,Et(r.line),r.file)}return}e.length=0,e.push(...n)}}function Ui(t){let e=new Map,s=[],n=0,r="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:c,file:l}=t[o];try{for(let f of ds(a)){let h=gs(f);if(h.label){let u=h.label;if(u.startsWith("@")||u.startsWith(".")){if(!r)throw Error(`local label without preceding normal label: ${u}`);u=r+u}else if(!h.isEqu)r=h.label;if(h.isEqu){Yn(e,s,u,h.operands[0],n,r,c,a,l);continue}Ps(e,s,u,c,a,l),e.set(u.toUpperCase(),n)}if(!h.mnemonic)continue;let p=h.mnemonic.toUpperCase();if(p==="EQU")continue;if(p==="ORG"){n=Ct(h.operands[0],e,n,r);continue}if(p==="SECTION")continue;if(p==="END"){i=!0;break}if(p==="DB"){n+=Wn(h.operands);continue}if(p==="DW"){n+=h.operands.length*2;continue}if(p==="DS"){n+=Us(h.operands,e,n,r);continue}n+=Nn(p)}}catch(f){if(f instanceof ht)throw f;throw new ht(f.message,c,a,Et(a),l)}}return Kn(e,s),e}function Pi(t,e){let s=Fn(t,e),n=Ui(s),r=[],i=0,o="",a=!1;for(let c=0;c<s.length;c++){let{text:l,orig:f,file:h}=s[c];if(a){r.push({orig:f,file:h,prefix:"",display:l,bytes:[]});continue}try{let p=ds(l);for(let u=0;u<p.length;u++){let m=p[u],_=u===0?l:"",y=gs(m);if(y.label&&!y.label.startsWith("@")&&!y.label.startsWith(".")&&!y.isEqu)o=y.label;if(y.isEqu){let b=Ct(y.operands[0],n,i,o);r.push({orig:f,file:h,prefix:"="+$e(b),display:_,bytes:[]});continue}if(!y.mnemonic){if(y.label)r.push({orig:f,file:h,prefix:$e(i)+":",display:_,addr:i,bytes:[]});else if(u===0)r.push({orig:f,file:h,prefix:"",display:_,bytes:[]});continue}let k=y.mnemonic.toUpperCase();if(k==="ORG"){i=Ct(y.operands[0],n,i,o),r.push({orig:f,file:h,prefix:$e(i)+":",display:_,addr:i,bytes:[]});continue}if(k==="SECTION"){r.push({orig:f,file:h,prefix:"",display:_,bytes:[]});continue}if(k==="END"){r.push({orig:f,file:h,prefix:"",display:_,bytes:[]}),a=!0;break}if(k==="DS"){let b=Us(y.operands,n,i,o);r.push({orig:f,file:h,prefix:$e(i)+":",display:_,addr:i,bytes:[]}),i+=b;continue}let d=k==="DB"?Pn(y.operands,n,i,o):k==="DW"?Bn(y.operands,n,i,o):Un(k,y.operands,n,i,o);for(let b=0;b<d.length;b+=4){let g=d.slice(b,b+4),L=$e(i+b)+": "+g.map(Di).join(" ");r.push({orig:f,file:h,prefix:L,display:b===0?_:"",addr:i+b,bytes:g})}if(d.length===0)r.push({orig:f,file:h,prefix:$e(i)+":",display:_,addr:i,bytes:[]});i+=d.length}}catch(p){if(p instanceof ht)throw p;throw new ht(p.message,f,l,Et(l),h)}}return r}function Bs(t,e){return Pi(t,e).map((s)=>Hi(s.prefix,s.display)).join(`
`)}function Bi(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let n=e&65280,r=e&255;return n|r+t[s]&255}function Gn(t,e,s,n,r=0){if(n==="bin")return t;let i=n==="pki"||n==="gam",o=new Uint8Array((i?5:4)+t.length+r+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+r;let c=Bi(t);return o[a++]=230,o[a++]=c>>8&255,o[a++]=c&255,o}var At={k:"void"},it={k:"int",size:1,signed:!1},Ze={k:"int",size:1,signed:!0},q={k:"int",size:2,signed:!0},w={k:"int",size:2,signed:!1},ge={k:"int",size:4,signed:!0},le={k:"int",size:4,signed:!1},bs={k:"int",size:1,signed:!1,bool:!0},Dt=(t)=>({k:"ptr",to:t});function I(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return I(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var kt=(t)=>t.k==="int"||t.k==="ptr",K=(t)=>t.k==="int"&&t.size===4,Tt=(t)=>t.k==="int"&&t.signed;function me(t,e){if(t.k==="int"&&e.k==="int")return t.size===e.size&&t.signed===e.signed&&!t.bool===!e.bool;if(t.k==="ptr"&&e.k==="ptr")return me(t.to,e.to);if(t.k==="arr"&&e.k==="arr")return me(t.of,e.of)&&(t.n<0||e.n<0||t.n===e.n);if(t.k==="struct"&&e.k==="struct")return t.tag===e.tag;if(t.k==="func"&&e.k==="func"){if(!me(t.ret,e.ret))return!1;return!!t.old||!!e.old||!t.variadic===!e.variadic&&t.params.length===e.params.length&&t.params.every((s,n)=>me(s.t,e.params[n].t))}return t.k===e.k}function st(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return st(t.to)+"*";case"arr":return`${st(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${st(t.ret)}(${t.params.map((e)=>st(e.t)).join(", ")})`}}function De(t,e){if(K(e))return Tt(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(Tt(e))return(t&65535^32768)-32768;return t&65535}var C=(t,e=q)=>({k:"num",t:e,v:De(t,e)}),Je=(t)=>t.narrow!==void 0?1:I(t.t),Vn=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||I(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function F(t,e){let s=t.t,n=s.k==="int"?s.bool?[0,1]:s.size===4?s.signed?[-2147483648,2147483647]:[0,4294967295]:s.size===1?s.signed?[-128,127]:[0,255]:s.signed?[-32768,32767]:[0,65535]:[0,65535],r=(i,o)=>i>=n[0]&&o<=n[1]?[i,o]:n;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:t.off===0&&e?.has(t.s)?r(...e.get(t.s)):n;case"cast":return r(...F(t.e,e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return r(...F(t.r,e));case"sel":{let[i,o]=F(t.a,e),[a,c]=F(t.b,e);return r(Math.min(i,a),Math.max(o,c))}case"neg":{let[i,o]=F(t.e,e);return r(-o,-i)}case"lcmp":return[-1,1];case"bin":{let[i,o]=F(t.l,e),[a,c]=F(t.r,e);switch(t.op){case"+":return r(i+a,o+c);case"-":return r(i-c,o-a);case"*":{let l=[i*a,i*c,o*a,o*c];return r(Math.min(...l),Math.max(...l))}case"&":if(a>=0&&i>=0)return[0,Math.min(o,c)];if(a>=0)return[0,c];if(i>=0)return[0,o];return n;case"|":case"^":{if(i<0||a<0)return n;let l=1;while(l<=Math.max(o,c))l*=2;return r(0,l-1)}case"<<":return a===c&&a>=0&&a<32&&i>=0?r(i*2**a,o*2**a):n;case">>":return i>=0?a===c&&a>=0&&a<32?[Math.floor(i/2**a),Math.floor(o/2**a)]:[0,o]:n;case"/":return i>=0&&a>0?[Math.floor(i/c),Math.floor(o/a)]:n;case"%":return i>=0&&a>0?[0,Math.min(o,c-1)]:n}}}return n}function Ht(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var ye=(t,e)=>e(we(t,(s)=>ye(s,e)));function we(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function Pt(t,e){e(t);for(let s of Ht(t))Pt(s,e)}function J(t,e,s){if(!t)return;s?.(t);let n=(r)=>r&&Pt(r,e);switch(t.k){case"expr":n(t.e);break;case"if":n(t.c),J(t.a,e,s),J(t.b,e,s);break;case"while":case"do":n(t.c),J(t.body,e,s);break;case"for":J(t.init,e,s),n(t.c),n(t.step),J(t.body,e,s);break;case"block":t.list.forEach((r)=>J(r,e,s));break;case"return":n(t.e);break;case"switch":n(t.e),J(t.body,e,s);break;case"asm":t.args.forEach(n);break}}function Qt(t,e){let s=(r)=>ye(r,e),n=(r)=>Qt(r,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:n(t.a),b:t.b&&n(t.b)};case"while":case"do":return{...t,c:s(t.c),body:n(t.body)};case"for":return{...t,init:t.init&&n(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:n(t.body)};case"block":return{...t,list:t.list.map(n)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:n(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var ji=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function pt(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&kt(t.s.t)))return!0;return ji.has(t.k)||!!(t.t.vol&&t.k==="deref")||Ht(t).some(pt)}function z(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:vt("!=",t,C(0,t.t.k==="ptr"?w:t.t))};if(t.k==="num")return C(t.v,e);if(t.k==="addr"&&I(e)===2)return{...t,t:e};if(I(t.t)===2&&I(e)===2&&t.k==="cast"&&I(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(K(t.t)){if(t.k==="cast"&&K(e))return z(t.e,e);if(!K(e)){if(t.k==="cast"&&kt(t.e.t))return z(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return z(N(t.op,z(t.l,w),z(t.r,w),w),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return z(t.r.v>15&&!pt(t.l)?C(0,w):N("<<",z(t.l,w),t.r,w),e);if(t.k==="neg"||t.k==="not")return z({...t,e:z(t.e,w),t:w},e);if(t.k==="sel")return{...t,a:z(t.a,e),b:z(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function Zn(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return w;if(t.every(([e,s])=>e>=-32768&&s<=32767))return q}function Ne(t,e,s,n){let r=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let c=e.v,l=s.v,f=r?l&255:0;switch(t){case"+":return C(c+l,n);case"-":return C(c-l,n);case"*":return C(Math.imul(c,l),n);case"&":return C(c&l,n);case"|":return C(c|l,n);case"^":return C(c^l,n);case"<<":return C(f>31?0:c<<f,n);case">>":return C(Math.floor(c/2**Math.min(f,40)),n);case"/":if(l)return C(Math.trunc(c/l),n);break;case"%":if(l)return C(c%l,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:n},o=s.k==="num"&&s.v>=0&&s.v<16;if(!r||o){let c=Zn(F(e),F(i),...r?[]:[F(s)]);if(c&&(c===w||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return z(N(t,z(e,c),r?s:z(s,c),c),n)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return Ne("+",e,C(-a,n),n);if(t==="+"||t==="|"||t==="^"||r){if(a===0)return z(e,n)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return Ne("+",e.l,C(e.r.v+a,n),n);if(t==="*"&&a===0&&!pt(e))return C(0,n);if((t==="*"||t==="/")&&a===1)return z(e,n);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return Ne("<<",e,C(Math.log2(a)),n);if(F(e)[0]>=0||!Tt(n)){if(t==="/")return Ne(">>",e,C(Math.log2(a)),n);if(t==="%")return Ne("&",e,C(a-1,n),n)}}if(t==="&"&&a===0&&!pt(e))return C(0,n);if(t==="&"&&(a|0)===-1)return z(e,n);return i}function N(t,e,s,n){if(K(n))return Ne(t,e,s,n);if(e.k==="num"&&s.k==="num"){let r=e.v,i=s.v,o=i&65535;switch(t){case"+":return C(r+i,n);case"-":return C(r-i,n);case"*":return C(Math.imul(r,i),n);case"&":return C(r&i,n);case"|":return C(r|i,n);case"^":return C(r^i,n);case"<<":return C(o>15?0:r<<o,n);case">>":return C(o>15?r<0?-1:0:r>>o,n);case"/":if(i)return C(Math.trunc(r/i),n);break;case"%":if(i)return C(r%i,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return N("+",e,C(-s.v,q),n);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return z(e,n);if(e.k==="addr")return{...e,t:n,off:e.off+s.v};let r=ks(e);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return N("+",r.l,C(r.r.v+s.v),n)}else{let r=ks(e),i=ks(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("+",e,i.l,n),i.r,n);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return N("+",N("+",r.l,s,n),r.r,n)}if(s.k==="num"){let r=s.v&65535;if(t==="*"){if(r===0)return pt(e)?{k:"comma",l:e,r:C(0,n),t:n}:C(0,n);if(r===1)return z(e,n);let i=ks(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("*",i.l,s,n),C(i.r.v*s.v),n);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return N("*",i.l,C(Math.imul(i.r.v,s.v)),n);if((r&r-1)===0)return N("<<",e,C(Math.log2(r)),n)}if(t==="<<"||t===">>"){if(r===0)return z(e,n);if(t==="<<"&&r>15&&!pt(e))return C(0,n)}if((t==="/"||t==="%")&&s.v>0&&(F(e)[0]>=0||!Tt(n))&&(r&r-1)===0)return t==="/"?N(">>",e,C(Math.log2(r)),n):N("&",e,C(r-1),n);if(t==="&"){if(r===0&&!pt(e))return C(0,n);let[i,o]=F(e);if(r===65535||i>=0&&(r+1&r)===0&&o<=r)return z(e,n)}if((t==="|"||t==="^")&&r===0)return z(e,n);if(t==="/"&&s.v===1)return z(e,n)}return{k:"bin",op:t,l:e,r:s,t:n}}function ks(t){while(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var Wi={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},js={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function vt(t,e,s){if(e.k==="num"&&s.k!=="num")return vt(Wi[t],s,e);let[n,r]=F(e),[i,o]=F(s);if(!pt(e)&&!pt(s)){let a=C(1),c=C(0);if(r<i)return t==="<"||t==="<="||t==="!="?a:c;if(n>o)return t===">"||t===">="||t==="!="?a:c;if(r<=i&&t==="<=")return a;if(r<=i&&t===">")return c;if(n>=o&&t===">=")return a;if(n>=o&&t==="<")return c;if(n===r&&i===o&&n===i)return t==="=="||t==="<="||t===">="?a:c}if(K(e.t)){let a=Zn([n,r],[i,o]);if(a)return vt(t,z(e,a),z(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return vt(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return vt("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&n>=0)return vt("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&n>=0)return vt("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:Ee(a)}return{k:"cmp",op:t,l:e,r:s,t:q}}function Ee(t){if(t.k==="num")return C(t.v?0:1);if(t.k==="cmp")return{...t,op:js[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:q}}var Z=1;var Ys=8,te=16;var ke=256,Se=512,Bt=6,nt=24,Y=96,dt=384,oe=511,jt={a:1,b:2,c:4,d:8,e:16,h:32,l:64},ne={b:6,d:24,h:96,sp:0,psw:385},bt={...jt,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},Ot=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function _s(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return Ot(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var xs="m",er=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),Ks=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),qs={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},Gs={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},Kt=(t)=>t.op[0]==="j"&&t.op!=="jmp",vs=(t)=>t.op[0]==="r"&&t.op.slice(1)in qs;var Qe=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",Ws=(t)=>t===void 0?0:t===xs?96:jt[t]??0,Xs=(t)=>t===void 0||t===xs?0:jt[t]??0,Jn=new WeakMap;function $t(t){let e=Jn.get(t);if(!e)Jn.set(t,e=Xi(t));return e}function Xi(t){let{op:e,a:s,b:n}=t,r=(i,o)=>({uses:i,defs:o});if(e==="nop")return r(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return r(0,0);if(e==="save")return r(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return r(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return r(Ws(n)|(s===xs?96:0),Xs(s));if(e==="mvi")return r(s===xs?96:0,Xs(s));if(e==="lxi")return r(0,ne[s]);if(e==="lda")return r(0,1);if(e==="sta")return r(1,0);if(e==="lhld")return r(0,96);if(e==="shld")return r(96,0);if(e==="ldax")return r(ne[s],1);if(e==="stax")return r(1|ne[s],0);if(e==="xchg")return r(120,120);if(e==="xthl")return r(96,96);if(er.has(e)){let i=1|Ws(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return r(i,(e==="cmp"?0:1)|384)}if(Ks.has(e))return r(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return r(Ws(s),Xs(s)|128);if(e==="inx"||e==="dcx")return r(ne[s],ne[s]);if(e==="dad")return r(96|ne[s],352);if(e==="rlc"||e==="rrc")return r(1,257);if(e==="ral"||e==="rar")return r(257,257);if(e==="cma")return r(1,1);if(e==="daa")return r(385,385);if(e==="stc")return r(0,256);if(e==="cmc")return r(256,256);if(e==="push")return r(s==="psw"&&t.asm===void 0?1:ne[s],0);if(e==="pop")return r(0,ne[s]);if(e==="sphl")return r(96,0);if(e==="pchl")return t.targets?r(96,0):r(511,511);if(e==="in")return r(0,1);if(e==="out")return r(1,0);if(e==="jmp")return r(t.uses??0,t.defs??0);if(e==="ret")return r(t.uses??0,0);if(e==="call")return r(t.uses??511,t.defs??511);if(Kt(t))return r((qs[e.slice(1)]??384)|(t.uses??0),t.defs??0);if(vs(t))return r((qs[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return r(0,0);return r(511,511)}var Qn={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function Vs(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in Qn)return Qn[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(er.has(t.op))return t.a==="m"?7:4;if(Ks.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(Kt(t))return 10;if(vs(t))return 8;return 4}var qi=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function He(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(qi.has(t.op)||Kt(t))return 3;if(t.op==="mvi"||Ks.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var Yi=3,ys=(t)=>t.reduce((e,s)=>e+Vs(s)+Yi*He(s),0);function Zs(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=$t(t);return e&~s.defs|s.uses}var tr=new WeakMap;function sr(t){let e=tr.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,n=0;for(let r=t.length-1;r>=0;r--){let i=t[r],o=$t(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,n);else if(Qe(i))n=s.get(i.to??"")??0;else if(Kt(i))n|=s.get(i.to)??0;n=Zs(i,n)}e.exposed=n,tr.set(t,e)}return e}var ae=(t)=>sr(t).defs,ws=(t)=>sr(t).exposed;function nr(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(_s(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(_s(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var v=(t,e,s)=>({op:t,a:e,b:s}),x=(t,e)=>({op:"mov",a:t,b:e}),rt=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),ft=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),mt=(t,e)=>({op:t,imm:{n:e&255}}),xt=(t)=>({op:"label",to:t}),at=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var Ue=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{Ue.set(t,96+e),Ue.set(t.toLowerCase(),96+e)});Ue.set("Ё",101);Ue.set("ё",101);var Ki={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Ki))Ue.set(t,e);function rr(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return Ue.get(t)}class Mt extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var Gi=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],Vi={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63},ir={"<:":"[",":>":"]","<%":"{","%>":"}","%:":"#"};function Zi(t){let e=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)$/.exec(t);if(!e)return{bad:/^(\d+\.|\.\d|\d+[eE])/.test(t)?"floating point is not supported":`bad number ${t}`};let s=e[1],n=s.length>1&&/^0\d/.test(s);if(n&&/[89]/.test(s))return{bad:`bad digit in the octal number ${s}`};let r=n?parseInt(s,8):Number(s);if(r>4294967295)return{bad:`${s} does not fit in 32 bits`};if(/ll/i.test(e[2]))return{bad:"long long is not supported"};let i=/u/i.test(e[2]),o=s[0]!=="0"&&!i,a=/l/i.test(e[2])||r>65535||o&&r>32767;return{v:r,uns:i||r>(a?2147483647:32767),long:a}}function be(t,e,s={}){let n=[],r=t;if(/\\\r?\n/.test(t)){let _=0;r=t.replace(/\\\r?\n/g,(y,k)=>(n.push({at:k-_,size:y.length}),_+=y.length,""))}let i=0,o=0,a=[],c=0,l=1,f=!0,h=!1,p=(_)=>{throw new Mt(_,e,l)},u=(_,y=l)=>{a.push({..._,file:e,line:y,first:f,space:h}),f=!1,h=!1},m=(_)=>{let y=[];for(let k=0;k<_.length;){if(_[k]==="\\"){let g=/^\\(?:x([0-9a-fA-F]{1,2})|([0-7]{1,3})|(.))/.exec(_.slice(k,k+4)),L=g[1]?parseInt(g[1],16):g[2]?parseInt(g[2],8)&255:Vi[g[3]];if(L===void 0)return{data:y,bad:g[3]==="x"?"bad \\x escape":`unknown escape \\${g[3]}`};y.push(L),k+=g[0].length;continue}let d=String.fromCodePoint(_.codePointAt(k)),b=rr(d,!!s.upper);if(b===void 0)return{data:y,bad:`character "${d}" is not in the RK86 character set`};y.push(b),k+=d.length}return{data:y}};while(c<r.length){for(;i<n.length&&n[i].at<=c;i++)o+=n[i].size,l++;let _=r[c];if(_===`
`){if(!f&&a.at(-1).line!==l)a.at(-1).end=l;c++,l++,f=!0,h=!0;continue}if(_===" "||_==="\t"||_==="\r"||_==="\f"||_==="\uFEFF"){c++,h=!0;continue}if(r.startsWith("//",c)){while(c<r.length&&r[c]!==`
`)c++;continue}if(r.startsWith("/*",c)){let b=r.indexOf("*/",c+2);if(b<0)p("comment is not closed");for(;c<b;c++)if(r[c]===`
`)l++;c=b+2,h=!0;continue}let y=/^[A-Za-z_]\w*/.exec(r.slice(c,c+128));if(y){let b=y[0];c+=b.length;let g=a.at(-1)?.s==="#"&&a.at(-1)?.first;if((b==="asm"||b==="__asm")&&!g){let L=/^\s*\{/.exec(r.slice(c));if(L){let T=c+L[0].length+o;for(let M=i;M<n.length&&n[M].at<=c+L[0].length;M++)T+=n[M].size;let U=T,Q=1,P="";for(;T<t.length;T++){let M=t[T];if(P){if(M===`
`)P="";else if(M==="\\")T++;else if(M===P)P=""}else if(M===";"||t.startsWith("//",T)){while(T<t.length&&t[T]!==`
`)T++;T--}else if(M==="'"||M==='"')P=M;else if(M==="#"&&/\n[ \t]*$/.test(t.slice(Math.max(U,T-40),T))&&/^#[ \t]*(if|el|endif)/.test(t.slice(T,T+40)))break;else if(M==="{")Q++;else if(M==="}"&&--Q===0)break}if(Q){u({k:"id",s:b,bad:"asm block is not closed"});continue}let G=(M,S)=>t.slice(M,S).split(`
`).length-1,tt=l+G(c+o,U);l=tt+G(U,T),u({k:"asm",s:t.slice(U,T).replace(/\\\r?\n/g,`
`)},tt);for(;i<n.length&&n[i].at+o<T;i++)o+=n[i].size;c=T+1-o;continue}}u({k:"id",s:b});continue}if(y=/^\.?\d(?:[\w.]|(?<=^[\d.]+[eE])[-+])*/.exec(r.slice(c,c+128)),y){c+=y[0].length,u({k:"num",s:y[0],...Zi(y[0])});continue}if(_==='"'||_==="'"){let b=r.indexOf(`
`,c)<0?r.length:r.indexOf(`
`,c),g=c+1;while(g<b&&r[g]!==_)g+=r[g]==="\\"?2:1;if(g>=b){u({k:"op",s:r.slice(c,b),bad:`missing ${_}`}),c=b;continue}let{data:L,bad:T}=m(r.slice(c+1,g)),U=r.slice(c,++g);if(c=g,_==='"')u({k:"str",s:U,data:L,bad:T});else u({k:"chr",s:U,v:L[0],bad:T??(L.length===1?void 0:"a character constant must hold one character")});continue}let k=r.slice(c,c+2),d=Gi.find((b)=>r.startsWith(b,c))??(k in ir?k:String.fromCodePoint(r.codePointAt(c)));c+=d.length,u({k:"op",s:ir[d]??d,bad:/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(d)?void 0:`unexpected character "${d}"`})}return a}class _e extends Error{}var Ji=["a","e","c","l","d","b"],Qi=["hl","de","bc"];function or(t,e){let s=0;for(let n of t.params)if(n.reg)s|=bt[n.reg];return t.params.map((n,r)=>{if(n.reg)return{r:n.reg};let i=(I(n.t)===1?Ji.slice(0,3):Qi).find((o)=>!(bt[o]&s));if(!i)return{slot:e?.def?.params[r]};return s|=bt[i],{r:i}})}function ts(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(I(t.ret)===1?"a":"hl")}var Pe={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},to={__mul:{uses:Y|nt,defs:Z|Y|dt,extra:500},__mul8:{uses:Z|nt,defs:Z|nt|Y|dt,extra:300},__udiv:{uses:Y|nt,defs:Z|nt|Y|dt,extra:750},__sdiv:{uses:Y|nt,defs:Z|nt|Y|dt,extra:850},__smod:{uses:Y|nt,defs:Z|nt|Y|dt,extra:850},__sdivmod:{uses:Y|nt,defs:Z|nt|Y|dt,extra:900},__div8:{uses:Z|te,defs:Z|Ys|dt,extra:400},__shl:{uses:Y|Z,defs:Z|Y|dt,extra:80},__shr:{uses:Y|Z,defs:Z|Y|te|dt,extra:200},__sar:{uses:Y|Z,defs:Z|Y|te|dt,extra:220},__shl8:{uses:Z|te,defs:Z|te|dt,extra:80},__shr8:{uses:Z|te,defs:Z|te|dt,extra:100},__scmp:{uses:Y|nt,defs:Z|dt,extra:40},__copy:{uses:Y|nt|Bt,defs:Z|Bt|nt|Y|dt,extra:500},__mulw:{uses:Y|nt,defs:Z|nt|Y|dt,extra:900},__mulsw:{uses:Y|nt,defs:Z|nt|Y|dt,extra:1050}},eo={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},Ut=(t)=>({op:"call",to:t,pure:t!=="__copy",...to[t]}),ar=~Bt,_t=(t)=>{let[e,s]=F(t);return e>=0&&s<=255},cr=(...t)=>t.every(_t)||t.every((e)=>F(e)[0]>=-128&&F(e)[1]<=127),Js=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,re=(t)=>{while(t.k==="cast"&&!Js(t)&&t.t.k!=="void")t=t.e;return t},Rt=(t)=>{while(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2)t=t.e;return t},Wt=(t)=>t.k==="sym"?t.s.narrow!==void 0||I(t.t)===1:I(t.t)===1,lr=0,It=()=>"l_"+ ++lr,fr=()=>void(lr=0);class Qs{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,n){this.prog=t;this.info=e;this.alloc=s;this.compiled=n;this.def=e.def,this.ft=e.sym.t;for(let r of s.values())this.allocMask|=bt[r];for(let r of this.def.locals)if(!r.escaped&&!s.has(r))this.slots.set(r.asm,Je(r))}fail(t){throw new Mt(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let n of t){if(!n)continue;let r=ys(n);if(r<s)e=n,s=r}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(ae(t)&ws(e)&ar)===0}keeps(t,e){return(ae(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=Vn(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=re(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[rt("a",t.v)];case"addr":return[rt("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[x("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:ke},v("sbb","a"),mt("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),x("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:Z}]:[x("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),v("cma"),v("inr","a")];case"not":return[...this.g8(t.e),v("cma")];case"cast":if(Js(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return this.callFor(t,1);case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",Y|nt,80)];case"sign":return[...this.high(t.e),v("ral"),v("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=Rt(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let n=(r)=>Array.from({length:Math.abs(s.d)},()=>v(s.d>0?"inx":"dcx",r));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...n("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{...x("a","m"),vol:e},...n("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{...x("a","m"),vol:e}]}high(t){if(t=Rt(t),this.home(t)==="bc")return[x("a","b")];if(t.k==="sym"&&!Wt(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),x("a","h")]}operand(t,e,s){let n=Pe[t],r=re(s),i=[];if(r.k==="num"){let c=r.v&255;if(t==="+"&&c===1&&e.length)i.push([...e,v("inr","a")]);if(t==="+"&&c===255&&e.length)i.push([...e,v("dcr","a")]);return i.push([...e,mt(n.imm,c)]),i}let o=this.home(r);if(o)return[[...e,v(n.reg,o==="bc"?"c":o)]];if(r.k==="reg"&&r.r!=="cy"&&r.r!=="zf"&&r.r!=="sp"){let c=r.r.at(-1);if(c!=="a"&&this.keeps(e,jt[c]))return[[...e,v(n.reg,c)]]}if(r.k==="sym")i.push([...e,ft("h",this.addrImm(r)),{...v(n.reg,"m"),mem:this.mem(r,1),vol:this.mem(r).vol}]);if(r.k==="deref"){let c=this.g16(r.p);i.push(this.keeps(c,Z)&&this.after(e,c)&&[...e,...c,{...v(n.reg,"m"),vol:r.t.vol}])}let a=this.g8(r);if(this.after(a,e))i.push(this.keeps(e,te)&&[...a,x("e","a"),...e,v(n.reg,"e")]),i.push(this.keeps(e,Ys)&&[...a,x("d","a"),...e,v(n.reg,"d")]),i.push([...a,v("push","psw"),...e,v("pop","d"),v(n.reg,"d")]);if(this.after(e,a))i.push([...e,v("push","psw"),...a,x("e","a"),v("pop","psw"),v(n.reg,"e")]);return i}alu(t,e,s){let n=this.operand(t,this.g8(e),s);if(Pe[t].comm&&re(s).k!=="num")n.push(...this.operand(t,this.g8(s),e));return this.best(n)}byteWise({op:t,l:e,r:s}){if(t in Pe||t==="<<")return!0;if(t===">>")return _t(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||F(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return _t(e)&&_t(s)}byteBin(t){let{op:e,l:s,r:n}=t,r=()=>[...this.g16(t),x("a","l")];if(e in Pe)return this.alu(e,s,n);if(e==="<<"||e===">>"){if(n.k!=="num"){if(e===">>"&&!_t(s))return r();return[...this.pairAE(s,n),Ut(e==="<<"?"__shl8":"__shr8")]}let i=n.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),rt("a",0)]:[...o,...Array.from({length:i},()=>v("add","a"))];if(_t(s))return i>7?[...this.void(s),rt("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||F(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return r()}if(e==="*"){let i=[];if(n.k==="num"){let o=n.v&255,a=[...this.g8(s)],c=o.toString(2).slice(1);if(c.includes("1"))a.push(x("e","a"));for(let l of c)if(a.push(v("add","a")),l==="1")a.push(v("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(r());return this.best(i)}if(_t(s)&&_t(n))return[...this.pairAE(s,n),Ut("__div8"),...e==="%"?[x("a","d")]:[]];return r()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>v(e?"rlc":"rrc")),mt("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),n=this.g8(e),r=re(e),i=r.k==="num"?[rt("e",r.v)]:this.home(r)?[x("e",this.home(r).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,te)&&this.after(n,s)&&[...n,x("e","a"),...s],this.after(s,n)&&[...s,v("push","psw"),...n,x("e","a"),v("pop","psw")]])}select(t,e){let s=It(),n=It();return[...this.cond(t.c,s,!1),...e(t.a),at("",n),xt(s),...e(t.b),xt(n)]}materialize(t){let e=It(),s=this.cond(t,e,!0),n=s.at(-1);if(n&&Kt(n)&&n.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(n.op==="jc")return[...i,v("sbb","a"),mt("ani",1)];if(n.op==="jnc")return[...i,v("sbb","a"),v("inr","a")];return[...i,rt("a",1),n,v("dcr","a"),xt(e)]}let r=It();return[...s,v("xra","a"),at("",r),xt(e),rt("a",1),xt(r)]}g16(t){t=Rt(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(F(t)[0]>=0)return[x("l","a"),rt("h",0)];return[x("l","a"),v("ral"),v("sbb","a"),x("h","a")]}word(t){if(Wt(t)){let e=this.home(t);if(e&&F(t)[0]>=0)return[x("l",e),rt("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&F(t)[0]>=0)s.push([...this.g16(t.p),{...x("l","m"),vol:t.t.vol},rt("h",0)]);return this.best(s)}switch(t.k){case"num":return[ft("h",t.v)];case"addr":return[ft("h",this.addrImm(t))];case"sym":return this.home(t)?[x("h","b"),x("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol,s=[[...this.g16(t.p),{...x("a","m"),vol:e},v("inx","h"),{...x("h","m"),vol:e},x("l","a")]],n=Rt(t.p);if(n.k==="inc"&&n.post&&n.d===2&&this.home(n.l)==="bc")s.push([{op:"ldax",a:"b",vol:e},v("inx","b"),x("l","a"),{op:"ldax",a:"b",vol:e},v("inx","b"),x("h","a")]);let r=this.popWord(t);if(r)s.push([...r,v("xchg")]);return this.best(s)}case"reg":{if(t.r==="hl")return[{op:"nop",uses:Y}];if(t.r==="sp")return[ft("h",0),v("dad","sp")];return[x("h",t.r[0]),x("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),v("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return this.callFor(t,2);case"sign":return[...this.g8(t),x("l","a"),x("h","a")];case"bin":{let e=this.wordBin(t);if(_t(t)&&this.byteWise(t))e.push([...this.g8(t),x("l","a"),rt("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[x("a","h"),v("cma"),x("h","a"),x("a","l"),v("cma"),x("l","a")]}inDE(t){if(t=Rt(t),t.k==="cast"&&I(t.t)===2){let n=t;while(n.k==="cast"&&I(n.t)===2)n=n.e;if(I(n.t)===1)t=n}if(t.k==="num")return[[ft("d",t.v)]];if(t.k==="addr")return[[ft("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:nt}]];let e=this.home(t);if(e==="bc")return[[x("d","b"),x("e","c")]];if(e&&F(t)[0]>=0)return[[x("e",e),rt("d",0)]];let s=[[...this.g16(t),v("xchg")]];if(Wt(t)&&F(t)[0]>=0)s.push([...this.g8(t),x("e","a"),rt("d",0)]);else if(Wt(t))s.push([...this.g8(t),x("e","a"),v("ral"),v("sbb","a"),x("d","a")]);else if(_t(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),x("e","a"),rt("d",0)]);if(t.k==="deref"&&!Wt(t)){let n=t.t.vol;s.push([...this.g16(t.p),{...x("e","m"),vol:n},v("inx","h"),{...x("d","m"),vol:n}]);let r=this.popWord(t);if(r)s.push(r)}return s}popWord(t,e="e",s="d"){let n=Rt(t.p);if(n.k!=="inc"||!n.post||n.d!==2||n.l.k!=="sym"||this.home(n.l))return;let r=t.t.vol,i=this.mem(n.l);return[{op:"lhld",mem:i},{...x(e,"m"),vol:r},v("inx","h"),{...x(s,"m"),vol:r},v("inx","h"),{op:"shld",mem:i}]}two(t,e,s=!1){let n=[],r=(i,o)=>{let a=this.g16(i),c=this.g16(o);for(let l of this.inDE(o))n.push(this.keeps(a,nt)&&this.after(l,a)&&[...l,...a]),n.push(this.keeps(l,Y)&&this.after(a,l)&&[...a,...l]);n.push(this.after(a,c)&&[...a,v("push","h"),...c,v("xchg"),v("pop","h")]),n.push(this.after(c,a)&&[...c,v("push","h"),...a,v("pop","d")]),n.push(this.keeps(c,nt)&&this.after(a,c)&&[...a,v("xchg"),...c,v("xchg")])};if(r(t,e),s)r(e,t);return this.best(n)}wordBin(t){let{op:e,l:s,r:n}=t,r=[],i=n.k==="num"?n.v&65535:-1,o=(a,c=a)=>[x("a","l"),v(a,"e"),x("l","a"),x("a","h"),v(c,"d"),x("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),c=(i^32768)-32768;if(Math.abs(c)<=4)r.push([...a,...Array.from({length:Math.abs(c)},()=>v(c>0?"inx":"dcx","h"))]);if((i&255)===0)r.push([...a,x("a","h"),mt("adi",i>>8),x("h","a")]);return r.push([...a,ft("d",i),v("dad","d")]),r}if(this.home(Rt(n))==="bc")r.push([...this.g16(s),v("dad","b")]);if(this.home(Rt(s))==="bc")r.push([...this.g16(n),v("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&I(s.s.t)<=256&&_t(n)){let a=this.home(re(n));r.push([...a?[x("l",a.at(-1))]:[...this.g8(n),x("l","a")],rt("h",{...this.addrImm(s),part:"hi"})])}return r.push([...this.two(s,n,!0),v("dad","d")]),r}case"-":return[[...this.two(s,n),...o("sub","sbb")]];case"&":case"|":case"^":{let a=Pe[e];if(i<0){if(_t(n)||_t(s)){let[l,f]=_t(n)?[s,n]:[n,s],h=[x("a","l"),v(a.reg,"e"),x("l","a")];if(e!=="&")r.push([...this.two(l,f),...h])}return r.push([...this.two(s,n,!0),...o(a.reg)]),r}let c=(l,f)=>{if(e==="&"?f===255:f===0)return[];if(e==="&"&&f===0)return[rt(l,0)];if(e==="|"&&f===255)return[rt(l,255)];return[x("a",l),mt(a.imm,f),x(l,"a")]};return[[...this.g16(s),...c("l",i&255),...c("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,n),Ut("__shl")]];if(i>15)return[[...this.void(s),ft("h",0)]];if(i>=8)r.push([...this.g8({k:"bin",op:"<<",l:s,r:C(i-8),t:w}),x("h","a"),rt("l",0)]);return r.push([...this.g16(s),...Array.from({length:i},()=>v("dad","h"))]),r}case">>":{let a=F(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,n),Ut(a?"__sar":"__shr")]];let c=this.g16(s);if(i>15&&!a)return[[...this.void(s),ft("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),x("l","a"),rt("h",0)]];if(i===7)r.push([...c,v("dad","h"),x("l","h"),v("sbb","a"),mt("ani",1),x("h","a")]);let l=[x("a","h"),v("ora","a"),v("rar"),x("h","a"),x("a","l"),v("rar"),x("l","a")];if(i<=3)r.push([...c,...Array.from({length:i},()=>l).flat()])}else{if(i===8)r.push([...this.high(s),x("l","a"),v("ral"),v("sbb","a"),x("h","a")]);if(i>=15)r.push([...this.high(s),v("ral"),v("sbb","a"),x("l","a"),x("h","a")]);let l=[x("a","h"),v("ral"),x("a","h"),v("rar"),x("h","a"),x("a","l"),v("rar"),x("l","a")];if(i<=2)r.push([...c,...Array.from({length:i},()=>l).flat()])}return r.push([...c,rt("a",Math.min(i,15)),Ut(a?"__sar":"__shr")]),r}case"*":{if(i>0){let l=i.toString(2).slice(1),f=[...this.g16(s)];if(l.includes("1"))f.push(x("d","h"),x("e","l"));for(let h of l)if(f.push(v("dad","h")),h==="1")f.push(v("dad","d"));r.push(f)}let[a,c]=_t(s)?[s,n]:[n,s];if(_t(a)){let l=this.g8(a);for(let f of this.inDE(c)){if(this.keeps(l,nt)&&this.after(f,l))r.push([...f,...l,Ut("__mul8")]);if(this.keeps(f,Z)&&this.after(l,f))r.push([...l,...f,Ut("__mul8")])}if(this.after(l,this.g16(c)))r.push([...l,v("push","psw"),...this.g16(c),v("xchg"),v("pop","psw"),Ut("__mul8")])}return r.push([...this.two(s,n,!0),Ut("__mul")]),r}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(F(s)[0]<0||F(n)[0]<0),c=this.two(s,n);if(a)return[[...c,Ut(e==="/"?"__sdiv":"__smod")]];return[[...c,Ut("__udiv"),...e==="%"?[v("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),n=this.g8(e);return this.best([this.keeps(s,Z)&&this.after(n,s)&&[...n,...s],this.keeps(n,Y)&&this.after(s,n)&&[...s,...n],this.after(s,n)&&[...s,v("push","h"),...n,v("pop","h")]])}cond(t,e,s){let n=(r)=>[...r,at(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[at("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let r=It();return[...this.cond(t.l,r,!s),...this.cond(t.r,e,s),xt(r)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(Js(t)||I(t.t)>=I(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:js[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:ke},at(s?"c":"nc",e)];if(t.r==="zf")return[at(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&Wt(t.l))return n(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return n([...this.inc(t,0),x("a","b"),v("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return n([...this.high(t.l),mt("ani",t.r.v>>8&255)]);break}return n(this.test(t))}test(t){if(t=Rt(t),this.home(t)==="bc")return[x("a","b"),v("ora","c")];if(cr(t)||Wt(t))return[...this.g8(t),v("ora","a")];return[...this.g16(t),x("a","h"),v("ora","l")]}compare(t,e,s,n){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,n);if(t==="=="||t==="!="){let a=at(t==="=="?"z":"nz",n);if(s.k==="num"&&s.v===0)return[...this.test(e),a];if(cr(e,s))return[...this.best([this.alu("cmp",e,s),re(s).k!=="num"&&this.alu("cmp",s,e)]),a];let c=[];if(s.k==="num"){let l=this.g16(e),f=s.v&65535;if(f<256)c.push([...l,x("a","l"),mt("xri",f),v("ora","h")]);if(f===65535)c.push([...l,x("a","h"),v("ana","l"),v("inr","a")]);if(65536-f<=3)c.push([...l,...Array.from({length:65536-f},()=>v("inx","h")),x("a","h"),v("ora","l")]);c.push([...l,ft("d",-f),v("dad","d"),x("a","h"),v("ora","l")])}else{let l=Rt(s).k==="addr"?s:e,f=l===s?e:s,[h,p]=this.halves(l,"xri");if(h)c.push([...this.g16(f),x("a","l"),h,x("l","a"),x("a","h"),p,v("ora","l")]);c.push([...this.two(e,s,!0),x("a","l"),v("xra","e"),x("l","a"),x("a","h"),v("xra","d"),v("ora","l")])}return[...this.best(c),a]}if(s.k==="num"&&(t===">"||t==="<=")){let a=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===a)return t===">"?this.void(e):[...this.void(e),at("",n)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let r=e.t.k==="int"&&e.t.signed&&(F(e)[0]<0||F(s)[0]<0);if(_t(e)&&_t(s)){let a=[];if(t==="<"||t===">=")a.push([...this.alu("cmp",e,s),at(t==="<"?"c":"nc",n)]);else a.push([...this.alu("cmp",s,e),at(t===">"?"c":"nc",n)]);return this.best(a)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,n);let i=this.byteCompare(t,e,s,n),o=this.wideCompare(t,e,s,n,r);return i?this.best([i,o]):o}halves(t,e,s=e){let n=Rt(t);if(n.k!=="addr"||n.s.local)return[void 0,void 0];let r=this.addrImm(n);return[{op:e,imm:{...r,part:"lo"}},{op:s,imm:{...r,part:"hi"}}]}byteCompare(t,e,s,n){let r=(u)=>{if(_t(u))return{b:u,k:0};let m=Rt(u);if(m.k!=="bin"||m.op!=="+"&&m.op!=="-"||m.r.k!=="num"||!_t(m.l))return;let _=((m.r.v&65535^32768)-32768)*(m.op==="-"?-1:1);if(Math.abs(_)>255||_<0&&!(u.t.k==="int"&&u.t.signed))return;return{b:m.l,k:_}},i=r(e),o=r(s);if(!i||!o||i.k===0&&o.k===0)return;let a=i.k-o.k;if(Math.abs(a)>255)return;let c=It(),l=at("c",a>0===(t==="<")?c:n),f=[...this.g8(i.b)];if(a!==0)f.push(mt(a>0?"adi":"sui",Math.abs(a)),l);let h=(u)=>{if(!u)return!1;let m=0;for(let _ of u){if(_===l)return m===0;if(_.op==="push")m++;if(_.op==="pop")m--}return!0},p=this.operand("cmp",f,o.b).filter(h);if(!p.length)return;return[...this.best(p),at(t==="<"?"c":"nc",n),xt(c)]}wideCompare(t,e,s,n,r){if(s.k==="num"){if(r&&s.v===0)return[...Wt(re(e))&&F(re(e))[0]<0&&F(e)[0]>=-128&&F(e)[1]<=127?this.g8(e):this.high(e),v("ora","a"),at(t==="<"?"m":"p",n)];let h=this.g16(e),p=r?[x("a","h"),mt("xri",128),x("h","a")]:[],u=(s.v^(r?32768:0))&65535;if(u===0)return t==="<"?this.void(e):[...this.void(e),at("",n)];let m=[[...h,...p,ft("d",-u),v("dad","d"),at(t==="<"?"nc":"c",n)]],_=at(t==="<"?"c":"nc",n);if(m.push([...h,...p,x("a","l"),mt("sui",u),x("a","h"),mt("sbi",u>>8),_]),(u&255)===0)m.push([...this.high(e),...r?[mt("xri",128)]:[],mt("cpi",u>>8),_]);return this.best(m)}let i=this.two(e,s),o=at(t==="<"?"c":"nc",n),a=(h,p,u=this.two(h,p))=>[...u,x("a","l"),v("sub","e"),x("a","h"),v("sbb","d"),o];if(!r){let[h,p]=this.halves(s,"sui","sbi");return this.best([a(e,s,i),h&&[...this.g16(e),x("a","l"),h,x("a","h"),p,o]])}let c=-Math.min(F(e)[0],F(s)[0]),l=c<=3&&Math.max(F(e)[1],F(s)[1])+c<=65535,f=(h)=>N("+",z(h,w),C(c,w),w);return this.best([[...i,Ut("__scmp"),o],l&&a(f(e),f(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!pt(t))return[];let e=It();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),xt(e)]}}if(!pt(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return Wt(t)?this.g8(t):this.g16(t);return Ht(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:Z|nt|Y|dt,extra:s}}longOp({op:t,l:e,r:s}){let{name:n,r,extra:i}=eo[t];if(!s)return[...this.g16(e),this.longCall(n,Y,i)];if(r==="count")return[...this.shiftArgs(e,s),this.longCall(n,Y|Z,i)];return[...this.two(e,s),this.longCall(n,Y|nt,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let n=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[x("b","h"),x("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),Ut(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...n(e),v("xchg"),...n(s)]}divmod(t){let e=(s,n)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let r=this.home(s);if(Wt(s))return[...n?[]:[x("a","l")],r?x(r,"a"):{op:"sta",mem:this.mem(s)}];if(r)return n?[x("c","a"),rt("b",0)]:[x("b","h"),x("c","l")];return[...n?[x("l","a"),rt("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&_t(t.l)&&_t(t.r))return[...this.pairAE(t.l,t.r),Ut("__div8"),...e(t.q,!0),x("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),Ut(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...Wt(t.m)?[x("a","e"),...e(t.m,!0)]:[v("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r:n}=t,r=Wt(s),i=()=>e===0?[]:r?e===1?[]:this.extend(s):e===1?[x("a","l")]:[];if(s.k==="reg")return[...this.toReg(n,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=re(n);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[rt(o,a.v)];return[...this.g8(n),x(o,"a"),...i()]}if(o==="bc"){let p=Rt(n);if(e===0&&p.k==="num")return[ft("b",p.v)];if(e===0&&p.k==="addr")return[ft("b",this.addrImm(p))];if(e===0&&Wt(Rt(n.k==="cast"?n.e:n))&&_t(n))return[...this.g8(n),x("c","a"),rt("b",0)];if(e===0&&p.k==="deref"&&!Wt(p))return this.popWord(p,"c","b")??[...this.g16(p.p),{...x("c","m"),vol:p.t.vol},v("inx","h"),{...x("b","m"),vol:p.t.vol}];return[...this.g16(n),x("b","h"),x("c","l"),...i()]}if(s.k==="sym"){let p=this.mem(s);return r?[...this.g8(n),{op:"sta",mem:p},...i()]:[...this.g16(n),{op:"shld",mem:p},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let c=s.t.vol,l=Rt(s.p),f=(p)=>({...x("m",p),vol:c});if(r){let p=this.g8(n),u=[],m=this.g16(l);if(this.home(l)==="bc")u.push([...p,{op:"stax",a:"b",vol:c}]);if(l.k==="inc"&&l.post&&Math.abs(l.d)===1){let _=l.d>0?"inx":"dcx";if(this.home(l.l)==="bc")u.push([...p,{op:"stax",a:"b",vol:c},v(_,"b")]);else if(l.l.k==="sym")u.push([...p,{op:"lhld",mem:this.mem(l.l)},f("a"),v(_,"h"),{op:"shld",mem:this.mem(l.l)}])}if(e===0&&a.k==="num")u.push([...m,{...rt("m",a.v),vol:c}]);if(e===0&&this.home(a)&&!u.length)u.push([...m,f(this.home(a).at(-1))]);return u.push(this.keeps(p,Y)&&this.after(m,p)&&[...m,...p,f("a")]),u.push(this.keeps(m,Z)&&this.after(p,m)&&[...p,...m,f("a")]),u.push(this.keeps(m,te)&&this.after(p,m)&&[...p,x("e","a"),...m,f("e"),...e?[x("a","e")]:[]]),u.push(this.keeps(p,nt)&&this.after(m,p)&&[...m,v("xchg"),...p,{op:"stax",a:"d",vol:c}]),u.push(this.after(p,m)&&[...p,v("push","psw"),...m,v("pop","psw"),f("a")]),u.push(this.after(m,p)&&[...m,v("push","h"),...p,v("pop","h"),f("a")]),[...this.best(u),...i()]}let h=Rt(n);if(e===0&&h.k==="num")return[...this.g16(l),{...rt("m",h.v),vol:c},v("inx","h"),{...rt("m",h.v>>8),vol:c}];if(e===0&&h.k==="addr"){let p=this.addrImm(h);return[...this.g16(l),{...rt("m",{...p,part:"lo"}),vol:c},v("inx","h"),{...rt("m",{...p,part:"hi"}),vol:c}]}if(e===0&&this.home(h)==="bc")return[...this.g16(l),f("c"),v("inx","h"),f("b")];return[...this.two(l,n),f("e"),v("inx","h"),f("d"),...e?[v("xchg")]:[],...i()]}inc(t,e){let{l:s,d:n,post:r}=t,i=Wt(s),o=Math.abs(n),a=(m,_,y={})=>Array.from({length:o},()=>({...v(m?n>0?"inr":"dcr":n>0?"inx":"dcx",_),...y})),c=(m)=>e===0?m:i?e===1?m:[...m,...this.extend(s)]:e===1?[...m,x("a","l")]:m,l=this.home(s),f=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let m=(k,d={})=>({...x("a",k),...d});if(l){if(o>2){if(e&&r)return c([x("e",l),x("a","e"),mt("adi",n),x(l,"a"),x("a","e")]);return c([x("a",l),mt("adi",n),x(l,"a")])}if(!e)return a(!0,l);return c(r?[m(l),...a(!0,l)]:[...a(!0,l),m(l)])}let _,y={vol:f};if(s.k==="sym"){let k=this.mem(s,1);if(y={vol:f,mem:k},o>2){if(e&&r)return c([{op:"lda",mem:k},x("e","a"),mt("adi",n),{op:"sta",mem:k},x("a","e")]);return c([{op:"lda",mem:k},mt("adi",n),{op:"sta",mem:k}])}_=[ft("h",this.addrImm(s))]}else if(s.k==="deref")_=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[..._,...a(!0,"m",y)];return c(r?[..._,m("m",y),...a(!0,"m",y)]:[..._,...a(!0,"m",y),m("m",y)])}if(l){let m=[x("h","b"),x("l","c")],_=o<=4?a(!1,"b"):[x("a","c"),mt("adi",n),x("c","a"),x("a","b"),mt("aci",n>>8),x("b","a")];if(!e)return _;return c(r?[...m,..._]:[..._,...m])}if(s.k!=="sym")return this.fail("internal error: increment target");let h=this.mem(s),p=o<=4?a(!1,"h"):[ft("d",n),v("dad","d")],u=[{op:"lhld",mem:h},...p,{op:"shld",mem:h}];if(!e||!r)return c(u);if(o<=2)return c([...u,...Array.from({length:o},()=>v(n>0?"dcx":"inx","h"))]);return c([...u,ft("d",-n),v("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let n=e.t.vol,r=Pe[s],i=this.g16(e.p),o=re(t.r),a={...x("a","m"),vol:n},c={...x("m","a"),vol:n},l=[],f=o.k==="num"?mt(r.imm,o.v):this.home(o)?v(r.reg,this.home(o).at(-1)):void 0;if(f){if(this.home(Rt(e.p))==="bc")l.push([{op:"ldax",a:"b",vol:n},f,{op:"stax",a:"b",vol:n}]);l.push([...i,a,f,c])}let h=this.g8(o);if(r.comm)l.push(this.keeps(i,Z)&&this.after(h,i)&&[...h,...i,{...v(r.reg,"m"),vol:n},c]);return l.push(this.keeps(i,te)&&this.after(h,i)&&[...h,x("e","a"),...i,a,v(r.reg,"e"),c]),l.push(this.after(h,i)&&[...h,v("push","psw"),...i,v("pop","d"),a,v(r.reg,"d"),c]),this.best(l)}copy(t){let{l:e,r:s,n}=t,r=()=>{let a=(n>>8)+(n&255?1:0),c=[...this.two(e,s),ft("b",a<<8|n&255),{...Ut("__copy"),extra:39*n}];if(!this.allocMask)return c;let l=++this.saveIds;return[{op:"save",id:l,list:["bc"]},...c,{op:"restore",id:l,list:["bc"],ret:0}]},i=()=>{if(n>8)return;let a=this.two(e,s);for(let c=0;c<n;c++)a.push(v("ldax","d"),x("m","a"),...c<n-1?[v("inx","h"),v("inx","d")]:[]);return a},o=()=>{if(n>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(l,f,h)=>({...this.addrImm(l,f),size:h}),c=[];for(let l=0;l+1<n;l+=2)c.push({op:"lhld",mem:a(s,l,2)},{op:"shld",mem:a(e,l,2)});if(n%2)c.push({op:"lda",mem:a(s,n-1,1)},{op:"sta",mem:a(e,n-1,1)});return c};return this.best([r(),i(),o()])}toReg(t,e){let s=bt[e];if(e.length===1){let r=re(t);if(e==="a")return this.g8(t);if(r.k==="num")return[rt(e,r.v)];if(r.k==="reg"&&r.r===e)return[{op:"nop",uses:s}];if(this.home(r))return[x(e,this.home(r).at(-1))];return[...this.g8(t),x(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let n=Rt(t);if(n.k==="num")return[ft("b",n.v)];if(n.k==="addr")return[ft("b",this.addrImm(n))];if(this.home(n)==="bc"||n.k==="reg"&&n.r==="bc")return[{op:"nop",uses:Bt}];if(_t(t))return this.best([[...this.g8(t),x("c","a"),rt("b",0)],[...this.g16(t),x("b","h"),x("c","l")]]);return[...this.g16(t),x("b","h"),x("c","l")]}result(t,e){let s=ts(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(I(t.ft.ret)===1){let r=s==="a"?[]:s==="cy"?[v("sbb","a"),mt("ani",1)]:[x("a",s.at(-1))];return e===1?r:[...r,...this.extend(t)]}if(e===1)return[x("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[v("xchg")]:[x("h",s[0]),x("l",s[1])]}callFor(t,e){let s=ts(t.ft);return s&&bt[s]&Bt?this.call(t,e):[...this.call(t),...this.result(t,e)]}call(t,e){let{f:s,ft:n}=t,r=or(n,s),i=s&&this.compiled.get(s),o=s?this.prog.byName.get(s)?.scc===this.info.scc:this.info.recursive,a=this.info.recursive&&o,c=n.params.length,l=t.args.slice(c).reverse().flatMap((O)=>[...this.g16(O),v("push","h")]),f=t.args.length-c,h=t.args.slice(0,c).map((O,R)=>{let B=r[R],gt=I(n.params[R].t)===1,ct=gt?[...this.g8(O),v("push","psw")]:[...this.g16(O),v("push","h")];if("slot"in B){if(!B.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let D={sym:B.slot.asm,n:0,size:gt?1:2},W={op:gt?"sta":"shld",mem:D};return{code:[...gt?this.g8(O):this.g16(O),W],push:ct,pop:[v("pop",gt?"psw":"h"),W],target:Se,bc:!1}}let{r:V}=B,A=gt?V==="a"?[v("pop","psw")]:(()=>{let D="bc".includes(V)?"b":"de".includes(V)?"d":"h";return V===D?[v("pop",D)]:[v("pop",D),x(V,D)]})():[v("pop",{hl:"h",de:"d",bc:"b"}[V])];return{r:V,code:this.toReg(O,V),push:ct,pop:A,target:bt[V],bc:(bt[V]&Bt)!==0}});if(t.p){let O={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},R=this.g16(t.p);h.push({code:[...R,O],push:[...R,v("push","h")],pop:[v("pop","h"),O],target:Se,bc:!1})}let p=(O)=>{let R=(ct)=>{let V=ct.filter((et)=>et.target!==Se),A=V.some((et)=>V.some((Lt)=>et!==Lt&&ae(et.pop)&Lt.target)),D=(et)=>et.target===Se?0:A&&et.target===Z?2:1,W=new Map,X=0;for(let et of[...ct].sort((Lt,ve)=>D(Lt)-D(ve)))if(W.set(et,ae(et.pop)&X?[v("pop","psw"),x(et.r,"a")]:et.pop),et.target!==Se)X|=et.target;return W},B=a?O.filter((ct)=>ct.target===Se&&!t.p):[];if(B.length)B.push(...O.filter((ct)=>!B.includes(ct)));let gt=O.filter((ct)=>!B.includes(ct));for(;;){let ct=[],V=R(B),A=gt.slice();while(A.length){let W=A.findIndex((X)=>[...A,...B].every((et)=>{if(et===X)return!0;let Lt=V.get(et)??et.code;return(ae(X.code)&et.target)===0&&(ae(Lt)&ws(X.code))===0}));if(W<0)break;ct.unshift(...A.splice(W,1))}if(!A.length)return[...[...V.keys()].reverse().flatMap((W)=>W.push),...[...V.values()].flat(),...ct.flatMap((W)=>W.code)];let D=A.reduce((W,X)=>ys(X.code)>ys(W.code)?X:W);B.push(D),gt=gt.filter((W)=>W!==D)}},u=this.pins,m=[];r.forEach((O)=>{if("r"in O)u|=bt[O.r];else if(O.slot)m.push(O.slot.asm)});let _=s?.at,y=n.clobbers!==void 0?n.clobbers|dt:i&&!a?i.defs:oe,k=ts(n);if(k)y|=bt[k];if(f)y|=nt|(k?0:Y);let d={op:"call",to:t.p?"__jump":_!==void 0?Ot(_):s.asm,uses:u,defs:y,reenters:a,argSlots:m,extra:60,stackArgs:f>0},b=()=>{if(f>4&&(!k||k==="hl"||k==="a"))return[v("xchg"),ft("h",f*2),v("dad","sp"),v("sphl"),v("xchg")];if(!k||k==="hl"||k==="a")return Array.from({length:f},()=>v("pop","d"));return Array.from({length:f*2},()=>v("inx","sp"))},g=a?[...this.slots.keys()]:[],L=p(h);if(f&&ae(l)&ws(L)&ar)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let T=[...l,...L],U=e?e===1?Z:Y:k?bt[k]&~Bt:0,Q=()=>[...b(),...e?this.result(t,e):[]],P=this.allocMask&&((ae(T)|y)&this.allocMask)!==0;if(!P&&!g.length)return[...T,d,...Q()];let G=++this.saveIds,tt=(O,R,B)=>[...O,{op:"save",id:G,list:B},...R,d,...Q(),{op:"restore",id:G,list:B,ret:U}],M=t.args.some((O)=>this.changesBC(O))||t.p&&this.changesBC(t.p);if(!P)return tt([],T,g);if(g.push("bc"),!M)return tt([],T,g);if(f)throw new _e;if(g.length>1)throw new _e;if(!h.filter((O)=>O.bc).length)return tt(T,[],g);if(h.length===1&&!t.p){let O=I(n.params[0].t)===1,R=r[0].r;if(O)return tt(this.g8(t.args[0]),[x(R,"a")],g);return tt(this.g16(t.args[0]),[x("b","h"),x("c","l")],g)}throw new _e}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||Ht(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return Ht(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?bt[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((n,r)=>{if(n.k!=="expr"&&n.k!=="asm"){s=0,e.push(...this.stmt(n));return}let i=n.k==="expr"&&n.e.k==="assign"&&n.e.l.k==="reg"?bt[n.e.l.r]:0,o=n.k==="asm"||!i&&n.e.k==="call",a=i?s&~i:0;if(!o&&n.k==="expr"&&(i||this.regsRead(n.e)))for(let f=r+1;f<t.length;f++){let h=t[f];if(h.k!=="expr"||h.e.k!=="assign")break;let p=this.regsRead(h.e.r);if(!p)break;a|=p&~i}this.pins=o?s:0;let c=n.k==="expr"?this.void(n.e):this.stmt(n);this.pins=0;let l=ae(c)&a&~dt;if(l){let f=[[Z,"psw"],[Y,"h"],[nt,"d"],[Bt,"b"]],h=f.filter(([p])=>l&p).map(([,p])=>p);if(f.some(([p])=>l&p&&i&p))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...h.map((p)=>v("push",p)),...c,...[...h].reverse().map((p)=>v("pop",p))]))}else e.push(...this.mark(c));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=It());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=It(),s=this.mark(this.cond(t.c,e,!1)),n=this.stmt(t.a);if(!t.b)return[...s,...n,xt(e)];let r=It();return[...s,...n,...this.mark([at("",r)]),xt(e),...this.stmt(t.b),xt(r)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=It(),s=It(),n=It();this.breaks.push(n),this.continues.push(s);let r=this.inLoop(()=>[xt(e),...this.stmt(t.body),xt(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...r,xt(n)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=ts(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[at("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([at("",this.breaks.at(-1))]);case"continue":return this.mark([at("",this.continues.at(-1))]);case"goto":return this.mark([at("",this.caseLabel(t.name))]);case"label":return[xt(this.caseLabel(t.name))];case"case":return[xt(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=ts(this.ft);return t?bt[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),v("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,n){let r=It(),i=It(),o=e?It():i,a=It();this.breaks.push(a),this.continues.push(o);let c=!t||t.k==="num"&&t.v!==0,l=this.inLoop(()=>[xt(r),...this.stmt(s),...e?[xt(o),...this.mark(this.void(e))]:[],xt(i),...this.mark(c?[at("",r)]:this.cond(t,r,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...n||c?[]:this.mark([at("",i)]),...l,xt(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=Rt(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let r=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":r<i,"<=":r<=i,">":r>i,">=":r>=i,"==":r===i,"!=":r!==i}[t.c.op]}switch(t){let e=It();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let n=t.def?this.caseLabel(t.def):e,[r,i]=F(t.e),o=t.cases.filter((h)=>h.v>=r&&h.v<=i).map((h)=>({v:h.v,to:this.caseLabel(h.label)})),a=[],c=o.map((h)=>h.v),l=Math.min(...c),f=Math.max(...c);if(o.length>=7&&f-l<128&&o.length*2>=f-l+1){let h=It(),p=Array.from({length:f-l+1},(u,m)=>o.find((_)=>_.v===l+m)?.to??n);if(this.tables.push({label:h,targets:p}),_t(t.e)){if(a.push(...this.g8(t.e)),l)a.push(mt("sui",l));if(!(r>=l&&i<=f))a.push(mt("cpi",f-l+1),at("nc",n));a.push(x("l","a"),rt("h",0))}else a.push(...this.g16(t.e),ft("d",-l),v("dad","d"),x("a","h"),v("ora","a"),at("nz",n),x("a","l"),mt("cpi",f-l+1),at("nc",n));a.push(v("dad","h"),ft("d",{sym:h,n:0}),v("dad","d"),x("e","m"),v("inx","h"),x("d","m"),v("xchg"),{op:"pchl",targets:p})}else if(_t(t.e)||r>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let h of o)a.push(mt("cpi",h.v),at("z",h.to));a.push(at("",n))}else{a.push(...this.g16(t.e));let h=0;for(let p of o){let u=(h-p.v&65535^32768)-32768;if(Math.abs(u)<=4)for(let m=0;m<Math.abs(u);m++)a.push(v(u>0?"inx":"dcx","h"));else a.push(ft("d",u),v("dad","d"));h=p.v,a.push(x("a","h"),v("ora","l"),at("z",p.to))}a.push(at("",n))}return[...this.mark(a),...s,xt(e)]}asm(t){let e=++this.asmBlocks,s=new Map,n=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let r=[];for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)r.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(u)=>s.get(u.toLowerCase())??u),i=i.replace(/\u0001(\d+)\u0002/g,(u,m)=>{let _=t.args[+m];return _.k==="num"?Ot(_.v):_s(this.addrImm(_))});let[,a,c]=/^(\S+)\s*(.*)$/.exec(i),l=a.toLowerCase(),f=c.split(",").map((u)=>u.trim()),h=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(l),p={op:h?l:"raw",asm:i};if(h){if(f[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(l))p.a=f[0].toLowerCase();if(l==="mvi"||l==="lxi")p.a=f[0].toLowerCase();if(l==="mov")p.b=f[1]?.toLowerCase();if(l[0]==="j")p.to=f[0];if(l==="call"||l[0]==="j"&&![...s.values()].includes(f[0])){p.to=f[0],p.uses=oe;let u=[...this.compiled.values()].find((m)=>m.info.sym.asm.toLowerCase()===f[0].toLowerCase());p.defs=u?u.defs|dt:oe}if(l==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(l))p.uses=oe}r.push(p)}if(this.allocMask&&r.some((i)=>$t(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...r,{op:"restore",id:i,list:["bc"],ret:oe&~Bt}]}return r}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],n=or(this.ft,e.sym),r=n.reduce((f,h)=>f|("r"in h?bt[h.r]:0),0),i=(f)=>f==="a"?0:f.length===1?1:["hl","de","bc"].indexOf(f)+2,o=t.params.map((f,h)=>({s:f,p:n[h]})).filter((f)=>"r"in f.p).sort((f,h)=>i(f.p.r)-i(h.p.r));for(let{s:f,p:h}of o){let p=this.alloc.get(f),u={sym:f.asm,n:0,size:I(f.t)};if(p){if(p===h.r)continue;if(bt[p]&r)throw new _e;if(p==="bc")s.push(x("b",h.r[0]),x("c",h.r[1]));else s.push(x(p,h.r))}else if(h.r.length===1)s.push(...h.r==="a"?[]:[x("a",h.r)],{op:"sta",mem:u});else if(h.r==="hl")s.push({op:"shld",mem:u});else if(h.r==="de")s.push(v("xchg"),{op:"shld",mem:u});else s.push(x("h","b"),x("l","c"),{op:"shld",mem:u})}t.params.forEach((f,h)=>{let p=this.alloc.get(f);if(!p||"r"in n[h])return;if(bt[p]&r)throw new _e;let u={sym:f.asm,n:0,size:I(f.t)};if(p==="bc")s.push({op:"lhld",mem:u},x("b","h"),x("c","l"));else s.push({op:"lda",mem:u},x(p,"a"))});let{va:a}=t;if(a)if(s.push(ft("h",2),v("dad","sp")),this.alloc.has(a))s.push(x("b","h"),x("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let c=e.frame;if(c)if(this.exit=It(),s.push(ft("h",-c.size),v("dad","sp"),v("sphl")),this.alloc.has(c.fp))s.push(x("b","h"),x("c","l"));else s.push({op:"shld",mem:{sym:c.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let l=this.retUses();if(c){let f=this.ft.wide,h=!f&&(l&Y)!==0,p={sym:"__lret",n:0,size:2};if(f)s.push(xt(this.exit),{op:"shld",mem:p},ft("h",c.size),v("dad","sp"),v("sphl"),{op:"lhld",mem:p});else s.push(xt(this.exit),...h?[v("xchg")]:[],ft("h",c.size),v("dad","sp"),v("sphl"),...h?[v("xchg")]:[])}return s.push({op:"ret",uses:l}),s}}function ur(t){let e=!1;if(J(t.body,()=>{},(u)=>void(e||=u.k==="asm")),e)return;let s=new Set(t.locals.filter((u)=>!u.escaped&&kt(u.t)&&I(u.t)<=2)),n=[],r=(u=[],m)=>{let _={uses:new Set,sets:new Set,next:u,live:new Set},y=(d)=>{if(d.k==="assign"&&d.l.k==="sym"&&s.has(d.l.s)&&d.l.off===0&&I(d.l.t)===I(d.l.s.t)){if(y(d.r),!_.uses.has(d.l.s))_.sets.add(d.l.s);return}if(d.k==="land"||d.k==="lor"||d.k==="sel")return k(d);if((d.k==="sym"||d.k==="addr")&&s.has(d.s)&&!_.sets.has(d.s))_.uses.add(d.s);Ht(d).forEach(y)},k=(d)=>Pt(d,(b)=>void((b.k==="sym"||b.k==="addr")&&s.has(b.s)&&!_.sets.has(b.s)&&_.uses.add(b.s)));if(m)y(m);return n.push(_),_},i=new Map,o=(u)=>i.get(u)??i.set(u,r()).get(u),a=(u,m)=>{let _=o(u);return _.next=[m],_},c=r(),l=(u,m,_,y)=>{if(!u)return m;switch(u.k){case"expr":return r([m],u.e);case"block":return u.list.reduceRight((k,d)=>l(d,k,_,y),m);case"if":return r([l(u.a,m,_,y),l(u.b,m,_,y)],u.c);case"while":{let k=r([m],u.c);return k.next.push(l(u.body,k,m,k)),k}case"do":{let k=r([m],u.c),d=l(u.body,k,m,k);return k.next.push(d),d}case"for":{let k=r([m],u.c),d=r([k],u.step);return k.next.push(l(u.body,d,m,d)),l(u.init,k,_,y)}case"return":return r([c],u.e);case"break":return _;case"continue":return y;case"goto":return o(u.name);case"label":return a(u.name,m);case"case":return a(u.label,m);case"switch":return l(u.body,m,m,y),r([...u.cases.map((k)=>o(k.label)),u.def?o(u.def):m],u.e);default:return m}},f=r([l(t.body,c,c,c)]);for(let u=!0;u;){u=!1;for(let m=0;m<n.length;m++){let _=n[m],y=_.live.size;for(let k of _.next)k.uses.forEach((d)=>_.live.add(d)),k.live.forEach((d)=>k.sets.has(d)||_.live.add(d));if(_.live.size!==y)u=!0}}let h=new Map,p=(u)=>{for(let m of u){let _=h.get(m)??h.set(m,new Set).get(m);u.forEach((y)=>_.add(y))}};for(let u of n)p(new Set([...u.uses,...u.sets,...u.live]));return p(new Set([...t.params,...f.live])),(u,m)=>h.get(u)?.has(m)??!1}var Le=(t)=>K(t.t)||Ht(t).some(Le),hr=(t)=>t.k==="sym"||t.k==="deref",tn=(t)=>t.k==="num",mr={k:"cast",t:At,e:C(0)},ce=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):mr,ee=(t,e)=>ce([...t,e]),St=(t,e)=>({k:"assign",t:t.t,l:t,r:z(e,t.t)}),Be=(t)=>F(t)[0]>=0&&F(t)[1]<=65535,pr=(t)=>F(t)[0]>=-32768&&F(t)[1]<=32767;function en(t,e,s=w){let n=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:n}:{k:"deref",p:N("+",z(t.p,w),C(e),w),t:n}}var yt=(t)=>en(t,0),wt=(t,e)=>en(t,2,e),Te=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:w}:z(t.p,w);function fe(t,e){if(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2)return fe(t.e,e);if(e.k==="cast"&&I(e.t)===2&&I(e.e.t)===2)return fe(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return fe(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&fe(t.l,e.l)&&fe(t.r,e.r)}function gr(t){if(!K(t.ret)&&!t.params.some((e)=>K(e.t)))return t;return{...t,params:t.params.flatMap((e)=>K(e.t)?[{t:w},{t:w}]:[e]),...K(t.ret)?{ret:w,wide:!0}:{}}}var dr=new WeakMap,so={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class kr{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let n=(r)=>void(r.k==="addr"&&this.taken.add(r.s));J(t.body,n)}temp(t){let e=K(t)?"long":String(I(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;if(this.used.set(e,n+1),!s[n])this.own.add(s[n]=this.newTemp(t));return{k:"sym",s:s[n],off:0,t}}constant(t,e){let s=dr.get(this.unit);if(!s)dr.set(this.unit,s=new Map);let n=t>>>0,r=s.get(n);if(!r)r={name:"",asm:this.unit.asmName(`long_${n.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:n>>>i&65535}))},s.set(n,r),this.unit.globals.push(r),this.own.add(r);return this.own.add(r),{k:"sym",s:r,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!pt(r)||r.k==="cast"&&I(r.t)===2&&I(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(w);return{pre:[St(n,e)],at:{...t,p:{...n}}}}mayAlias(t,e){for(let n of[t,e])if(n.k==="sym"&&this.own.has(n.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let r=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...r.pre],at:r.at}}if(t.k==="cast"&&K(t.e.t))return this.place(t.e,e,s);if(hr(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let n=this.temp(t.t);return{pre:this.into(n,t),at:n}}lop(t,e,s){return{k:"lop",op:t,l:Te(e),r:s,t:At}}copy(t,e){return fe(t,e)?[]:[St(yt(t),yt(e)),St(wt(t),wt(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),n=t.k==="assign"?t.r:t.k==="inc"?N("+",s,C(t.d,t.t),t.t):N(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,n)],at:s}}into(t,e){switch(e.k){case"num":return[St(yt(t),C(e.v&65535,w)),St(wt(t),C(e.v>>>16,w))];case"sym":case"deref":{if(fe(e,t))return[];let{pre:s,at:n}=this.stable(e);return[...s,...this.copy(t,n)]}case"cast":{if(K(e.e.t))return this.into(t,e.e);let s=z(this.value(e.e),w);if(F(e.e)[0]>=0)return[St(yt(t),s),St(wt(t),C(0,w))];let n=t.t.vol?this.temp(w):yt(t);return[St(n,s),...t.t.vol?[St(yt(t),n)]:[],St(wt(t),{k:"sign",e:{...n,t:q},t:w})]}case"assign":case"rmw":{let{pre:s,at:n}=this.store(e);return[...s,...this.copy(t,n)]}case"inc":{if(!e.post){let{pre:r,at:i}=this.store(e);return[...r,...this.copy(t,i)]}let{pre:s,at:n}=this.stable(e.l);return[...s,...this.copy(t,n),...this.store({...e,l:n,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:ce(this.into(t,e.a)),b:ce(this.into(t,e.b)),t:At}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:yt(t),hi:wt(t),t:At}];let s=this.temp(t.t);return[{k:"lcall",e,lo:yt(s),hi:wt(s),t:At},...this.copy(t,s)]}operand(t,e,s){t=z(this.value(t),s);let n=!pt(t);if(Pt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||I(i.s.t)>2)))n=!1}),n)return{pre:[],v:t};let r=this.temp(s);return{pre:[St(r,t)],v:{...r}}}shift(t,e){let{op:s,l:n,r}=e,i=Tt(e.t),o=s===">>"&&!i?"u>>":s;if(r.k!=="num"){let f=this.operand(r,t,it);return[...f.pre,...this.into(t,n),this.lop(o,t,f.v)]}let a=r.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(n),...this.into(t,C(0,e.t))];a=31}if(a<16)return[...this.into(t,n),...a?[this.lop(o,t,C(a,it))]:[]];let{pre:c,at:l}=this.place(n,!0);if(s==="<<")return[...c,St(wt(t),N("<<",yt(l),C(a-16),w)),St(yt(t),C(0,w))];if(!i)return[...c,St(yt(t),N(">>",wt(l),C(a-16),w)),St(wt(t),C(0,w))];return[...c,St(yt(t),N(">>",wt(l,q),C(a-16),q)),St(wt(t),{k:"sign",e:wt(l,q),t:w})]}arith(t,e){let{op:s,t:n}=e,{l:r,r:i}=e,o=Tt(n);if(s==="*"&&(Be(r)&&Be(i)||pr(r)&&pr(i))){let h=Be(r)&&Be(i),p=h?w:q;return this.fetch(t,{k:"mulw",l:this.value(z(r,p)),r:this.value(z(i,p)),signed:!h,t:w})}let a=(h)=>hr(h)||Be(h);if("+*&|^".includes(s)&&i.k!=="num"&&a(r)&&!a(i)&&!pt(r)&&!fe(r,t))[r,i]=[i,r];if("&|^".includes(s)&&tn(i)){let h=i.v,p=(u,m)=>{if(m===(s==="&"?65535:0))return[];return[St(u,s==="&"&&m===0?C(0,w):N(s,u,C(m,w),w))]};return[...this.into(t,r),...p(yt(t),h&65535),...p(wt(t),h>>>16)]}if("+-".includes(s)&&tn(i)){let h=(s==="+"?i.v:-i.v)|0;if(Math.abs(h)<=65535){let p=this.into(t,r);if(Math.abs(h)===1)return[...p,this.lop(h>0?"++":"--",t)];return h?[...p,this.lop(h>0?"+w":"-w",t,C(Math.abs(h),w))]:p}}else if("+-&|^".includes(s)&&Be(i)){let h=this.operand(z(i,w),t,w),p=[...h.pre,...this.into(t,r)];if(s==="+"||s==="-")return[...p,this.lop(s+"w",t,h.v)];return[...p,St(yt(t),N(s,yt(t),h.v,w)),...s==="&"?[St(wt(t),C(0,w))]:[]]}if(s==="*"&&tn(i)){let h=i.v>>>0;if(h===0)return[...this.effects(r),...this.into(t,i)];let p=h.toString(2).slice(1),u=p.split("1").length-1;if(p.length+u<=5){let m=this.temp(t.t),_=[...this.into(t,r),...this.copy(m,t)];for(let y of p)if(_.push(this.lop("+",t,Te(t))),y==="1")_.push(this.lop("+",t,Te(m)));return _}}let c=this.place(i,!pt(r)),l="/%".includes(s)&&!o?"u"+s:s;if(fe(r,t)||!this.mayAlias(c.at,t))return[...c.pre,...this.into(t,r),this.lop(l,t,Te(c.at))];let f=this.temp(t.t);return[...c.pre,...this.into(f,r),this.lop(l,f,Te(c.at)),...this.copy(t,f)]}compare(t,e,s){let n=Tt(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let f=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(f===0)return ee(this.effects(e),C(t==="=="?1:0));let{pre:h,at:p}=this.place(f===4294967295?e:e.l,!0),u=[f&65535?N("&",yt(p),C(f&65535,w),w):void 0,f>>>16?N("&",wt(p),C(f>>>16,w),w):void 0],[m,_]=u.filter((y)=>y!==void 0);return ee(h,vt(t,_?{k:"bin",op:"|",l:m,r:_,t:w}:m,C(0,w)))}let{pre:c,at:l}=this.place(e,!0);return ee(c,{k:t==="=="?"land":"lor",l:vt(t,yt(l),C(a,w)),r:vt(t,wt(l),C(o,w)),t:q})}if(a===0&&(t==="<"||t===">=")){let c=n?q:w,{pre:l,at:f}=this.place(e,!0);return ee(l,vt(t,wt(f,c),C(o,c)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let r=this.place(e,!pt(s)),i=this.place(s,!0);return ee([...r.pre,...i.pre],{k:"cmp",op:t,l:z({k:"lcmp",l:Te(r.at),r:Te(i.at),signed:n,t:Ze},q),r:C(0),t:q})}call(t){let e=[],s=t.args.flatMap((r,i)=>{if(!K(r.t))return[this.value(r)];let o=t.args.some((c,l)=>l!==i&&pt(c))||!!(t.p&&pt(t.p)),a=this.place(r,!o,!0);return e.push(...a.pre),[yt(a.at),wt(a.at)]}),n=gr(t.ft);return ee(e,{...t,ft:n,p:t.p&&this.value(t.p),args:s,t:n.ret})}cond(t){if(!Le(t))return t;if(K(t.t))return this.compare("!=",t,C(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return z(yt(t),e);if(t.k==="deref")return z({...t,p:this.value(t.p),t:t.t.vol?{...w,vol:!0}:w},e);if(t.k==="cast")return K(t.e.t)?this.low(t.e,e):z(this.value(t.e),e);if(t.k==="call"){let r=this.call(t);return z(r,e)}if(t.k==="comma")return ee(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let r=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(r>=16){let a=Tt(t.t)?q:w;return ee(i,z(N(">>",wt(o,a),C(r-16),a),e))}if(r===8)return ee(i,z(en(o,1),e))}let{pre:s,at:n}=this.place(t,!0);return ee(s,z(yt(n),e))}value(t){if(!Le(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return ce([...this.effects(t.e),mr]);return K(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return K(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return Ee(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:ce(this.effects(t.a)),b:ce(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return ee(this.effects(t.l),t.t.k==="void"?ce(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!K(t.ct))break;let{pre:s,at:n}=this.stable(t.l);return ee(s,St(n,e(z(N(t.op,z(n,t.ct),t.r,t.ct),t.l.t))))}}return we(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),n=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(n<0)throw Error("internal error: long divmod");let r=s[n];return s[n]={...r,op:r.op+"r"},[...s,...this.into(t.m,{k:"sym",s:so,off:0,t:t.m.t})]}effects(t){if(!Le(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!K(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:ce(this.effects(t.a)),b:ce(this.effects(t.b)),t:At}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return pt(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.cond(r)),n=(r)=>(this.used.clear(),Le(r)?ce(this.effects(r)):r);switch(t.k){case"expr":return Le(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&n(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!Le(t.e))return t;if(!K(t.e.t))return{...t,e:this.value(t.e)};let{pre:r,at:i}=this.place(t.e,!0);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:yt(i),r:wt(i),t:w}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!K(t.e.t)){let c=this.value(t.e);return{...t,e:c,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),n=e.map((c)=>({k:"expr",e:c})),r=[...new Set(t.cases.map((c)=>c.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((c)=>({...c,v:c.v&65535}));if(r.length===1){n.push({k:"if",c:vt("!=",wt(s),C(r[0],w)),a:o});let c=yt(s);n.push({...t,e:c,cases:a,body:this.stmt(t.body)})}else{for(let c of r){let l=t.cases.filter((f)=>f.v>>>16===c).map((f)=>({k:"if",c:vt("==",yt(s),C(f.v&65535,w)),a:{k:"goto",name:f.label}}));n.push({k:"if",c:vt("==",wt(s),C(c,w)),a:{k:"block",list:[...l,o]}})}n.push({...t,e:C(0),cases:[],body:this.stmt(t.body)})}if(!t.def)n.push({k:"label",name:i});return{k:"block",list:n}}}function br(t,e,s){let n=t.sym.t,r=gr(n),i=r!==n||t.locals.some((u)=>K(u.t)),o=!1;if(J(t.body,(u)=>void(i||=K(u.t)||u.k==="rmw"&&K(u.ct)),(u)=>void(o||=u.k==="asm")),!i)return;t.body=new kr(t,e,s).stmt(t.body),t.sym.t=r;let a=new Set;J(t.body,(u)=>{if(u.k==="addr"||u.k==="sym"&&(u.off!==0&&u.off!==2||K(u.t)))a.add(u.s)});let c=new Map,l=[],f=(u,m)=>({...u,asm:e.asmName(`${u.asm}_${m}`),t:u.t.vol?{...w,vol:!0}:w}),h=[];for(let u of t.locals){let m=K(u.t)&&!a.has(u)&&!o;if(!K(u.t)){h.push(u);continue}if(m||u.param){let _=[f(u,"lo"),f(u,"hi")];if(h.push(..._),m)c.set(u,_);if(u.param)t.params=t.params.flatMap((y)=>y===u?_:[y]);if(!m)u.param=!1,_.forEach((y,k)=>l.push({k:"expr",e:St({k:"sym",s:u,off:k*2,t:w},{k:"sym",s:y,off:0,t:w})}))}if(!m)u.escaped=!0,h.push(u)}t.locals=h;let p=(u)=>{let m=u.k==="sym"?c.get(u.s):void 0;return m?{...u,s:m[u.off/2],off:0}:u};if(t.body=Qt(t.body,p),l.length)t.body={k:"block",list:[...l,t.body]}}var Xt=(t)=>t.k==="struct",xe=(t)=>Xt(t)&&I(t)<=2,je=(t)=>{let e=I(t)===1?it:w;return t.vol?{...e,vol:!0}:e},es=(t)=>Xt(t.t)||t.k==="call"&&Xt(t.ft.ret)||Ht(t).some(es),vr={k:"cast",t:At,e:C(0)},Ce=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):vr,_r=(t,e)=>Ce([...t,e]),no=(t,e)=>{let s=!1;return Pt(t,(n)=>void((n.k==="sym"||n.k==="addr")&&n.s===e&&(s=!0))),s};function yr(t){if(!Xt(t.ret)&&!t.params.some((n)=>Xt(n.t)))return t;let e=Xt(t.ret)&&!xe(t.ret),s=t.params.map((n)=>!Xt(n.t)?n:{...n,t:xe(n.t)?je(n.t):Dt(n.t)});if(!Xt(t.ret))return{...t,params:s};if(!e)return{...t,params:s,ret:je(t.ret),returns:void 0};return{...t,params:[{t:Dt(t.ret)},...s],ret:At,returns:void 0}}var wr=new WeakSet,sn=new WeakMap;function ro(t){let e=sn.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;sn.set(t,!1);let n=Er(t.def);return sn.set(t,n),n}function Er(t,e){let s=!0,n=(i)=>i.k==="sym"&&!!i.s.local,r=(i)=>i.k==="cast"?r(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&wr.has(i.s);return J(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!n(i.l))s=!1;break;case"copy":case"lop":if(!r(i.l))s=!1;break;case"lcall":if(!n(i.lo)||!n(i.hi))s=!1;break;case"divmod":if(!n(i.q)||!n(i.m))s=!1;break;case"call":if(!i.f||!ro(i.f)||i.out&&!r(i.args[0]))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}var xr=new WeakMap;function Sr(t){let e=xr.get(t);if(e)return e;let s={own:!0,calls:[]},n=(r)=>{switch(r.k){case"sym":if(!r.s.local||r.s.param)s.own=!1;return;case"call":s.calls.push(r.f);return;case"comma":return n(r.r);case"sel":return n(r.a),n(r.b);default:s.own=!1}};return J(t.body,()=>{},(r)=>void(r.k==="return"&&r.e&&n(r.e))),xr.set(t,s),s}function nn(t,e,s=new Set){if(!t?.def||t.naked)return!1;if(s.has(t))return!0;s.add(t);let{own:n,calls:r}=Sr(t.def);return(n||e)&&r.every((i)=>nn(i,e,s))}class Tr{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;J(t.body,(n)=>void(n.k==="addr"&&this.taken.add(n.s)))}temp(t){let e=t.k==="struct"?t.tag:I(t),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;return this.used.set(e,n+1),s[n]??=this.newTemp(t),{k:"sym",s:s[n],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!pt(r)||r.k==="cast"&&I(r.t)===2&&I(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(w);return{pre:[{k:"assign",t:w,l:n,r:z(e,w)}],at:{...t,p:{...n}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:Dt(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:At,l:s,r:e,n:I(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;if(s.k==="sym"&&s.s===this.ret)return!0;return!t.t.vol&&nn(e.f,!1)}if(!t.t.vol&&!t.s.t.vol&&nn(e.f,t.off===0&&I(t.t)===I(t.s.t)))return!0;return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!no(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(xe(e.t))return[{k:"assign",t:je(e.t),l:{...t,t:je(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:n}=this.assign(e);return[...s,...this.copy(t,this.address(n))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:Ce(this.store(t,e.a)),b:Ce(this.store(t,e.b)),t:At}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:n,at:r}=this.stable(s);return{pre:[...n,...this.store(r,t.r)],at:r}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:n}=this.assign(t);return{pre:s,p:this.address(n)}}case"sel":{let s=this.addressOf(t.a),n=this.addressOf(t.b);if(!s.pre.length&&!n.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:n.p,t:Dt(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=je(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let n=this.bits(t.r);return{pre:[...this.effects(t.l),...n.pre],e:n.e}}case"assign":{let{pre:n,at:r}=this.assign(t);return{pre:n,e:{...r,t:e}}}}let s=this.temp(t.t);return{pre:this.store(s,t),e:{...s,t:e}}}call(t,e){let s=[],n=t.args.map((o)=>{if(!Xt(o.t))return this.value(o);if(xe(o.t)){let c=this.bits(o);return s.push(...c.pre),c.e}let a=this.addressOf(o);return s.push(...a.pre),a.p}),r=Xt(t.ft.ret)&&!xe(t.ft.ret);if(r)n.unshift(e??this.address(this.temp(t.t)));let i=yr(t.ft);return _r(s,{...t,ft:i,p:t.p&&this.value(t.p),args:n,t:i.ret,...r&&{out:r}})}value(t){if(!es(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return _r(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return Ce([...this.effects(t.e),vr])}return we(t,(e)=>this.value(e))}effects(t){if(!es(t))return[t];if(!Xt(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:Ce(this.effects(t.a)),b:Ce(this.effects(t.b)),t:At}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.value(n));switch(t.k){case"expr":return es(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),Ce(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!Xt(t.e.t))return{...t,e:this.value(t.e)};if(xe(t.e.t)){let{pre:r,e:i}=this.bits(t.e);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let n={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(n,t.e).map((r)=>({k:"expr",e:r})),{k:"return"}]}}default:return t}}}function Lr(t,e,s){let n=t.sym.t,r=yr(n);if(Xt(n.ret))Sr(t);let i=r!==n;if(J(t.body,(f)=>void(i||=es(f))),!i)return;let o;if(Xt(n.ret)&&!xe(n.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:Dt(n.ret),local:!0,param:!0,scope:[0,1/0]},wr.add(o),t.locals.push(o);let a=new Tr(t,o,s);t.body=a.stmt(t.body),t.sym.t=r;let c=[],l=o?[o]:[];for(let f of t.params){if(!Xt(f.t)){l.push(f);continue}if(xe(f.t)){let m=je(f.t),_={name:f.name,asm:e.asmName(`${f.asm}_w`),kind:"var",t:m,local:!0,param:!0,scope:f.scope};l.push(_),t.locals.push(_),f.param=!1,c.push({k:"expr",e:{k:"assign",t:m,l:{k:"sym",s:f,off:0,t:m},r:{k:"sym",s:_,off:0,t:m}}});continue}let h={name:f.name,asm:e.asmName(`${f.asm}_p`),kind:"var",t:Dt(f.t),local:!0,param:!0,scope:f.scope};l.push(h),t.locals.push(h),f.param=!1;let p={k:"sym",s:h,off:0,t:h.t};if(!(!f.t.vol&&!a.written.has(f)&&Er(t,(m)=>!(m.k==="assign"||m.k==="inc"||m.k==="rmw"?m.l.k==="sym"&&m.l.s===f:!1))&&io(t.body,f))){c.push({k:"expr",e:{k:"copy",t:At,l:{k:"addr",s:f,off:0,t:h.t},r:p,n:I(f.t)}});continue}t.locals=t.locals.filter((m)=>m!==f),t.body=Qt(t.body,(m)=>{if(m.k!=="sym"&&m.k!=="addr"||m.s!==f)return m;let _=N("+",z({...p},w),C(m.off),w);return m.k==="addr"?z(_,m.t):{k:"deref",p:_,t:m.t}})}if(t.params=l,c.length)t.body={k:"block",list:[...c,t.body]}}function io(t,e){let s=!0,n=(r,i)=>{if(r.k==="addr"&&r.s===e&&!i)s=!1;if(r.k==="copy"){n(r.l,!1),n(r.r,!0);return}if(r.k==="call"){if(r.p)n(r.p,!1);for(let o of r.args)n(o,!0);return}for(let o of Ht(r))n(o,!1)};return J(t,()=>{},(r)=>{let i=(o)=>o&&n(o,!1);switch(r.k){case"expr":i(r.e);break;case"if":case"while":case"do":i(r.c);break;case"for":i(r.c),i(r.step);break;case"return":i(r.e);break;case"switch":i(r.e);break;case"asm":r.args.forEach(i);break}}),s}class Ie extends Error{}var oo={k:"int",size:1,signed:!1},ao=(t)=>t.k==="call"?t.f:void 0;function Gt(t,e){if(!t)return!1;let s=!1,n=(r)=>{if((r.k==="sym"||r.k==="addr")&&r.s===e)s=!0};if("t"in t)Pt(t,n);else J(t,n);return s}function co(t){for(;;){let e=new Map,s=new Set(t.params);if(t.va)s.add(t.va);let n=(o)=>o.off===0&&I(o.t)===I(o.s.t),r="";J(t.body,(o)=>{if(o.k==="addr"||o.k==="sym"&&!n(o))s.add(o.s);if(o.k!=="assign"&&o.k!=="inc"&&o.k!=="rmw"||o.l.k!=="sym")return;let{s:a}=o.l;if(!(o.k==="assign"&&(o.r.k==="num"||o.r.k==="addr"&&!o.r.s.local&&o.r.s.kind==="var"))||e.has(a))s.add(a);else e.set(a,o.r)},(o)=>{if(o.k!=="asm")return;r+=o.text;for(let a of o.args)Pt(a,(c)=>void((c.k==="sym"||c.k==="addr")&&s.add(c.s)))});for(let o of e.keys())if(s.has(o)||!o.local||o.param||o.at!==void 0||o.t.vol||!kt(o.t)||I(o.t)>2||r.includes(o.asm))e.delete(o);if(!e.size)return;let i=(o)=>o.k==="num"||o.k==="addr";t.body=Qt(t.body,(o)=>{switch(o.k){case"sym":return e.has(o.s)?z(e.get(o.s),o.t):o;case"assign":return i(o.l)?o.r:o;case"deref":return o.p.k==="addr"&&!o.p.s.local?{k:"sym",s:o.p.s,off:o.p.off,t:o.t}:o;case"bin":return i(o.l)||i(o.r)?N(o.op,o.l,o.r,o.t):o;case"cmp":return i(o.l)||i(o.r)?vt(o.op,o.l,o.r):o;case"cast":return i(o.e)?z(o.e,o.t):o;case"neg":return o.e.k==="num"?C(-o.e.v,o.t):o;case"not":return o.e.k==="num"?C(~o.e.v,o.t):o;case"lnot":return o.e.k==="num"?Ee(o.e):o;default:return o}}),t.locals=t.locals.filter((o)=>!e.has(o))}}var Or=(t)=>t?.k==="block"&&t.list.length===1?Or(t.list[0]):t;function lo(t){let e=Or(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var Es=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Ir(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=Es(t.step.l);if(!e||I(e.t)>2||Es(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function fo(t){if(t.k!=="for")return t;let e=lo(t.init),s=Ir(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let n=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||Gt(t.body,n))return t;let r=s.limit-e.v;if(I(n.t)===1&&r>256)return t;let i=n.t;if(r<=256&&I(i)===2)n.narrow=255;let o={k:"sym",s:n,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:C(r<=256?r&255:r,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function uo(t){let e=new Map,s=new Map,n=new Set;J(t.body,()=>{},(r)=>{if(r.k!=="for")return;let i=Ir(r);if(i&&i.limit<=254&&r.c?.k==="cmp"&&r.c.op==="<")e.set(r.step,i.limit);if(r.step?.k==="inc"&&r.step.d===-1&&r.c?.k==="cmp"&&r.c.r.k==="num"){let o=Es(r.step.l);if(o&&Es(r.c.l)===o&&(r.c.op===">="&&r.c.r.v>=1||r.c.op==="!="&&r.c.r.v===0))e.set(r.step,0)}}),J(t.body,(r)=>{if(r.k==="addr")n.add(r.s);if(r.k==="lcall"){for(let a of[r.lo,r.hi])if(a.k==="sym")n.add(a.s)}if(r.k!=="assign"&&r.k!=="inc"&&r.k!=="rmw")return;if(r.l.k!=="sym")return;let i=r.l.s,o;if(r.k==="assign"&&r.r.k==="num"&&r.r.v>=0&&r.r.v<=254)o=r.r.v;else if(r.k==="inc")o=e.get(r);if(o===void 0)n.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[r,i]of s)if(r.local&&!r.param&&r.narrow===void 0&&!n.has(r)&&r.t.k==="int"&&r.t.size===2&&!r.t.vol)r.narrow=i}function We(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:We(t.l,!0),r:We(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:We(t.e,!0)}}return t}function Ae(t){switch(t.k){case"expr":return{...t,e:We(t.e,!0)};case"if":return{...t,a:Ae(t.a),b:t.b&&Ae(t.b)};case"while":case"do":case"switch":return{...t,body:Ae(t.body)};case"for":return fo({...t,init:t.init&&Ae(t.init),step:t.step&&We(t.step,!0),body:Ae(t.body)});case"block":return{...t,list:t.list.map(Ae)};default:return t}}var Cr=(t)=>ye(t,(e)=>e),zr=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||Ht(t).some(zr);function ho(t,e){if(!Gt(t,e.longFormat.s))return t;let s=(n)=>{switch(n.k){case"if":if(n.c.k==="land"&&n.c.l.k==="num")return s({...n,c:n.c.l.v?n.c.r:n.c.l});return n.c.k==="num"?s(n.c.v?n.a:n.b??{k:"block",list:[]}):{...n,a:s(n.a),b:n.b&&s(n.b)};case"while":case"do":case"for":case"switch":return{...n,body:s(n.body)};case"block":return{...n,list:n.list.map(s)};default:return n}};return s(Qt(t,(n)=>n.k==="sym"&&n.s===e.longFormat.s?C(e.longFormat.used?1:0,n.t):n))}function Oe(t,e,s){let n={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(n),n}function Mr(t,e){if(t.k==="comma")return t={...t,l:We(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,n=t.l,r;if(n.k==="deref"&&(pt(n.p)||t.k==="rmw"&&pt(t.r)||zr(n.p)&&I(n.t)===2)){let a={k:"sym",s:e(w),off:0,t:w};r={k:"assign",t:w,l:a,r:z(n.p,w)},n={...n,p:{...a}}}let i=(o)=>r?{k:"comma",l:r,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(n.k==="sym"||o&&I(n.t)===1))return i({...t,l:n});let a=z(N("+",z(Cr(n),w),C(t.d),w),n.t),c={k:"assign",t:n.t,l:n,r:a};return i(t.post?z(N("+",z(c,w),C(-t.d),w),t.t):c)}if(n.k==="deref"&&I(n.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:n});return i({k:"assign",t:n.t,l:n,r:z(N(t.op,z(Cr(n),t.ct),t.r,t.ct),n.t)})}function Ar(t,e,s=!1){let n=(l)=>{while(l.k==="cast"&&l.t.k==="int"&&!l.t.bool&&F(l.e)[0]>=F(l)[0]&&F(l.e)[1]<=F(l)[1])l=l.e;return l},r=new Set;if(s)J(t.def.body,(l)=>void(l.k==="addr"&&r.add(l.s)));let i=(l)=>l.k==="sym"&&l.off===0&&!!l.s.local&&!l.s.escaped&&!r.has(l.s)&&!l.s.t.vol&&l.s.t.k==="int"&&!l.s.t.bool,o=(l,f)=>l.k==="num"&&f.k==="num"?l.v===f.v:l.k==="sym"&&f.k==="sym"&&l.s===f.s,a=(l,f,h)=>{if(l.k!=="expr"||f.k!=="expr"&&(f.k!=="return"||!h)||!f.e)return;let p=s&&l.e.k==="rmw"&&l.e.op==="/";if(l.e.k!=="assign"&&!p)return;let u=l.e.l,m=p?{k:"bin",op:"/",l:u,r:l.e.r,t:l.e.ct}:l.e.r;while(!s&&m.k==="cast"&&m.t.k==="int"&&!m.t.bool)m=m.e;if(!i(u)||u.k!=="sym"||u.s.narrow!==void 0||m.k!=="bin"||m.op!=="/")return;if(s&&!(K(m.t)&&K(u.t)&&Tt(u.t)===Tt(m.t)))return;let{l:_,r:y}=m,k=m.t.k==="int"&&m.t.signed&&m.t.size===(s?4:2)&&(F(_)[0]<0||F(y)[0]<0);if(!k&&(F(_)[0]<0&&!(_.t.k==="int"&&!_.t.signed)))return;if(!k&&F(y)[0]<0||!i(n(_))||y.k!=="num"&&!i(n(y)))return;let d=n(_),b=n(y);if(h&&(o(u,d)||o(u,b)))return;let g=!s&&!k&&F(y)[1]<=255,L,T=ye(f.e,(P)=>{if(P.k!=="bin"||P.op!=="%"||!o(n(P.l),d)||!o(n(P.r),b))return P;if(s!==K(P.t))return P;if(k?!(P.t.k==="int"&&P.t.signed&&P.t.size===(s?4:2)):F(P.l)[0]<0||F(P.r)[0]<0)return P;return L??=Oe(t,e,s?k?ge:le:k?q:g?oo:w),z({k:"sym",s:L,off:0,t:L.t},P.t)});if(!L)return;let U=(P)=>{let G=!1;return Pt(T,(tt)=>{if((tt.k==="assign"||tt.k==="inc"||tt.k==="rmw")&&tt.l.k==="sym"&&tt.l.s===P)G=!0;if(tt.k==="lcall"&&[tt.lo,tt.hi].some((M)=>M.k==="sym"&&M.s===P))G=!0}),G};if(Gt(T,u.s)||d.k==="sym"&&U(d.s)||b.k==="sym"&&U(b.s)){t.def.locals=t.def.locals.filter((P)=>P!==L);return}let Q={k:"sym",s:L,off:0,t:L.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:_,r:y,q:u,m:Q,signed:k,t:w}},{...f,e:T}]}},c=(l)=>{switch(l.k){case"if":return{...l,a:c(l.a),b:l.b&&c(l.b)};case"while":case"do":case"for":case"switch":return{...l,body:c(l.body)};case"block":{let f=[];for(let h of l.list){let p=f.at(-1),u=p&&(a(h,p,!1)??a(p,h,!0));if(u)f[f.length-1]=u;else f.push(c(h))}return{...l,list:f}}default:return l}};t.def.body=c(t.def.body)}function Rr(t,e=65535,s="main"){let n=t.names.get(s);if(n?.kind!=="func"||!n.def)throw new Ie(`${s}() is not defined`);let r=new Map;for(let k of t.globals)r.set(k.asm.toLowerCase(),k);let i=new Map,o=new Set,a=new Set,c=[n],l=(k)=>{if(k.kind==="func"){a.add(k),c.push(k);return}if(o.has(k))return;o.add(k);for(let d of k.init??[])if(d.sym)l(d.sym)};while(c.length){let k=c.pop();if(i.has(k)||k.at!==void 0)continue;if(!k.def)throw new Ie(`${k.name}() is declared but not defined`);let d=k.def,b={sym:k,def:d,calls:new Set,indirect:!1,scc:0,recursive:!1};i.set(k,b),co(d),d.body=Ae(ho(d.body,t)),Lr(d,t,(g)=>Oe(b,t,g)),Ar(b,t,!0),br(d,t,(g)=>Oe(b,t,g)),uo(d),d.body=Qt(d.body,(g)=>Mr(g,(L)=>Oe(b,t,L))),J(d.body,(g)=>{let L=ao(g);if(L)b.calls.add(L),c.push(L);else if(g.k==="call")b.indirect=!0;if(g.k==="addr"||g.k==="sym"){if(!g.s.local)l(g.s);if(g.k==="addr")g.s.escaped=!0}},(g)=>{if(g.k!=="asm")return;for(let L of g.text.match(/\b_\w+/g)??[]){let T=r.get(L.toLowerCase());if(!T)continue;if(T.kind==="func")b.calls.add(T),c.push(T);else l(T)}for(let L of g.args)if(L.k==="addr"&&L.s.kind==="func")a.delete(L.s),b.calls.add(L.s),c.push(L.s)})}for(let k of i.values()){Ar(k,t);for(let d of[...k.calls])if(!i.has(d))k.calls.delete(d);if(k.indirect){for(let d of a)if(i.has(d))k.calls.add(d)}}for(let k of a)k.addressTaken=!0;let f=[],h=new Map,p=new Map,u=[],m=0,_=0,y=(k)=>{h.set(k,m),p.set(k,m++),u.push(k);for(let b of k.calls){let g=i.get(b);if(!h.has(g))y(g),p.set(k,Math.min(p.get(k),p.get(g)));else if(u.includes(g))p.set(k,Math.min(p.get(k),h.get(g)))}if(p.get(k)!==h.get(k))return;_++;let d=u.splice(u.indexOf(k));for(let b of d)b.scc=_,b.recursive=d.length>1||b.calls.has(b.sym),f.push(b)};for(let k of i.values())if(!h.has(k))y(k);for(let k of f){if(!k.recursive)continue;po(k,t),mo(k,t)}return{funcs:f,byName:i,unit:t,top:e}}function po(t,e){let s=(n)=>(n.k==="assign"||n.k==="inc"||n.k==="rmw")&&n.l.k==="sym"&&!!n.l.s.local||n.k==="lcall"||Ht(n).some(s);t.def.body=Qt(t.def.body,(n)=>{if(n.k!=="call"||!n.args.some(s))return n;let r=[],i=n.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let c={k:"sym",s:Oe(t,e,o.t),off:0,t:o.t};return r.push({k:"assign",t:o.t,l:c,r:o}),{...c}});return r.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...n,args:i})})}function mo(t,e){let{def:s}=t,n=s.locals.filter((l)=>l.escaped||l.t.k==="arr"||l.t.k==="struct");if(!n.length)return;let r={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:w,local:!0,scope:[0,1/0]};s.locals.push(r);let i=0,o=[],a=new Map;for(let l of n)a.set(l,i),i+=I(l.t);let c={k:"sym",s:r,off:0,t:w};s.body=Qt(s.body,(l)=>{if(l.k!=="sym"&&l.k!=="addr"||!a.has(l.s))return l;let f=N("+",{...c},C(a.get(l.s)+l.off),l.k==="addr"?l.t:w);return l.k==="addr"?f:{k:"deref",p:f,t:l.t}}),s.body=Qt(s.body,(l)=>{if(l.k!=="lcall"||l.lo.k!=="deref")return Mr(l,(u)=>Oe(t,e,u));let[f,h]=[0,1].map(()=>({k:"sym",s:Oe(t,e,w),off:0,t:w})),p=(u,m)=>({k:"assign",t:u.t,l:u,r:{...m}});return{k:"comma",l:{...l,lo:f,hi:h},r:{k:"comma",l:p(l.lo,f),r:p(l.hi,h),t:l.t},t:l.t}});for(let l of n){if(l.onStack={fp:r,off:a.get(l)},l.narrow=void 0,!l.param)continue;l.escaped=!1,o.push({k:"expr",e:{k:"assign",t:l.t,l:{k:"deref",p:N("+",{...c},C(a.get(l)),w),t:l.t},r:{k:"sym",s:l,off:0,t:l.t}}})}s.locals=s.locals.filter((l)=>!a.has(l)||l.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:r,size:i}}var go=(t)=>t.a==="m"||t.b==="m";function rn(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,c)=>a.op==="label"&&s.set(a.to,c));let n=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},r=[],i=!1;for(let a=0;a<t.length;a++){let c=t[a];if(c.op==="label")i=!1;else if(i&&c.asm===void 0){e=!0;continue}if(c.asm!==void 0){i=!1,r.push(c);continue}if((c.op==="jmp"||Kt(c))&&s.has(c.to)){let l=n(s.get(c.to)),f=t[l];if(l===n(a+1)||f===c){if(f!==c){e=!0;continue}}else if(f&&f.asm===void 0){if(f.op==="jmp"&&f.to!==c.to)c={...c,to:f.to,uses:f.uses,defs:f.defs},e=!0;else if(f.op==="ret")c=c.op==="jmp"?{...f}:{op:"r"+c.op.slice(1),uses:f.uses},e=!0}let h=t[a+1];if(Kt(c)&&h?.op==="jmp"&&h.asm===void 0&&!h.defs&&s.has(c.to)&&n(a+2)===n(s.get(c.to)))c={...c,op:"j"+Gs[c.op.slice(1)],to:h.to},a++,e=!0;else if(Kt(c)&&h?.op==="ret"&&h.asm===void 0&&s.has(c.to)&&n(a+2)===n(s.get(c.to)))c={op:"r"+Gs[c.op.slice(1)],uses:h.uses},a++,e=!0}if(r.push(c),Qe(c))i=!0}let o=new Set;for(let a of r){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((c)=>o.add(c))}t=r.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class rs{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let r of e.slots.keys())this.bit.set(r,1n<<BigInt(s++));let n=!0;while(n){n=!1;let r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(r=this.out(o,r),this.after[i]=r,r=this.before(o,r),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==r.regs||a.slots!==r.slots)this.labels.set(o.to,r),n=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let n of t.targets??[]){let r=this.target(n);s={regs:s.regs|r.regs,slots:s.slots|r.slots}}return s}if(Kt(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let n of t.list)if(n==="bc")s|=Bt;else e|=this.bit.get(n)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:n}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~$t(t).defs|(t.ret??0),slots:n&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:n|a.slots&o.slots}}s=Zs(t,s);let r=t.mem,i=r?.sym!==void 0?this.bit.get(r.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))n|=i;else if(r.n===0&&r.size>=this.ctx.slots.get(r.sym))n&=~i}for(let o of t.argSlots??[])n|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=oe;return{regs:s,slots:n}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var on=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function Fr(t,e){let s=new rs(t,e),n=[],r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,r);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let c=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",l=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,f=$t(o);if(c?l&&(f.defs&a.regs)===0&&o.op!=="call":on.has(o.op)&&(f.defs&a.regs)===0){r=a;continue}if(o.op==="mov"&&o.a===o.b){r=a;continue}}n.push(o),r=s.before(o,a)}return n.reverse()}var ko=0,ut=()=>"v"+ ++ko,ue=["a","b","c","d","e","h","l"],Ft={b:["b","c"],d:["d","e"],h:["h","l"]},Xe=()=>({r:Object.fromEntries(ue.map((t)=>[t,ut()])),mem:new Map,stack:[],cy0:!1}),Ss=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function Ts(t,e){let s=new Map,n=(a,c)=>{if(a===c)return a;let l=`${a} ${c}`,f=s.get(l);if(f===void 0)s.set(l,f=ut());return f},r={};for(let a of ue)r[a]=n(t.r[a],e.r[a]);let i=new Map;for(let[a,c]of t.mem){let l=e.mem.get(a);if(l!==void 0)i.set(a,n(c,l))}let o=[];if(t.stack.length===e.stack.length)t.stack.forEach((a,c)=>o.push([n(a[0],e.stack[c][0]),n(a[1],e.stack[c][1])]));return{r,mem:i,stack:o,z:t.z!==void 0&&e.z!==void 0?n(t.z,e.z):void 0,cy0:t.cy0&&e.cy0}}var an=(t)=>t[0]==="#"||t[0]==="<"||t[0]===">";function $r(t){let e=new Map,s=(r)=>{if(an(r))return r;let i=e.get(r);if(i===void 0)e.set(r,i=ut());return i},n={};for(let r of ue)n[r]=s(t.r[r]);return{r:n,mem:new Map([...t.mem].map(([r,i])=>[r,s(i)])),stack:t.stack.map(([r,i])=>[s(r),s(i)]),z:t.z===void 0?void 0:s(t.z),cy0:t.cy0}}function bo(t){let e=new Map,s=[...Object.values(t.r),...t.mem.values(),...t.stack.flat(),...t.z===void 0?[]:[t.z]];for(let n of s)e.set(n,(e.get(n)??0)+1);for(let[n,r]of t.mem)if(!an(r)&&e.get(r)===1)t.mem.delete(n)}function _o(t,e){let s=new Map,n=(r,i)=>{if(i===void 0)return!1;if(an(r))return r===i;let o=s.get(r);if(o===void 0)s.set(r,i);return o===void 0||o===i};return ue.every((r)=>n(t.r[r],e.r[r]))&&[...t.mem].every(([r,i])=>n(i,e.mem.get(r)))&&t.stack.length===e.stack.length&&t.stack.every((r,i)=>n(r[0],e.stack[i][0])&&n(r[1],e.stack[i][1]))&&(t.z===void 0||n(t.z,e.z))&&(!t.cy0||e.cy0)}var ns=(t)=>"#"+(t&255);function Nr(t){return t.sym===void 0?[ns(t.n>>8),ns(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function xo(t){if(t.sym===void 0)return ns(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function ss(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,n]=e.slice(1).split("|");return{sym:s,n:+n}}}var qe=(t,e=0)=>`${t.sym??""}|${t.n+e}`,vo=12;function yo(t,e){let s=new rs(t,e),n=new Map;for(let r=0;r<vo;r++){let i=Dr(t,e,s,n);if(i)return i}return Dr(t,e,s,void 0)}function Dr(t,e,s,n){let r=!1,i=new Map,o=new Map,a=new Map;t.forEach((k,d)=>k.op==="label"&&a.set(k.to,d));let c=new Set,l=new Set;t.forEach((k,d)=>{if(k.op==="label")return;if(k.to!==void 0&&a.has(k.to)&&a.get(k.to)<=d)c.add(k.to);if(k.asm!==void 0&&k.to!==void 0)l.add(k.to);k.targets?.forEach((b)=>l.add(b))});let f=new Map,h=new Map,p=Xe(),u=[],m=(k)=>e.slots.has(k.slice(0,k.indexOf("|"))),_=new Map;function y(k,d,b,g,L=!0){let T=[`${k}.${d}`,`${b}.${g}`].sort().join("+"),U=_.get(T);if(!U&&L)_.set(T,U=[ut(),ut()]);return U??[void 0,void 0]}for(let k=0;k<t.length;k++){let d=t[k];if(d.op==="label"){let S=f.get(d.to);if(d.asm!==void 0||l.has(d.to))p=Xe();else if(S)p=p?Ts(p,S):S;if(c.has(d.to)&&!l.has(d.to)){let O=n?.get(d.to);if(!n)p=Xe();else if(O)p=p?Ts(p,O):$r(O);if(p)bo(p),o.set(d.to,Ss(p))}u.push(d);continue}if(!p)if(d.asm!==void 0)p=Xe();else{u.push(d);continue}let b=p,g=b.r,L=s.after[k].regs,T=(S)=>(L&S)===0,U=(S,O=!1)=>{b.z=S,b.cy0=O},Q=()=>{for(let S of[...b.mem.keys()])if(!m(S))b.mem.delete(S)},P=(S,O)=>{if(!S)return Q();if(S.sym===void 0)Q();O.forEach((R,B)=>S.vol?b.mem.delete(qe(S,B)):b.mem.set(qe(S,B),R))},G=(S,O=0)=>{if(!S||S.vol)return ut();let R=qe(S,O),B=b.mem.get(R);if(B===void 0)b.mem.set(R,B=ut());return B},tt=()=>d.mem??(()=>{let S=ss(g.h,g.l);return S&&S.sym!==void 0?{sym:S.sym,n:S.n,size:1,vol:d.vol}:void 0})(),M=(S,O)=>ue.find((R)=>R!==O&&g[R]===S);if(d.asm!==void 0||d.op==="raw"){let S=$t(d);for(let O of ue)if(S.defs&jt[O])g[O]=ut();if(U(void 0),Q(),b.stack=[],d.to!==void 0&&a.has(d.to))f.set(d.to,Xe());if(u.push(d),Qe(d))p=Xe();continue}switch(d.op){case"mov":{if(d.a==="m"){P(tt(),[g[d.b]]);break}let S=d.b==="m"?G(tt()):g[d.b];if(g[d.a]===S&&!d.vol)continue;if(d.b==="m"&&!d.vol){let O=M(S);if(O){g[d.a]=S,u.push(x(d.a,O));continue}}g[d.a]=S;break}case"mvi":{let S=xo(d.imm);if(d.a==="m"){P(tt(),[S]);let R=M(S);if(R&&!d.vol){u.push({...x("m",R),mem:d.mem});continue}break}if(g[d.a]===S)continue;let O=M(S);if(g[d.a]=S,O){u.push(x(d.a,O));continue}break}case"lxi":{if(d.a==="sp")break;let[S,O]=Nr(d.imm),[R,B]=Ft[d.a],gt=ss(g[R],g[B]),ct=[g[R],g[B]];if(g[R]=S,g[B]=O,ct[0]===S&&ct[1]===O)continue;if(gt&&gt.sym===d.imm.sym){let V=d.imm.n-gt.n<<16>>16;if(V!==0&&Math.abs(V)<=2){for(let A=0;A<Math.abs(V);A++)u.push(v(V>0?"inx":"dcx",d.a));continue}}if(ct[0]===S||O[0]==="#"&&S[0]==="#"&&ct[1]===O){let[V,A,D]=ct[0]===S?[B,O,"lo"]:[R,S,"hi"];g[V]="";let W=M(A);g[V]=A,u.push(W?x(V,W):d.imm.sym===void 0?rt(V,+A.slice(1)):rt(V,{...d.imm,part:D}));continue}break}case"lda":{let S=G(d.mem);if(g.a===S)continue;let O=M(S);if(g.a=S,O){u.push(x("a",O));continue}let R=ss(g.h,g.l);if(R&&R.sym===d.mem.sym&&R.n===d.mem.n){u.push({...x("a","m"),mem:d.mem,vol:d.mem.vol});continue}break}case"sta":{if(!d.mem.vol&&b.mem.get(qe(d.mem))===g.a)continue;P(d.mem,[g.a]);break}case"lhld":{let S=G(d.mem),O=G(d.mem,1),R=t[k+1];if(R?.op==="dad"&&(R.a==="b"||R.a==="d")&&R.asm===void 0&&(s.after[k+1].regs&ke)===0){let[gt,ct]=y(O,S,g[Ft[R.a][0]],g[Ft[R.a][1]],!1);if(gt!==void 0){let V=["h","d","b"].find((A)=>g[Ft[A][0]]===gt&&g[Ft[A][1]]===ct);if(V==="h"||V==="d"&&T(nt)&&(s.after[k+1].regs&nt)===0||V==="b"){if(V==="d")[g.d,g.e]=[g.h,g.l],u.push(v("xchg"));else if(V==="b")u.push(x("h","b"),x("l","c"));g.h=gt,g.l=ct,k++;continue}}}if(g.l===S&&g.h===O)continue;if(g.d===O&&g.e===S){if(T(nt)||g.h===g.d&&g.l===g.e)[g.d,g.e,g.h,g.l]=[g.h,g.l,O,S],u.push(v("xchg"));else g.h=O,g.l=S,u.push(x("h","d"),x("l","e"));continue}if(g.b===O&&g.c===S){g.h=O,g.l=S,u.push(x("h","b"),x("l","c"));continue}let B=ss(O,S);if(g.h=O,g.l=S,B){u.push(ft("h",B));continue}break}case"shld":{if(!d.mem.vol&&b.mem.get(qe(d.mem))===g.l&&b.mem.get(qe(d.mem,1))===g.h)continue;P(d.mem,[g.l,g.h]);break}case"ldax":g.a=ut();break;case"stax":Q();break;case"xchg":if([g.d,g.e,g.h,g.l]=[g.h,g.l,g.d,g.e],g.d===g.h&&g.e===g.l)continue;break;case"xra":case"sub":if(d.a==="a"){if(g.a==="#0"&&T(dt))continue;g.a="#0",U("#0",!0)}else{if(d.a==="m")G(tt());g.a=ut(),U(g.a,d.op==="xra")}break;case"ora":case"ana":if(d.a==="a"){if(b.z===g.a&&(T(ke)||b.cy0))continue;U(g.a,!0)}else g.a=ut(),U(g.a,!0);break;case"ani":case"ori":case"xri":g.a=ut(),U(g.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":g.a=ut(),U(g.a);break;case"cmp":case"cpi":U(void 0);break;case"inr":case"dcr":{let S=b.cy0,O=ut();if(d.a==="m")P(tt(),[O]);else{let R=d.op==="inr"?1:-1;g[d.a]=g[d.a][0]==="#"?ns(+g[d.a].slice(1)+R):O}U(d.a==="m"?O:g[d.a],S);break}case"inx":case"dcx":{if(d.a==="sp"){b.stack=[];break}let[S,O]=Ft[d.a],R=ss(g[S],g[O]);if(R)[g[S],g[O]]=Nr({...R,n:R.n+(d.op==="inx"?1:-1)});else g[S]=ut(),g[O]=ut();break}case"dad":{[g.h,g.l]=d.a==="sp"?[ut(),ut()]:y(g.h,g.l,g[Ft[d.a][0]],g[Ft[d.a][1]]),b.cy0=!1;break}case"rlc":case"rrc":case"ral":case"rar":g.a=ut(),b.cy0=!1;break;case"cma":g.a=g.a[0]==="#"?ns(~+g.a.slice(1)):ut();break;case"push":b.stack.push(d.a==="psw"?[g.a,ut()]:[g[Ft[d.a][0]],g[Ft[d.a][1]]]);break;case"pop":{let S=b.stack.pop()??[ut(),ut()];if(d.a==="psw")g.a=S[0],U(void 0);else g[Ft[d.a][0]]=S[0],g[Ft[d.a][1]]=S[1];break}case"save":if(h.set(d.id,Ss(b)),d.list.some((S)=>S!=="bc"))g.h=ut(),g.l=ut();break;case"restore":{let S=h.get(d.id),O=$t(d).defs;for(let R of ue)if(O&jt[R])g[R]=ut();for(let R of d.list)if(R==="bc")g.b=S?.r.b??ut(),g.c=S?.r.c??ut();else for(let B of[0,1]){let gt=S?.mem.get(`${R}|${B}`);if(gt)b.mem.set(`${R}|${B}`,gt);else b.mem.delete(`${R}|${B}`)}b.stack=S?.stack.slice()??[];break}case"call":{let S=$t(d).defs;for(let O of ue)if(S&jt[O])g[O]=ut();if(U(void 0),d.stackArgs)b.stack=[];if(!d.pure)Q();if(d.reenters)b.mem.clear();break}default:{if(Kt(d)||vs(d))break;let S=$t(d).defs;for(let O of ue)if(S&jt[O])g[O]=ut();if(S&dt)U(void 0);if(d.op==="sphl"||d.op==="xthl")b.stack=[]}}if(u.push(d),d.to!==void 0&&(d.op==="jmp"||Kt(d))&&a.has(d.to)&&!l.has(d.to)){if(a.get(d.to)>k){let S=f.get(d.to);f.set(d.to,S?Ts(S,b):Ss(b))}else if(n){let S=o.get(d.to);if(!S||!_o(S,b)){let O=i.get(d.to)??S;i.set(d.to,O?Ts(O,b):Ss(b)),r=!0}}}if(Qe(d))p=null}if(!r)return u;for(let[k,d]of i)n.set(k,$r(d))}var Ls=["b","c","d","e","h","l"],wo=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),Eo={b:"bc",d:"de",h:"hl"},So=new Set(["sta","shld","stax"]);function To(t,e,s,n){let r=new Set(Object.keys(n)),i=[],o=(c)=>[...c].reduce((l,f)=>l|jt[f],0),a=()=>[...r].reduce((c,l)=>c|jt[n[l]],0);for(let c=s;c<t.length&&c<s+12;c++){let l=t[c];if(l.asm!==void 0||!(on.has(l.op)||So.has(l.op))||l.op==="nop")return;let f=$t(l),h=l;if(f.uses&o(r)){if(wo.has(l.op)&&l.a&&r.has(l.a))h={...l,a:n[l.a]};else if(l.op==="mov"&&l.b&&r.has(l.b)&&!r.has(l.a))h={...l,b:n[l.b]};else if((l.op==="dad"||l.op==="ldax"||l.op==="stax")&&l.a&&Eo[l.a]){let[p,u]=Ft[l.a],m=r.has(p)&&r.has(u)?Object.entries(Ft).find(([,_])=>_[0]===n[p]&&_[1]===n[u]):void 0;if(!m||l.op!=="dad"&&m[0]==="h"||l.op==="dad"&&l.a==="h")return;h={...l,a:m[0]}}else return;if($t(h).uses&o(r))return}if(f.defs&a())return;i.push(h);for(let p of[...r])if(f.defs&jt[p]||(e.after[c].regs&jt[p])===0)r.delete(p);if(!r.size)return{code:i,end:c}}return}function Lo(t,e){let s=new rs(t,e),n=[],r=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!r(o)){n.push(o);continue}let a=t[i+1],c=t[i+2],l=(h,p)=>(s.after[i+h].regs&p)===0;if(r(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&l(1,nt))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&l(1,Y)){n.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&l(1,Y)){n.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let h=Object.entries(Ft).find(([,p])=>p[0]===o.a&&p[1]===a.a||p[1]===o.a&&p[0]===a.a);if(h){let[p,u]=h[1][0]===o.a?[o,a]:[a,o];n.push(ft(h[0],(p.imm.n&255)<<8|u.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&r(c)&&c.op==="mov"&&c.a===o.b&&c.b==="a"){if(n.push(v(a.op,o.b)),!l(2,Z))n.push(x("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="a"&&c.b==="m"&&o.a==="h"&&a.a==="l"&&l(2,Y)){let h=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(h){n.push({op:"ldax",a:h,vol:c.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="m"&&c.b==="a"&&o.a==="h"&&a.a==="l"&&l(2,Y)){let h=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(h){n.push({op:"stax",a:h,vol:c.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&go(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(r(c)&&c.op==="xchg"){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(l(1,nt|Y)){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&l(1,Z)&&!o.mem?.vol){n.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&l(1,Z)){n.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&l(1,jt[o.a])){n.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="mov"&&Ls.includes(o.a)&&Ls.includes(o.b)&&o.a!==o.b){let h=a.op==="mov"&&Ls.includes(a.a)&&Ls.includes(a.b)&&a.a!==a.b&&a.a!==o.b&&a.b!==o.a,p=h?{[o.a]:o.b,[a.a]:a.b}:{[o.a]:o.b},u=h?i+2:i+1,m=To(t,s,u,p);if(m){n.push(...m.code),i=m.end;continue}}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[h,p]=Ft[o.a],[u,m]=Ft[a.a];n.push(x(u,h),x(m,p))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let h=i+1,p=0,u=0;while(h<t.length&&r(t[h])&&t[h].op!=="push"&&t[h].op!=="pop"&&on.has(t[h].op)&&h-i<12)p|=$t(t[h]).defs,u|=$t(t[h]).uses,h++;let m=t[h];if(r(m)&&m.op==="pop"&&m.a!=="psw"){let _=ne[m.a];if(m.a===o.a&&(p&_)===0){t[h]=v("nop");continue}if(m.a!==o.a&&((p|u)&_)===0){let[y,k]=Ft[o.a],[d,b]=Ft[m.a];if((o.a==="h"&&m.a==="d"||o.a==="d"&&m.a==="h")&&(s.after[i].regs&ne[o.a])===0)n.push(v("xchg"));else n.push(x(d,y),x(b,k));t[h]=v("nop");continue}}}if(o.op==="nop")continue;let f=o.imm?.sym===void 0?o.imm?.n:void 0;if(o.op==="cpi"&&f===0){n.push(v("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&f===0&&l(0,dt)){n.push(v("xra","a"));continue}if((o.op==="adi"||o.op==="sui")&&f===1){if(l(0,ke)){n.push(v(o.op==="adi"?"inr":"dcr","a"));continue}}if((o.op==="adi"||o.op==="sui")&&f===255){if(l(0,ke)){n.push(v(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&f===255||(o.op==="ori"||o.op==="xri")&&f===0)&&l(0,dt))continue;n.push(o)}return n}var Co=(t)=>t.reduce((e,s)=>e+He(s),0),Ao=(t)=>t.length*1e5+Co(t);function cn(t,e){t=t.map((n)=>({...n}));let s=-1;for(let n=0;n<12;n++){t=rn(t),t=yo(t,e),t=Fr(t,e),t=Lo(t,e);let r=Ao(t);if(r===s)break;s=r}return rn(Fr(t,e))}function ln(t,e,s){let n=new rs(t,e),r=new Map;for(let o of t){if(o.op!=="restore")continue;let a=n.restores.get(o.id);r.set(o.id,o.list.filter((c)=>c==="bc"?(a.regs&Bt)!==0:(a.slots&(n.bit.get(c)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of r.get(o.id)??[])if(a==="bc")i.push(v("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},v("push","h"));else if(o.op==="restore"){let a=[...r.get(o.id)].reverse(),l=a.some((p)=>p!=="bc")&&((o.ret??0)&Y)!==0,f=l&&((o.ret??0)&nt)!==0,h=(p,u)=>({op:p,mem:{sym:"__lret",n:u,size:2}});if(f)i.push(h("shld",0),v("xchg"),h("shld",2));else if(l)i.push(v("xchg"));for(let p of a)if(p==="bc")i.push(v("pop","b"));else i.push(v("pop","h"),{op:"shld",mem:{sym:p,n:0,size:2}});if(f)i.push(h("lhld",2),v("xchg"),h("lhld",0));else if(l)i.push(v("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return rn(i)}var Hr=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),fn=new Set(["const","volatile","restrict","register","auto","inline","__inline","_Noreturn"]),Oo=new Set(["typedef","static","extern"]),Ur=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),Io={A:it,B:it,C:it,D:it,E:it,H:it,L:it,BC:w,DE:w,HL:w,SP:w,CY:bs,ZF:bs},zo={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},Mo=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class un{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,enums:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;externs=new Map;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:it},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Mt(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,enums:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Hr.has(e.s)||fn.has(e.s)||Oo.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:q},s=[],n,r=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")r=!0;else if(a.s==="const")i=!0;else if(fn.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,n=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,n=this.enumType();continue}else if(Hr.has(a.s))s.push(a.s);else{let c=this.find(a.s);if(c?.kind!=="typedef"||n||s.length)break;n=c.t}this.p++}if(+!!e.typedef+ +!!e.static+ +!!e.extern>1)this.fail("only one of typedef, static and extern can be used",o);if(s.length){if(n)this.fail("conflicting types",o);let a=(p)=>s.includes(p);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((p)=>p==="long").length>1)this.fail("long long is not supported",o);let c=s.filter((p)=>["void","_Bool","char","int"].includes(p)),l=s.filter((p)=>p==="short"||p==="long"),f=s.filter((p)=>p==="signed"||p==="unsigned"),h=a("void")||a("_Bool");if(c.length>1||l.length>1||f.length>1||l.length&&(h||a("char"))||f.length&&h)this.fail(`${s.join(" ")} is not a type`,o);if(a("void"))n=At;else if(a("_Bool"))n=bs;else if(a("char"))n=a("signed")?Ze:it;else if(a("long"))n=a("unsigned")?le:ge;else n=a("unsigned")?w:q}if(!n){if(!t&&!e.static&&!e.extern&&!e.typedef&&!r&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);n=q}return e.t=r||i?{...n,vol:r||n.vol,konst:i||n.konst}:n,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),n=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!n){if(n={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,n)}if(this.is("{")){if(n.fields)this.fail(`${e} is already defined`);this.p++;let r=[],i=[],o=0,a=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let c=this.specifiers();do{let l=(f,h)=>{let p=h.k==="arr"&&h.n<0&&!t&&r.length>0&&this.is(";")&&this.toks[this.p+1].s==="}";if(h.k==="func"||h.k==="void"||h.k==="arr"&&h.n<0&&!p||h.k==="struct"&&!h.tag.fields)this.fail(`field ${f} has an incomplete type`);if(r.some((u)=>u.name===f))this.fail(`duplicate field ${f}`);r.push({name:f,t:h,off:t?0:o}),i.push(r.at(-1)),o+=I(h),a=t?Math.max(a,I(h)):o};if(this.is(";")&&c.t.k==="struct"&&c.t.tag.fields){let f=t?0:o;for(let h of c.t.tag.fields)r.push({...h,off:f+h.off});i.push({name:"",t:c.t,off:f}),o+=I(c.t),a=t?Math.max(a,I(c.t)):o}else{let f=this.declarator(c.t);if(this.is(":"))this.fail("bit-fields are not supported");l(f.name,f.t)}}while(this.accept(","));this.expect(";")}n.fields=r,n.members=i,n.size=a}return{k:"struct",tag:n}}enumType(){let t=this.tok.k==="id"?this.ident():"";if(!this.is("{"))return this.scopes.findLast((i)=>i.enums.has(t))?.enums.get(t)??q;let e=0,s=0;this.p++;let n=0;while(!this.accept("}")){let i=this.tok,o=this.ident();if(this.accept("="))n=this.constant();if(this.declare({name:o,asm:"",kind:"enum",t:q,v:De(n,q)},i),e=Math.min(e,De(n,q)),s=Math.max(s,De(n,q)),n++,!this.is("}"))this.expect(",")}let r=e>=0&&s<=255?it:e>=-128&&s<=127?Ze:q;if(t)this.scopes.at(-1).enums.set(t,r);return r}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name)||this.hidesParam(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in bt))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&Ur.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=bt.psw&-2;while(!this.is(")"))if(t.clobbers|=bt[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,n="",r=()=>{if(this.accept("*")){let f=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))f=this.toks[this.p++].s==="volatile"||f;let h=r();return(p)=>h(f?{k:"ptr",to:p,vol:f}:Dt(p))}let a=(f)=>f;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=r(),this.expect(")");else if(this.tok.k==="id"&&!Ur.has(this.tok.s))n=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let c=()=>{if(this.accept("[")){while(this.is("static")||this.tok.k==="id"&&fn.has(this.tok.s))this.p++;let f=this.is("]")?-1:this.constant();if(f===0)this.fail("an array cannot be empty");this.expect("]");let h=c();return(p)=>{let u=h(p);if(u.k==="func"||u.k==="void")this.fail(`array of ${st(u)}`,s);return{k:"arr",of:u,n:f,vol:u.vol,konst:u.konst}}}if(this.accept("(")){let f=this.params(),h=c();return(p)=>{let u=h(p);if(u.k==="arr"||u.k==="func")this.fail(`a function cannot return ${st(u)}`,s);return{k:"func",ret:u,...f}}}return(f)=>f},l=c();return(f)=>a(l(f))},i=r()(t),o=this.attributes();if(i.k==="func"&&K(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:n,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:q});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let n=this.declarator(s.t),r=t.find((i)=>i.name===n.name)??this.fail(`${n.name} is not a parameter`,n.at);r.t=this.decay(n.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),n=this.declarator(s.t,!0),r=this.decay(n.t);if(r.k==="struct"&&n.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",n.at);if(r.k==="void")this.fail("a parameter cannot be void",n.at);if(K(r)&&n.attrs.reg)this.fail("a long does not fit in one register pair",n.at);t.push({name:n.name||void 0,t:r,reg:n.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return Dt(t.of);if(t.k==="func")return Dt(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let n=this.declareFunction(s);if(this.is("{"))return this.functionBody(n,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],n=s.names.get(t.name);if(n){if(n.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=n.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>I(o.t)!==I(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);if(!me(i,e))this.fail(`${t.name} was declared with another type`,t.at);return n.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},n.naked||=t.attrs.naked,n.format||=t.attrs.format,n.at=n.t.at,n}let r={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,r),this.globals.push(r),r}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let n={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=n,t.defined=!0,this.fn=n,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,n.params.push(o)}this.expect("{"),n.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let r=++this.clock;for(let i of n.params)i.scope=[0,r];this.fn=void 0}local(t,e,s){let n={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(n),this.declare(n,s)}externVar(t){let e=this.scopes.at(-1),s=this.scopes[0].names.get(t.name)??this.externs.get(t.name);if(!s)s={name:t.name,asm:this.asmName("_"+t.name),kind:"var",t:t.t},this.externs.set(t.name,s),this.globals.push(s);else if(s.kind!=="var"||!me(s.t,t.t))this.fail(`${t.name} was declared with another type`,t.at);if(this.hidesParam(t.name)||e.names.has(t.name)&&e.names.get(t.name)!==s)this.fail(`${t.name} is already declared`,t.at);e.names.set(t.name,s)}hidesParam(t){return this.scopes.length===3&&!!this.scopes[1].names.get(t)?.param}globalVar(t,e,s=!1){let n=this.scopes.at(-1),r=n.names.get(e.name);if(s&&this.hidesParam(e.name))this.fail(`${e.name} is already declared`,e.at);if(!r&&!s&&this.externs.has(e.name))r=this.externs.get(e.name),r.at=e.attrs.at,r.align=e.attrs.align,n.names.set(e.name,r);if(r){if(r.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(!me(r.t,e.t))this.fail(`${e.name} was declared with another type`,e.at);if(I(r.t)!==I(e.t)&&r.t.k==="arr"&&r.t.n<0)r.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;r={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},n.names.set(e.name,r),this.globals.push(r)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(r.align&&(r.align&r.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(r.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(r.init)this.fail(`${e.name} is already initialized`,e.at);let{n:i,items:o}=this.initializer(r.t),a=o.flatMap((c)=>this.dataItem(c.off,c.t,c.e,c.at));if(r.t.k==="arr"&&r.t.n<0)r.t={...r.t,n:i};r.init=a,r.defined=!0}else if(!t.extern)r.defined=!0;if(r.defined&&r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return r}dataItem(t,e,s,n){let r=z(s,e),i=I(e);if(r.k==="num"&&K(e))return[{off:t,size:2,n:r.v&65535},{off:t+2,size:2,n:r.v>>>16&65535}];if(r.k==="num")return[{off:t,size:i,n:r.v}];let o=r;while(o.k==="cast")o=o.e;if(o.k==="num")return[{off:t,size:i,n:o.v}];if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",n);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",n)}initializer(t){let e=[],s=(p,u,m,_)=>e.push({off:p,t:u,e:m,at:_}),n=!1,r=(p,u)=>{if(n)e=e.filter((m)=>m.off+I(m.t)<=p||m.off>=p+u)},i=new Map,o,a=(p,u)=>{let m=o?.at??this.tok;if(p.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){o??={e:this.assignment(),at:m};let k=o.e;if(k.t.k==="struct"&&k.t.tag===p.tag)return o=void 0,r(u,I(p)),s(u,p,k,m),1}if(p.k==="arr"&&!o){let k=this.is("{")&&this.toks[this.p+1].k==="str"&&p.of.k==="int"&&p.of.size===1;if(k)this.p++;if(this.tok.k==="str"&&p.of.k==="int"&&p.of.size===1){let d=this.stringBytes();if(k)this.accept(","),this.expect("}");let b=p.n<0?d.length+1:p.n;if(d.length>b)this.fail("the string is longer than the array",m);r(u,b);for(let g=0;g<Math.min(b,d.length+1);g++)s(u+g,p.of,C(d[g]??0,it),m);return b}}if(p.k==="arr"||p.k==="struct"){let k=!o&&this.accept("{");if(!k&&u===0&&this.depthOfInit===0)this.fail("expected { in the initializer");if(k&&!(p.k==="arr"&&p.n<0))r(u,I(p));this.depthOfInit++;let d=c(p,u,k);return this.depthOfInit--,d}let _=!o&&this.accept("{"),y=this.value(o?.e??this.assignment());if(o=void 0,_)this.accept(","),this.expect("}");return this.checkAssign(p,y,m),r(u,I(p)),s(u,p,y,m),1},c=(p,u,m,_=!1)=>{let y=p.k==="struct"?p.tag.members:void 0,k=p.k==="struct"&&p.tag.union,d=y?k?1:y.length:p.n,b=0,g=0;while(o||!this.is("}")){let L=!1;if(o);else if((m||_)&&this.is("[")&&!y){if(this.p++,b=this.constant(),b<0||d>=0&&b>=d)this.fail(`the array has no element ${b}`);this.expect("]"),L=l()}else if((m||_)&&this.is(".")&&y){let Q=this.toks[this.p+1].s;if(b=y.findIndex((P)=>P.name===Q||!P.name&&P.t.k==="struct"&&P.t.tag.fields.some((G)=>G.name===Q)),b<0)this.fail(`no field ${Q}`);if(n=!0,y[b].name)this.p+=2,L=l();else L=!0}else if(d>=0&&b>=d){if(!m)return g;this.fail("too many initializers")}_=!1;let T=y?y[b].t:p.of,U=u+(y?y[b].off:b*I(T));if(y&&T.k==="arr"&&T.n<0)this.fail(`${y[b].name} has no size of its own and cannot be initialized`);if(k){let Q=`${u} ${this.depthOfInit}`;if((i.get(Q)??b)!==b)r(u,I(p));i.set(Q,b)}if(L){if(T.k!=="arr"&&T.k!=="struct")this.fail(`${st(T)} has no members`);this.depthOfInit++,c(T,U,!1,!0),this.depthOfInit--}else a(T,U);if(b++,g=Math.max(g,b),!m&&d>=0&&b>=d)return g;if(!m&&!o&&this.is(",")&&(this.is(".",1)||this.is("[",1)))return g;if(!o&&!this.is("}"))this.expect(",")}if(m)this.expect("}");return g},l=()=>{if(n=!0,this.is(".")||this.is("["))return!0;return this.expect("="),!1},f=this.depthOfInit;this.depthOfInit=0;let h=a(t,0);return this.depthOfInit=f,{n:h,items:e}}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:it,n:t.length+1},defined:!0,init:[...t,0].map((n,r)=>({off:r,size:1,n}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&s.attrs.at===void 0)this.externVar(s);else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let n=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(n).map((r)=>({k:"expr",e:r})))}while(this.accept(","));this.expect(";")}initialize(t){if(kt(t.t)){let c=this.accept("{"),l=this.tok,f=this.value(this.assignment());if(c)this.accept(","),this.expect("}");return this.checkAssign(t.t,f,l),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:z(f,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let c=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),c)]}let e=[],s=[],n=[],r=new Set,{n:i,items:o}=this.initializer(t.t);for(let{off:c,t:l,e:f,at:h}of o){if(l.k==="struct"){n.push(this.assignTo({k:"sym",s:t,off:c,t:l},f,h));for(let u=0;u<I(l);u++)r.add(c+u);continue}let p=z(f,l);if(p.k==="num"||p.k==="addr"&&!p.s.local)s.push(...this.dataItem(c,l,p,h));else{n.push({k:"assign",t:l,l:{k:"sym",s:t,off:c,t:l},r:p});for(let u=0;u<I(l);u++)r.add(c+u)}}if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let a=I(t.t);if(s.length===0&&r.size>=a);else if(a<=2)for(let c=0;c<a;c++){let l=s.find((f)=>f.off===c&&f.size===1);if(l)e.push({k:"assign",t:it,l:{k:"sym",s:t,off:c,t:it},r:C(l.n,it)});else if(!s.some((f)=>f.off===c)&&!r.has(c)&&!s.some((f)=>f.off===c-1&&f.size===2))e.push({k:"assign",t:it,l:{k:"sym",s:t,off:c,t:it},r:C(0,it)});else s.filter((f)=>f.off===c).forEach((f)=>e.push({k:"assign",t:w,l:{k:"sym",s:t,off:c,t:w},r:f.sym?{k:"addr",s:f.sym,off:f.n,t:w}:C(f.n,w)}))}else{let c={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(c),e.push({k:"copy",t:At,l:{k:"addr",s:t,off:0,t:w},r:{k:"addr",s:c,off:0,t:w},n:a})}return[...e,...n]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),n=this.statement(),r=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:n,b:r}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let n=this.condition();return this.expect(";"),{k:"do",c:n,body:s}}case"for":{this.p++,this.expect("("),this.push();let s=++this.clock,n;if(this.startsType()){let a=[];this.localDecl(a),n={k:"block",list:a}}else if(!this.accept(";"))n={k:"expr",e:this.expression()},this.expect(";");let r=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let i=this.is(")")?void 0:this.expression();this.expect(")");let o=this.loopBody();return this.pop(),{k:"for",init:n,c:r,step:i,body:o,scope:[s,this.clock]}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let n={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(n),n.body=this.statement(),this.switches.pop(),n}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let n=[],r=this.newLabel();if(t.s==="case"){let i=De(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:r})}else{if(s.def)this.fail("default is repeated",t);s.def=r}if(this.expect(":"),n.push({k:"case",label:r}),!this.is("}"))this.item(n);return{k:"block",list:n}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let n=this.fn.sym.t.ret;if(n.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(n,s,t),{k:"return",e:this.convert(s,n)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((n)=>n.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(r,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(n,r)=>{let i=this.expandMacros(be(r,e.file).map((c)=>({...c,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${r}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:w};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${r}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=Dt(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:z(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),n={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(n);let r=this.lvalueOf(n);return{k:"comma",l:{k:"assign",t:t.t,l:r,r:t},r:{...r},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!kt(t.t))this.fail(`${st(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${st(t.t)}`);return t.t.size===1?z(t,q):t}count(t){return t=this.promote(t),K(t.t)?z(t,w):t}common(t,e){t=this.promote(t),e=this.promote(e);let n=K(t.t)||K(e.t)?[t,e].some((r)=>K(r.t)&&!Tt(r.t))?le:ge:Tt(t.t)&&Tt(e.t)?q:w;return[z(t,n),z(e,n),n]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let n=this.value(e).t;if(n.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||n.k==="struct"){if(t.k!=="struct"||n.k!=="struct"||t.tag!==n.tag)this.fail(`${st(n)} cannot be converted to ${st(t)}`,s)}if(t.k==="ptr"&&n.k==="int"&&e.k!=="num")this.warn(`${st(n)} used as ${st(t)} without a cast`,s);if(t.k==="int"&&n.k==="ptr")this.warn(`${st(n)} used as ${st(t)} without a cast`,s);if(t.k==="ptr"&&n.k==="ptr"&&t.to.k!=="void"&&n.to.k!=="void"&&t.to.k!=="func"&&st(t.to).replace("signed ","")!==st(n.to).replace("signed ",""))this.warn(`${st(n)} used as ${st(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.assignTo(n,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:z(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(bt[t.toLowerCase()]&Bt)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!Mo.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let n=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.compoundAssign(n,r,s,e));return this.compoundAssign(n,t,s,e)}compoundAssign(t,e,s,n){if(!this.isLvalue(e)||!kt(e.t))this.fail("this cannot be assigned to",n);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",n);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,n),n);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${n.s}`,n);let a=N("*",z(this.promote(s),q),C(I(e.t.to)),q);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:w,t:e.t}}let r=t==="<<"||t===">>",[,i,o]=r?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let n=this.value(this.ternary()),r=this.truth(t),i;if(s.t.k==="int"&&n.t.k==="int")[s,n,i]=this.common(s,n);else if(s.t.k==="ptr")i=s.t,n=z(n,i);else if(n.t.k==="ptr")i=n.t,s=z(s,i);else if(s.t.k==="void"&&n.t.k==="void")i=At;else if(s.t.k==="struct"&&n.t.k==="struct"&&s.t.tag===n.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(r.k==="num")return r.v?s:n;return{k:"sel",c:r,a:s,b:n,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,n=s.k==="op"?zo[s.s]:void 0;if(!n||n<t)return e;this.p++;let r=this.binaryExpr(n+1);e=this.binaryOp(s.s,e,r,s)}}binaryOp(t,e,s,n){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return C(t==="&&"?0:1);return vt("!=",s,C(0,s.t.k==="ptr"?w:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:q}}e=this.value(e),s=this.value(s);let r=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(r){if(!kt(e.t)||!kt(s.t))this.fail(`bad operands of ${t}`,n);return vt(t,z(e,w),z(s,w))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return C((e.off-s.off)/I(e.t.to));let c=N("-",z(e,w),z(s,w),q);return N("/",c,C(I(e.t.to)),q)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${st(e.t.to)} is incomplete`,n);let c=N("*",z(this.promote(s),q),C(I(e.t.to)),q);return N(t,e,c,e.t)}this.fail(`bad operands of ${t}: ${st(e.t)} and ${st(s.t)}`,n)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${st(e.t)} and ${st(s.t)}`,n);if(t==="<<"||t===">>")return e=this.promote(e),N(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",n);return r?vt(t,i,o):N(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:Dt(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:Dt(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${st(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?C(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?C(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,Ee(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!kt(e)||!kt(s.t))this.fail(`${st(s.t)} cannot be converted to ${st(e)}`,t);return z(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${st(e)} is not known`,t);return C(I(e),w)}if(t.k==="id"&&t.s==="_Alignof"&&this.is("(",1)&&this.startsType(2))return this.p+=2,this.typeNameHere(),this.expect(")"),C(1,w);return this.postfix()}increment(t,e,s,n){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,n));if(!this.isLvalue(t)||!kt(t.t))this.fail("this cannot be incremented",n);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",n);let r=e*(t.t.k==="ptr"?I(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,n);return this.assignTo(t,N("+",z(t,I(t.t)===1?q:w),C(r),w),n)}return{k:"inc",l:t,d:r,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${st(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},{n:o,items:a}=this.initializer(t),c=a.flatMap((l)=>this.dataItem(l.off,l.t,l.e,l.at));if(t.k==="arr"&&t.n<0)i.t={...t,n:o};return i.init=c,this.globals.push(i),this.lvalueOf(i)}let n={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(n),this.literals.add(n),{k:"comma",l:this.initialize(n).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(n),t:n.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${st(t.t)} has no fields`,e);let n=t.t.tag.fields?.find((o)=>o.name===s);if(!n)return this.fail(`${st(t.t)} has no field ${s}`,e);let r=t.t.vol?{...n.t,vol:!0}:n.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+n.off,t:r};if(o.k==="deref")return{k:"deref",p:N("+",o.p,C(n.off),o.p.t),t:r};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:r};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],n=[];if(!this.accept(")")){do n.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let r=this.value(t),i=r.t.k==="ptr"&&r.t.to.k==="func"?r.t.to:r.t.k==="func"?r.t:void 0;if(!i)return this.fail(`${st(t.t)} is not a function`,e);let o=r.k==="addr"&&r.s.kind==="func"?r.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:r,ft:{...i,params:s.map((c)=>({t:c.t.k==="int"?this.promote(c).t:c.t}))},args:s.map((c)=>c.t.k==="int"?this.promote(c):c),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((c,l)=>{if(l>=i.params.length){if(!kt(c.t))this.fail(`${st(c.t)} cannot be a variable argument`,n[l]);return c.t.k==="int"?this.promote(c):c}return this.checkAssign(i.params[l].t,c,n[l]),this.convert(c,i.params[l].t)});return{k:"call",f:o,p:o?void 0:r,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],n=[];for(let r=0;r<t.length;r++){if(t[r]!==37){n.push(t[r]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(r+1,r+24)))??this.fail("bad printf format",e);if(r+=i[0].length,i[5]==="%"){n.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(n,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),n=[]}return[...s,n]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((n)=>n.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,n){let r=e.params.findIndex((l)=>l.name==="format"),i=this.literal(s[r]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,n).filter((l)=>!Array.isArray(l));if(o.some((l)=>l.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,c=(l,f,h)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,n);if(!f(s[a]))this.fail(`${l} does not fit ${st(s[a].t)}`,n);if(h)s[a]=z(s[a],h);a++};for(let l of o){for(let h of[l.width,l.precision])if(h==="*")c("*",(p)=>p.t.k==="int",q);let f="di".includes(l.kind);if(l.kind==="s")c("%s",(h)=>h.t.k==="ptr");else{let h=s[a];if(h&&K(h.t)&&!l.long&&h.k!=="num")this.warn(`%${l.kind} prints only the low 16 bits of a long: use %l${l.kind}`,n);c("%"+l.kind,(p)=>kt(p.t),l.long?f?ge:le:f||l.kind==="c"?q:w)}}if(a<s.length)this.fail(`${t} has too many arguments`,n)}printf(t,e){let s=this.literal(t[0]),n=s&&this.conversions(s,e),r=(f)=>!/[-+ ]/.test(f.flags)&&f.width!=="*"&&+f.width<256&&f.precision===void 0&&f.kind!=="p"&&f.kind!=="o"&&!(f.kind==="c"&&f.width)&&!(f.kind==="x"&&!f.long&&!["","2","4"].includes(f.width)),i=(f)=>this.scopes[0].names.get(f)??this.fail(`${f} is missing: include <stdio.h>`,e);if(!n||!n.every((f)=>Array.isArray(f)||r(f))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let f=i("__pf_printf"),h=f.t;this.format("printf",h,t,e);let p=t.slice(1).map((u)=>{if(!kt(u.t))this.fail(`${st(u.t)} cannot be a variable argument`,e);return u.t.k==="int"?this.promote(u):u});return{k:"call",f,ft:h,args:[z(t[0],h.params[0].t),...p],t:h.ret}}t.shift();let o=[],a=(f,...h)=>{let p=i(f),u=p.t;o.push({k:"call",f:p,ft:u,args:h.map((m,_)=>z(m,u.params[_].t)),t:u.ret})},c=[],l=()=>{if(c.length===1)a("__pf_chr",C(c[0],it));else if(c.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(c))));c=[]};for(let f of n){if(Array.isArray(f)){for(let b of f)b===10?c.push(13,10):c.push(b);continue}let{kind:h}=f,p=t.shift()??this.fail("printf has too few arguments",e),u=+f.width,m=f.flags.includes("0"),_=C(m?48:32,it),y=C(u,it);if("diux".includes(h)&&p.t.k!=="int"&&p.t.k!=="ptr")this.fail(`%${h} needs an integer`,e);let k=p.t.k==="int"?this.promote(p):p,d="di".includes(h);if(K(k.t)&&!f.long&&k.k!=="num"&&"dixu".includes(h))this.warn(`%${h} prints only the low 16 bits of a long: use %l${h}`,e);if(f.long)if(l(),h==="x")a("__pf_hexl",z(k,le),y,_);else if(d&&!(Tt(k.t)&&F(k)[0]>=0))a("__pf_long",z(k,ge),y,_);else a("__pf_ulong",z(k,le),y,_,C(0,it));else if("diu".includes(h)){l();let b=d&&Tt(k.t)&&F(k)[0]>=0;if(d&&!b)u?a("__pf_intw",z(k,q),y,_):a("__pf_int",z(k,q));else u?a("__pf_unsw",z(k,w),y,_):a("__pf_uns",z(k,w))}else if(h==="x"){l();let[b,g]=F(k);if(u===2&&m&&b>=0&&g<=255)a("__pf_hex2",z(k,it));else if(u===4&&m)a("__pf_hex4",z(k,w));else u>1?a("__pf_hexw",z(k,w),y,_):a("__pf_hex",z(k,w))}else if(h==="c"){if(p.t.k!=="int")this.fail("%c needs a character",e);if(p.k==="num")c.push(p.v&255);else l(),a("__pf_chr",z(p,it))}else{if(p.t.k!=="ptr")this.fail("%s needs a string",e);l(),u?a("__pf_strw",p,y):a("__pf_str",p)}}if(l(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:At,e:C(0)};return o.reduce((f,h)=>({k:"comma",l:f,r:h,t:At}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,C(t.v,t.long?t.uns?le:ge:t.uns?w:q);if(t.k==="chr")return this.p++,C(t.v,q);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__func__"&&this.fn)return this.lvalueOf(this.stringSym([...this.fn.sym.name].map((n)=>n.charCodeAt(0))));if(t.s==="__va_start"){let n=this.fn;if(!n||!n.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(n.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!n.va)n.va={name:"",asm:this.asmName(`_${n.sym.name}__va`),kind:"var",t:Dt(it),local:!0,scope:[0,1/0]},n.locals.push(n.va);return this.lvalueOf(n.va)}let s=Io[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return C(e.v,q);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:Dt(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}var hn={__LINE__:(t)=>String(t.line),__FILE__:(t)=>JSON.stringify(t.file),__DATE__:(t,e)=>`"${e.toDateString().slice(4,7)} ${String(e.getDate()).padStart(2)} ${e.getFullYear()}"`,__TIME__:(t,e)=>`"${e.toTimeString().slice(0,8)}"`},Cs=(t)=>({k:"op",s:"",file:t.file,line:t.line,space:t.space}),is=(t,e)=>({...t,space:e});class pn{reader;opts;macros=new Map;once=new Set;depth=0;now=new Date;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:be(e,"<command line>",this.opts)})}isDefined(t){return t!==void 0&&(this.macros.has(t)||(t in hn))}run(t,e){if(++this.depth>40)throw new Mt("includes are nested too deeply",e,1);let s=be(t,e,this.opts),n=[],r=[],i=()=>r.every((h)=>h.on),o=0,a=[],c=()=>{n.push(...this.expand(a)),a=[]},l,f=()=>{let h=s[o++];return l?{...h,line:h.line+l.by,file:l.file}:h};while(o<s.length){let h=f();if(!(h.first&&h.k==="op"&&h.s==="#")){if(i())a.push(h);continue}let p=[];while(o<s.length&&!s[o].first)p.push(f());let u=p.shift();if(!u)continue;let m=(_)=>{throw new Mt(_,u.file,u.line)};switch(u.s){case"ifdef":case"ifndef":{let _=i();if(_&&!p[0])m("macro name expected");let y=_&&this.isDefined(p[0].s)===(u.s==="ifdef");r.push({on:y,taken:y,parent:_,at:u});continue}case"if":{let _=i(),y=_&&this.evaluate(p,u)!==0;r.push({on:y,taken:y,parent:_,at:u});continue}case"elif":case"else":{let _=r.at(-1)??m(`#${u.s} without #if`);if(_.last)m(`#${u.s} after #else`);if(_.last=u.s==="else",_.taken)_.on=!1;else _.on=_.parent&&(u.s==="else"||this.evaluate(p,u)!==0),_.taken=_.on;continue}case"endif":if(!r.pop())m("#endif without #if");continue}if(!i())continue;switch(c(),u.s){case"define":this.defineMacro(p,m);break;case"undef":this.macros.delete(p[0]?.s);break;case"include":{let _="",y=!1;if(p[0]?.k==="id")p.splice(0,p.length,...this.rescan(p).filter((b)=>b.s));let k=p[0];if(k?.k==="str")_=k.s.slice(1,-1);else if(k?.s==="<"){y=!0;for(let b of p.slice(1)){if(b.s===">")break;_+=b.s}}else m("file name expected after #include");let d=this.reader.read(_,e,y)??m(`cannot find ${_}`);if(!this.once.has(d.file))n.push(...this.run(d.text,d.file));break}case"pragma":if(p[0]?.s==="once")this.once.add(e);break;case"error":m("#error "+Pr(p));break;case"line":{let[_,y]=this.rescan(p).filter((k)=>k.s);if(_?.k!=="num"||!/^\d+$/.test(_.s)||y&&y.k!=="str")m("#line takes a number and a file name");l={by:Number(_.s)-(s[o-1].end??s[o-1].line)-1,file:y?y.s.slice(1,-1):u.file};break}case"warning":case"ident":break;default:m(`unknown directive #${u.s}`)}}if(r.length)throw new Mt("#if is not closed",r.at(-1).at.file,r.at(-1).at.line);return c(),this.depth--,n}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let n={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),n.params=[];while(t.length&&t[0].s!==")"){let o=t.shift();if(o.s==="...")n.variadic=!0;else if(o.k==="id"){if(n.params.includes(o.s))e(`duplicate macro parameter ${o.s}`);n.params.push(o.s)}else if(o.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(n.variadic)n.params.push("__VA_ARGS__")}let{body:r}=n,i=(o,a)=>o?.k==="op"&&o.s===a;if(i(r[0],"##")||i(r.at(-1),"##"))e("## needs something on both sides");if(n.params&&r.some((o,a)=>i(o,"#")&&!n.params.includes(r[a+1]?.s)))e("# must be followed by a macro parameter");this.macros.set(s.s,n)}expand(t){let e=[],s=this.rescan(t).filter((n)=>n.s||n.k==="asm");for(let n=0;n<s.length;n++){let r=s[n];if(r.bad)throw new Mt(r.bad,r.file,r.line);if(r.k==="id"&&r.s==="_Pragma"&&s[n+1]?.s==="("&&s[n+2]?.k==="str"&&s[n+3]?.s===")")n+=3;else e.push(r)}return e}rescan(t){let e=[],s=t.slice().reverse(),n=!1;while(s.length){let r=s.pop();if(!r.s&&r.k==="op"){if(e.length)n||=!!r.space;else e.push(r);continue}if(n)r=is(r,!0);n=!1;let i=r.k==="id"?this.macros.get(r.s):void 0;if(!i&&r.k==="id"&&r.s in hn){e.push({...be(hn[r.s](r,this.now),r.file,this.opts)[0],line:r.line,first:!1,space:r.space});continue}if(!i||r.hide?.has(r.s)){e.push(r);continue}let o=new Set(r.hide);if(o.add(r.s),!i.params){this.pushBody(s,this.substitute(i,[],r),r,o);continue}let a=s.length-1;while(a>=0&&!s[a].s&&s[a].k==="op")a--;if(s[a]?.s!=="("){e.push(r);continue}s.length=a;let c=[[]],l=0,f=!1;for(;;){let h=s.pop();if(!h)throw new Mt(`missing ) in the call of macro ${r.s}`,r.file,r.line);if(!h.s&&h.k==="op"){if(c.at(-1).length)f||=!!h.space;continue}if(f)h=is(h,!0);if(f=!1,h.k==="op"&&h.s===")"&&l--===0)break;if(h.k==="op"&&h.s==="(")l++;if(h.k==="op"&&h.s===","&&l===0&&!(i.variadic&&c.length>=i.params.length))c.push([]);else c.at(-1).push(h)}if(i.params.length===0&&c.length===1&&c[0].length===0)c.pop();if(i.variadic&&c.length===i.params.length-1)c.push([]);if(c.length!==i.params.length)throw new Mt(`macro ${r.s} takes ${i.params.length} arguments, got ${c.length}`,r.file,r.line);this.pushBody(s,this.substitute(i,c,r),r,o)}if(n)e.push({...Cs(t.at(-1)),space:n});return e}pushBody(t,e,s,n){e=e.length?[is(e[0],s.space),...e.slice(1)]:[Cs(s)];for(let r=e.length-1;r>=0;r--){let i=e[r],o=i.hide?new Set([...i.hide,...n]):n;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let n=[],{body:r}=t,i=(h)=>h?.k==="id"&&t.params?t.params.indexOf(h.s):-1,o=(h,p)=>r[h]?.k==="op"&&r[h].s===p,a=(h,p)=>{if(!h.s)return[is(p,h.space)];if(!p.s)return[h];return be(h.s+p.s,s.file,this.opts).map((u,m)=>({...u,line:s.line,first:!1,space:m?u.space:h.space}))},c=(h,p)=>h.length?[is(h[0],p.space),...h.slice(1)]:[Cs(p)],l=0,f=(h)=>{let p=r[l++];if(t.params&&p.k==="op"&&p.s==="#")return c(be(`"${Pr(e[i(r[l++])],!0)}"`,s.file,this.opts),p);let u=i(p);if(u<0)return[p];return c(h||o(l,"##")?e[u]:this.rescan(e[u]),p)};while(l<r.length)if(l>0&&o(l,"##")){if(l++,t.variadic&&r[l].s==="__VA_ARGS__"&&o(l-2,",")){let p=e[i(r[l])];if(p.length)n.push(...p);else n.pop();l++;continue}let h=f(!0);n.push(...a(n.pop()??Cs(s),h[0]),...h.slice(1))}else n.push(...f(!1));return n}evaluate(t,e){let s=[];for(let k=0;k<t.length;k++)if(t[k].s==="defined"){let d=t[k+1]?.s==="(",b=t[k+(d?2:1)];s.push({...t[k],k:"num",s:this.isDefined(b?.s)?"1":"0"}),k+=d?3:1}else s.push(t[k]);let n=this.rescan(s).filter((k)=>k.s),r=0,i=0,o=(k="bad #if expression")=>{throw new Mt(k,e.file,e.line)},a=(k,d=!1)=>({v:d?BigInt.asUintN(64,k):BigInt.asIntN(64,k),u:d}),c=(k)=>a(k?1n:0n),l=(k,d)=>{if(k)i++;let b=d();if(k)i--;return b},f={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},h=(k)=>{let d=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|0[0-7]*|[1-9][0-9]*)([uU]?(?:l|L|ll|LL)?|(?:l|L|ll|LL)[uU])$/.exec(k.s);if(!d)return o(k.bad);let b=BigInt(/^0[0-7]/.test(d[1])?"0o"+d[1]:d[1]);if(b>>64n)o(`${d[1]} does not fit in 64 bits`);return a(b,/u/i.test(d[2])||b>>63n>0n)},p=()=>{let k=n[r++]??o();if(k.k==="num")return h(k);if(k.bad)o(k.bad);if(k.k==="chr")return a(BigInt(k.v));if(k.k==="id")return a(0n);if(k.s==="("){let g=_();if(n[r++]?.s!==")")o();return g}if(!["!","-","+","~"].includes(k.s))return o();let{v:d,u:b}=p();return k.s==="!"?c(d===0n):a(k.s==="-"?-d:k.s==="~"?~d:d,b)},u=(k,d,b)=>{if(k==="||")return c(d.v!==0n||b.v!==0n);if(k==="&&")return c(d.v!==0n&&b.v!==0n);if(k==="<<"||k===">>"){let U=b.v<0n?-b.v:b.v,Q=k==="<<"===b.v>=0n;return a(Q?U>63n?0n:d.v<<U:d.v>>(U>63n?64n:U),d.u)}let g=d.u||b.u,L=a(d.v,g).v,T=a(b.v,g).v;switch(k){case"==":return c(L===T);case"!=":return c(L!==T);case"<":return c(L<T);case">":return c(L>T);case"<=":return c(L<=T);case">=":return c(L>=T);case"|":return a(L|T,g);case"^":return a(L^T,g);case"&":return a(L&T,g);case"+":return a(L+T,g);case"-":return a(L-T,g);case"*":return a(L*T,g)}if(T===0n)return i?a(0n,g):o("division by zero in #if");return a(k==="/"?L/T:L%T,g)},m=(k)=>{let d=p();for(;;){let b=n[r]?.s,g=n[r]?.k==="op"?f[b]:void 0;if(!g||g<k)return d;r++;let L=b==="&&"&&d.v===0n||b==="||"&&d.v!==0n;d=u(b,d,l(L,()=>m(g+1)))}},_=()=>{let k=m(1);if(n[r]?.s!=="?")return k;r++;let d=l(k.v===0n,_);if(n[r++]?.s!==":")o();let b=l(k.v!==0n,_);return a(k.v?d.v:b.v,d.u||b.u)},y=_();if(r!==n.length)o();return y.v?1:0}}function Pr(t,e=!1){return t.map((s,n)=>(n&&s.space?" ":"")+(e&&(s.k==="str"||s.k==="chr")?s.s.replace(/[\\"]/g,"\\$&"):s.s)).join("")}var ze=(t)=>ye(t,(e)=>e),Vt=(t,e=t.t)=>({k:"sym",s:t,off:0,t:e}),dn=(t,e)=>t?{k:"comma",l:t,r:e,t:e.t}:e,Yt=(t,e)=>t.k==="sym"&&t.s===e&&t.off===0&&I(t.t)===I(e.t);function As(t){if(t.k==="addr")return t.s;if(t.k==="cast")return I(t.t)===2?As(t.e):void 0;return t.k==="bin"&&t.op==="+"?As(t.l)??As(t.r):void 0}function Ro(t,e){let s=(n)=>{let r=new Set,i=new Set,o=[...n];while(o.length){let a=o.pop(),c=t.byName.get(a);if(r.has(a)||!c)continue;r.add(a);for(let l of Ye(c.def.body,t).vars)i.add(l);o.push(...c.calls)}return i};return(n)=>s(n.k==="call"&&n.f?[n.f]:[...e.calls])}function Ye(t,e){let s=new Set,n=!1,r=(c)=>{if(c.k==="sym")s.add(c.s);else if(c.k==="deref")i(c.p);else n=!0},i=(c)=>{let l=As(c);if(l)s.add(l);else n=!0},o=(c)=>{switch(c.k){case"assign":case"inc":case"rmw":r(c.l);break;case"divmod":r(c.q),r(c.m);break;case"lcall":r(c.lo),r(c.hi);break;case"lop":case"copy":i(c.l);break}},a=(c)=>{if(c.k!=="asm")return;n=!0;for(let l of e.unit.globals)if(c.text.toLowerCase().includes(l.asm.toLowerCase()))s.add(l);for(let l of c.args)Pt(l,(f)=>void((f.k==="sym"||f.k==="addr")&&s.add(f.s)))};if("t"in t)Pt(t,o);else J(t,o,a);return{vars:s,memory:n}}function Fo(t){let e=new Set;for(let s of t.unit.globals)for(let n of s.init??[])if(n.sym)e.add(n.sym);for(let s of t.funcs)J(s.def.body,(n)=>void(n.k==="addr"&&e.add(n.s)),(n)=>{if(n.k!=="asm")return;for(let r of t.unit.globals)if(n.text.toLowerCase().includes(r.asm.toLowerCase()))e.add(r)});return e}var Br=new WeakMap,$o=(t)=>{let e=!1;return J(t,()=>{},(s)=>void(e||=s.k==="break"||s.k==="continue"||s.k==="return"||s.k==="goto"||s.k==="label"||s.k==="case")),e};function Zt(t,e){if(!t)return!1;if("t"in t)return t.k==="assign"&&Yt(t.l,e)?Gt(t.r,e):Gt(t,e);switch(t.k){case"expr":return Zt(t.e,e);case"block":for(let s of t.list){if(Zt(s,e))return!0;if(Me(s,e))return!1}return!1;case"if":return Zt(t.c,e)||Zt(t.a,e)||Zt(t.b,e);case"for":return Zt(t.init,e)||!(t.init&&Me(t.init,e))&&(Zt(t.c,e)||Zt(t.body,e)||Zt(t.step,e));default:return Gt(t,e)}}function Me(t,e){switch(t.k){case"expr":return t.e.k==="assign"&&Yt(t.e.l,e);case"block":return t.list.some((s)=>Me(s,e));case"if":return!!t.b&&Me(t.a,e)&&Me(t.b,e);case"for":return!!t.init&&Me(t.init,e);default:return!1}}var mn=(t,e)=>{let s=!1;return J(t,()=>{},(n)=>void(s||=n===e)),s};function jr(t,e,s){if(!s.local||s.escaped||s.t.vol)return!1;let n=!1,r=!1,i=(a)=>{if(a===e)return{k:"block",list:[]};if(a.k==="goto"||a.k==="label"||a.k==="asm")r=!0;switch(a.k){case"if":return{...a,a:i(a.a),b:a.b&&i(a.b)};case"while":case"do":case"switch":return{...a,body:i(a.body)};case"for":return{...a,init:a.init&&i(a.init),body:i(a.body)};case"block":return{...a,list:a.list.map(i)};default:return a}};if(n=Gt(i(t),s),J(e,()=>{},(a)=>void(r||=a.k==="goto"||a.k==="asm")),!n)return!0;if(r)return!1;let o=(a)=>{if(a===e)return;switch(a.k){case"block":{let c=a.list.findIndex((f)=>mn(f,e)),l=o(a.list[c]);if(l!==void 0)return l;for(let f of a.list.slice(c+1)){if(Zt(f,s)||$o(f))return!1;if(Me(f,s))return!0}return}case"if":return o(mn(a.a,e)?a.a:a.b);case"switch":return o(a.body);case"while":case"do":case"for":{if(a.k==="for"&&mn(a.init,e))return!1;let c=o(a.body);if(c!==void 0)return c;return Zt(a.c,s)||a.k==="for"&&Zt(a.step,s)||Zt(a.body,s)?!1:void 0}default:return!1}};return o(t)??!0}function Os(t){if(t?.k==="comma")return[...Os(t.l),...Os(t.r)];return(t?.k==="inc"||t?.k==="assign")&&t.l.k==="sym"?[t]:[]}var Ke=(t)=>{while(t.k==="cast"&&I(t.t)>=I(t.e.t)&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t},Is=(t)=>!t?[]:t.k==="land"?[...Is(t.l),...Is(t.r)]:[t];function No(t,[e,s],n,r,i){if(I(t.t)===2)return!0;if(Tt(t.t)||t.t.k==="int"&&t.t.bool||e<0&&s>=0)return!1;return Is(n).some((o)=>{if(e===-1&&Yt(Ke(o),t))return!0;if(o.k!=="cmp"||!Yt(Ke(o.l),t))return!1;let[a,c]=F(o.r,i);if(s<0)return e===-1&&o.op==="!="&&o.r.k==="num"&&o.r.v===0||o.op===">"&&a+1+e>=0||o.op===">="&&a+e>=0;return o.op==="<"&&c-1+s<=255||s===1&&o.op==="!="&&o.r.k==="num"&&r!==void 0&&r<=o.r.v&&o.r.v<=255})}function Do(t){let e=new Map,s=new Set,n=(a,c)=>void(e.get(a)??e.set(a,[]).get(a)).push(c),r=new Set,i=!1;if(J(t,()=>{},(a)=>{if(a.k==="asm")i=!0;if(a.k!=="for")return;for(let c of Os(a.step)){let l=c.l,f=c.k==="inc"?c.d:Ho(c),h=Is(a.c).find((m)=>m.k==="cmp"&&m.op==="<"&&Yt(Ke(m.l),l.s));if(f===void 0||f<=0||h?.k!=="cmp"||!Yt(l,l.s))continue;let p=0,u=(m)=>void((m.k==="assign"||m.k==="inc"||m.k==="rmw")&&m.l.k==="sym"&&m.l.s===l.s&&p++);if(J({...a,init:void 0},u),p!==1)continue;r.add(c),n(l.s,(m)=>{let[,_]=F(h.r,m);return[0,_-1+f]})}}),i)return new Map;J(t,(a)=>{if(a.k==="addr")s.add(a.s);let c=a.k==="divmod"?[a.q,a.m]:a.k==="lcall"?[a.lo,a.hi]:(a.k==="inc"||a.k==="rmw")&&!r.has(a)?[a.l]:[];for(let l of c)if(l.k==="sym")s.add(l.s);if(a.k!=="assign"||a.l.k!=="sym"||r.has(a))return;if(Yt(a.l,a.l.s))n(a.l.s,(l)=>F(z(a.r,a.l.t),l));else s.add(a.l.s)});let o=new Map;for(let a=0;a<4;a++){let c=new Map;for(let[l,f]of e){if(s.has(l)||!l.local||l.param||l.escaped||l.t.vol||!kt(l.t)||I(l.t)>2)continue;let h=f.map((_)=>_(o)),p=[Math.min(...h.map((_)=>_[0])),Math.max(...h.map((_)=>_[1]))],[u,m]=F(Vt(l));if(p[0]>=u&&p[1]<=m)c.set(l,p)}o=c}return o}function Ho(t){if(t.k!=="assign"||t.l.k!=="sym")return;let e=Ke(t.r.k==="cast"?t.r.e:t.r);return e.k==="bin"&&e.op==="+"&&e.r.k==="num"&&Yt(Ke(e.l),t.l.s)?e.r.v:void 0}function Wr(t){let e=[],s=(n)=>{switch(n.k){case"if":return{...n,a:s(n.a),b:n.b&&s(n.b)};case"while":case"do":case"switch":return{...n,body:s(n.body)};case"block":return{...n,list:n.list.map(s)};case"for":{let r=s(n.body);return e.push(e.length),{...n,body:r,id:e.length-1}}default:return n}};return t.def.body=s(t.def.body),e}var gn=new WeakSet;function Xr(t,e,s,n){let{def:r}=e,i;if(J(r.body,()=>{},(L)=>void(L.k==="for"&&L.id===s&&(i=L))),!i)return 0;let o=i,a=!1,c=new Set;if(J(o.body,()=>{},(L)=>{if(L.k==="switch"){for(let T of[...L.cases.map((U)=>U.label),L.def])if(T)c.add(T)}if(L.k==="asm"||L.k==="label")a=!0;if(L.k==="case"&&!c.has(L.label))a=!0}),a)return 0;let l=Ye(o.body,t);for(let L of[o.c,o.step]){if(!L)continue;let T=Ye(L,t);T.vars.forEach((U)=>l.vars.add(U)),l.memory||=T.memory}let f=!1,h=Ro(t,e),p=(L)=>{if(L.k!=="call")return;f=!0,h(L).forEach((T)=>l.vars.add(T))};J({k:"for",c:o.c,step:o.step,body:o.body},p);let u=Br.get(t);if(!u)Br.set(t,u=Fo(t));let m=(L)=>{let{s:T}=L;if(T.t.vol||L.t.vol||T.at!==void 0||l.vars.has(T))return!1;return(T.local?!T.escaped&&kt(T.t):!u.has(T))||!l.memory&&!f},_=(L)=>{switch(L.k){case"num":case"addr":return!0;case"sym":return kt(L.t)&&m(L);case"cast":case"neg":case"not":return kt(L.t)&&_(L.e);case"bin":return(L.op!=="/"&&L.op!=="%"?!0:L.r.k==="num"&&L.r.v!==0)&&_(L.l)&&_(L.r);default:return!1}},y=Os(o.step),k=Do(r.body),d=o.init,b=d;while(b?.k==="block")b=b.list.at(-1);let g=(L)=>L?.k==="expr"||L?.k==="block"&&L.list.length===1&&g(L.list[0]);for(let L of y){let T=L.l.s;if(!Yt(L.l,T)||!T.local||T.escaped||T.t.vol||!kt(T.t)||I(T.t)>2||gn.has(T))continue;if(y.filter((E)=>Yt(E.l,T)).length!==1)continue;let U=(E,H=o.step)=>H===L?E:H.k==="comma"?{...H,l:U(E,H.l),r:U(E,H.r)}:H,Q=U(C(0));if([Ye(o.body,t),o.c&&Ye(o.c,t),Ye(Q,t)].some((E)=>E?.vars.has(T)))continue;let P=b?.k==="expr"&&b.e.k==="assign"&&Yt(b.e.l,T)?b.e.r:void 0,G=P?.k==="num"?P.v:void 0,tt=(E)=>{if(Yt(E,T))return{k:1,parts:[],n:0};if(E.k==="num")return{k:0,parts:[],n:E.v};if(E.k==="addr")return{k:0,parts:[{...E,off:0,t:w}],n:E.off};if(I(E.t)!==2||E.t.k==="int"&&E.t.bool)return _(E)?{k:0,parts:[E],n:0}:void 0;if(E.k==="cast"&&(I(E.e.t)===2||Yt(E.e,T)))return tt(E.e);if(E.k==="bin"&&(E.op==="+"||E.op==="-")){let H=tt(E.l),j=tt(E.r);if(H&&j&&(E.op==="+"||!j.parts.length)){let ot=E.op==="+"?1:-1;return{k:H.k+ot*j.k,parts:[...H.parts,...j.parts],n:H.n+ot*j.n}}}if(_(E))return{k:0,parts:[E],n:0};if(E.k==="bin"&&(E.op==="<<"||E.op==="*")&&E.r.k==="num"){let H=tt(E.l),j=E.op==="*"?E.r.v:E.r.v>=0&&E.r.v<16?1<<E.r.v:0;if(H)return{k:H.k*j,parts:H.parts.map((ot)=>N("*",z(ot,w),C(j,w),w)),n:H.n*j}}},M,S;if(L.k==="inc")S=L.d;else{let E=tt(L.r.k==="cast"&&I(L.r.t)===1?L.r.e:L.r);if(!E||(E.k&65535)!==1)continue;if(E.parts.length)M=N("+",E.parts.map((H)=>z(H,w)).reduce((H,j)=>N("+",H,j,w)),C(E.n,w),w);else S=E.n<<16>>16}if(S===0)continue;let O=S!==void 0?[S,S]:F(M,k);if(!No(T,O,o.c,G,k))continue;let R=new Map,B=new Map,gt=(E)=>JSON.stringify(E,(H,j)=>{if(H!=="s")return H==="t"?[I(j),Tt(j)]:j;if(!B.has(j))B.set(j,B.size);return B.get(j)}),ct=[],V=(E)=>{let H=tt(E);if(!H||!(H.k&65535)||I(E.t)!==2)return E;let j=`${H.k&65535} ${H.parts.map(gt).sort().join(" ")}`;if(!ct.includes(j))ct.push(j);if(n!==void 0&&ct.indexOf(j)!==n)return E;let ot=R.get(j);if(!ot){let Nt={name:"",asm:t.unit.asmName(`_${r.sym.name}__p`),kind:"var",t:w,local:!0,scope:o.scope??[0,1/0]};gn.add(Nt),R.set(j,ot={l:H,p:Nt})}return N("+",Vt(ot.p),C(H.n-ot.l.n,w),w)},A=(E)=>{switch(E.k){case"deref":{let H=V(E.p);return H===E.p?{...E,p:A(E.p)}:{...E,p:H}}case"lop":case"copy":case"lcmp":{let H=(j)=>{let ot=I(j.t)===2?V(j):j;return ot===j?A(j):ot};return{...E,l:H(E.l),r:E.r&&H(E.r)}}case"assign":if(E.l.k==="sym"&&gn.has(E.l.s)){let H=V(E.r);if(H!==E.r)return{...E,r:H}}}return we(E,A)},D=(E)=>{switch(E.k){case"expr":return{...E,e:A(E.e)};case"if":return{...E,c:A(E.c),a:D(E.a),b:E.b&&D(E.b)};case"while":case"do":return{...E,c:A(E.c),body:D(E.body)};case"for":return{...E,init:E.init&&D(E.init),c:E.c&&A(E.c),step:E.step&&A(E.step),body:D(E.body)};case"block":return{...E,list:E.list.map(D)};case"return":return{...E,e:E.e&&A(E.e)};case"switch":return{...E,e:A(E.e),body:D(E.body)};default:return E}},W=D(o.body),X=o.c&&A(o.c),et=A(Q);if(!R.size)continue;let Lt=(E,H)=>({k:"expr",e:{k:"assign",t:E.t,l:Vt(E),r:H}}),ve=({k:E,parts:H,n:j})=>{let ot=G!==void 0?C(G*E,w):N("*",z(Vt(T),w),C(E,w),w);return N("+",[...H.map((Nt)=>z(ze(Nt),w)),ot].reduce((Nt,qt)=>N("+",Nt,qt,w)),C(j,w),w)},lt=[...R.values()].map((E)=>Lt(E.p,ve(E.l))),Jt=(E,H)=>{let j={name:"",asm:t.unit.asmName(`_${r.sym.name}__${H}`),kind:"var",t:E,local:!0,scope:o.scope??[0,1/0]};return r.locals.push(j),j},os=[...R.values()].map((E)=>{let H=Vt(E.p);if(S!==void 0)return{k:"inc",t:w,l:H,d:E.l.k*S<<16>>16,post:!1};let j=N("*",ze(M),C(E.l.k,w),w);if(j.k!=="sym"&&j.k!=="cast"){let ot=Jt(w,"d");lt.push(Lt(ot,j)),j=Vt(ot)}return{k:"assign",t:w,l:H,r:N("+",Vt(E.p),j,w)}});r.locals.push(...[...R.values()].map((E)=>E.p));let bn=F(P?z(P,T.t):Vt(T),k),$s=(E,H)=>{if(X?.k!=="cmp")return;let j=G!==void 0?vt(X.op,C(G,X.l.t),ze(X.r)):ze(X);if(j.k==="num"&&!j.v)return;let ot=os.reduce((he,pe)=>dn(he,pe),void 0),Nt={k:"block",list:[...lt,...E,{k:"do",c:dn(ot,H),body:W}]},qt=j.k==="num"?Nt:{k:"if",c:j,a:Nt};return G!==void 0&&g(d)?qt:{k:"block",list:[...d?[d]:[],qt]}},_n=()=>X?.k==="cmp"&&Yt(Ke(X.l),T)&&!pt(X.r)&&_(X.r)&&!Gt(X.r,T)&&I(X.r.t)<=2?X.r:void 0,bi=()=>{let E=_n();if(!E||X?.k!=="cmp"||S===void 0||S<1)return;let[H]=bn,[j,ot]=F(E,k);if(S>1&&(E.k!=="num"||G===void 0))return;if(X.op==="!="?S!==1||j<0||G===void 0||(E.k==="num"?E.v<G:G!==0):X.op!=="<")return;if(H<0)return;let Nt=G!==void 0?C(G,w):z(Vt(T),w),qt=S>1?C(Math.ceil((ot-H)/S),w):N("-",z(ze(E),w),Nt,w),pe=((qt.k==="num"?qt.v:void 0)??ot-H+1)<=256?it:w,Re=Jt(pe,"n");return $s([Lt(Re,z(qt,pe))],{k:"inc",t:pe,l:Vt(Re),d:-1,post:!1})},_i=()=>{let E=_n();if(!E||X?.k!=="cmp"||X.op!=="<"||O[0]<1)return;let[H]=bn,[,j]=F(E,k);for(let{l:ot,p:Nt}of R.values()){let qt=ot.k<<16>>16,he=ot.parts[0];if(qt<1||ot.parts.length!==1||he.k!=="addr"||he.s.kind!=="var"||H<0||ot.n+qt*H<0)continue;let pe=he.s.at!==void 0?he.s.at:t.top;if(pe+ot.n+qt*(j-1+O[1])>65535||pe+ot.n+qt*j>65535)continue;let Re=N("+",ze(he),N("+",N("*",z(ze(E),w),C(qt,w),w),C(ot.n,w),w),w);if(Re.k==="addr")return $s([],{k:"cmp",op:"<",l:Vt(Nt),r:Re,t:q});let vn=Jt(w,"e");return $s([Lt(vn,Re)],{k:"cmp",op:"<",l:Vt(Nt),r:Vt(vn),t:q})}},xn=o.step===L&&!Gt(W,T)&&jr(r.body,o,T),xi=xn||!Gt(W,T)&&!Gt(et,T)&&jr(r.body,o,T),Ns=xn?bi()??_i():void 0;if(!Ns){let E=xi&&!(X&&Gt(X,T)),H=os.reduce((ot,Nt)=>dn(ot,Nt),E?void 0:{...L}),j={...o,c:X,step:A(U(H)),body:W};Ns={k:"block",list:G!==void 0&&g(d)?[...lt,{...j,init:E?void 0:d}]:[...d?[d]:[],...lt,{...j,init:void 0}]}}let vi=Ns,Ve=(E)=>{if(E===o)return vi;switch(E.k){case"if":return{...E,a:Ve(E.a),b:E.b&&Ve(E.b)};case"while":case"do":case"for":case"switch":return{...E,body:Ve(E.body)};case"block":return{...E,list:E.list.map(Ve)};default:return E}};return r.body=Ve(r.body),ct.length}return 0}var zs={__mul:{code:`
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
    jmp  0`}};var Uo=63596;function Po(t){let e=0,s=1;for(let n of t)s=n.weight??s,e+=s*Vs(n)+4*He(n);return e}function Bo(t,e,s){let{def:n}=e,r=kn(t,e,s,4);if(e.sym.naked||n.usesBC)return r.func;let i={body:n.body,locals:n.locals},o=Wr(e),a={body:n.body,locals:n.locals},c=[],l=r.quick,f=(u)=>(Object.assign(n,{body:a.body,locals:[...a.locals]}),u.reduce((m,_)=>Xr(t,e,_.id,_.only),0)),h=(u)=>{let m=f(u);if(!m&&u.length)return 0;let _=u.length?kn(t,e,s,1).cost:r.quick;if(_<l)l=_,c=u;return m};for(let u of o){let m=c,_=h([...m,{id:u}]);if(_>1)for(let y=0;y<Math.min(_,3);y++)h([...m,{id:u,only:y}])}if(c.length>1)for(let u of c)h(c.filter((m)=>m!==u));if(f(c),!c.length)return r.func;let p=kn(t,e,s,4);if(p.cost<r.cost)return p.func;return Object.assign(n,i),r.func}function kn(t,e,s,n){let r=(u)=>{try{let m=new Qs(t,e,u,s),_={slots:m.slots,retUses:m.retUses()},y=cn(m.run(),_);if(e.sym.naked)return{code:y,cost:0,gen:m,ctx:_};return y=cn(ln(y,_,!1),_),{code:ln(y,_,!0),cost:Po(y),gen:m,ctx:_}}catch(m){if(m instanceof _e)return;throw m}},i=new Map,o=(u)=>{let m=[...u].map(([_,y])=>`${_.asm}=${y}`).sort().join();if(!i.has(m))i.set(m,r(u));return i.get(m)},a=o(new Map),c=new Map,l=a.cost,{def:f}=e;if(!e.sym.naked&&!f.usesBC){let u=new Map;for(let b of a.code){let g=b.mem?.sym??(b.op==="lxi"?b.imm?.sym:void 0);if(g)u.set(g,(u.get(g)??0)+(b.weight??1))}let m=f.locals.filter((b)=>!b.escaped&&kt(b.t)&&I(b.t)<=2&&!b.t.vol&&!(b.onStack&&!b.param)&&u.has(b.asm)).sort((b,g)=>u.get(g.asm)-u.get(b.asm)).slice(0,8),_=ur(f),y=(b,g)=>b.scope[0]<g.scope[1]&&g.scope[0]<b.scope[1]&&(!_||_(b,g)),k=(b)=>{let g=new Map,L=d;for(let T of b)for(let U of Je(T)===1?["b","c"]:["bc"]){if([...g].some(([G,tt])=>y(G,T)&&bt[tt]&bt[U]))continue;if(g.has(T))continue;let Q=new Map(g).set(T,U),P=o(Q);if(P&&P.cost<L.cost)L=P,g=Q}if(L.cost<a.cost)a=L,c=g},d=a;for(let b=0;b<Math.min(m.length,n);b++)if(k([m[b],...m.filter((g,L)=>L!==b)]),b===0)l=a.cost}let h=0;for(let u of a.code)h|=$t(u).defs|(u.op==="jmp"?u.defs??0:0);let p=e.sym.t;if(p.clobbers!==void 0)h=p.clobbers|dt;return{func:{info:e,code:a.code,defs:h&oe,slots:a.gen.slots,tables:a.gen.tables,alloc:c},cost:a.cost,quick:l}}function jo(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),n=0,r=(i)=>{if(i>n)e.push(`    ds   ${i-n}`);n=Math.max(n,i)};for(let i=0;i<s.length;){let o=s[i];r(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===n&&a.length<(o.size===1?32:8))a.push(s[i++]),n+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((c)=>c.sym?c.n?`${c.sym.asm}+${c.n}`:c.sym.asm:Ot(c.n)).join(", "));else{let c=[],l="",f=()=>{if(l.length>1)c.push(`"${l}"`);else if(l)c.push(Ot(l.charCodeAt(0)));l=""};for(let h of a){let p=h.n&255;if(p>=32&&p<127&&p!==34&&p!==39&&p!==92&&p!==59&&p!==47)l+=String.fromCharCode(p);else f(),c.push(Ot(p))}f(),e.push("    db   "+c.join(", "))}}return r(I(t.t)),e}function qr(t,e,s={}){fr();let n=s.org??0,r=s.stack??30208,i=new pn(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__"),i.define("__STDC__"),i.define("__STDC_VERSION__","199901L");for(let[A,D]of Object.entries(s.defines??{}))i.define(A,D);let o=new un(i.run(t,e),(A)=>i.expand(A)),a=o.parse(),c=Rr(a,n<(r||30208)?r||30208:65535),l=new Map;for(let A of c.funcs)l.set(A.sym,Bo(c,A,l));let f=new Set,h=(A)=>{if(A.imm?.sym)f.add(A.imm.sym);if(A.mem?.sym)f.add(A.mem.sym);if(A.to&&A.op!=="label")f.add(A.to);if(A.argSlots?.forEach((D)=>f.add(D)),A.asm)for(let D of A.asm.match(/\b_\w+/g)??[])f.add(D)};for(let A of l.values())A.code.forEach(h);let p=new Set,u=(A)=>{if(p.has(A))return;p.add(A),zs[A].needs?.forEach(u)};for(let A of f)if(A in zs)u(A);let m=a.globals.filter((A)=>A.kind==="var"&&A.at===void 0),_=new Set([...f].map((A)=>A.toLowerCase())),y=new Set,k=(A)=>{if(y.has(A)||A.kind!=="var"||A.at!==void 0)return;y.add(A),A.init?.forEach((D)=>D.sym&&k(D.sym))};for(let A of m)if(_.has(A.asm.toLowerCase()))k(A);for(let A of y)if(!A.defined)throw new Ie(`${A.name} is declared extern but not defined`);let d=new Map,b=new Map,g=0,L=[...c.funcs].reverse();for(let A=0;A<L.length;){let D=L.filter((X)=>X.scc===L[A].scc);A+=D.length;let W=Math.max(0,...D.map((X)=>b.get(X)??0));for(let X of D)for(let et of X.def.locals){if(!_.has(et.asm.toLowerCase())||d.has(et.asm))continue;d.set(et.asm,W),W+=X.recursive?Math.max(2,I(et.t)):Je(et)===1?1:I(et.t)}g=Math.max(g,W);for(let X of D)for(let et of X.calls){let Lt=c.byName.get(et);if(Lt.scc!==X.scc)b.set(Lt,Math.max(b.get(Lt)??0,W))}}let T=[...y].filter((A)=>A.init),U=[...y].filter((A)=>!A.init).sort((A,D)=>(A.align??1)-(D.align??1)),Q=l.get(a.names.get("main")),P=[Q,...[...l.values()].filter((A)=>A!==Q).reverse()],G=(A,D)=>{let W=[],X=[],et=A;for(let lt of U){let Jt=lt.align??1;et=Math.ceil(et/Jt)*Jt,X.push({name:lt.asm,address:et,size:I(lt.t)}),et+=I(lt.t)}let Lt=et,ve=X.map((lt)=>`${lt.name}: equ ${Ot(lt.address)}`);for(let[lt,Jt]of d)ve.push(`${lt}: equ ${Ot(Lt+Jt)}`);if(ve.push(`__heap: equ ${Ot(Lt+g)}`),W.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${Ot(n)}`,"","__start:"),r)W.push(`    lxi  sp, ${Ot(r)}`);if(W.push(`    lxi  h, ${Ot(s.exit??Uo)}`,"    push h"),U.length){let lt=Lt-A;if(D||=lt>256,!D)W.push(`    lxi  h, ${Ot(A)}`,`    mvi  b, ${lt&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else W.push(`    lxi  h, ${Ot(A)}`,`    lxi  b, ${Ot(lt)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let lt of P){W.push("",`${lt.info.sym.asm}:`,...lt.code.map(nr));for(let Jt of lt.tables)if(f.has(Jt.label))W.push(`${Jt.label}:`,...Jt.targets.map((os)=>`    dw   ${os}`))}for(let lt of p)W.push("",`${lt}:${zs[lt].code}`);if(T.length)W.push("");for(let lt of T){if(lt.align&&lt.align>1)W.push(`    ds   (0-$)&${Ot(lt.align-1)}`);W.push(`${lt.asm}:`,...jo(lt))}return W.push("","; variables","__end:",...ve,""),{asm:W.join(`
`),end:Lt+g,bss:X,far:D}},tt=(A)=>{let D=Xn(A).filter((X)=>X.data.length),W=new Uint8Array(D.at(-1).end-n+1);for(let X of D)W.set(X.data,X.start-n);return W},M=(A)=>G(n+tt(G(16384,A).asm).length,A),S=M(!1),O=S.far?M(!0):S,R=tt(O.asm),B=new Map;for(let A of Bs(O.asm).split(`
`)){let D=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(A);if(D)B.set(D[2],parseInt(D[1],16))}let gt=[...o.warnings],ct=r||30208;if(O.end>ct-64)gt.push(`${e}: warning: the program and its variables end at ${Ot(O.end)}, too close to the stack at ${Ot(ct)}`);let V={b:"B",c:"C",bc:"BC"};return{asm:O.asm,start:n,code:R,end:O.end,warnings:gt,functions:P.map((A)=>({name:A.info.sym.name,size:A.code.reduce((D,W)=>D+He(W),0),registers:[...A.alloc].map(([D,W])=>`${D.name||"(temp)"}=${V[W]}`).join(" "),frame:A.info.recursive?"recursive":""})),map:[...[...B].filter(([A])=>!/^l_\d+$/.test(A)).map(([A,D])=>({name:A,address:D,size:0})),...O.bss,...[...d].map(([A,D])=>({name:A,address:O.end-g+D,size:0}))].sort((A,D)=>A.address-D.address),file:(A)=>A==="bin"?R:Gn(R,n,n+R.length-1,A),listing:()=>Bs(O.asm)}}var Wo=(t)=>t.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,(e)=>e.replace(/[^\n]/g," "));function Xo(t,e){let s=new RegExp(`(?<![A-Za-z0-9_])${e}(?![A-Za-z0-9_])`),n=Wo(t).split(`
`).findIndex((r)=>s.test(r));return n<0?null:n+1}function qo(t,e){let s=(i)=>i.replace(/(;|\/\/).*/,"").replace(/\s+/g,"").toLowerCase(),n=s(e);if(!n)return null;let r=t.split(`
`).findIndex((i)=>s(i.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/,"").replace(/[})]\s*;?\s*$/,""))===n);return r<0?null:r+1}function Yo(t,e){let s=t.trimEnd().split(`
`).length;return Math.min(Math.max(e,1),s)}function Yr(t,e,s){if(s instanceof Mt)return s.file===e?Yo(t,s.line):null;if(s instanceof Ie){let n=/^(\w+)(?:\(\))? is declared/.exec(s.message)?.[1];return n?Xo(t,n):null}return s instanceof ht?qo(t,s.source):null}var Ge=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),se=(t,e)=>`<span class="t-${t}">${Ge(e)}</span>`,Ms=(t)=>new Set(t.split(" ")),Ko=Ms("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),Go=Ms("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),Vo=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function Kr(t){let e="",s=0;for(let n of t.matchAll(Vo)){let r=n[0];e+=Ge(t.slice(s,n.index)),s=n.index+r.length;let i=r[0];if(i==="/")e+=se("com",r);else if(/^[ \t]*#/.test(r)){let o=r.indexOf("<");e+=o<0?se("pp",r):se("pp",r.slice(0,o))+se("str",r.slice(o))}else if(i==='"'||i==="'")e+=se("str",r);else if(/[0-9]/.test(i))e+=se("num",r);else if(Ko.has(r))e+=se("kw",r);else if(Go.has(r))e+=se("type",r);else if(/^\s*\(/.test(t.slice(s,s+40)))e+=se("fn",r);else e+=Ge(r)}return e+Ge(t.slice(s))}var Zo=Ms("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),Jo=Ms("a b c d e h l m sp psw");function Qo(t){let e="",s=t,n=(i,o)=>{let a=i.exec(s);if(!a)return!1;return e+=o?se(o,a[0]):Ge(a[0]),s=s.slice(a[0].length),!0};if(!n(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))n(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");n(/^\s+/);let r=/^[A-Za-z_.][\w.]*/.exec(s);if(r)e+=se(Zo.has(r[0].toLowerCase())?"dir":"op",r[0]),s=s.slice(r[0].length);while(s){if(n(/^;.*/,"com"))break;if(n(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(n(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(s);if(i){e+=Jo.has(i[0].toLowerCase())?se("reg",i[0]):Ge(i[0]),s=s.slice(i[0].length);continue}n(/^[^;"'A-Za-z_.$?@0-9]+/)||n(/^./)}return e}var Gr=(t)=>t.split(`
`).map(Qo).join(`
`);var Vr=`// assert(x) prints x with its place and returns to the monitor when x is 0.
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
`;var Zr=`// Characters of the RK86: digits, Latin capitals and small letters (which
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
`;var Jr=`#pragma once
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
`;var Qr=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var ti=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var ei=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var si=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var ni=`#pragma once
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
`;var ri=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
`;var ii=`#pragma once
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
`;var oi=`#pragma once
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
`;var ai=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var ci=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var li=`// Register variables, inline assembler and functions with a register interface.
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
`;var fi=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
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
`;var ui=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var hi=`// Tally: a spreadsheet. Arrows move, typing fills a cell, ENTER keeps it.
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
`;var ka={"assert.h":Vr,"ctype.h":Zr,"limits.h":Jr,"rk86.h":Qr,"stdarg.h":ti,"stdbool.h":ei,"stddef.h":si,"stdint.h":ni,"stdio.h":ri,"stdlib.h":ii,"string.h":oi},Rs={hello:ai,snake:ui,lantern:ci,tally:hi,sieve:fi,registers:li},ba={read(t){let e=ka[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function _a(t){let e=performance.now();try{return{output:qr(t,"source.c",{reader:ba}),error:null,errorLine:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof Mt?s.toString():s.message,errorLine:Yr(t,"source.c",s),ms:performance.now()-e}}}var xa=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),Fs=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function va(t,e){let s=[];for(let n=0;n<t.length;n+=16){let r=[...t.slice(n,n+16)],i=r.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${Fs(e+n)}  ${r.map(xa).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var pi="rk86cc-playground-source",gi="rk86cc-playground-theme";function ya(){try{return localStorage.getItem(gi)==="light"?"light":"dark"}catch{return"dark"}}function wa(t){try{localStorage.setItem(gi,t)}catch{}}var di=(t)=>document.body.classList.toggle("theme-light",t==="light");function Ea(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function Sa(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var Ta=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",ki="rk86cc-handoff:",La=36e5;function Ca(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(ki))continue;try{let{ts:n}=JSON.parse(localStorage.getItem(s)??"{}");if(!n||t-n>La)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var Aa=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function mi(){let t=(M)=>document.getElementById(M),e=t("source"),s=t("source-colors").firstElementChild,n=t("asm"),r=t("error-line"),i=t("error"),o=t("status"),a=t("bytes"),c=t("run"),l=t("download"),f=t("download-format"),h=t("example"),p=t("reset"),u=t("theme"),m=t("confirm-modal"),_=t("confirm-message"),y=t("confirm-ok"),k=t("confirm-cancel"),d=null,b=(M)=>(_.textContent=M,m.hidden=!1,y.focus(),new Promise((S)=>d=S)),g=(M)=>{m.hidden=!0;let S=d;d=null,S?.(M)};y.addEventListener("click",()=>g(!0)),k.addEventListener("click",()=>g(!1)),m.addEventListener("click",(M)=>M.target===m&&g(!1)),window.addEventListener("keydown",(M)=>{if(m.hidden)return;if(M.key==="Escape")g(!1);if(M.key==="Enter")g(!0)});let L=()=>{s.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`,r.style.transform=`translateY(${-e.scrollTop}px)`},T=()=>{s.innerHTML=Kr(e.value)+`
`,L()};e.addEventListener("scroll",L),di(ya()),u.addEventListener("click",()=>{let M=document.body.classList.contains("theme-light")?"dark":"light";di(M),wa(M)});let U=async(M,S)=>{if(e.value!==M&&!await b(`Replace the editor contents with ${S}? Your current edits will be lost.`))return;e.value=M,T(),G(),e.focus()};p.addEventListener("click",()=>void U(Rs.hello,"the hello example"));for(let M of Object.keys(Rs)){let S=document.createElement("option");S.value=M,S.textContent=`${M}.c`,h.append(S)}h.addEventListener("change",async()=>{let M=h.value;if(h.value="",M)await U(Rs[M],`examples/${M}.c`)});let Q=null,P=(M,S,O="application/octet-stream")=>{let R=URL.createObjectURL(new Blob([S],{type:O})),B=document.createElement("a");B.href=R,B.download=M,document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(R),1e3)};l.addEventListener("click",()=>{let M=f.value,S="rk86cc-playground";if(M==="c")return P("rk86cc-playground.c",e.value,"text/plain");let O=Q?.output;if(!O)return;if(M==="asm")return P("rk86cc-playground.asm",O.asm,"text/plain");if(M==="lst")return P("rk86cc-playground.lst",O.listing(),"text/plain");if(M==="bin"||M==="rk"||M==="rkr"||M==="pki"||M==="gam")P(`rk86cc-playground.${M}`,O.file(M))}),e.value=localStorage.getItem(pi)??Rs.hello,c.addEventListener("click",()=>{let M=Q?.output;if(!M)return;let S=`data:;name=rk86cc-playground.rk;base64,${Sa(M.file("rk"))}`,O=new URL(Ta,location.href);if(O.origin===location.origin){Ca();let R=Aa();try{localStorage.setItem(ki+R,JSON.stringify({ts:Date.now(),url:S}))}catch(B){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${B.message}`);return}O.searchParams.set("handoff",R)}else O.searchParams.set("run",S);window.open(O.toString(),"_blank","noopener")});let G=()=>{let M=_a(e.value);Q=M;let{output:S,error:O}=M;if(S)n.innerHTML=Gr(S.asm);else n.textContent="(no output)";let R=S?.warnings??[];i.textContent=O??R.join(`
`),r.hidden=M.errorLine===null,r.style.setProperty("--line",String(M.errorLine??1)),i.hidden=!O&&R.length===0,i.classList.toggle("warning",!O);let B=[`${M.ms.toFixed(1)} ms`];if(S)B.push(`${S.code.length} bytes, ${Fs(S.start)}h–${Fs(S.start+S.code.length-1)}h, variables up to ${Fs(S.end-1)}h`);if(R.length)B.push(`${R.length} warning${R.length===1?"":"s"}`);o.textContent=B.join(" · "),a.textContent=S?va(S.code,S.start):"",a.hidden=!S,c.disabled=!S,localStorage.setItem(pi,e.value)},tt=Ea(G,()=>Math.max(150,Q?.ms??0));e.addEventListener("input",()=>{T(),tt()}),T(),G()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mi);else mi();
