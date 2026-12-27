var{readFileSync:Sa,writeFileSync:Ta,mkdirSync:La}=(()=>({}));function ne(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function bn(t,e){var s="",n=0,r=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(r===a-1||i===1);else if(r!==a-1&&i===2){if(s.length<2||n!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var c=s.lastIndexOf("/");if(c!==s.length-1){if(c===-1)s="",n=0;else s=s.slice(0,c),n=s.length-1-s.lastIndexOf("/");r=a,i=0;continue}}else if(s.length===2||s.length===1){s="",n=0,r=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";n=2}}else{if(s.length>0)s+="/"+t.slice(r+1,a);else s=t.slice(r+1,a);n=a-r-1}r=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function mi(t,e){var s=e.dir||e.root,n=e.base||(e.name||"")+(e.ext||"");if(!s)return n;if(s===e.root)return s+n;return s+t+n}function ss(){var t="",e=!1,s;for(var n=arguments.length-1;n>=-1&&!e;n--){var r;if(n>=0)r=arguments[n];else{if(s===void 0)s=process.cwd();r=s}if(ne(r),r.length===0)continue;t=r+"/"+t,e=r.charCodeAt(0)===47}if(t=bn(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function _n(t){if(ne(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=bn(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function xn(t){return ne(t),t.length>0&&t.charCodeAt(0)===47}function vn(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(ne(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return _n(t)}function gi(t,e){if(ne(t),ne(e),t===e)return"";if(t=ss(t),e=ss(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var n=t.length,r=n-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,c=r<a?r:a,l=-1,f=0;for(;f<=c;++f){if(f===c){if(a>c){if(e.charCodeAt(i+f)===47)return e.slice(i+f+1);else if(f===0)return e.slice(i+f)}else if(r>c){if(t.charCodeAt(s+f)===47)l=f;else if(f===0)l=0}break}var h=t.charCodeAt(s+f),u=e.charCodeAt(i+f);if(h!==u)break;else if(h===47)l=f}var p="";for(f=s+l+1;f<=n;++f)if(f===n||t.charCodeAt(f)===47)if(p.length===0)p+="..";else p+="/..";if(p.length>0)return p+e.slice(i+l);else{if(i+=l,e.charCodeAt(i)===47)++i;return e.slice(i)}}function ki(t){return t}function yn(t){if(ne(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,n=-1,r=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!r){n=i;break}}else r=!1;if(n===-1)return s?"/":".";if(s&&n===1)return"//";return t.slice(0,n)}function wn(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');ne(t);var s=0,n=-1,r=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var c=t.charCodeAt(i);if(c===47){if(!r){s=i+1;break}}else{if(a===-1)r=!1,a=i+1;if(o>=0)if(c===e.charCodeAt(o)){if(--o===-1)n=i}else o=-1,n=a}}if(s===n)n=a;else if(n===-1)n=t.length;return t.slice(s,n)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!r){s=i+1;break}}else if(n===-1)r=!1,n=i+1;if(n===-1)return"";return t.slice(s,n)}}function bi(t){ne(t);var e=-1,s=0,n=-1,r=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!r){s=o+1;break}continue}if(n===-1)r=!1,n=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||n===-1||i===0||i===1&&e===n-1&&e===s+1)return"";return t.slice(e,n)}function _i(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return mi("/",t)}function xi(t){ne(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),n=s===47,r;if(n)e.root="/",r=1;else r=0;var i=-1,o=0,a=-1,c=!0,l=t.length-1,f=0;for(;l>=r;--l){if(s=t.charCodeAt(l),s===47){if(!c){o=l+1;break}continue}if(a===-1)c=!1,a=l+1;if(s===46){if(i===-1)i=l;else if(f!==1)f=1}else if(i!==-1)f=-1}if(i===-1||a===-1||f===0||f===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&n)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&n)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(n)e.dir="/";return e}var vi="/",yi=":",ya=((t)=>(t.posix=t,t))({resolve:ss,normalize:_n,isAbsolute:xn,join:vn,relative:gi,_makeLong:ki,dirname:yn,basename:wn,extname:bi,format:_i,parse:xi,sep:vi,delimiter:yi,win32:null,posix:null});class at extends Error{line;column;source;file;constructor(t,e,s,n=1,r){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=n,this.file=r}}function wt(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var wi={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},ns={B:0,D:1,H:2,SP:3},En={B:0,D:1,H:2,PSW:3},is={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},os={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},as={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},cs={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},Rs=new Set([...Object.keys(is),...Object.keys(os),...Object.keys(as),...Object.keys(cs),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),Ei={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},Si=new Set(["PSW","B","D","H"]);function Ti(t,e,s){let n=[];for(let r=t.length-1;r>=0;r--)n.push({text:`	POP ${t[r]}`,orig:e,file:s});return n.push({text:"\tRET",orig:e,file:s}),n}function In(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return zn(t,e?.file,s)}function zn(t,e,s){let n=t.split(`
`),r=[],i=[],o=null;for(let a=0;a<n.length;a++){let c=n[a],l=a+1,f=Fs(c).trim(),h=f.match(/^\.?include\s+(.+)$/i);if(h){let m=h[1].trim(),k=m.match(/^"([^"]*)"$/),E=m.match(/^'([^']*)'$/),y=k?.[1]??E?.[1];if(y===void 0)throw new at('include requires a quoted filename, e.g. include "foo.inc"',l,c,wt(c),e);if(!s.readInclude)throw new at("include is not supported in this environment",l,c,wt(c),e);let d;try{d=s.readInclude(y,e)}catch(g){throw new at(`cannot read include "${y}": ${g.message}`,l,c,wt(c),e)}if(s.includeStack.includes(d.resolvedFile)){let g=[...s.includeStack,d.resolvedFile].join(" -> ");throw new at(`circular include: ${g}`,l,c,wt(c),e)}s.includeStack.push(d.resolvedFile);let x=zn(d.source,d.resolvedFile,s);s.includeStack.pop(),r.push(...x);continue}let u=f.match(/^\.?if\s+(\S+)\s*$/i);if(u){let m=u[1].toUpperCase(),k=Ei[m];if(!k)throw new at(`unknown .if condition: ${u[1]}`,l,c,wt(c),e);let E=s.counter.n++;i.push({id:E,sawElse:!1,line:l,source:c}),r.push({text:`	${k} @_if_${E}_else`,orig:l,file:e});continue}if(/^\.?else\s*$/i.test(f)){let m=i[i.length-1];if(!m)throw new at(".else without .if",l,c,wt(c),e);if(m.sawElse)throw new at("duplicate .else",l,c,wt(c),e);m.sawElse=!0,r.push({text:`	JMP @_if_${m.id}_exit`,orig:l,file:e}),r.push({text:`@_if_${m.id}_else:`,orig:l,file:e});continue}if(/^\.?endif\s*$/i.test(f)){let m=i.pop();if(!m)throw new at(".endif without .if",l,c,wt(c),e);let k=m.sawElse?"exit":"else";r.push({text:`@_if_${m.id}_${k}:`,orig:l,file:e});continue}let p=f.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(p&&!Rs.has(p[1].toUpperCase())){if(o)throw new at("nested .proc not allowed",l,c,wt(c),e);let m=p[1],k=p[2].trim(),E=[];if(k)for(let d of k.split(/[,\s]+/)){if(!d)continue;let x=d.toUpperCase();if(!Si.has(x))throw new at(`invalid .proc register: ${d} (expected PSW, B, D, or H)`,l,c,wt(c),e);E.push(x)}let y=s.procCounter.n++;o={regs:E,line:l,source:c,exitLabel:`__proc_${y}_exit`,returnUsed:!1},r.push({text:`${m}:`,orig:l,file:e});for(let d of E)r.push({text:`	PUSH ${d}`,orig:l,file:e});continue}if(/^\.proc(\s|$)/i.test(f)||/^proc\s+\S/i.test(f))throw new at(".proc requires a label",l,c,wt(c),e);if(/^\.?endp\s*$/i.test(f)){if(!o)throw new at(".endp without .proc",l,c,wt(c),e);if(o.returnUsed)r.push({text:`${o.exitLabel}:`,orig:l,file:e});r.push(...Ti(o.regs,l,e)),o=null;continue}if(/^\.?return\s*$/i.test(f)){if(!o)throw new at(".return outside .proc",l,c,wt(c),e);if(o.regs.length===0)r.push({text:"\tRET",orig:l,file:e});else o.returnUsed=!0,r.push({text:`	JMP ${o.exitLabel}`,orig:l,file:e});continue}r.push({text:c,orig:l,file:e})}if(i.length){let a=i[i.length-1];throw new at(".if without .endif",a.line,a.source,wt(a.source),e)}if(o)throw new at(".proc without .endp",o.line,o.source,wt(o.source),e);return r}var Sn=10;function ls(t){let e=Fs(t),s=[],n=0,r=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(r){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)r=!1;continue}if(a==='"'||a==="'"){r=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let c=o+3;while(c<e.length&&e[c]===" ")c++;let l=c;if(e[c]===".")c++;let f=c;while(f<e.length&&/\w/.test(e[f]))f++;if(f===c)continue;let h=e.slice(l,f).toUpperCase();if(h.startsWith("."))h=h.slice(1);if(!Rs.has(h))continue;s.push(e.slice(n,o)),n=o+2,o+=2}if(s.push(e.slice(n)),s.length>Sn)throw Error(`too many statements on one line (max ${Sn})`);return s}function Mn(t){if(t in is)return 1;if(t in os)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in as)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in cs)return 3;throw Error(`unknown mnemonic: ${t}`)}var fs={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Rn(t){let e=t.slice(1,-1),s=[];for(let n=0;n<e.length;n++){let r=e[n];if(r==="\\"){if(n+1>=e.length)throw Error("dangling '\\' in string");let i=e[n+1];if(!(i in fs))throw Error(`unknown escape sequence '\\${i}'`);s.push(fs[i]),n++}else s.push(r.charCodeAt(0))}return s}function Fs(t){let e=!1,s="";for(let n=0;n<t.length;n++){let r=t[n];if(e){if(r==="\\"&&n+1<t.length){n++;continue}if(r===s)e=!1}else if(r==='"'||r==="'")e=!0,s=r;else if(r===";")return t.slice(0,n)}return t}function Li(t){let e=[],s="",n=!1,r="";for(let i=0;i<t.length;i++){let o=t[i];if(n){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===r)n=!1}else if(o==='"'||o==="'")n=!0,r=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var Ci=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function Fn(t){if(t.startsWith(".")&&Ci.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Tn=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function Ln(t){return Rs.has(Fn(t).toUpperCase())}function us(t){let e=Fs(t).trim();if(!e)return{operands:[]};let s,n=e.indexOf(":");if(n>0&&Tn.test(e.slice(0,n).trim()))s=e.slice(0,n).trim(),e=e.slice(n+1).trim();if(!e)return{label:s,operands:[]};let r=e.search(/\s/),i=r<0?e:e.slice(0,r),o=r<0?"":e.slice(r).trim();if(!s&&o&&Tn.test(i)&&!Ln(i)){let c=o.match(/^\S+/)?.[0]??"";if(Ln(c))s=i,r=o.search(/\s/),i=r<0?o:o.slice(0,r),o=r<0?"":o.slice(r).trim()}let a=Fn(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?Li(o):[]}}function Ai(t){let e=[],s=0;while(s<t.length){let n=t[s];if(/\s/.test(n)){s++;continue}if(n==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let r=t[s+2];if(!(r in fs))throw Error(`unknown escape sequence '\\${r}'`);e.push({kind:"num",val:fs[r]}),s+=4;continue}if(n==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(n==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(n==="@"){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="."){let r=s+1;while(r<t.length&&/\w/.test(t[r]))r++;if(r===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(/[0-9]/.test(n)){let r=s;while(r<t.length&&/[0-9A-Za-z_]/.test(t[r]))r++;let i=t.slice(s,r);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=r;continue}if(/[A-Za-z_]/.test(n)){let r=s;while(r<t.length&&/\w/.test(t[r]))r++;e.push({kind:"id",val:t.slice(s,r)}),s=r;continue}if(n==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(n===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(n)){e.push({kind:"op",val:n}),s++;continue}throw Error(`unexpected character in expression: '${n}'`)}return e}function Tt(t,e,s=0,n=""){let r=Ai(t),i=0;function o(){return r[i]}function a(){return r[i++]}function c(d){let x=o();return x!==void 0&&x.kind==="op"&&x.val===d}function l(){let d=o();if(!d)throw Error("unexpected end of expression");if(d.kind==="num")return a(),d.val;if(d.kind==="id"){a();let x=d.val;if(x==="$")return s;let g=x.toUpperCase();if(g==="LOW"||g==="HIGH"){if(!c("("))throw Error(`${g} requires parentheses`);a();let W=E();if(!c(")"))throw Error("expected ')'");return a(),g==="LOW"?W&255:W>>8&255}let C=x;if(C.startsWith("@")||C.startsWith(".")){if(!n)throw Error(`local label without scope: ${x}`);C=n+C}let A=C.toUpperCase();if(e.has(A))return e.get(A);throw Error(`unknown symbol: ${x}`)}if(d.kind==="op"&&d.val==="("){a();let x=E();if(!c(")"))throw Error("expected ')'");return a(),x}throw Error(`unexpected token: ${d.val}`)}function f(){if(c("-"))return a(),-f()&65535;if(c("+"))return a(),f();if(c("~"))return a(),~f()&65535;return l()}function h(){let d=f();while(c("*")||c("/")||c("%")){let x=a().val,g=f();if(x==="*")d=d*g&65535;else if(x==="/")d=Math.trunc(d/g)&65535;else d=d%g&65535}return d}function u(){let d=h();while(c("+")||c("-")){let x=a().val,g=h();d=x==="+"?d+g&65535:d-g&65535}return d}function p(){let d=u();while(c("<<")||c(">>")){let x=a().val,g=u();d=x==="<<"?d<<g&65535:d>>>g&65535}return d}function m(){let d=p();while(c("&"))a(),d=d&p();return d}function k(){let d=m();while(c("^"))a(),d=(d^m())&65535;return d}function E(){let d=k();while(c("|"))a(),d=(d|k())&65535;return d}let y=E();if(i<r.length)throw Error(`unexpected token: ${r[i].val}`);return y}function Ot(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function ze(t,e){let s=wi[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function he(t,e,s){let n=Object.keys(s).join(" "),r=s[e.toUpperCase()];if(r===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${n})`);return r}function rs(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function Cn(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var An={B:0,D:1};function $n(t,e,s,n=0,r=""){if(t in is)return Ot(t,e,0),[is[t]];if(t in os)return Ot(t,e,1),[os[t]|ze(t,e[0])];if(t in as)return Ot(t,e,1),[as[t],rs(t,Tt(e[0],s,n,r))];if(t in cs){Ot(t,e,1);let[i,o]=Cn(t,Tt(e[0],s,n,r));return[cs[t],i,o]}if(t==="MOV"){Ot(t,e,2);let i=ze(t,e[0]),o=ze(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return Ot(t,e,2),[6|ze(t,e[0])<<3,rs(t,Tt(e[1],s,n,r))];if(t==="INR")return Ot(t,e,1),[4|ze(t,e[0])<<3];if(t==="DCR")return Ot(t,e,1),[5|ze(t,e[0])<<3];if(t==="LXI"){Ot(t,e,2);let[i,o]=Cn(t,Tt(e[1],s,n,r));return[1|he(t,e[0],ns)<<4,i,o]}if(t==="DAD")return Ot(t,e,1),[9|he(t,e[0],ns)<<4];if(t==="INX")return Ot(t,e,1),[3|he(t,e[0],ns)<<4];if(t==="DCX")return Ot(t,e,1),[11|he(t,e[0],ns)<<4];if(t==="PUSH")return Ot(t,e,1),[197|he(t,e[0],En)<<4];if(t==="POP")return Ot(t,e,1),[193|he(t,e[0],En)<<4];if(t==="LDAX")return Ot(t,e,1),[10|he(t,e[0],An)<<4];if(t==="STAX")return Ot(t,e,1),[2|he(t,e[0],An)<<4];if(t==="IN")return Ot(t,e,1),[219,rs(t,Tt(e[0],s,n,r))];if(t==="OUT")return Ot(t,e,1),[211,rs(t,Tt(e[0],s,n,r))];if(t==="RST"){Ot(t,e,1);let i=Tt(e[0],s,n,r);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function Nn(t,e,s=0,n=""){let r=[];for(let i of t){let o=s+r.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Rn(i))r.push(a);else r.push(Tt(i,e,o,n)&255)}return r}function Dn(t,e,s=0,n=""){let r=[];for(let i of t){let o=Tt(i,e,s+r.length,n)&65535;r.push(o&255,o>>8&255)}return r}function Hn(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Oi(t,e,s=0,n=""){let{count:r,fill:i}=Hn(t),o=Tt(r,e,s,n),a=Tt(i,e,s,n)&255;return Array(o).fill(a)}function $s(t,e,s=0,n=""){let{count:r}=Hn(t);return Tt(r,e,s,n)}function Un(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Rn(s).length;else e++;return e}function Pn(t,e){let s=In(t,e),n=new Map,r=[],i=0,o="",a=!1;for(let p=0;p<s.length&&!a;p++){let{text:m,orig:k,file:E}=s[p];try{for(let y of ls(m)){let d=us(y);if(d.label){let g=d.label;if(g.startsWith("@")||g.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${g}`);g=o+g}else if(!d.isEqu)o=d.label;if(d.isEqu){jn(n,r,g,d.operands[0],i,o,k,m,E);continue}Ns(n,r,g,k,m,E),n.set(g.toUpperCase(),i)}if(!d.mnemonic)continue;let x=d.mnemonic.toUpperCase();if(x==="EQU")continue;if(x==="ORG"){i=Tt(d.operands[0],n,i,o);continue}if(x==="SECTION")continue;if(x==="END"){a=!0;break}if(x==="DB"){i+=Un(d.operands);continue}if(x==="DW"){i+=d.operands.length*2;continue}if(x==="DS"){i+=$s(d.operands,n,i,o);continue}i+=Mn(x)}}catch(y){if(y instanceof at)throw y;throw new at(y.message,k,m,wt(m),E)}}Wn(n,r);let c=[],l=null,f=new Set,h="",u=!1;for(let p=0;p<s.length&&!u;p++){let{text:m,orig:k,file:E}=s[p];try{for(let y of ls(m)){let d=us(y);if(d.label&&!d.label.startsWith("@")&&!d.label.startsWith(".")&&!d.isEqu)h=d.label;if(d.isEqu||!d.mnemonic)continue;let x=d.mnemonic.toUpperCase();if(x==="EQU")continue;let g=l?l.start+l.data.length:0;if(x==="ORG"){if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);let A=Tt(d.operands[0],n,g,h);l={start:A,end:A,data:[]};continue}if(x==="SECTION"){if(!l)throw Error("SECTION before ORG");let A=d.operands[0];if(!A)throw Error("SECTION requires a name");if(f.has(A.toUpperCase()))throw Error(`duplicate section name: ${A}`);f.add(A.toUpperCase()),l.name=A;continue}if(x==="END"){u=!0;break}if(!l)throw Error("code before ORG");let C=x==="DB"?Nn(d.operands,n,g,h):x==="DW"?Dn(d.operands,n,g,h):x==="DS"?Oi(d.operands,n,g,h):$n(x,d.operands,n,g,h);l.data.push(...C)}}catch(y){if(y instanceof at)throw y;throw new at(y.message,k,m,wt(m),E)}}if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);return c}var On=20;function Me(t){return t.toString(16).toUpperCase().padStart(4,"0")}function Ii(t){return t.toString(16).toUpperCase().padStart(2,"0")}function zi(t,e){return((t?t.padEnd(Math.max(On,t.length+1)):"".padEnd(On))+e).trimEnd()}function Bn(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function Ns(t,e,s,n,r,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new at(`duplicate symbol: ${s}`,n,r,wt(r),i)}function jn(t,e,s,n,r,i,o,a,c){Ns(t,e,s,o,a,c);try{t.set(s.toUpperCase(),Tt(n,t,r,i))}catch(l){if(Bn(l))e.push({name:s,expr:n,pc:r,lastLabel:i,orig:o,line:a,file:c});else throw l}}function Wn(t,e){while(e.length>0){let s=!1,n=[];for(let r of e)try{t.set(r.name.toUpperCase(),Tt(r.expr,t,r.pc,r.lastLabel)),s=!0}catch(i){if(Bn(i))n.push(r);else throw new at(i.message,r.orig,r.line,wt(r.line),r.file)}if(!s){let r=n[0];try{Tt(r.expr,t,r.pc,r.lastLabel)}catch(i){throw new at(i.message,r.orig,r.line,wt(r.line),r.file)}return}e.length=0,e.push(...n)}}function Mi(t){let e=new Map,s=[],n=0,r="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:c,file:l}=t[o];try{for(let f of ls(a)){let h=us(f);if(h.label){let p=h.label;if(p.startsWith("@")||p.startsWith(".")){if(!r)throw Error(`local label without preceding normal label: ${p}`);p=r+p}else if(!h.isEqu)r=h.label;if(h.isEqu){jn(e,s,p,h.operands[0],n,r,c,a,l);continue}Ns(e,s,p,c,a,l),e.set(p.toUpperCase(),n)}if(!h.mnemonic)continue;let u=h.mnemonic.toUpperCase();if(u==="EQU")continue;if(u==="ORG"){n=Tt(h.operands[0],e,n,r);continue}if(u==="SECTION")continue;if(u==="END"){i=!0;break}if(u==="DB"){n+=Un(h.operands);continue}if(u==="DW"){n+=h.operands.length*2;continue}if(u==="DS"){n+=$s(h.operands,e,n,r);continue}n+=Mn(u)}}catch(f){if(f instanceof at)throw f;throw new at(f.message,c,a,wt(a),l)}}return Wn(e,s),e}function Ri(t,e){let s=In(t,e),n=Mi(s),r=[],i=0,o="",a=!1;for(let c=0;c<s.length;c++){let{text:l,orig:f,file:h}=s[c];if(a){r.push({orig:f,file:h,prefix:"",display:l,bytes:[]});continue}try{let u=ls(l);for(let p=0;p<u.length;p++){let m=u[p],k=p===0?l:"",E=us(m);if(E.label&&!E.label.startsWith("@")&&!E.label.startsWith(".")&&!E.isEqu)o=E.label;if(E.isEqu){let x=Tt(E.operands[0],n,i,o);r.push({orig:f,file:h,prefix:"="+Me(x),display:k,bytes:[]});continue}if(!E.mnemonic){if(E.label)r.push({orig:f,file:h,prefix:Me(i)+":",display:k,addr:i,bytes:[]});else if(p===0)r.push({orig:f,file:h,prefix:"",display:k,bytes:[]});continue}let y=E.mnemonic.toUpperCase();if(y==="ORG"){i=Tt(E.operands[0],n,i,o),r.push({orig:f,file:h,prefix:Me(i)+":",display:k,addr:i,bytes:[]});continue}if(y==="SECTION"){r.push({orig:f,file:h,prefix:"",display:k,bytes:[]});continue}if(y==="END"){r.push({orig:f,file:h,prefix:"",display:k,bytes:[]}),a=!0;break}if(y==="DS"){let x=$s(E.operands,n,i,o);r.push({orig:f,file:h,prefix:Me(i)+":",display:k,addr:i,bytes:[]}),i+=x;continue}let d=y==="DB"?Nn(E.operands,n,i,o):y==="DW"?Dn(E.operands,n,i,o):$n(y,E.operands,n,i,o);for(let x=0;x<d.length;x+=4){let g=d.slice(x,x+4),C=Me(i+x)+": "+g.map(Ii).join(" ");r.push({orig:f,file:h,prefix:C,display:x===0?k:"",addr:i+x,bytes:g})}if(d.length===0)r.push({orig:f,file:h,prefix:Me(i)+":",display:k,addr:i,bytes:[]});i+=d.length}}catch(u){if(u instanceof at)throw u;throw new at(u.message,f,l,wt(l),h)}}return r}function Ds(t,e){return Ri(t,e).map((s)=>zi(s.prefix,s.display)).join(`
`)}function Fi(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let n=e&65280,r=e&255;return n|r+t[s]&255}function Xn(t,e,s,n,r=0){if(n==="bin")return t;let i=n==="pki"||n==="gam",o=new Uint8Array((i?5:4)+t.length+r+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+r;let c=Fi(t);return o[a++]=230,o[a++]=c>>8&255,o[a++]=c&255,o}var Lt={k:"void"},tt={k:"int",size:1,signed:!1},Ge={k:"int",size:1,signed:!0},B={k:"int",size:2,signed:!0},w={k:"int",size:2,signed:!1},pe={k:"int",size:4,signed:!0},ae={k:"int",size:4,signed:!1},ps={k:"int",size:1,signed:!1,bool:!0},$t=(t)=>({k:"ptr",to:t});function I(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return I(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var bt=(t)=>t.k==="int"||t.k==="ptr",X=(t)=>t.k==="int"&&t.size===4,St=(t)=>t.k==="int"&&t.signed;function V(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return V(t.to)+"*";case"arr":return`${V(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${V(t.ret)}(${t.params.map((e)=>V(e.t)).join(", ")})`}}function Fe(t,e){if(X(e))return St(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(St(e))return(t&65535^32768)-32768;return t&65535}var T=(t,e=B)=>({k:"num",t:e,v:Fe(t,e)}),Ve=(t)=>t.narrow!==void 0?1:I(t.t),qn=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||I(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function N(t,e){let s=t.t,n=s.k==="int"?s.bool?[0,1]:s.size===4?s.signed?[-2147483648,2147483647]:[0,4294967295]:s.size===1?s.signed?[-128,127]:[0,255]:s.signed?[-32768,32767]:[0,65535]:[0,65535],r=(i,o)=>i>=n[0]&&o<=n[1]?[i,o]:n;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:t.off===0&&e?.has(t.s)?r(...e.get(t.s)):n;case"cast":return r(...N(t.e,e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return r(...N(t.r,e));case"sel":{let[i,o]=N(t.a,e),[a,c]=N(t.b,e);return r(Math.min(i,a),Math.max(o,c))}case"neg":{let[i,o]=N(t.e,e);return r(-o,-i)}case"lcmp":return[-1,1];case"bin":{let[i,o]=N(t.l,e),[a,c]=N(t.r,e);switch(t.op){case"+":return r(i+a,o+c);case"-":return r(i-c,o-a);case"*":{let l=[i*a,i*c,o*a,o*c];return r(Math.min(...l),Math.max(...l))}case"&":if(a>=0&&i>=0)return[0,Math.min(o,c)];if(a>=0)return[0,c];if(i>=0)return[0,o];return n;case"|":case"^":{if(i<0||a<0)return n;let l=1;while(l<=Math.max(o,c))l*=2;return r(0,l-1)}case"<<":return a===c&&a>=0&&a<32&&i>=0?r(i*2**a,o*2**a):n;case">>":return i>=0?a===c&&a>=0&&a<32?[Math.floor(i/2**a),Math.floor(o/2**a)]:[0,o]:n;case"/":return i>=0&&a>0?[Math.floor(i/c),Math.floor(o/a)]:n;case"%":return i>=0&&a>0?[0,Math.min(o,c-1)]:n}}}return n}function Bt(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var be=(t,e)=>e(_e(t,(s)=>be(s,e)));function _e(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function Xt(t,e){e(t);for(let s of Bt(t))Xt(s,e)}function G(t,e,s){if(!t)return;s?.(t);let n=(r)=>r&&Xt(r,e);switch(t.k){case"expr":n(t.e);break;case"if":n(t.c),G(t.a,e,s),G(t.b,e,s);break;case"while":case"do":n(t.c),G(t.body,e,s);break;case"for":G(t.init,e,s),n(t.c),n(t.step),G(t.body,e,s);break;case"block":t.list.forEach((r)=>G(r,e,s));break;case"return":n(t.e);break;case"switch":n(t.e),G(t.body,e,s);break;case"asm":t.args.forEach(n);break}}function Vt(t,e){let s=(r)=>be(r,e),n=(r)=>Vt(r,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:n(t.a),b:t.b&&n(t.b)};case"while":case"do":return{...t,c:s(t.c),body:n(t.body)};case"for":return{...t,init:t.init&&n(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:n(t.body)};case"block":return{...t,list:t.list.map(n)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:n(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var $i=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function ht(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&bt(t.s.t)))return!0;return $i.has(t.k)||!!(t.t.vol&&t.k==="deref")||Bt(t).some(ht)}function O(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:xt("!=",t,T(0,t.t.k==="ptr"?w:t.t))};if(t.k==="num")return T(t.v,e);if(t.k==="addr"&&I(e)===2)return{...t,t:e};if(I(t.t)===2&&I(e)===2&&t.k==="cast"&&I(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(X(t.t)){if(t.k==="cast"&&X(e))return O(t.e,e);if(!X(e)){if(t.k==="cast"&&bt(t.e.t))return O(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return O(D(t.op,O(t.l,w),O(t.r,w),w),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return O(t.r.v>15&&!ht(t.l)?T(0,w):D("<<",O(t.l,w),t.r,w),e);if(t.k==="neg"||t.k==="not")return O({...t,e:O(t.e,w),t:w},e);if(t.k==="sel")return{...t,a:O(t.a,e),b:O(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function Yn(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return w;if(t.every(([e,s])=>e>=-32768&&s<=32767))return B}function Re(t,e,s,n){let r=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let c=e.v,l=s.v,f=r?l&255:0;switch(t){case"+":return T(c+l,n);case"-":return T(c-l,n);case"*":return T(Math.imul(c,l),n);case"&":return T(c&l,n);case"|":return T(c|l,n);case"^":return T(c^l,n);case"<<":return T(f>31?0:c<<f,n);case">>":return T(Math.floor(c/2**Math.min(f,40)),n);case"/":if(l)return T(Math.trunc(c/l),n);break;case"%":if(l)return T(c%l,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:n},o=s.k==="num"&&s.v>=0&&s.v<16;if(!r||o){let c=Yn(N(e),N(i),...r?[]:[N(s)]);if(c&&(c===w||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return O(D(t,O(e,c),r?s:O(s,c),c),n)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return Re("+",e,T(-a,n),n);if(t==="+"||t==="|"||t==="^"||r){if(a===0)return O(e,n)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return Re("+",e.l,T(e.r.v+a,n),n);if(t==="*"&&a===0&&!ht(e))return T(0,n);if((t==="*"||t==="/")&&a===1)return O(e,n);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return Re("<<",e,T(Math.log2(a)),n);if(N(e)[0]>=0||!St(n)){if(t==="/")return Re(">>",e,T(Math.log2(a)),n);if(t==="%")return Re("&",e,T(a-1,n),n)}}if(t==="&"&&a===0&&!ht(e))return T(0,n);if(t==="&"&&(a|0)===-1)return O(e,n);return i}function D(t,e,s,n){if(X(n))return Re(t,e,s,n);if(e.k==="num"&&s.k==="num"){let r=e.v,i=s.v,o=i&65535;switch(t){case"+":return T(r+i,n);case"-":return T(r-i,n);case"*":return T(Math.imul(r,i),n);case"&":return T(r&i,n);case"|":return T(r|i,n);case"^":return T(r^i,n);case"<<":return T(o>15?0:r<<o,n);case">>":return T(o>15?r<0?-1:0:r>>o,n);case"/":if(i)return T(Math.trunc(r/i),n);break;case"%":if(i)return T(r%i,n);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return D("+",e,T(-s.v,B),n);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return O(e,n);if(e.k==="addr")return{...e,t:n,off:e.off+s.v};let r=hs(e);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return D("+",r.l,T(r.r.v+s.v),n)}else{let r=hs(e),i=hs(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return D("+",D("+",e,i.l,n),i.r,n);if(r.k==="bin"&&r.op==="+"&&r.r.k==="num")return D("+",D("+",r.l,s,n),r.r,n)}if(s.k==="num"){let r=s.v&65535;if(t==="*"){if(r===0)return ht(e)?{k:"comma",l:e,r:T(0,n),t:n}:T(0,n);if(r===1)return O(e,n);let i=hs(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return D("+",D("*",i.l,s,n),T(i.r.v*s.v),n);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return D("*",i.l,T(Math.imul(i.r.v,s.v)),n);if((r&r-1)===0)return D("<<",e,T(Math.log2(r)),n)}if(t==="<<"||t===">>"){if(r===0)return O(e,n);if(t==="<<"&&r>15&&!ht(e))return T(0,n)}if((t==="/"||t==="%")&&s.v>0&&(N(e)[0]>=0||!St(n))&&(r&r-1)===0)return t==="/"?D(">>",e,T(Math.log2(r)),n):D("&",e,T(r-1),n);if(t==="&"){if(r===0&&!ht(e))return T(0,n);let[i,o]=N(e);if(r===65535||i>=0&&(r+1&r)===0&&o<=r)return O(e,n)}if((t==="|"||t==="^")&&r===0)return O(e,n);if(t==="/"&&s.v===1)return O(e,n)}return{k:"bin",op:t,l:e,r:s,t:n}}function hs(t){while(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var Ni={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},Hs={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function xt(t,e,s){if(e.k==="num"&&s.k!=="num")return xt(Ni[t],s,e);let[n,r]=N(e),[i,o]=N(s);if(!ht(e)&&!ht(s)){let a=T(1),c=T(0);if(r<i)return t==="<"||t==="<="||t==="!="?a:c;if(n>o)return t===">"||t===">="||t==="!="?a:c;if(r<=i&&t==="<=")return a;if(r<=i&&t===">")return c;if(n>=o&&t===">=")return a;if(n>=o&&t==="<")return c;if(n===r&&i===o&&n===i)return t==="=="||t==="<="||t===">="?a:c}if(X(e.t)){let a=Yn([n,r],[i,o]);if(a)return xt(t,O(e,a),O(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return xt(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return xt("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&n>=0)return xt("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&n>=0)return xt("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:xe(a)}return{k:"cmp",op:t,l:e,r:s,t:B}}function xe(t){if(t.k==="num")return T(t.v?0:1);if(t.k==="cmp")return{...t,op:Hs[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:B}}var Y=1;var js=8,Zt=16;var de=256,$e=512,jt=6,Z=24,q=96,pt=384,re=511,Dt={a:1,b:2,c:4,d:8,e:16,h:32,l:64},te={b:6,d:24,h:96,sp:0,psw:385},kt={...Dt,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},Ct=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function ds(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return Ct(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var ms="m",Zn=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),Ws=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),Bs={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},Xs={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},qt=(t)=>t.op[0]==="j"&&t.op!=="jmp",gs=(t)=>t.op[0]==="r"&&t.op.slice(1)in Bs;var Ze=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",Us=(t)=>t===void 0?0:t===ms?96:Dt[t]??0,Ps=(t)=>t===void 0||t===ms?0:Dt[t]??0,Kn=new WeakMap;function Rt(t){let e=Kn.get(t);if(!e)Kn.set(t,e=Di(t));return e}function Di(t){let{op:e,a:s,b:n}=t,r=(i,o)=>({uses:i,defs:o});if(e==="nop")return r(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return r(0,0);if(e==="save")return r(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return r(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return r(Us(n)|(s===ms?96:0),Ps(s));if(e==="mvi")return r(s===ms?96:0,Ps(s));if(e==="lxi")return r(0,te[s]);if(e==="lda")return r(0,1);if(e==="sta")return r(1,0);if(e==="lhld")return r(0,96);if(e==="shld")return r(96,0);if(e==="ldax")return r(te[s],1);if(e==="stax")return r(1|te[s],0);if(e==="xchg")return r(120,120);if(e==="xthl")return r(96,96);if(Zn.has(e)){let i=1|Us(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return r(i,(e==="cmp"?0:1)|384)}if(Ws.has(e))return r(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return r(Us(s),Ps(s)|128);if(e==="inx"||e==="dcx")return r(te[s],te[s]);if(e==="dad")return r(96|te[s],352);if(e==="rlc"||e==="rrc")return r(1,257);if(e==="ral"||e==="rar")return r(257,257);if(e==="cma")return r(1,1);if(e==="daa")return r(385,385);if(e==="stc")return r(0,256);if(e==="cmc")return r(256,256);if(e==="push")return r(s==="psw"&&t.asm===void 0?1:te[s],0);if(e==="pop")return r(0,te[s]);if(e==="sphl")return r(96,0);if(e==="pchl")return r(t.targets?96:511,0);if(e==="in")return r(0,1);if(e==="out")return r(1,0);if(e==="jmp")return r(t.uses??0,t.defs??0);if(e==="ret")return r(t.uses??0,0);if(e==="call")return r(t.uses??511,t.defs??511);if(qt(t))return r(Bs[e.slice(1)]??384,0);if(gs(t))return r((Bs[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return r(0,0);return r(511,511)}var Gn={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function qs(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in Gn)return Gn[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(Zn.has(t.op))return t.a==="m"?7:4;if(Ws.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(qt(t))return 10;if(gs(t))return 8;return 4}var Hi=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function Ne(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(Hi.has(t.op)||qt(t))return 3;if(t.op==="mvi"||Ws.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var Ui=3,ks=(t)=>t.reduce((e,s)=>e+qs(s)+Ui*Ne(s),0);function Ys(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=Rt(t);return e&~s.defs|s.uses}var Vn=new WeakMap;function Jn(t){let e=Vn.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,n=0;for(let r=t.length-1;r>=0;r--){let i=t[r],o=Rt(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,n);else if(Ze(i))n=s.get(i.to??"")??0;else if(qt(i))n|=s.get(i.to)??0;n=Ys(i,n)}e.exposed=n,Vn.set(t,e)}return e}var me=(t)=>Jn(t).defs,bs=(t)=>Jn(t).exposed;function Qn(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(ds(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(ds(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var _=(t,e,s)=>({op:t,a:e,b:s}),b=(t,e)=>({op:"mov",a:t,b:e}),J=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),it=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),dt=(t,e)=>({op:t,imm:{n:e&255}}),_t=(t)=>({op:"label",to:t}),nt=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var De=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{De.set(t,96+e),De.set(t.toLowerCase(),96+e)});De.set("Ё",101);De.set("ё",101);var Pi={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Pi))De.set(t,e);function tr(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return De.get(t)}class Mt extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var Bi=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],ji={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63};function ve(t,e,s={}){let n=[],r=0,i=1,o=!0,a=!1,c=(h)=>{throw new Mt(h,e,i)},l=(h,u=i)=>{n.push({...h,file:e,line:u,first:o,space:a}),o=!1,a=!1},f=(h)=>{let u=[];r++;while(t[r]!==h){if(r>=t.length||t[r]===`
`)c(`missing ${h}`);if(t[r]==="\\"){if(r++,t[r]===`
`)r++,i++;else if(t[r]==="x"){let k=/^[0-9a-fA-F]+/.exec(t.slice(r+1,r+3));if(!k)return c("bad \\x escape");u.push(parseInt(k[0],16)),r+=1+k[0].length}else if(/[0-7]/.test(t[r])){let k=/^[0-7]{1,3}/.exec(t.slice(r,r+3));u.push(parseInt(k[0],8)&255),r+=k[0].length}else{let k=ji[t[r]];if(k===void 0)c(`unknown escape \\${t[r]}`);u.push(k),r++}continue}let p=String.fromCodePoint(t.codePointAt(r)),m=tr(p,!!s.upper);if(m===void 0)c(`character "${p}" is not in the RK86 character set`);u.push(m),r+=p.length}return r++,u};while(r<t.length){let h=t[r];if(h===`
`){r++,i++,o=!0,a=!1;continue}if(h===" "||h==="\t"||h==="\r"||h==="\f"||h==="\uFEFF"){r++,a=!0;continue}if(h==="\\"&&/^\\\r?\n/.test(t.slice(r,r+3))){r=t.indexOf(`
`,r)+1,i++,a=!0;continue}if(t.startsWith("//",r)){while(r<t.length&&t[r]!==`
`)r++;continue}if(t.startsWith("/*",r)){let m=t.indexOf("*/",r+2);if(m<0)c("comment is not closed");for(;r<m;r++)if(t[r]===`
`)i++;r=m+2,a=!0;continue}let u=/^[A-Za-z_]\w*/.exec(t.slice(r,r+128));if(u){let m=u[0];r+=m.length;let k=n.at(-1)?.s==="#"&&n.at(-1)?.first;if((m==="asm"||m==="__asm")&&!k){let E=/^\s*\{/.exec(t.slice(r));if(E){let y=i,d=r+E[0].length,x=d,g=1,C="";for(;d<t.length;d++){let A=t[d];if(C){if(A===`
`)C="";else if(A==="\\")d++;else if(A===C)C=""}else if(A===";"||t.startsWith("//",d)){while(d<t.length&&t[d]!==`
`)d++;d--}else if(A==="'"||A==='"')C=A;else if(A==="{")g++;else if(A==="}"&&--g===0)break}if(g)c("asm block is not closed");for(let A=r;A<d;A++)if(t[A]===`
`)i++;l({k:"asm",s:t.slice(x,d)},y+(E[0].match(/\n/g)?.length??0)),r=d+1;continue}}l({k:"id",s:m});continue}if(u=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)/.exec(t.slice(r,r+64)),u){let m=t[r+u[0].length];if(m&&/[\w.]/.test(m))c(m==="."?"floating point is not supported":`bad number ${u[0]}${m}`);let k=u[1],E=/^0[xXbB]/.test(k)?Number(k):k.length>1&&k[0]==="0"?parseInt(k,8):parseInt(k,10);if(E>4294967295)c(`${k} does not fit in 32 bits`);if(/ll/i.test(u[2]))c("long long is not supported");let y=/u/i.test(u[2]),d=k[0]!=="0"&&!y,x=/l/i.test(u[2])||E>65535||d&&E>32767;r+=u[0].length,l({k:"num",s:u[0],v:E,uns:y||E>(x?2147483647:32767),long:x});continue}if(h==='"'){let m=r,k=i,E=f('"');l({k:"str",s:t.slice(m,r),data:E},k);continue}if(h==="'"){let m=r,k=f("'");if(k.length!==1)c("a character constant must hold one character");l({k:"chr",s:t.slice(m,r),v:k[0]});continue}let p=Bi.find((m)=>t.startsWith(m,r))??h;if(!/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(p))c(`unexpected character "${h}"`);r+=p.length,l({k:"op",s:p})}return n}class ge extends Error{}var Wi=["a","e","c","l","d","b"],Xi=["hl","de","bc"];function er(t,e){let s=0;for(let n of t.params)if(n.reg)s|=kt[n.reg];return t.params.map((n,r)=>{if(n.reg)return{r:n.reg};let i=(I(n.t)===1?Wi.slice(0,3):Xi).find((o)=>!(kt[o]&s));if(!i)return{slot:e?.def?.params[r]};return s|=kt[i],{r:i}})}function _s(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(I(t.ret)===1?"a":"hl")}var He={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},qi={__mul:{uses:q|Z,defs:Y|q|pt,extra:500},__mul8:{uses:Y|Z,defs:Y|Z|q|pt,extra:300},__udiv:{uses:q|Z,defs:Y|Z|q|pt,extra:750},__sdiv:{uses:q|Z,defs:Y|Z|q|pt,extra:850},__smod:{uses:q|Z,defs:Y|Z|q|pt,extra:850},__sdivmod:{uses:q|Z,defs:Y|Z|q|pt,extra:900},__div8:{uses:Y|Zt,defs:Y|js|pt,extra:400},__shl:{uses:q|Y,defs:Y|q|pt,extra:80},__shr:{uses:q|Y,defs:Y|q|Zt|pt,extra:200},__sar:{uses:q|Y,defs:Y|q|Zt|pt,extra:220},__shl8:{uses:Y|Zt,defs:Y|Zt|pt,extra:80},__shr8:{uses:Y|Zt,defs:Y|Zt|pt,extra:100},__scmp:{uses:q|Z,defs:Y|pt,extra:40},__copy:{uses:q|Z|jt,defs:Y|jt|Z|q|pt,extra:500},__mulw:{uses:q|Z,defs:Y|Z|q|pt,extra:900},__mulsw:{uses:q|Z,defs:Y|Z|q|pt,extra:1050}},Yi={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},Nt=(t)=>({op:"call",to:t,pure:t!=="__copy",...qi[t]}),sr=~jt,gt=(t)=>{let[e,s]=N(t);return e>=0&&s<=255},nr=(...t)=>t.every(gt)||t.every((e)=>N(e)[0]>=-128&&N(e)[1]<=127),Ks=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,ee=(t)=>{while(t.k==="cast"&&!Ks(t)&&t.t.k!=="void")t=t.e;return t},It=(t)=>{while(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2)t=t.e;return t},Ht=(t)=>t.k==="sym"?t.s.narrow!==void 0||I(t.t)===1:I(t.t)===1,rr=0,At=()=>"l_"+ ++rr,ir=()=>void(rr=0);class Gs{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,n){this.prog=t;this.info=e;this.alloc=s;this.compiled=n;this.def=e.def,this.ft=e.sym.t;for(let r of s.values())this.allocMask|=kt[r];for(let r of this.def.locals)if(!r.escaped&&!s.has(r))this.slots.set(r.asm,Ve(r))}fail(t){throw new Mt(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let n of t){if(!n)continue;let r=ks(n);if(r<s)e=n,s=r}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(me(t)&bs(e)&sr)===0}keeps(t,e){return(me(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=qn(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=ee(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[J("a",t.v)];case"addr":return[J("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[b("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:de},_("sbb","a"),dt("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),b("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:Y}]:[b("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),_("cma"),_("inr","a")];case"not":return[...this.g8(t.e),_("cma")];case"cast":if(Ks(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return[...this.call(t),...this.result(t,1)];case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",q|Z,80)];case"sign":return[...this.high(t.e),_("ral"),_("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=It(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let n=(r)=>Array.from({length:Math.abs(s.d)},()=>_(s.d>0?"inx":"dcx",r));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...n("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{...b("a","m"),vol:e},...n("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{...b("a","m"),vol:e}]}high(t){if(t=It(t),this.home(t)==="bc")return[b("a","b")];if(t.k==="sym"&&!Ht(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),b("a","h")]}operand(t,e,s){let n=He[t],r=ee(s),i=[];if(r.k==="num"){let c=r.v&255;if(t==="+"&&c===1&&e.length)i.push([...e,_("inr","a")]);if(t==="+"&&c===255&&e.length)i.push([...e,_("dcr","a")]);return i.push([...e,dt(n.imm,c)]),i}let o=this.home(r);if(o)return[[...e,_(n.reg,o==="bc"?"c":o)]];if(r.k==="reg"&&r.r!=="cy"&&r.r!=="zf"&&r.r!=="sp"){let c=r.r.at(-1);if(c!=="a"&&this.keeps(e,Dt[c]))return[[...e,_(n.reg,c)]]}if(r.k==="sym")i.push([...e,it("h",this.addrImm(r)),{..._(n.reg,"m"),mem:this.mem(r,1),vol:this.mem(r).vol}]);if(r.k==="deref"){let c=this.g16(r.p);i.push(this.keeps(c,Y)&&this.after(e,c)&&[...e,...c,{..._(n.reg,"m"),vol:r.t.vol}])}let a=this.g8(r);if(this.after(a,e))i.push(this.keeps(e,Zt)&&[...a,b("e","a"),...e,_(n.reg,"e")]),i.push(this.keeps(e,js)&&[...a,b("d","a"),...e,_(n.reg,"d")]),i.push([...a,_("push","psw"),...e,_("pop","d"),_(n.reg,"d")]);if(this.after(e,a))i.push([...e,_("push","psw"),...a,b("e","a"),_("pop","psw"),_(n.reg,"e")]);return i}alu(t,e,s){let n=this.operand(t,this.g8(e),s);if(He[t].comm&&ee(s).k!=="num")n.push(...this.operand(t,this.g8(s),e));return this.best(n)}byteWise({op:t,l:e,r:s}){if(t in He||t==="<<")return!0;if(t===">>")return gt(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||N(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return gt(e)&&gt(s)}byteBin(t){let{op:e,l:s,r:n}=t,r=()=>[...this.g16(t),b("a","l")];if(e in He)return this.alu(e,s,n);if(e==="<<"||e===">>"){if(n.k!=="num"){if(e===">>"&&!gt(s))return r();return[...this.pairAE(s,n),Nt(e==="<<"?"__shl8":"__shr8")]}let i=n.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),J("a",0)]:[...o,...Array.from({length:i},()=>_("add","a"))];if(gt(s))return i>7?[...this.void(s),J("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||N(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return r()}if(e==="*"){let i=[];if(n.k==="num"){let o=n.v&255,a=[...this.g8(s)],c=o.toString(2).slice(1);if(c.includes("1"))a.push(b("e","a"));for(let l of c)if(a.push(_("add","a")),l==="1")a.push(_("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(r());return this.best(i)}if(gt(s)&&gt(n))return[...this.pairAE(s,n),Nt("__div8"),...e==="%"?[b("a","d")]:[]];return r()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>_(e?"rlc":"rrc")),dt("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),n=this.g8(e),r=ee(e),i=r.k==="num"?[J("e",r.v)]:this.home(r)?[b("e",this.home(r).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,Zt)&&this.after(n,s)&&[...n,b("e","a"),...s],this.after(s,n)&&[...s,_("push","psw"),...n,b("e","a"),_("pop","psw")]])}select(t,e){let s=At(),n=At();return[...this.cond(t.c,s,!1),...e(t.a),nt("",n),_t(s),...e(t.b),_t(n)]}materialize(t){let e=At(),s=this.cond(t,e,!0),n=s.at(-1);if(n&&qt(n)&&n.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(n.op==="jc")return[...i,_("sbb","a"),dt("ani",1)];if(n.op==="jnc")return[...i,_("sbb","a"),_("inr","a")];return[...i,J("a",1),n,_("dcr","a"),_t(e)]}let r=At();return[...s,_("xra","a"),nt("",r),_t(e),J("a",1),_t(r)]}g16(t){t=It(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(N(t)[0]>=0)return[b("l","a"),J("h",0)];return[b("l","a"),_("ral"),_("sbb","a"),b("h","a")]}word(t){if(Ht(t)){let e=this.home(t);if(e&&N(t)[0]>=0)return[b("l",e),J("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&N(t)[0]>=0)s.push([...this.g16(t.p),{...b("l","m"),vol:t.t.vol},J("h",0)]);return this.best(s)}switch(t.k){case"num":return[it("h",t.v)];case"addr":return[it("h",this.addrImm(t))];case"sym":return this.home(t)?[b("h","b"),b("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol,s=[[...this.g16(t.p),{...b("a","m"),vol:e},_("inx","h"),{...b("h","m"),vol:e},b("l","a")]],n=It(t.p);if(n.k==="inc"&&n.post&&n.d===2&&this.home(n.l)==="bc")s.push([{op:"ldax",a:"b",vol:e},_("inx","b"),b("l","a"),{op:"ldax",a:"b",vol:e},_("inx","b"),b("h","a")]);let r=this.popWord(t);if(r)s.push([...r,_("xchg")]);return this.best(s)}case"reg":{if(t.r==="hl")return[{op:"nop",uses:q}];if(t.r==="sp")return[it("h",0),_("dad","sp")];return[b("h",t.r[0]),b("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),_("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return[...this.call(t),...this.result(t,2)];case"sign":return[...this.g8(t),b("l","a"),b("h","a")];case"bin":{let e=this.wordBin(t);if(gt(t)&&this.byteWise(t))e.push([...this.g8(t),b("l","a"),J("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[b("a","h"),_("cma"),b("h","a"),b("a","l"),_("cma"),b("l","a")]}inDE(t){if(t=It(t),t.k==="cast"&&I(t.t)===2){let n=t;while(n.k==="cast"&&I(n.t)===2)n=n.e;if(I(n.t)===1)t=n}if(t.k==="num")return[[it("d",t.v)]];if(t.k==="addr")return[[it("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:Z}]];let e=this.home(t);if(e==="bc")return[[b("d","b"),b("e","c")]];if(e&&N(t)[0]>=0)return[[b("e",e),J("d",0)]];let s=[[...this.g16(t),_("xchg")]];if(Ht(t)&&N(t)[0]>=0)s.push([...this.g8(t),b("e","a"),J("d",0)]);else if(Ht(t))s.push([...this.g8(t),b("e","a"),_("ral"),_("sbb","a"),b("d","a")]);else if(gt(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),b("e","a"),J("d",0)]);if(t.k==="deref"&&!Ht(t)){let n=t.t.vol;s.push([...this.g16(t.p),{...b("e","m"),vol:n},_("inx","h"),{...b("d","m"),vol:n}]);let r=this.popWord(t);if(r)s.push(r)}return s}popWord(t,e="e",s="d"){let n=It(t.p);if(n.k!=="inc"||!n.post||n.d!==2||n.l.k!=="sym"||this.home(n.l))return;let r=t.t.vol,i=this.mem(n.l);return[{op:"lhld",mem:i},{...b(e,"m"),vol:r},_("inx","h"),{...b(s,"m"),vol:r},_("inx","h"),{op:"shld",mem:i}]}two(t,e,s=!1){let n=[],r=(i,o)=>{let a=this.g16(i),c=this.g16(o);for(let l of this.inDE(o))n.push(this.keeps(a,Z)&&this.after(l,a)&&[...l,...a]),n.push(this.keeps(l,q)&&this.after(a,l)&&[...a,...l]);n.push(this.after(a,c)&&[...a,_("push","h"),...c,_("xchg"),_("pop","h")]),n.push(this.after(c,a)&&[...c,_("push","h"),...a,_("pop","d")]),n.push(this.keeps(c,Z)&&this.after(a,c)&&[...a,_("xchg"),...c,_("xchg")])};if(r(t,e),s)r(e,t);return this.best(n)}wordBin(t){let{op:e,l:s,r:n}=t,r=[],i=n.k==="num"?n.v&65535:-1,o=(a,c=a)=>[b("a","l"),_(a,"e"),b("l","a"),b("a","h"),_(c,"d"),b("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),c=(i^32768)-32768;if(Math.abs(c)<=4)r.push([...a,...Array.from({length:Math.abs(c)},()=>_(c>0?"inx":"dcx","h"))]);if((i&255)===0)r.push([...a,b("a","h"),dt("adi",i>>8),b("h","a")]);return r.push([...a,it("d",i),_("dad","d")]),r}if(this.home(It(n))==="bc")r.push([...this.g16(s),_("dad","b")]);if(this.home(It(s))==="bc")r.push([...this.g16(n),_("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&I(s.s.t)<=256&&gt(n)){let a=this.home(ee(n));r.push([...a?[b("l",a.at(-1))]:[...this.g8(n),b("l","a")],J("h",{...this.addrImm(s),part:"hi"})])}return r.push([...this.two(s,n,!0),_("dad","d")]),r}case"-":return[[...this.two(s,n),...o("sub","sbb")]];case"&":case"|":case"^":{let a=He[e];if(i<0){if(gt(n)||gt(s)){let[l,f]=gt(n)?[s,n]:[n,s],h=[b("a","l"),_(a.reg,"e"),b("l","a")];if(e!=="&")r.push([...this.two(l,f),...h])}return r.push([...this.two(s,n,!0),...o(a.reg)]),r}let c=(l,f)=>{if(e==="&"?f===255:f===0)return[];if(e==="&"&&f===0)return[J(l,0)];if(e==="|"&&f===255)return[J(l,255)];return[b("a",l),dt(a.imm,f),b(l,"a")]};return[[...this.g16(s),...c("l",i&255),...c("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,n),Nt("__shl")]];if(i>15)return[[...this.void(s),it("h",0)]];if(i>=8)r.push([...this.g8({k:"bin",op:"<<",l:s,r:T(i-8),t:w}),b("h","a"),J("l",0)]);return r.push([...this.g16(s),...Array.from({length:i},()=>_("dad","h"))]),r}case">>":{let a=N(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,n),Nt(a?"__sar":"__shr")]];let c=this.g16(s);if(i>15&&!a)return[[...this.void(s),it("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),b("l","a"),J("h",0)]];if(i===7)r.push([...c,_("dad","h"),b("l","h"),_("sbb","a"),dt("ani",1),b("h","a")]);let l=[b("a","h"),_("ora","a"),_("rar"),b("h","a"),b("a","l"),_("rar"),b("l","a")];if(i<=3)r.push([...c,...Array.from({length:i},()=>l).flat()])}else{if(i===8)r.push([...this.high(s),b("l","a"),_("ral"),_("sbb","a"),b("h","a")]);if(i>=15)r.push([...this.high(s),_("ral"),_("sbb","a"),b("l","a"),b("h","a")]);let l=[b("a","h"),_("ral"),b("a","h"),_("rar"),b("h","a"),b("a","l"),_("rar"),b("l","a")];if(i<=2)r.push([...c,...Array.from({length:i},()=>l).flat()])}return r.push([...c,J("a",Math.min(i,15)),Nt(a?"__sar":"__shr")]),r}case"*":{if(i>0){let l=i.toString(2).slice(1),f=[...this.g16(s)];if(l.includes("1"))f.push(b("d","h"),b("e","l"));for(let h of l)if(f.push(_("dad","h")),h==="1")f.push(_("dad","d"));r.push(f)}let[a,c]=gt(s)?[s,n]:[n,s];if(gt(a)){let l=this.g8(a);for(let f of this.inDE(c)){if(this.keeps(l,Z)&&this.after(f,l))r.push([...f,...l,Nt("__mul8")]);if(this.keeps(f,Y)&&this.after(l,f))r.push([...l,...f,Nt("__mul8")])}if(this.after(l,this.g16(c)))r.push([...l,_("push","psw"),...this.g16(c),_("xchg"),_("pop","psw"),Nt("__mul8")])}return r.push([...this.two(s,n,!0),Nt("__mul")]),r}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(N(s)[0]<0||N(n)[0]<0),c=this.two(s,n);if(a)return[[...c,Nt(e==="/"?"__sdiv":"__smod")]];return[[...c,Nt("__udiv"),...e==="%"?[_("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),n=this.g8(e);return this.best([this.keeps(s,Y)&&this.after(n,s)&&[...n,...s],this.keeps(n,q)&&this.after(s,n)&&[...s,...n],this.after(s,n)&&[...s,_("push","h"),...n,_("pop","h")]])}cond(t,e,s){let n=(r)=>[...r,nt(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[nt("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let r=At();return[...this.cond(t.l,r,!s),...this.cond(t.r,e,s),_t(r)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(Ks(t)||I(t.t)>=I(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:Hs[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:de},nt(s?"c":"nc",e)];if(t.r==="zf")return[nt(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&Ht(t.l))return n(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return n([...this.inc(t,0),b("a","b"),_("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return n([...this.high(t.l),dt("ani",t.r.v>>8&255)]);break}return n(this.test(t))}test(t){if(t=It(t),this.home(t)==="bc")return[b("a","b"),_("ora","c")];if(nr(t)||Ht(t))return[...this.g8(t),_("ora","a")];return[...this.g16(t),b("a","h"),_("ora","l")]}compare(t,e,s,n){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,n);if(t==="=="||t==="!="){let a=nt(t==="=="?"z":"nz",n);if(s.k==="num"&&s.v===0)return[...this.test(e),a];if(nr(e,s))return[...this.best([this.alu("cmp",e,s),ee(s).k!=="num"&&this.alu("cmp",s,e)]),a];let c=[];if(s.k==="num"){let l=this.g16(e),f=s.v&65535;if(f<256)c.push([...l,b("a","l"),dt("xri",f),_("ora","h")]);if(f===65535)c.push([...l,b("a","h"),_("ana","l"),_("inr","a")]);if(65536-f<=3)c.push([...l,...Array.from({length:65536-f},()=>_("inx","h")),b("a","h"),_("ora","l")]);c.push([...l,it("d",-f),_("dad","d"),b("a","h"),_("ora","l")])}else{let l=It(s).k==="addr"?s:e,f=l===s?e:s,[h,u]=this.halves(l,"xri");if(h)c.push([...this.g16(f),b("a","l"),h,b("l","a"),b("a","h"),u,_("ora","l")]);c.push([...this.two(e,s,!0),b("a","l"),_("xra","e"),b("l","a"),b("a","h"),_("xra","d"),_("ora","l")])}return[...this.best(c),a]}if(s.k==="num"&&(t===">"||t==="<=")){let a=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===a)return t===">"?this.void(e):[...this.void(e),nt("",n)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let r=e.t.k==="int"&&e.t.signed&&(N(e)[0]<0||N(s)[0]<0);if(gt(e)&&gt(s)){let a=[];if(t==="<"||t===">=")a.push([...this.alu("cmp",e,s),nt(t==="<"?"c":"nc",n)]);else a.push([...this.alu("cmp",s,e),nt(t===">"?"c":"nc",n)]);return this.best(a)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,n);let i=this.byteCompare(t,e,s,n),o=this.wideCompare(t,e,s,n,r);return i?this.best([i,o]):o}halves(t,e,s=e){let n=It(t);if(n.k!=="addr"||n.s.local)return[void 0,void 0];let r=this.addrImm(n);return[{op:e,imm:{...r,part:"lo"}},{op:s,imm:{...r,part:"hi"}}]}byteCompare(t,e,s,n){let r=(p)=>{if(gt(p))return{b:p,k:0};let m=It(p);if(m.k!=="bin"||m.op!=="+"&&m.op!=="-"||m.r.k!=="num"||!gt(m.l))return;let k=((m.r.v&65535^32768)-32768)*(m.op==="-"?-1:1);if(Math.abs(k)>255||k<0&&!(p.t.k==="int"&&p.t.signed))return;return{b:m.l,k}},i=r(e),o=r(s);if(!i||!o||i.k===0&&o.k===0)return;let a=i.k-o.k;if(Math.abs(a)>255)return;let c=At(),l=nt("c",a>0===(t==="<")?c:n),f=[...this.g8(i.b)];if(a!==0)f.push(dt(a>0?"adi":"sui",Math.abs(a)),l);let h=(p)=>{if(!p)return!1;let m=0;for(let k of p){if(k===l)return m===0;if(k.op==="push")m++;if(k.op==="pop")m--}return!0},u=this.operand("cmp",f,o.b).filter(h);if(!u.length)return;return[...this.best(u),nt(t==="<"?"c":"nc",n),_t(c)]}wideCompare(t,e,s,n,r){if(s.k==="num"){if(r&&s.v===0)return[...Ht(ee(e))&&N(ee(e))[0]<0&&N(e)[0]>=-128&&N(e)[1]<=127?this.g8(e):this.high(e),_("ora","a"),nt(t==="<"?"m":"p",n)];let h=this.g16(e),u=r?[b("a","h"),dt("xri",128),b("h","a")]:[],p=(s.v^(r?32768:0))&65535;if(p===0)return t==="<"?this.void(e):[...this.void(e),nt("",n)];let m=[[...h,...u,it("d",-p),_("dad","d"),nt(t==="<"?"nc":"c",n)]],k=nt(t==="<"?"c":"nc",n);if(m.push([...h,...u,b("a","l"),dt("sui",p),b("a","h"),dt("sbi",p>>8),k]),(p&255)===0)m.push([...this.high(e),...r?[dt("xri",128)]:[],dt("cpi",p>>8),k]);return this.best(m)}let i=this.two(e,s),o=nt(t==="<"?"c":"nc",n),a=(h,u,p=this.two(h,u))=>[...p,b("a","l"),_("sub","e"),b("a","h"),_("sbb","d"),o];if(!r){let[h,u]=this.halves(s,"sui","sbi");return this.best([a(e,s,i),h&&[...this.g16(e),b("a","l"),h,b("a","h"),u,o]])}let c=-Math.min(N(e)[0],N(s)[0]),l=c<=3&&Math.max(N(e)[1],N(s)[1])+c<=65535,f=(h)=>D("+",O(h,w),T(c,w),w);return this.best([[...i,Nt("__scmp"),o],l&&a(f(e),f(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!ht(t))return[];let e=At();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),_t(e)]}}if(!ht(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return Ht(t)?this.g8(t):this.g16(t);return Bt(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:Y|Z|q|pt,extra:s}}longOp({op:t,l:e,r:s}){let{name:n,r,extra:i}=Yi[t];if(!s)return[...this.g16(e),this.longCall(n,q,i)];if(r==="count")return[...this.shiftArgs(e,s),this.longCall(n,q|Y,i)];return[...this.two(e,s),this.longCall(n,q|Z,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let n=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[b("b","h"),b("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),Nt(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...n(e),_("xchg"),...n(s)]}divmod(t){let e=(s,n)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let r=this.home(s);if(Ht(s))return[...n?[]:[b("a","l")],r?b(r,"a"):{op:"sta",mem:this.mem(s)}];if(r)return n?[b("c","a"),J("b",0)]:[b("b","h"),b("c","l")];return[...n?[b("l","a"),J("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&gt(t.l)&&gt(t.r))return[...this.pairAE(t.l,t.r),Nt("__div8"),...e(t.q,!0),b("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),Nt(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...Ht(t.m)?[b("a","e"),...e(t.m,!0)]:[_("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r:n}=t,r=Ht(s),i=()=>e===0?[]:r?e===1?[]:this.extend(s):e===1?[b("a","l")]:[];if(s.k==="reg")return[...this.toReg(n,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=ee(n);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[J(o,a.v)];return[...this.g8(n),b(o,"a"),...i()]}if(o==="bc"){let u=It(n);if(e===0&&u.k==="num")return[it("b",u.v)];if(e===0&&u.k==="addr")return[it("b",this.addrImm(u))];if(e===0&&Ht(It(n.k==="cast"?n.e:n))&&gt(n))return[...this.g8(n),b("c","a"),J("b",0)];if(e===0&&u.k==="deref"&&!Ht(u))return this.popWord(u,"c","b")??[...this.g16(u.p),{...b("c","m"),vol:u.t.vol},_("inx","h"),{...b("b","m"),vol:u.t.vol}];return[...this.g16(n),b("b","h"),b("c","l"),...i()]}if(s.k==="sym"){let u=this.mem(s);return r?[...this.g8(n),{op:"sta",mem:u},...i()]:[...this.g16(n),{op:"shld",mem:u},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let c=s.t.vol,l=It(s.p),f=(u)=>({...b("m",u),vol:c});if(r){let u=this.g8(n),p=[],m=this.g16(l);if(this.home(l)==="bc")p.push([...u,{op:"stax",a:"b",vol:c}]);if(l.k==="inc"&&l.post&&Math.abs(l.d)===1){let k=l.d>0?"inx":"dcx";if(this.home(l.l)==="bc")p.push([...u,{op:"stax",a:"b",vol:c},_(k,"b")]);else if(l.l.k==="sym")p.push([...u,{op:"lhld",mem:this.mem(l.l)},f("a"),_(k,"h"),{op:"shld",mem:this.mem(l.l)}])}if(e===0&&a.k==="num")p.push([...m,{...J("m",a.v),vol:c}]);if(e===0&&this.home(a)&&!p.length)p.push([...m,f(this.home(a).at(-1))]);return p.push(this.keeps(u,q)&&this.after(m,u)&&[...m,...u,f("a")]),p.push(this.keeps(m,Y)&&this.after(u,m)&&[...u,...m,f("a")]),p.push(this.keeps(m,Zt)&&this.after(u,m)&&[...u,b("e","a"),...m,f("e"),...e?[b("a","e")]:[]]),p.push(this.keeps(u,Z)&&this.after(m,u)&&[...m,_("xchg"),...u,{op:"stax",a:"d",vol:c}]),p.push(this.after(u,m)&&[...u,_("push","psw"),...m,_("pop","psw"),f("a")]),p.push(this.after(m,u)&&[...m,_("push","h"),...u,_("pop","h"),f("a")]),[...this.best(p),...i()]}let h=It(n);if(e===0&&h.k==="num")return[...this.g16(l),{...J("m",h.v),vol:c},_("inx","h"),{...J("m",h.v>>8),vol:c}];if(e===0&&h.k==="addr"){let u=this.addrImm(h);return[...this.g16(l),{...J("m",{...u,part:"lo"}),vol:c},_("inx","h"),{...J("m",{...u,part:"hi"}),vol:c}]}if(e===0&&this.home(h)==="bc")return[...this.g16(l),f("c"),_("inx","h"),f("b")];return[...this.two(l,n),f("e"),_("inx","h"),f("d"),...e?[_("xchg")]:[],...i()]}inc(t,e){let{l:s,d:n,post:r}=t,i=Ht(s),o=Math.abs(n),a=(m,k,E={})=>Array.from({length:o},()=>({..._(m?n>0?"inr":"dcr":n>0?"inx":"dcx",k),...E})),c=(m)=>e===0?m:i?e===1?m:[...m,...this.extend(s)]:e===1?[...m,b("a","l")]:m,l=this.home(s),f=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let m=(y,d={})=>({...b("a",y),...d});if(l){if(o>2){if(e&&r)return c([b("e",l),b("a","e"),dt("adi",n),b(l,"a"),b("a","e")]);return c([b("a",l),dt("adi",n),b(l,"a")])}if(!e)return a(!0,l);return c(r?[m(l),...a(!0,l)]:[...a(!0,l),m(l)])}let k,E={vol:f};if(s.k==="sym"){let y=this.mem(s,1);if(E={vol:f,mem:y},o>2){if(e&&r)return c([{op:"lda",mem:y},b("e","a"),dt("adi",n),{op:"sta",mem:y},b("a","e")]);return c([{op:"lda",mem:y},dt("adi",n),{op:"sta",mem:y}])}k=[it("h",this.addrImm(s))]}else if(s.k==="deref")k=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[...k,...a(!0,"m",E)];return c(r?[...k,m("m",E),...a(!0,"m",E)]:[...k,...a(!0,"m",E),m("m",E)])}if(l){let m=[b("h","b"),b("l","c")],k=o<=4?a(!1,"b"):[b("a","c"),dt("adi",n),b("c","a"),b("a","b"),dt("aci",n>>8),b("b","a")];if(!e)return k;return c(r?[...m,...k]:[...k,...m])}if(s.k!=="sym")return this.fail("internal error: increment target");let h=this.mem(s),u=o<=4?a(!1,"h"):[it("d",n),_("dad","d")],p=[{op:"lhld",mem:h},...u,{op:"shld",mem:h}];if(!e||!r)return c(p);if(o<=2)return c([...p,...Array.from({length:o},()=>_(n>0?"dcx":"inx","h"))]);return c([...p,it("d",-n),_("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let n=e.t.vol,r=He[s],i=this.g16(e.p),o=ee(t.r),a={...b("a","m"),vol:n},c={...b("m","a"),vol:n},l=[],f=o.k==="num"?dt(r.imm,o.v):this.home(o)?_(r.reg,this.home(o).at(-1)):void 0;if(f){if(this.home(It(e.p))==="bc")l.push([{op:"ldax",a:"b",vol:n},f,{op:"stax",a:"b",vol:n}]);l.push([...i,a,f,c])}let h=this.g8(o);if(r.comm)l.push(this.keeps(i,Y)&&this.after(h,i)&&[...h,...i,{..._(r.reg,"m"),vol:n},c]);return l.push(this.keeps(i,Zt)&&this.after(h,i)&&[...h,b("e","a"),...i,a,_(r.reg,"e"),c]),l.push(this.after(h,i)&&[...h,_("push","psw"),...i,_("pop","d"),a,_(r.reg,"d"),c]),this.best(l)}copy(t){let{l:e,r:s,n}=t,r=()=>{let a=(n>>8)+(n&255?1:0),c=[...this.two(e,s),it("b",a<<8|n&255),{...Nt("__copy"),extra:39*n}];if(!this.allocMask)return c;let l=++this.saveIds;return[{op:"save",id:l,list:["bc"]},...c,{op:"restore",id:l,list:["bc"],ret:0}]},i=()=>{if(n>8)return;let a=this.two(e,s);for(let c=0;c<n;c++)a.push(_("ldax","d"),b("m","a"),...c<n-1?[_("inx","h"),_("inx","d")]:[]);return a},o=()=>{if(n>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(l,f,h)=>({...this.addrImm(l,f),size:h}),c=[];for(let l=0;l+1<n;l+=2)c.push({op:"lhld",mem:a(s,l,2)},{op:"shld",mem:a(e,l,2)});if(n%2)c.push({op:"lda",mem:a(s,n-1,1)},{op:"sta",mem:a(e,n-1,1)});return c};return this.best([r(),i(),o()])}toReg(t,e){let s=kt[e];if(e.length===1){let r=ee(t);if(e==="a")return this.g8(t);if(r.k==="num")return[J(e,r.v)];if(r.k==="reg"&&r.r===e)return[{op:"nop",uses:s}];if(this.home(r))return[b(e,this.home(r).at(-1))];return[...this.g8(t),b(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let n=It(t);if(n.k==="num")return[it("b",n.v)];if(n.k==="addr")return[it("b",this.addrImm(n))];if(this.home(n)==="bc"||n.k==="reg"&&n.r==="bc")return[{op:"nop",uses:jt}];if(gt(t))return this.best([[...this.g8(t),b("c","a"),J("b",0)],[...this.g16(t),b("b","h"),b("c","l")]]);return[...this.g16(t),b("b","h"),b("c","l")]}result(t,e){let s=_s(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(I(t.ft.ret)===1){let r=s==="a"?[]:s==="cy"?[_("sbb","a"),dt("ani",1)]:[b("a",s.at(-1))];return e===1?r:[...r,...this.extend(t)]}if(e===1)return[b("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[_("xchg")]:[b("h",s[0]),b("l",s[1])]}call(t){let{f:e,ft:s}=t,n=er(s,e),r=e&&this.compiled.get(e),i=e?this.prog.byName.get(e)?.scc===this.info.scc:this.info.recursive,o=this.info.recursive&&i,a=s.params.length,c=t.args.slice(a).reverse().flatMap((M)=>[...this.g16(M),_("push","h")]),l=t.args.length-a,f=t.args.slice(0,a).map((M,v)=>{let z=n[v],R=I(s.params[v].t)===1,j=R?[...this.g8(M),_("push","psw")]:[...this.g16(M),_("push","h")];if("slot"in z){if(!z.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let L={sym:z.slot.asm,n:0,size:R?1:2},F={op:R?"sta":"shld",mem:L};return{code:[...R?this.g8(M):this.g16(M),F],push:j,pop:[_("pop",R?"psw":"h"),F],target:$e,bc:!1}}let{r:ct}=z,lt=R?ct==="a"?[_("pop","psw")]:(()=>{let L="bc".includes(ct)?"b":"de".includes(ct)?"d":"h";return ct===L?[_("pop",L)]:[_("pop",L),b(ct,L)]})():[_("pop",{hl:"h",de:"d",bc:"b"}[ct])];return{code:this.toReg(M,ct),push:j,pop:lt,target:kt[ct],bc:(kt[ct]&jt)!==0}});if(t.p){let M={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},v=this.g16(t.p);f.push({code:[...v,M],push:[...v,_("push","h")],pop:[_("pop","h"),M],target:$e,bc:!1})}let h=(M)=>{let v=o?M.filter((R)=>R.target===$e&&!t.p):[];if(v.length)v.push(...M.filter((R)=>!v.includes(R)));let z=M.filter((R)=>!v.includes(R));for(;;){let R=[],j=z.slice();while(j.length){let lt=j.findIndex((L)=>[...j,...v].every((F)=>{if(F===L)return!0;let ft=v.includes(F)?F.pop:F.code;return(me(L.code)&F.target)===0&&(me(ft)&bs(L.code))===0}));if(lt<0)break;R.unshift(...j.splice(lt,1))}if(!j.length){let lt=[...v.filter((L)=>L.target===$e),...v.filter((L)=>L.target!==$e)];return[...[...lt].reverse().flatMap((L)=>L.push),...lt.flatMap((L)=>L.pop),...R.flatMap((L)=>L.code)]}let ct=j.reduce((lt,L)=>ks(L.code)>ks(lt.code)?L:lt);v.push(ct),z=z.filter((lt)=>lt!==ct)}},u=this.pins,p=[];n.forEach((M)=>{if("r"in M)u|=kt[M.r];else if(M.slot)p.push(M.slot.asm)});let m=e?.at,k=s.clobbers!==void 0?s.clobbers|pt:r&&!o?r.defs:re,E=_s(s);if(E)k|=kt[E];if(l)k|=Z|(E?0:q);let y={op:"call",to:t.p?"__jump":m!==void 0?Ct(m):e.asm,uses:u,defs:k,reenters:o,argSlots:p,extra:60,stackArgs:l>0},d=()=>{if(l>4&&(!E||E==="hl"||E==="a"))return[_("xchg"),it("h",l*2),_("dad","sp"),_("sphl"),_("xchg")];if(!E||E==="hl"||E==="a")return Array.from({length:l},()=>_("pop","d"));return Array.from({length:l*2},()=>_("inx","sp"))},x=o?[...this.slots.keys()]:[],g=h(f);if(l&&me(c)&bs(g)&sr)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let C=[...c,...g],A=E?kt[E]&~jt:0,W=this.allocMask&&((me(C)|k)&this.allocMask)!==0;if(!W&&!x.length)return[...C,y,...d()];let et=++this.saveIds,P=(M,v,z)=>[...M,{op:"save",id:et,list:z},...v,y,...d(),{op:"restore",id:et,list:z,ret:A}],K=t.args.some((M)=>this.changesBC(M))||t.p&&this.changesBC(t.p);if(!W)return P([],C,x);if(x.push("bc"),!K)return P([],C,x);if(l)throw new ge;if(x.length>1)throw new ge;if(!f.filter((M)=>M.bc).length)return P(C,[],x);if(f.length===1&&!t.p){let M=I(s.params[0].t)===1,v=n[0].r;if(M)return P(this.g8(t.args[0]),[b(v,"a")],x);return P(this.g16(t.args[0]),[b("b","h"),b("c","l")],x)}throw new ge}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||Bt(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return Bt(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?kt[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((n,r)=>{if(n.k!=="expr"&&n.k!=="asm"){s=0,e.push(...this.stmt(n));return}let i=n.k==="expr"&&n.e.k==="assign"&&n.e.l.k==="reg"?kt[n.e.l.r]:0,o=n.k==="asm"||!i&&n.e.k==="call",a=i?s&~i:0;if(!o&&n.k==="expr"&&(i||this.regsRead(n.e)))for(let f=r+1;f<t.length;f++){let h=t[f];if(h.k!=="expr"||h.e.k!=="assign")break;let u=this.regsRead(h.e.r);if(!u)break;a|=u&~i}this.pins=o?s:0;let c=n.k==="expr"?this.void(n.e):this.stmt(n);this.pins=0;let l=me(c)&a&~pt;if(l){let f=[[Y,"psw"],[q,"h"],[Z,"d"],[jt,"b"]],h=f.filter(([u])=>l&u).map(([,u])=>u);if(f.some(([u])=>l&u&&i&u))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...h.map((u)=>_("push",u)),...c,...[...h].reverse().map((u)=>_("pop",u))]))}else e.push(...this.mark(c));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=At());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=At(),s=this.mark(this.cond(t.c,e,!1)),n=this.stmt(t.a);if(!t.b)return[...s,...n,_t(e)];let r=At();return[...s,...n,...this.mark([nt("",r)]),_t(e),...this.stmt(t.b),_t(r)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=At(),s=At(),n=At();this.breaks.push(n),this.continues.push(s);let r=this.inLoop(()=>[_t(e),...this.stmt(t.body),_t(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...r,_t(n)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=_s(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[nt("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([nt("",this.breaks.at(-1))]);case"continue":return this.mark([nt("",this.continues.at(-1))]);case"goto":return this.mark([nt("",this.caseLabel(t.name))]);case"label":return[_t(this.caseLabel(t.name))];case"case":return[_t(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=_s(this.ft);return t?kt[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),_("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,n){let r=At(),i=At(),o=e?At():i,a=At();this.breaks.push(a),this.continues.push(o);let c=!t||t.k==="num"&&t.v!==0,l=this.inLoop(()=>[_t(r),...this.stmt(s),...e?[_t(o),...this.mark(this.void(e))]:[],_t(i),...this.mark(c?[nt("",r)]:this.cond(t,r,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...n||c?[]:this.mark([nt("",i)]),...l,_t(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=It(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let r=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":r<i,"<=":r<=i,">":r>i,">=":r>=i,"==":r===i,"!=":r!==i}[t.c.op]}switch(t){let e=At();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let n=t.def?this.caseLabel(t.def):e,[r,i]=N(t.e),o=t.cases.filter((h)=>h.v>=r&&h.v<=i).map((h)=>({v:h.v,to:this.caseLabel(h.label)})),a=[],c=o.map((h)=>h.v),l=Math.min(...c),f=Math.max(...c);if(o.length>=7&&f-l<128&&o.length*2>=f-l+1){let h=At(),u=Array.from({length:f-l+1},(p,m)=>o.find((k)=>k.v===l+m)?.to??n);if(this.tables.push({label:h,targets:u}),gt(t.e)){if(a.push(...this.g8(t.e)),l)a.push(dt("sui",l));if(!(r>=l&&i<=f))a.push(dt("cpi",f-l+1),nt("nc",n));a.push(b("l","a"),J("h",0))}else a.push(...this.g16(t.e),it("d",-l),_("dad","d"),b("a","h"),_("ora","a"),nt("nz",n),b("a","l"),dt("cpi",f-l+1),nt("nc",n));a.push(_("dad","h"),it("d",{sym:h,n:0}),_("dad","d"),b("e","m"),_("inx","h"),b("d","m"),_("xchg"),{op:"pchl",targets:u})}else if(gt(t.e)||r>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let h of o)a.push(dt("cpi",h.v),nt("z",h.to));a.push(nt("",n))}else{a.push(...this.g16(t.e));let h=0;for(let u of o){let p=(h-u.v&65535^32768)-32768;if(Math.abs(p)<=4)for(let m=0;m<Math.abs(p);m++)a.push(_(p>0?"inx":"dcx","h"));else a.push(it("d",p),_("dad","d"));h=u.v,a.push(b("a","h"),_("ora","l"),nt("z",u.to))}a.push(nt("",n))}return[...this.mark(a),...s,_t(e)]}asm(t){let e=++this.asmBlocks,s=new Map,n=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let r=[];for(let i of n){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)r.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(p)=>s.get(p.toLowerCase())??p),i=i.replace(/\u0001(\d+)\u0002/g,(p,m)=>{let k=t.args[+m];return k.k==="num"?Ct(k.v):ds(this.addrImm(k))});let[,a,c]=/^(\S+)\s*(.*)$/.exec(i),l=a.toLowerCase(),f=c.split(",").map((p)=>p.trim()),h=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(l),u={op:h?l:"raw",asm:i};if(h){if(f[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(l))u.a=f[0].toLowerCase();if(l==="mvi"||l==="lxi")u.a=f[0].toLowerCase();if(l==="mov")u.b=f[1]?.toLowerCase();if(l==="jmp"||/^j/.test(l))u.to=f[0];if(l==="call"){u.to=f[0],u.uses=re;let p=[...this.compiled.values()].find((m)=>m.info.sym.asm.toLowerCase()===f[0].toLowerCase());u.defs=p?p.defs|pt:re}if(l==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(l))u.uses=re}r.push(u)}if(this.allocMask&&r.some((i)=>Rt(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...r,{op:"restore",id:i,list:["bc"],ret:re&~jt}]}return r}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],n=er(this.ft,e.sym),r=n.reduce((f,h)=>f|("r"in h?kt[h.r]:0),0),i=(f)=>f==="a"?0:f.length===1?1:["hl","de","bc"].indexOf(f)+2,o=t.params.map((f,h)=>({s:f,p:n[h]})).filter((f)=>"r"in f.p).sort((f,h)=>i(f.p.r)-i(h.p.r));for(let{s:f,p:h}of o){let u=this.alloc.get(f),p={sym:f.asm,n:0,size:I(f.t)};if(u){if(u===h.r)continue;if(kt[u]&r)throw new ge;if(u==="bc")s.push(b("b",h.r[0]),b("c",h.r[1]));else s.push(b(u,h.r))}else if(h.r.length===1)s.push(...h.r==="a"?[]:[b("a",h.r)],{op:"sta",mem:p});else if(h.r==="hl")s.push({op:"shld",mem:p});else if(h.r==="de")s.push(_("xchg"),{op:"shld",mem:p});else s.push(b("h","b"),b("l","c"),{op:"shld",mem:p})}t.params.forEach((f,h)=>{let u=this.alloc.get(f);if(!u||"r"in n[h])return;if(kt[u]&r)throw new ge;let p={sym:f.asm,n:0,size:I(f.t)};if(u==="bc")s.push({op:"lhld",mem:p},b("b","h"),b("c","l"));else s.push({op:"lda",mem:p},b(u,"a"))});let{va:a}=t;if(a)if(s.push(it("h",2),_("dad","sp")),this.alloc.has(a))s.push(b("b","h"),b("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let c=e.frame;if(c)if(this.exit=At(),s.push(it("h",-c.size),_("dad","sp"),_("sphl")),this.alloc.has(c.fp))s.push(b("b","h"),b("c","l"));else s.push({op:"shld",mem:{sym:c.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let l=this.retUses();if(c){let f=this.ft.wide,h=!f&&(l&q)!==0,u={sym:"__lret",n:0,size:2};if(f)s.push(_t(this.exit),{op:"shld",mem:u},it("h",c.size),_("dad","sp"),_("sphl"),{op:"lhld",mem:u});else s.push(_t(this.exit),...h?[_("xchg")]:[],it("h",c.size),_("dad","sp"),_("sphl"),...h?[_("xchg")]:[])}return s.push({op:"ret",uses:l}),s}}var we=(t)=>X(t.t)||Bt(t).some(we),or=(t)=>t.k==="sym"||t.k==="deref",Vs=(t)=>t.k==="num",lr={k:"cast",t:Lt,e:T(0)},ie=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):lr,Jt=(t,e)=>ie([...t,e]),Et=(t,e)=>({k:"assign",t:t.t,l:t,r:O(e,t.t)}),Ue=(t)=>N(t)[0]>=0&&N(t)[1]<=65535,ar=(t)=>N(t)[0]>=-32768&&N(t)[1]<=32767;function Zs(t,e,s=w){let n=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:n}:{k:"deref",p:D("+",O(t.p,w),T(e),w),t:n}}var vt=(t)=>Zs(t,0),yt=(t,e)=>Zs(t,2,e),ye=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:w}:O(t.p,w);function ce(t,e){if(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2)return ce(t.e,e);if(e.k==="cast"&&I(e.t)===2&&I(e.e.t)===2)return ce(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return ce(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&ce(t.l,e.l)&&ce(t.r,e.r)}function fr(t){if(!X(t.ret)&&!t.params.some((e)=>X(e.t)))return t;return{...t,params:t.params.flatMap((e)=>X(e.t)?[{t:w},{t:w}]:[e]),...X(t.ret)?{ret:w,wide:!0}:{}}}var cr=new WeakMap,Ki={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class ur{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let n=(r)=>void(r.k==="addr"&&this.taken.add(r.s));G(t.body,n)}temp(t){let e=X(t)?"long":String(I(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;if(this.used.set(e,n+1),!s[n])this.own.add(s[n]=this.newTemp(t));return{k:"sym",s:s[n],off:0,t}}constant(t,e){let s=cr.get(this.unit);if(!s)cr.set(this.unit,s=new Map);let n=t>>>0,r=s.get(n);if(!r)r={name:"",asm:this.unit.asmName(`long_${n.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:n>>>i&65535}))},s.set(n,r),this.unit.globals.push(r),this.own.add(r);return this.own.add(r),{k:"sym",s:r,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!ht(r)||r.k==="cast"&&I(r.t)===2&&I(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(w);return{pre:[Et(n,e)],at:{...t,p:{...n}}}}mayAlias(t,e){for(let n of[t,e])if(n.k==="sym"&&this.own.has(n.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let r=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...r.pre],at:r.at}}if(t.k==="cast"&&X(t.e.t))return this.place(t.e,e,s);if(or(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let n=this.temp(t.t);return{pre:this.into(n,t),at:n}}lop(t,e,s){return{k:"lop",op:t,l:ye(e),r:s,t:Lt}}copy(t,e){return ce(t,e)?[]:[Et(vt(t),vt(e)),Et(yt(t),yt(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),n=t.k==="assign"?t.r:t.k==="inc"?D("+",s,T(t.d,t.t),t.t):D(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,n)],at:s}}into(t,e){switch(e.k){case"num":return[Et(vt(t),T(e.v&65535,w)),Et(yt(t),T(e.v>>>16,w))];case"sym":case"deref":{if(ce(e,t))return[];let{pre:s,at:n}=this.stable(e);return[...s,...this.copy(t,n)]}case"cast":{if(X(e.e.t))return this.into(t,e.e);let s=O(this.value(e.e),w);if(N(e.e)[0]>=0)return[Et(vt(t),s),Et(yt(t),T(0,w))];let n=t.t.vol?this.temp(w):vt(t);return[Et(n,s),...t.t.vol?[Et(vt(t),n)]:[],Et(yt(t),{k:"sign",e:{...n,t:B},t:w})]}case"assign":case"rmw":{let{pre:s,at:n}=this.store(e);return[...s,...this.copy(t,n)]}case"inc":{if(!e.post){let{pre:r,at:i}=this.store(e);return[...r,...this.copy(t,i)]}let{pre:s,at:n}=this.stable(e.l);return[...s,...this.copy(t,n),...this.store({...e,l:n,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:ie(this.into(t,e.a)),b:ie(this.into(t,e.b)),t:Lt}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:vt(t),hi:yt(t),t:Lt}];let s=this.temp(t.t);return[{k:"lcall",e,lo:vt(s),hi:yt(s),t:Lt},...this.copy(t,s)]}operand(t,e,s){t=O(this.value(t),s);let n=!ht(t);if(Xt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||I(i.s.t)>2)))n=!1}),n)return{pre:[],v:t};let r=this.temp(s);return{pre:[Et(r,t)],v:{...r}}}shift(t,e){let{op:s,l:n,r}=e,i=St(e.t),o=s===">>"&&!i?"u>>":s;if(r.k!=="num"){let f=this.operand(r,t,tt);return[...f.pre,...this.into(t,n),this.lop(o,t,f.v)]}let a=r.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(n),...this.into(t,T(0,e.t))];a=31}if(a<16)return[...this.into(t,n),...a?[this.lop(o,t,T(a,tt))]:[]];let{pre:c,at:l}=this.place(n,!0);if(s==="<<")return[...c,Et(yt(t),D("<<",vt(l),T(a-16),w)),Et(vt(t),T(0,w))];if(!i)return[...c,Et(vt(t),D(">>",yt(l),T(a-16),w)),Et(yt(t),T(0,w))];return[...c,Et(vt(t),D(">>",yt(l,B),T(a-16),B)),Et(yt(t),{k:"sign",e:yt(l,B),t:w})]}arith(t,e){let{op:s,t:n}=e,{l:r,r:i}=e,o=St(n);if(s==="*"&&(Ue(r)&&Ue(i)||ar(r)&&ar(i))){let h=Ue(r)&&Ue(i),u=h?w:B;return this.fetch(t,{k:"mulw",l:this.value(O(r,u)),r:this.value(O(i,u)),signed:!h,t:w})}let a=(h)=>or(h)||Ue(h);if("+*&|^".includes(s)&&i.k!=="num"&&a(r)&&!a(i)&&!ht(r)&&!ce(r,t))[r,i]=[i,r];if("&|^".includes(s)&&Vs(i)){let h=i.v,u=(p,m)=>{if(m===(s==="&"?65535:0))return[];return[Et(p,s==="&"&&m===0?T(0,w):D(s,p,T(m,w),w))]};return[...this.into(t,r),...u(vt(t),h&65535),...u(yt(t),h>>>16)]}if("+-".includes(s)&&Vs(i)){let h=(s==="+"?i.v:-i.v)|0;if(Math.abs(h)<=65535){let u=this.into(t,r);if(Math.abs(h)===1)return[...u,this.lop(h>0?"++":"--",t)];return h?[...u,this.lop(h>0?"+w":"-w",t,T(Math.abs(h),w))]:u}}else if("+-&|^".includes(s)&&Ue(i)){let h=this.operand(O(i,w),t,w),u=[...h.pre,...this.into(t,r)];if(s==="+"||s==="-")return[...u,this.lop(s+"w",t,h.v)];return[...u,Et(vt(t),D(s,vt(t),h.v,w)),...s==="&"?[Et(yt(t),T(0,w))]:[]]}if(s==="*"&&Vs(i)){let h=i.v>>>0;if(h===0)return[...this.effects(r),...this.into(t,i)];let u=h.toString(2).slice(1),p=u.split("1").length-1;if(u.length+p<=5){let m=this.temp(t.t),k=[...this.into(t,r),...this.copy(m,t)];for(let E of u)if(k.push(this.lop("+",t,ye(t))),E==="1")k.push(this.lop("+",t,ye(m)));return k}}let c=this.place(i,!ht(r)),l="/%".includes(s)&&!o?"u"+s:s;if(ce(r,t)||!this.mayAlias(c.at,t))return[...c.pre,...this.into(t,r),this.lop(l,t,ye(c.at))];let f=this.temp(t.t);return[...c.pre,...this.into(f,r),this.lop(l,f,ye(c.at)),...this.copy(t,f)]}compare(t,e,s){let n=St(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let f=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(f===0)return Jt(this.effects(e),T(t==="=="?1:0));let{pre:h,at:u}=this.place(f===4294967295?e:e.l,!0),p=[f&65535?D("&",vt(u),T(f&65535,w),w):void 0,f>>>16?D("&",yt(u),T(f>>>16,w),w):void 0],[m,k]=p.filter((E)=>E!==void 0);return Jt(h,xt(t,k?{k:"bin",op:"|",l:m,r:k,t:w}:m,T(0,w)))}let{pre:c,at:l}=this.place(e,!0);return Jt(c,{k:t==="=="?"land":"lor",l:xt(t,vt(l),T(a,w)),r:xt(t,yt(l),T(o,w)),t:B})}if(a===0&&(t==="<"||t===">=")){let c=n?B:w,{pre:l,at:f}=this.place(e,!0);return Jt(l,xt(t,yt(f,c),T(o,c)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let r=this.place(e,!ht(s)),i=this.place(s,!0);return Jt([...r.pre,...i.pre],{k:"cmp",op:t,l:O({k:"lcmp",l:ye(r.at),r:ye(i.at),signed:n,t:Ge},B),r:T(0),t:B})}call(t){let e=[],s=t.args.flatMap((r,i)=>{if(!X(r.t))return[this.value(r)];let o=t.args.some((c,l)=>l!==i&&ht(c))||!!(t.p&&ht(t.p)),a=this.place(r,!o,!0);return e.push(...a.pre),[vt(a.at),yt(a.at)]}),n=fr(t.ft);return Jt(e,{...t,ft:n,p:t.p&&this.value(t.p),args:s,t:n.ret})}cond(t){if(!we(t))return t;if(X(t.t))return this.compare("!=",t,T(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return O(vt(t),e);if(t.k==="deref")return O({...t,p:this.value(t.p),t:t.t.vol?{...w,vol:!0}:w},e);if(t.k==="cast")return X(t.e.t)?this.low(t.e,e):O(this.value(t.e),e);if(t.k==="call"){let r=this.call(t);return O(r,e)}if(t.k==="comma")return Jt(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let r=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(r>=16){let a=St(t.t)?B:w;return Jt(i,O(D(">>",yt(o,a),T(r-16),a),e))}if(r===8)return Jt(i,O(Zs(o,1),e))}let{pre:s,at:n}=this.place(t,!0);return Jt(s,O(vt(n),e))}value(t){if(!we(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return ie([...this.effects(t.e),lr]);return X(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return X(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return xe(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:ie(this.effects(t.a)),b:ie(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return Jt(this.effects(t.l),t.t.k==="void"?ie(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!X(t.ct))break;let{pre:s,at:n}=this.stable(t.l);return Jt(s,Et(n,e(O(D(t.op,O(n,t.ct),t.r,t.ct),t.l.t))))}}return _e(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),n=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(n<0)throw Error("internal error: long divmod");let r=s[n];return s[n]={...r,op:r.op+"r"},[...s,...this.into(t.m,{k:"sym",s:Ki,off:0,t:t.m.t})]}effects(t){if(!we(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!X(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:ie(this.effects(t.a)),b:ie(this.effects(t.b)),t:Lt}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return ht(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.cond(r)),n=(r)=>(this.used.clear(),we(r)?ie(this.effects(r)):r);switch(t.k){case"expr":return we(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&n(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!we(t.e))return t;if(!X(t.e.t))return{...t,e:this.value(t.e)};let{pre:r,at:i}=this.place(t.e,!0);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:vt(i),r:yt(i),t:w}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!X(t.e.t)){let c=this.value(t.e);return{...t,e:c,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),n=e.map((c)=>({k:"expr",e:c})),r=[...new Set(t.cases.map((c)=>c.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((c)=>({...c,v:c.v&65535}));if(r.length===1){n.push({k:"if",c:xt("!=",yt(s),T(r[0],w)),a:o});let c=vt(s);n.push({...t,e:c,cases:a,body:this.stmt(t.body)})}else{for(let c of r){let l=t.cases.filter((f)=>f.v>>>16===c).map((f)=>({k:"if",c:xt("==",vt(s),T(f.v&65535,w)),a:{k:"goto",name:f.label}}));n.push({k:"if",c:xt("==",yt(s),T(c,w)),a:{k:"block",list:[...l,o]}})}n.push({...t,e:T(0),cases:[],body:this.stmt(t.body)})}if(!t.def)n.push({k:"label",name:i});return{k:"block",list:n}}}function hr(t,e,s){let n=t.sym.t,r=fr(n),i=r!==n||t.locals.some((p)=>X(p.t)),o=!1;if(G(t.body,(p)=>void(i||=X(p.t)||p.k==="rmw"&&X(p.ct)),(p)=>void(o||=p.k==="asm")),!i)return;t.body=new ur(t,e,s).stmt(t.body),t.sym.t=r;let a=new Set;G(t.body,(p)=>{if(p.k==="addr"||p.k==="sym"&&(p.off!==0&&p.off!==2||X(p.t)))a.add(p.s)});let c=new Map,l=[],f=(p,m)=>({...p,asm:e.asmName(`${p.asm}_${m}`),t:p.t.vol?{...w,vol:!0}:w}),h=[];for(let p of t.locals){let m=X(p.t)&&!a.has(p)&&!o;if(!X(p.t)){h.push(p);continue}if(m||p.param){let k=[f(p,"lo"),f(p,"hi")];if(h.push(...k),m)c.set(p,k);if(p.param)t.params=t.params.flatMap((E)=>E===p?k:[E]);if(!m)p.param=!1,k.forEach((E,y)=>l.push({k:"expr",e:Et({k:"sym",s:p,off:y*2,t:w},{k:"sym",s:E,off:0,t:w})}))}if(!m)p.escaped=!0,h.push(p)}t.locals=h;let u=(p)=>{let m=p.k==="sym"?c.get(p.s):void 0;return m?{...p,s:m[p.off/2],off:0}:p};if(t.body=Vt(t.body,u),l.length)t.body={k:"block",list:[...l,t.body]}}var Ut=(t)=>t.k==="struct",ke=(t)=>Ut(t)&&I(t)<=2,Pe=(t)=>{let e=I(t)===1?tt:w;return t.vol?{...e,vol:!0}:e},Je=(t)=>Ut(t.t)||t.k==="call"&&Ut(t.ft.ret)||Bt(t).some(Je),mr={k:"cast",t:Lt,e:T(0)},Ee=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):mr,pr=(t,e)=>Ee([...t,e]),Gi=(t,e)=>{let s=!1;return Xt(t,(n)=>void((n.k==="sym"||n.k==="addr")&&n.s===e&&(s=!0))),s};function gr(t){if(!Ut(t.ret)&&!t.params.some((n)=>Ut(n.t)))return t;let e=Ut(t.ret)&&!ke(t.ret),s=t.params.map((n)=>!Ut(n.t)?n:{...n,t:ke(n.t)?Pe(n.t):$t(n.t)});if(!Ut(t.ret))return{...t,params:s};if(!e)return{...t,params:s,ret:Pe(t.ret),returns:void 0};return{...t,params:[{t:$t(t.ret)},...s],ret:Lt,returns:void 0}}var kr=new WeakSet,Js=new WeakMap;function Vi(t){let e=Js.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;Js.set(t,!1);let n=br(t.def);return Js.set(t,n),n}function br(t,e){let s=!0,n=(i)=>i.k==="sym"&&!!i.s.local,r=(i)=>i.k==="cast"?r(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&kr.has(i.s);return G(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!n(i.l))s=!1;break;case"copy":case"lop":if(!r(i.l))s=!1;break;case"lcall":if(!n(i.lo)||!n(i.hi))s=!1;break;case"divmod":if(!n(i.q)||!n(i.m))s=!1;break;case"call":if(!i.f||!Vi(i.f)||i.out&&!r(i.args[0]))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}var dr=new WeakMap;function _r(t){let e=dr.get(t);if(e)return e;let s={own:!0,calls:[]},n=(r)=>{switch(r.k){case"sym":if(!r.s.local||r.s.param)s.own=!1;return;case"call":s.calls.push(r.f);return;case"comma":return n(r.r);case"sel":return n(r.a),n(r.b);default:s.own=!1}};return G(t.body,()=>{},(r)=>void(r.k==="return"&&r.e&&n(r.e))),dr.set(t,s),s}function Qs(t,e,s=new Set){if(!t?.def||t.naked)return!1;if(s.has(t))return!0;s.add(t);let{own:n,calls:r}=_r(t.def);return(n||e)&&r.every((i)=>Qs(i,e,s))}class xr{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;G(t.body,(n)=>void(n.k==="addr"&&this.taken.add(n.s)))}temp(t){let e=t.k==="struct"?t.tag:I(t),s=this.pool.get(e)??[];this.pool.set(e,s);let n=this.used.get(e)??0;return this.used.set(e,n+1),s[n]??=this.newTemp(t),{k:"sym",s:s[n],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(r)=>r.k==="addr"||r.k==="sym"&&!ht(r)||r.k==="cast"&&I(r.t)===2&&I(r.e.t)===2&&s(r.e)||r.k==="bin"&&r.op==="+"&&r.r.k==="num"&&s(r.l);if(s(e))return{pre:[],at:{...t,p:e}};let n=this.temp(w);return{pre:[{k:"assign",t:w,l:n,r:O(e,w)}],at:{...t,p:{...n}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:$t(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:Lt,l:s,r:e,n:I(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;if(s.k==="sym"&&s.s===this.ret)return!0;return!t.t.vol&&Qs(e.f,!1)}if(!t.t.vol&&!t.s.t.vol&&Qs(e.f,t.off===0&&I(t.t)===I(t.s.t)))return!0;return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!Gi(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(ke(e.t))return[{k:"assign",t:Pe(e.t),l:{...t,t:Pe(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:n}=this.assign(e);return[...s,...this.copy(t,this.address(n))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:Ee(this.store(t,e.a)),b:Ee(this.store(t,e.b)),t:Lt}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:n,at:r}=this.stable(s);return{pre:[...n,...this.store(r,t.r)],at:r}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:n}=this.assign(t);return{pre:s,p:this.address(n)}}case"sel":{let s=this.addressOf(t.a),n=this.addressOf(t.b);if(!s.pre.length&&!n.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:n.p,t:$t(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=Pe(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let n=this.bits(t.r);return{pre:[...this.effects(t.l),...n.pre],e:n.e}}case"assign":{let{pre:n,at:r}=this.assign(t);return{pre:n,e:{...r,t:e}}}}let s=this.temp(t.t);return{pre:this.store(s,t),e:{...s,t:e}}}call(t,e){let s=[],n=t.args.map((o)=>{if(!Ut(o.t))return this.value(o);if(ke(o.t)){let c=this.bits(o);return s.push(...c.pre),c.e}let a=this.addressOf(o);return s.push(...a.pre),a.p}),r=Ut(t.ft.ret)&&!ke(t.ft.ret);if(r)n.unshift(e??this.address(this.temp(t.t)));let i=gr(t.ft);return pr(s,{...t,ft:i,p:t.p&&this.value(t.p),args:n,t:i.ret,...r&&{out:r}})}value(t){if(!Je(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return pr(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return Ee([...this.effects(t.e),mr])}return _e(t,(e)=>this.value(e))}effects(t){if(!Je(t))return[t];if(!Ut(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:Ee(this.effects(t.a)),b:Ee(this.effects(t.b)),t:Lt}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.value(n));switch(t.k){case"expr":return Je(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),Ee(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!Ut(t.e.t))return{...t,e:this.value(t.e)};if(ke(t.e.t)){let{pre:r,e:i}=this.bits(t.e);return{k:"block",list:[...r.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let n={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(n,t.e).map((r)=>({k:"expr",e:r})),{k:"return"}]}}default:return t}}}function vr(t,e,s){let n=t.sym.t,r=gr(n);if(Ut(n.ret))_r(t);let i=r!==n;if(G(t.body,(f)=>void(i||=Je(f))),!i)return;let o;if(Ut(n.ret)&&!ke(n.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:$t(n.ret),local:!0,param:!0,scope:[0,1/0]},kr.add(o),t.locals.push(o);let a=new xr(t,o,s);t.body=a.stmt(t.body),t.sym.t=r;let c=[],l=o?[o]:[];for(let f of t.params){if(!Ut(f.t)){l.push(f);continue}if(ke(f.t)){let m=Pe(f.t),k={name:f.name,asm:e.asmName(`${f.asm}_w`),kind:"var",t:m,local:!0,param:!0,scope:f.scope};l.push(k),t.locals.push(k),f.param=!1,c.push({k:"expr",e:{k:"assign",t:m,l:{k:"sym",s:f,off:0,t:m},r:{k:"sym",s:k,off:0,t:m}}});continue}let h={name:f.name,asm:e.asmName(`${f.asm}_p`),kind:"var",t:$t(f.t),local:!0,param:!0,scope:f.scope};l.push(h),t.locals.push(h),f.param=!1;let u={k:"sym",s:h,off:0,t:h.t};if(!(!f.t.vol&&!a.written.has(f)&&br(t,(m)=>!(m.k==="assign"||m.k==="inc"||m.k==="rmw"?m.l.k==="sym"&&m.l.s===f:!1))&&Zi(t.body,f))){c.push({k:"expr",e:{k:"copy",t:Lt,l:{k:"addr",s:f,off:0,t:h.t},r:u,n:I(f.t)}});continue}t.locals=t.locals.filter((m)=>m!==f),t.body=Vt(t.body,(m)=>{if(m.k!=="sym"&&m.k!=="addr"||m.s!==f)return m;let k=D("+",O({...u},w),T(m.off),w);return m.k==="addr"?O(k,m.t):{k:"deref",p:k,t:m.t}})}if(t.params=l,c.length)t.body={k:"block",list:[...c,t.body]}}function Zi(t,e){let s=!0,n=(r,i)=>{if(r.k==="addr"&&r.s===e&&!i)s=!1;if(r.k==="copy"){n(r.l,!1),n(r.r,!0);return}if(r.k==="call"){if(r.p)n(r.p,!1);for(let o of r.args)n(o,!0);return}for(let o of Bt(r))n(o,!1)};return G(t,()=>{},(r)=>{let i=(o)=>o&&n(o,!1);switch(r.k){case"expr":i(r.e);break;case"if":case"while":case"do":i(r.c);break;case"for":i(r.c),i(r.step);break;case"return":i(r.e);break;case"switch":i(r.e);break;case"asm":r.args.forEach(i);break}}),s}class Le extends Error{}var Ji={k:"int",size:1,signed:!1},Qi=(t)=>t.k==="call"?t.f:void 0;function Yt(t,e){if(!t)return!1;let s=!1,n=(r)=>{if((r.k==="sym"||r.k==="addr")&&r.s===e)s=!0};if("t"in t)Xt(t,n);else G(t,n);return s}function to(t){for(;;){let e=new Map,s=new Set(t.params);if(t.va)s.add(t.va);let n=(o)=>o.off===0&&I(o.t)===I(o.s.t),r="";G(t.body,(o)=>{if(o.k==="addr"||o.k==="sym"&&!n(o))s.add(o.s);if(o.k!=="assign"&&o.k!=="inc"&&o.k!=="rmw"||o.l.k!=="sym")return;let{s:a}=o.l;if(!(o.k==="assign"&&(o.r.k==="num"||o.r.k==="addr"&&!o.r.s.local&&o.r.s.kind==="var"))||e.has(a))s.add(a);else e.set(a,o.r)},(o)=>{if(o.k!=="asm")return;r+=o.text;for(let a of o.args)Xt(a,(c)=>void((c.k==="sym"||c.k==="addr")&&s.add(c.s)))});for(let o of e.keys())if(s.has(o)||!o.local||o.param||o.at!==void 0||o.t.vol||!bt(o.t)||I(o.t)>2||r.includes(o.asm))e.delete(o);if(!e.size)return;let i=(o)=>o.k==="num"||o.k==="addr";t.body=Vt(t.body,(o)=>{switch(o.k){case"sym":return e.has(o.s)?O(e.get(o.s),o.t):o;case"assign":return i(o.l)?o.r:o;case"deref":return o.p.k==="addr"&&!o.p.s.local?{k:"sym",s:o.p.s,off:o.p.off,t:o.t}:o;case"bin":return i(o.l)||i(o.r)?D(o.op,o.l,o.r,o.t):o;case"cmp":return i(o.l)||i(o.r)?xt(o.op,o.l,o.r):o;case"cast":return i(o.e)?O(o.e,o.t):o;case"neg":return o.e.k==="num"?T(-o.e.v,o.t):o;case"not":return o.e.k==="num"?T(~o.e.v,o.t):o;case"lnot":return o.e.k==="num"?xe(o.e):o;default:return o}}),t.locals=t.locals.filter((o)=>!e.has(o))}}var Er=(t)=>t?.k==="block"&&t.list.length===1?Er(t.list[0]):t;function eo(t){let e=Er(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var xs=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Sr(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=xs(t.step.l);if(!e||I(e.t)>2||xs(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function so(t){if(t.k!=="for")return t;let e=eo(t.init),s=Sr(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let n=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||Yt(t.body,n))return t;let r=s.limit-e.v;if(I(n.t)===1&&r>256)return t;let i=n.t;if(r<=256&&I(i)===2)n.narrow=255;let o={k:"sym",s:n,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:T(r<=256?r&255:r,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function no(t){let e=new Map,s=new Map,n=new Set;G(t.body,()=>{},(r)=>{if(r.k!=="for")return;let i=Sr(r);if(i&&i.limit<=254&&r.c?.k==="cmp"&&r.c.op==="<")e.set(r.step,i.limit);if(r.step?.k==="inc"&&r.step.d===-1&&r.c?.k==="cmp"&&r.c.r.k==="num"){let o=xs(r.step.l);if(o&&xs(r.c.l)===o&&(r.c.op===">="&&r.c.r.v>=1||r.c.op==="!="&&r.c.r.v===0))e.set(r.step,0)}}),G(t.body,(r)=>{if(r.k==="addr")n.add(r.s);if(r.k==="lcall"){for(let a of[r.lo,r.hi])if(a.k==="sym")n.add(a.s)}if(r.k!=="assign"&&r.k!=="inc"&&r.k!=="rmw")return;if(r.l.k!=="sym")return;let i=r.l.s,o;if(r.k==="assign"&&r.r.k==="num"&&r.r.v>=0&&r.r.v<=254)o=r.r.v;else if(r.k==="inc")o=e.get(r);if(o===void 0)n.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[r,i]of s)if(r.local&&!r.param&&r.narrow===void 0&&!n.has(r)&&r.t.k==="int"&&r.t.size===2&&!r.t.vol)r.narrow=i}function Be(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:Be(t.l,!0),r:Be(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:Be(t.e,!0)}}return t}function Se(t){switch(t.k){case"expr":return{...t,e:Be(t.e,!0)};case"if":return{...t,a:Se(t.a),b:t.b&&Se(t.b)};case"while":case"do":case"switch":return{...t,body:Se(t.body)};case"for":return so({...t,init:t.init&&Se(t.init),step:t.step&&Be(t.step,!0),body:Se(t.body)});case"block":return{...t,list:t.list.map(Se)};default:return t}}var yr=(t)=>be(t,(e)=>e),Tr=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||Bt(t).some(Tr);function ro(t,e){if(!Yt(t,e.longFormat.s))return t;let s=(n)=>{switch(n.k){case"if":if(n.c.k==="land"&&n.c.l.k==="num")return s({...n,c:n.c.l.v?n.c.r:n.c.l});return n.c.k==="num"?s(n.c.v?n.a:n.b??{k:"block",list:[]}):{...n,a:s(n.a),b:n.b&&s(n.b)};case"while":case"do":case"for":case"switch":return{...n,body:s(n.body)};case"block":return{...n,list:n.list.map(s)};default:return n}};return s(Vt(t,(n)=>n.k==="sym"&&n.s===e.longFormat.s?T(e.longFormat.used?1:0,n.t):n))}function Te(t,e,s){let n={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(n),n}function Lr(t,e){if(t.k==="comma")return t={...t,l:Be(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,n=t.l,r;if(n.k==="deref"&&(ht(n.p)||t.k==="rmw"&&ht(t.r)||Tr(n.p)&&I(n.t)===2)){let a={k:"sym",s:e(w),off:0,t:w};r={k:"assign",t:w,l:a,r:O(n.p,w)},n={...n,p:{...a}}}let i=(o)=>r?{k:"comma",l:r,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(n.k==="sym"||o&&I(n.t)===1))return i({...t,l:n});let a=O(D("+",O(yr(n),w),T(t.d),w),n.t),c={k:"assign",t:n.t,l:n,r:a};return i(t.post?O(D("+",O(c,w),T(-t.d),w),t.t):c)}if(n.k==="deref"&&I(n.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:n});return i({k:"assign",t:n.t,l:n,r:O(D(t.op,O(yr(n),t.ct),t.r,t.ct),n.t)})}function wr(t,e,s=!1){let n=(l)=>{while(l.k==="cast"&&l.t.k==="int"&&!l.t.bool&&N(l.e)[0]>=N(l)[0]&&N(l.e)[1]<=N(l)[1])l=l.e;return l},r=new Set;if(s)G(t.def.body,(l)=>void(l.k==="addr"&&r.add(l.s)));let i=(l)=>l.k==="sym"&&l.off===0&&!!l.s.local&&!l.s.escaped&&!r.has(l.s)&&!l.s.t.vol&&l.s.t.k==="int"&&!l.s.t.bool,o=(l,f)=>l.k==="num"&&f.k==="num"?l.v===f.v:l.k==="sym"&&f.k==="sym"&&l.s===f.s,a=(l,f,h)=>{if(l.k!=="expr"||f.k!=="expr"&&(f.k!=="return"||!h)||!f.e)return;let u=s&&l.e.k==="rmw"&&l.e.op==="/";if(l.e.k!=="assign"&&!u)return;let p=l.e.l,m=u?{k:"bin",op:"/",l:p,r:l.e.r,t:l.e.ct}:l.e.r;while(!s&&m.k==="cast"&&m.t.k==="int"&&!m.t.bool)m=m.e;if(!i(p)||p.k!=="sym"||p.s.narrow!==void 0||m.k!=="bin"||m.op!=="/")return;if(s&&!(X(m.t)&&X(p.t)&&St(p.t)===St(m.t)))return;let{l:k,r:E}=m,y=m.t.k==="int"&&m.t.signed&&m.t.size===(s?4:2)&&(N(k)[0]<0||N(E)[0]<0);if(!y&&(N(k)[0]<0&&!(k.t.k==="int"&&!k.t.signed)))return;if(!y&&N(E)[0]<0||!i(n(k))||E.k!=="num"&&!i(n(E)))return;let d=n(k),x=n(E);if(h&&(o(p,d)||o(p,x)))return;let g=!s&&!y&&N(E)[1]<=255,C,A=be(f.e,(P)=>{if(P.k!=="bin"||P.op!=="%"||!o(n(P.l),d)||!o(n(P.r),x))return P;if(s!==X(P.t))return P;if(y?!(P.t.k==="int"&&P.t.signed&&P.t.size===(s?4:2)):N(P.l)[0]<0||N(P.r)[0]<0)return P;return C??=Te(t,e,s?y?pe:ae:y?B:g?Ji:w),O({k:"sym",s:C,off:0,t:C.t},P.t)});if(!C)return;let W=(P)=>{let K=!1;return Xt(A,(mt)=>{if((mt.k==="assign"||mt.k==="inc"||mt.k==="rmw")&&mt.l.k==="sym"&&mt.l.s===P)K=!0;if(mt.k==="lcall"&&[mt.lo,mt.hi].some((M)=>M.k==="sym"&&M.s===P))K=!0}),K};if(Yt(A,p.s)||d.k==="sym"&&W(d.s)||x.k==="sym"&&W(x.s)){t.def.locals=t.def.locals.filter((P)=>P!==C);return}let et={k:"sym",s:C,off:0,t:C.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:k,r:E,q:p,m:et,signed:y,t:w}},{...f,e:A}]}},c=(l)=>{switch(l.k){case"if":return{...l,a:c(l.a),b:l.b&&c(l.b)};case"while":case"do":case"for":case"switch":return{...l,body:c(l.body)};case"block":{let f=[];for(let h of l.list){let u=f.at(-1),p=u&&(a(h,u,!1)??a(u,h,!0));if(p)f[f.length-1]=p;else f.push(c(h))}return{...l,list:f}}default:return l}};t.def.body=c(t.def.body)}function Cr(t,e=65535,s="main"){let n=t.names.get(s);if(n?.kind!=="func"||!n.def)throw new Le(`${s}() is not defined`);let r=new Map;for(let y of t.globals)r.set(y.asm.toLowerCase(),y);let i=new Map,o=new Set,a=new Set,c=[n],l=(y)=>{if(y.kind==="func"){a.add(y),c.push(y);return}if(o.has(y))return;o.add(y);for(let d of y.init??[])if(d.sym)l(d.sym)};while(c.length){let y=c.pop();if(i.has(y)||y.at!==void 0)continue;if(!y.def)throw new Le(`${y.name}() is declared but not defined`);let d=y.def,x={sym:y,def:d,calls:new Set,indirect:!1,scc:0,recursive:!1};i.set(y,x),to(d),d.body=Se(ro(d.body,t)),vr(d,t,(g)=>Te(x,t,g)),wr(x,t,!0),hr(d,t,(g)=>Te(x,t,g)),no(d),d.body=Vt(d.body,(g)=>Lr(g,(C)=>Te(x,t,C))),G(d.body,(g)=>{let C=Qi(g);if(C)x.calls.add(C),c.push(C);else if(g.k==="call")x.indirect=!0;if(g.k==="addr"||g.k==="sym"){if(!g.s.local)l(g.s);if(g.k==="addr")g.s.escaped=!0}},(g)=>{if(g.k!=="asm")return;for(let C of g.text.match(/\b_\w+/g)??[]){let A=r.get(C.toLowerCase());if(!A)continue;if(A.kind==="func")x.calls.add(A),c.push(A);else l(A)}for(let C of g.args)if(C.k==="addr"&&C.s.kind==="func")a.delete(C.s),x.calls.add(C.s),c.push(C.s)})}for(let y of i.values()){wr(y,t);for(let d of[...y.calls])if(!i.has(d))y.calls.delete(d);if(y.indirect){for(let d of a)if(i.has(d))y.calls.add(d)}}for(let y of a)y.addressTaken=!0;let f=[],h=new Map,u=new Map,p=[],m=0,k=0,E=(y)=>{h.set(y,m),u.set(y,m++),p.push(y);for(let x of y.calls){let g=i.get(x);if(!h.has(g))E(g),u.set(y,Math.min(u.get(y),u.get(g)));else if(p.includes(g))u.set(y,Math.min(u.get(y),h.get(g)))}if(u.get(y)!==h.get(y))return;k++;let d=p.splice(p.indexOf(y));for(let x of d)x.scc=k,x.recursive=d.length>1||x.calls.has(x.sym),f.push(x)};for(let y of i.values())if(!h.has(y))E(y);for(let y of f){if(!y.recursive)continue;io(y,t),oo(y,t)}return{funcs:f,byName:i,unit:t,top:e}}function io(t,e){let s=(n)=>(n.k==="assign"||n.k==="inc"||n.k==="rmw")&&n.l.k==="sym"&&!!n.l.s.local||n.k==="lcall"||Bt(n).some(s);t.def.body=Vt(t.def.body,(n)=>{if(n.k!=="call"||!n.args.some(s))return n;let r=[],i=n.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let c={k:"sym",s:Te(t,e,o.t),off:0,t:o.t};return r.push({k:"assign",t:o.t,l:c,r:o}),{...c}});return r.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...n,args:i})})}function oo(t,e){let{def:s}=t,n=s.locals.filter((l)=>l.escaped||l.t.k==="arr"||l.t.k==="struct");if(!n.length)return;let r={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:w,local:!0,scope:[0,1/0]};s.locals.push(r);let i=0,o=[],a=new Map;for(let l of n)a.set(l,i),i+=I(l.t);let c={k:"sym",s:r,off:0,t:w};s.body=Vt(s.body,(l)=>{if(l.k!=="sym"&&l.k!=="addr"||!a.has(l.s))return l;let f=D("+",{...c},T(a.get(l.s)+l.off),l.k==="addr"?l.t:w);return l.k==="addr"?f:{k:"deref",p:f,t:l.t}}),s.body=Vt(s.body,(l)=>{if(l.k!=="lcall"||l.lo.k!=="deref")return Lr(l,(p)=>Te(t,e,p));let[f,h]=[0,1].map(()=>({k:"sym",s:Te(t,e,w),off:0,t:w})),u=(p,m)=>({k:"assign",t:p.t,l:p,r:{...m}});return{k:"comma",l:{...l,lo:f,hi:h},r:{k:"comma",l:u(l.lo,f),r:u(l.hi,h),t:l.t},t:l.t}});for(let l of n){if(l.onStack={fp:r,off:a.get(l)},l.narrow=void 0,!l.param)continue;l.escaped=!1,o.push({k:"expr",e:{k:"assign",t:l.t,l:{k:"deref",p:D("+",{...c},T(a.get(l)),w),t:l.t},r:{k:"sym",s:l,off:0,t:l.t}}})}s.locals=s.locals.filter((l)=>!a.has(l)||l.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:r,size:i}}var ao=(t)=>t.a==="m"||t.b==="m";function tn(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,c)=>a.op==="label"&&s.set(a.to,c));let n=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},r=[],i=!1;for(let a=0;a<t.length;a++){let c=t[a];if(c.op==="label")i=!1;else if(i&&c.asm===void 0){e=!0;continue}if(c.asm!==void 0){i=!1,r.push(c);continue}if((c.op==="jmp"||qt(c))&&s.has(c.to)){let l=n(s.get(c.to)),f=t[l];if(l===n(a+1)||f===c){if(f!==c){e=!0;continue}}else if(f&&f.asm===void 0){if(f.op==="jmp"&&f.to!==c.to)c={...c,to:f.to,uses:f.uses,defs:f.defs},e=!0;else if(f.op==="ret")c=c.op==="jmp"?{...f}:{op:"r"+c.op.slice(1),uses:f.uses},e=!0}let h=t[a+1];if(qt(c)&&h?.op==="jmp"&&h.asm===void 0&&!h.defs&&s.has(c.to)&&n(a+2)===n(s.get(c.to)))c={...c,op:"j"+Xs[c.op.slice(1)],to:h.to},a++,e=!0;else if(qt(c)&&h?.op==="ret"&&h.asm===void 0&&s.has(c.to)&&n(a+2)===n(s.get(c.to)))c={op:"r"+Xs[c.op.slice(1)],uses:h.uses},a++,e=!0}if(r.push(c),Ze(c))i=!0}let o=new Set;for(let a of r){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((c)=>o.add(c))}t=r.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class es{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let r of e.slots.keys())this.bit.set(r,1n<<BigInt(s++));let n=!0;while(n){n=!1;let r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(r=this.out(o,r),this.after[i]=r,r=this.before(o,r),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==r.regs||a.slots!==r.slots)this.labels.set(o.to,r),n=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let n of t.targets??[]){let r=this.target(n);s={regs:s.regs|r.regs,slots:s.slots|r.slots}}return s}if(qt(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let n of t.list)if(n==="bc")s|=jt;else e|=this.bit.get(n)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:n}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~Rt(t).defs|(t.ret??0),slots:n&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:n|a.slots&o.slots}}s=Ys(t,s);let r=t.mem,i=r?.sym!==void 0?this.bit.get(r.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))n|=i;else if(r.n===0&&r.size>=this.ctx.slots.get(r.sym))n&=~i}for(let o of t.argSlots??[])n|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=re;return{regs:s,slots:n}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var en=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function Ar(t,e){let s=new es(t,e),n=[],r={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,r);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let c=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",l=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,f=Rt(o);if(c?l&&(f.defs&a.regs)===0&&o.op!=="call":en.has(o.op)&&(f.defs&a.regs)===0){r=a;continue}if(o.op==="mov"&&o.a===o.b){r=a;continue}}n.push(o),r=s.before(o,a)}return n.reverse()}var co=0,ot=()=>"v"+ ++co,le=["a","b","c","d","e","h","l"],zt={b:["b","c"],d:["d","e"],h:["h","l"]},je=()=>({r:Object.fromEntries(le.map((t)=>[t,ot()])),mem:new Map,stack:[],cy0:!1}),vs=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function ys(t,e){let s=new Map,n=(a,c)=>{if(a===c)return a;let l=`${a} ${c}`,f=s.get(l);if(f===void 0)s.set(l,f=ot());return f},r={};for(let a of le)r[a]=n(t.r[a],e.r[a]);let i=new Map;for(let[a,c]of t.mem){let l=e.mem.get(a);if(l!==void 0)i.set(a,n(c,l))}let o=[];if(t.stack.length===e.stack.length)t.stack.forEach((a,c)=>o.push([n(a[0],e.stack[c][0]),n(a[1],e.stack[c][1])]));return{r,mem:i,stack:o,z:t.z!==void 0&&e.z!==void 0?n(t.z,e.z):void 0,cy0:t.cy0&&e.cy0}}var sn=(t)=>t[0]==="#"||t[0]==="<"||t[0]===">";function Or(t){let e=new Map,s=(r)=>{if(sn(r))return r;let i=e.get(r);if(i===void 0)e.set(r,i=ot());return i},n={};for(let r of le)n[r]=s(t.r[r]);return{r:n,mem:new Map([...t.mem].map(([r,i])=>[r,s(i)])),stack:t.stack.map(([r,i])=>[s(r),s(i)]),z:t.z===void 0?void 0:s(t.z),cy0:t.cy0}}function lo(t){let e=new Map,s=[...Object.values(t.r),...t.mem.values(),...t.stack.flat(),...t.z===void 0?[]:[t.z]];for(let n of s)e.set(n,(e.get(n)??0)+1);for(let[n,r]of t.mem)if(!sn(r)&&e.get(r)===1)t.mem.delete(n)}function fo(t,e){let s=new Map,n=(r,i)=>{if(i===void 0)return!1;if(sn(r))return r===i;let o=s.get(r);if(o===void 0)s.set(r,i);return o===void 0||o===i};return le.every((r)=>n(t.r[r],e.r[r]))&&[...t.mem].every(([r,i])=>n(i,e.mem.get(r)))&&t.stack.length===e.stack.length&&t.stack.every((r,i)=>n(r[0],e.stack[i][0])&&n(r[1],e.stack[i][1]))&&(t.z===void 0||n(t.z,e.z))&&(!t.cy0||e.cy0)}var ts=(t)=>"#"+(t&255);function Ir(t){return t.sym===void 0?[ts(t.n>>8),ts(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function uo(t){if(t.sym===void 0)return ts(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function Qe(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,n]=e.slice(1).split("|");return{sym:s,n:+n}}}var We=(t,e=0)=>`${t.sym??""}|${t.n+e}`,ho=12;function po(t,e){let s=new es(t,e),n=new Map;for(let r=0;r<ho;r++){let i=zr(t,e,s,n);if(i)return i}return zr(t,e,s,void 0)}function zr(t,e,s,n){let r=!1,i=new Map,o=new Map,a=new Map;t.forEach((y,d)=>y.op==="label"&&a.set(y.to,d));let c=new Set,l=new Set;t.forEach((y,d)=>{if(y.op==="label")return;if(y.to!==void 0&&a.has(y.to)&&a.get(y.to)<=d)c.add(y.to);if(y.asm!==void 0&&y.to!==void 0)l.add(y.to);y.targets?.forEach((x)=>l.add(x))});let f=new Map,h=new Map,u=je(),p=[],m=(y)=>e.slots.has(y.slice(0,y.indexOf("|"))),k=new Map;function E(y,d,x,g,C=!0){let A=[`${y}.${d}`,`${x}.${g}`].sort().join("+"),W=k.get(A);if(!W&&C)k.set(A,W=[ot(),ot()]);return W??[void 0,void 0]}for(let y=0;y<t.length;y++){let d=t[y];if(d.op==="label"){let v=f.get(d.to);if(d.asm!==void 0||l.has(d.to))u=je();else if(v)u=u?ys(u,v):v;if(c.has(d.to)&&!l.has(d.to)){let z=n?.get(d.to);if(!n)u=je();else if(z)u=u?ys(u,z):Or(z);if(u)lo(u),o.set(d.to,vs(u))}p.push(d);continue}if(!u)if(d.asm!==void 0)u=je();else{p.push(d);continue}let x=u,g=x.r,C=s.after[y].regs,A=(v)=>(C&v)===0,W=(v,z=!1)=>{x.z=v,x.cy0=z},et=()=>{for(let v of[...x.mem.keys()])if(!m(v))x.mem.delete(v)},P=(v,z)=>{if(!v)return et();if(v.sym===void 0)et();z.forEach((R,j)=>v.vol?x.mem.delete(We(v,j)):x.mem.set(We(v,j),R))},K=(v,z=0)=>{if(!v||v.vol)return ot();let R=We(v,z),j=x.mem.get(R);if(j===void 0)x.mem.set(R,j=ot());return j},mt=()=>d.mem??(()=>{let v=Qe(g.h,g.l);return v&&v.sym!==void 0?{sym:v.sym,n:v.n,size:1,vol:d.vol}:void 0})(),M=(v,z)=>le.find((R)=>R!==z&&g[R]===v);if(d.asm!==void 0||d.op==="raw"){let v=Rt(d);for(let z of le)if(v.defs&Dt[z])g[z]=ot();if(W(void 0),et(),x.stack=[],d.to!==void 0&&a.has(d.to))f.set(d.to,je());if(p.push(d),Ze(d))u=je();continue}switch(d.op){case"mov":{if(d.a==="m"){P(mt(),[g[d.b]]);break}let v=d.b==="m"?K(mt()):g[d.b];if(g[d.a]===v&&!d.vol)continue;if(d.b==="m"&&!d.vol){let z=M(v);if(z){g[d.a]=v,p.push(b(d.a,z));continue}}g[d.a]=v;break}case"mvi":{let v=uo(d.imm);if(d.a==="m"){P(mt(),[v]);let R=M(v);if(R&&!d.vol){p.push({...b("m",R),mem:d.mem});continue}break}if(g[d.a]===v)continue;let z=M(v);if(g[d.a]=v,z){p.push(b(d.a,z));continue}break}case"lxi":{if(d.a==="sp")break;let[v,z]=Ir(d.imm),[R,j]=zt[d.a],ct=Qe(g[R],g[j]),lt=[g[R],g[j]];if(g[R]=v,g[j]=z,lt[0]===v&&lt[1]===z)continue;if(ct&&ct.sym===d.imm.sym){let L=d.imm.n-ct.n<<16>>16;if(L!==0&&Math.abs(L)<=2){for(let F=0;F<Math.abs(L);F++)p.push(_(L>0?"inx":"dcx",d.a));continue}}if(lt[0]===v||z[0]==="#"&&v[0]==="#"&&lt[1]===z){let[L,F,ft]=lt[0]===v?[j,z,"lo"]:[R,v,"hi"];g[L]="";let ut=M(F);g[L]=F,p.push(ut?b(L,ut):d.imm.sym===void 0?J(L,+F.slice(1)):J(L,{...d.imm,part:ft}));continue}break}case"lda":{let v=K(d.mem);if(g.a===v)continue;let z=M(v);if(g.a=v,z){p.push(b("a",z));continue}let R=Qe(g.h,g.l);if(R&&R.sym===d.mem.sym&&R.n===d.mem.n){p.push({...b("a","m"),mem:d.mem,vol:d.mem.vol});continue}break}case"sta":{if(!d.mem.vol&&x.mem.get(We(d.mem))===g.a)continue;P(d.mem,[g.a]);break}case"lhld":{let v=K(d.mem),z=K(d.mem,1),R=t[y+1];if(R?.op==="dad"&&(R.a==="b"||R.a==="d")&&R.asm===void 0&&(s.after[y+1].regs&de)===0){let[ct,lt]=E(z,v,g[zt[R.a][0]],g[zt[R.a][1]],!1);if(ct!==void 0){let L=["h","d","b"].find((F)=>g[zt[F][0]]===ct&&g[zt[F][1]]===lt);if(L==="h"||L==="d"&&A(Z)&&(s.after[y+1].regs&Z)===0||L==="b"){if(L==="d")[g.d,g.e]=[g.h,g.l],p.push(_("xchg"));else if(L==="b")p.push(b("h","b"),b("l","c"));g.h=ct,g.l=lt,y++;continue}}}if(g.l===v&&g.h===z)continue;if(g.d===z&&g.e===v){if(A(Z)||g.h===g.d&&g.l===g.e)[g.d,g.e,g.h,g.l]=[g.h,g.l,z,v],p.push(_("xchg"));else g.h=z,g.l=v,p.push(b("h","d"),b("l","e"));continue}if(g.b===z&&g.c===v){g.h=z,g.l=v,p.push(b("h","b"),b("l","c"));continue}let j=Qe(z,v);if(g.h=z,g.l=v,j){p.push(it("h",j));continue}break}case"shld":{if(!d.mem.vol&&x.mem.get(We(d.mem))===g.l&&x.mem.get(We(d.mem,1))===g.h)continue;P(d.mem,[g.l,g.h]);break}case"ldax":g.a=ot();break;case"stax":et();break;case"xchg":if([g.d,g.e,g.h,g.l]=[g.h,g.l,g.d,g.e],g.d===g.h&&g.e===g.l)continue;break;case"xra":case"sub":if(d.a==="a"){if(g.a==="#0"&&A(pt))continue;g.a="#0",W("#0",!0)}else{if(d.a==="m")K(mt());g.a=ot(),W(g.a,d.op==="xra")}break;case"ora":case"ana":if(d.a==="a"){if(x.z===g.a&&(A(de)||x.cy0))continue;W(g.a,!0)}else g.a=ot(),W(g.a,!0);break;case"ani":case"ori":case"xri":g.a=ot(),W(g.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":g.a=ot(),W(g.a);break;case"cmp":case"cpi":W(void 0);break;case"inr":case"dcr":{let v=x.cy0,z=ot();if(d.a==="m")P(mt(),[z]);else{let R=d.op==="inr"?1:-1;g[d.a]=g[d.a][0]==="#"?ts(+g[d.a].slice(1)+R):z}W(d.a==="m"?z:g[d.a],v);break}case"inx":case"dcx":{if(d.a==="sp"){x.stack=[];break}let[v,z]=zt[d.a],R=Qe(g[v],g[z]);if(R)[g[v],g[z]]=Ir({...R,n:R.n+(d.op==="inx"?1:-1)});else g[v]=ot(),g[z]=ot();break}case"dad":{[g.h,g.l]=d.a==="sp"?[ot(),ot()]:E(g.h,g.l,g[zt[d.a][0]],g[zt[d.a][1]]),x.cy0=!1;break}case"rlc":case"rrc":case"ral":case"rar":g.a=ot(),x.cy0=!1;break;case"cma":g.a=g.a[0]==="#"?ts(~+g.a.slice(1)):ot();break;case"push":x.stack.push(d.a==="psw"?[g.a,ot()]:[g[zt[d.a][0]],g[zt[d.a][1]]]);break;case"pop":{let v=x.stack.pop()??[ot(),ot()];if(d.a==="psw")g.a=v[0],W(void 0);else g[zt[d.a][0]]=v[0],g[zt[d.a][1]]=v[1];break}case"save":if(h.set(d.id,vs(x)),d.list.some((v)=>v!=="bc"))g.h=ot(),g.l=ot();break;case"restore":{let v=h.get(d.id),z=Rt(d).defs;for(let R of le)if(z&Dt[R])g[R]=ot();for(let R of d.list)if(R==="bc")g.b=v?.r.b??ot(),g.c=v?.r.c??ot();else for(let j of[0,1]){let ct=v?.mem.get(`${R}|${j}`);if(ct)x.mem.set(`${R}|${j}`,ct);else x.mem.delete(`${R}|${j}`)}x.stack=v?.stack.slice()??[];break}case"call":{let v=Rt(d).defs;for(let z of le)if(v&Dt[z])g[z]=ot();if(W(void 0),d.stackArgs)x.stack=[];if(!d.pure)et();if(d.reenters)x.mem.clear();break}default:{if(qt(d)||gs(d))break;let v=Rt(d).defs;for(let z of le)if(v&Dt[z])g[z]=ot();if(v&pt)W(void 0);if(d.op==="sphl"||d.op==="xthl")x.stack=[]}}if(p.push(d),d.to!==void 0&&(d.op==="jmp"||qt(d))&&a.has(d.to)&&!l.has(d.to)){if(a.get(d.to)>y){let v=f.get(d.to);f.set(d.to,v?ys(v,x):vs(x))}else if(n){let v=o.get(d.to);if(!v||!fo(v,x)){let z=i.get(d.to)??v;i.set(d.to,z?ys(z,x):vs(x)),r=!0}}}if(Ze(d))u=null}if(!r)return p;for(let[y,d]of i)n.set(y,Or(d))}var ws=["b","c","d","e","h","l"],mo=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),go={b:"bc",d:"de",h:"hl"},ko=new Set(["sta","shld","stax"]);function bo(t,e,s,n){let r=new Set(Object.keys(n)),i=[],o=(c)=>[...c].reduce((l,f)=>l|Dt[f],0),a=()=>[...r].reduce((c,l)=>c|Dt[n[l]],0);for(let c=s;c<t.length&&c<s+12;c++){let l=t[c];if(l.asm!==void 0||!(en.has(l.op)||ko.has(l.op))||l.op==="nop")return;let f=Rt(l),h=l;if(f.uses&o(r)){if(mo.has(l.op)&&l.a&&r.has(l.a))h={...l,a:n[l.a]};else if(l.op==="mov"&&l.b&&r.has(l.b)&&!r.has(l.a))h={...l,b:n[l.b]};else if((l.op==="dad"||l.op==="ldax"||l.op==="stax")&&l.a&&go[l.a]){let[u,p]=zt[l.a],m=r.has(u)&&r.has(p)?Object.entries(zt).find(([,k])=>k[0]===n[u]&&k[1]===n[p]):void 0;if(!m||l.op!=="dad"&&m[0]==="h"||l.op==="dad"&&l.a==="h")return;h={...l,a:m[0]}}else return;if(Rt(h).uses&o(r))return}if(f.defs&a())return;i.push(h);for(let u of[...r])if(f.defs&Dt[u]||(e.after[c].regs&Dt[u])===0)r.delete(u);if(!r.size)return{code:i,end:c}}return}function _o(t,e){let s=new es(t,e),n=[],r=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!r(o)){n.push(o);continue}let a=t[i+1],c=t[i+2],l=(f,h)=>(s.after[i+f].regs&h)===0;if(r(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&l(1,Z))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&l(1,q)){n.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&l(1,q)){n.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let f=Object.entries(zt).find(([,h])=>h[0]===o.a&&h[1]===a.a||h[1]===o.a&&h[0]===a.a);if(f){let[h,u]=f[1][0]===o.a?[o,a]:[a,o];n.push(it(f[0],(h.imm.n&255)<<8|u.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&r(c)&&c.op==="mov"&&c.a===o.b&&c.b==="a"){if(n.push(_(a.op,o.b)),!l(2,Y))n.push(b("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="a"&&c.b==="m"&&o.a==="h"&&a.a==="l"&&l(2,q)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){n.push({op:"ldax",a:f,vol:c.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&r(c)&&c.op==="mov"&&c.a==="m"&&c.b==="a"&&o.a==="h"&&a.a==="l"&&l(2,q)){let f=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(f){n.push({op:"stax",a:f,vol:c.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&ao(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(r(c)&&c.op==="xchg"){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(l(1,Z|q)){n.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&l(1,Y)&&!o.mem?.vol){n.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&l(1,Y)){n.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&l(1,Dt[o.a])){n.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="mov"&&ws.includes(o.a)&&ws.includes(o.b)&&o.a!==o.b){let f=a.op==="mov"&&ws.includes(a.a)&&ws.includes(a.b)&&a.a!==a.b&&a.a!==o.b&&a.b!==o.a,h=f?{[o.a]:o.b,[a.a]:a.b}:{[o.a]:o.b},u=f?i+2:i+1,p=bo(t,s,u,h);if(p){n.push(...p.code),i=p.end;continue}}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[f,h]=zt[o.a],[u,p]=zt[a.a];n.push(b(u,f),b(p,h))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let f=i+1,h=0,u=0;while(f<t.length&&r(t[f])&&t[f].op!=="push"&&t[f].op!=="pop"&&en.has(t[f].op)&&f-i<12)h|=Rt(t[f]).defs,u|=Rt(t[f]).uses,f++;let p=t[f];if(r(p)&&p.op==="pop"&&p.a!=="psw"){let m=te[p.a];if(p.a===o.a&&(h&m)===0){t[f]=_("nop");continue}if(p.a!==o.a&&((h|u)&m)===0){let[k,E]=zt[o.a],[y,d]=zt[p.a];if((o.a==="h"&&p.a==="d"||o.a==="d"&&p.a==="h")&&(s.after[i].regs&te[o.a])===0)n.push(_("xchg"));else n.push(b(y,k),b(d,E));t[f]=_("nop");continue}}}if(o.op==="nop")continue;if(o.op==="cpi"&&o.imm.n===0){n.push(_("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&o.imm.n===0&&!o.imm.sym&&l(0,pt)){n.push(_("xra","a"));continue}if(o.op==="adi"&&o.imm.n===1||o.op==="sui"&&o.imm.n===1){if(l(0,de)){n.push(_(o.op==="adi"?"inr":"dcr","a"));continue}}if(o.op==="adi"&&o.imm.n===255||o.op==="sui"&&o.imm.n===255){if(l(0,de)){n.push(_(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&o.imm.n===255||(o.op==="ori"||o.op==="xri")&&o.imm.n===0)&&l(0,pt))continue;n.push(o)}return n}var xo=(t)=>t.reduce((e,s)=>e+Ne(s),0),vo=(t)=>t.length*1e5+xo(t);function nn(t,e){t=t.map((n)=>({...n}));let s=-1;for(let n=0;n<12;n++){t=tn(t),t=po(t,e),t=Ar(t,e),t=_o(t,e);let r=vo(t);if(r===s)break;s=r}return tn(Ar(t,e))}function rn(t,e,s){let n=new es(t,e),r=new Map;for(let o of t){if(o.op!=="restore")continue;let a=n.restores.get(o.id);r.set(o.id,o.list.filter((c)=>c==="bc"?(a.regs&jt)!==0:(a.slots&(n.bit.get(c)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of r.get(o.id)??[])if(a==="bc")i.push(_("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},_("push","h"));else if(o.op==="restore"){let a=[...r.get(o.id)].reverse(),l=a.some((u)=>u!=="bc")&&((o.ret??0)&q)!==0,f=l&&((o.ret??0)&Z)!==0,h=(u,p)=>({op:u,mem:{sym:"__lret",n:p,size:2}});if(f)i.push(h("shld",0),_("xchg"),h("shld",2));else if(l)i.push(_("xchg"));for(let u of a)if(u==="bc")i.push(_("pop","b"));else i.push(_("pop","h"),{op:"shld",mem:{sym:u,n:0,size:2}});if(f)i.push(h("lhld",2),_("xchg"),h("lhld",0));else if(l)i.push(_("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return tn(i)}var Mr=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),on=new Set(["const","volatile","restrict","register","auto","inline","__inline","_Noreturn"]),yo=new Set(["typedef","static","extern"]),Rr=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),wo={A:tt,B:tt,C:tt,D:tt,E:tt,H:tt,L:tt,BC:w,DE:w,HL:w,SP:w,CY:ps,ZF:ps},Eo={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},So=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class an{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,enums:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:tt},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Mt(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,enums:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Mr.has(e.s)||on.has(e.s)||yo.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:B},s=[],n,r=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")r=!0;else if(a.s==="const")i=!0;else if(on.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,n=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,n=this.enumType();continue}else if(Mr.has(a.s))s.push(a.s);else{let c=this.find(a.s);if(c?.kind!=="typedef"||n||s.length)break;n=c.t}this.p++}if(s.length){if(n)this.fail("conflicting types",o);let a=(c)=>s.includes(c);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((c)=>c==="long").length>1)this.fail("long long is not supported",o);if(a("void"))n=Lt;else if(a("_Bool"))n=ps;else if(a("char"))n=a("signed")?Ge:tt;else if(a("long"))n=a("unsigned")?ae:pe;else n=a("unsigned")?w:B}if(!n){if(!t&&!e.static&&!e.extern&&!e.typedef&&!r&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);n=B}return e.t=r||i?{...n,vol:r||n.vol,konst:i||n.konst}:n,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),n=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!n){if(n={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,n)}if(this.is("{")){if(n.fields)this.fail(`${e} is already defined`);this.p++;let r=[],i=[],o=0,a=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let c=this.specifiers();do{let l=(f,h)=>{let u=h.k==="arr"&&h.n<0&&!t&&r.length>0&&this.is(";")&&this.toks[this.p+1].s==="}";if(h.k==="func"||h.k==="void"||h.k==="arr"&&h.n<0&&!u||h.k==="struct"&&!h.tag.fields)this.fail(`field ${f} has an incomplete type`);if(r.some((p)=>p.name===f))this.fail(`duplicate field ${f}`);r.push({name:f,t:h,off:t?0:o}),i.push(r.at(-1)),o+=I(h),a=t?Math.max(a,I(h)):o};if(this.is(";")&&c.t.k==="struct"&&c.t.tag.fields){let f=t?0:o;for(let h of c.t.tag.fields)r.push({...h,off:f+h.off});i.push({name:"",t:c.t,off:f}),o+=I(c.t),a=t?Math.max(a,I(c.t)):o}else{let f=this.declarator(c.t);if(this.is(":"))this.fail("bit-fields are not supported");l(f.name,f.t)}}while(this.accept(","));this.expect(";")}n.fields=r,n.members=i,n.size=a}return{k:"struct",tag:n}}enumType(){let t=this.tok.k==="id"?this.ident():"";if(!this.is("{"))return this.scopes.findLast((i)=>i.enums.has(t))?.enums.get(t)??B;let e=0,s=0;this.p++;let n=0;while(!this.accept("}")){let i=this.tok,o=this.ident();if(this.accept("="))n=this.constant();if(this.declare({name:o,asm:"",kind:"enum",t:B,v:Fe(n,B)},i),e=Math.min(e,Fe(n,B)),s=Math.max(s,Fe(n,B)),n++,!this.is("}"))this.expect(",")}let r=e>=0&&s<=255?tt:e>=-128&&s<=127?Ge:B;if(t)this.scopes.at(-1).enums.set(t,r);return r}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in kt))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&Rr.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=kt.psw&-2;while(!this.is(")"))if(t.clobbers|=kt[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,n="",r=()=>{if(this.accept("*")){let f=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))f=this.toks[this.p++].s==="volatile"||f;let h=r();return(u)=>h(f?{k:"ptr",to:u,vol:f}:$t(u))}let a=(f)=>f;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=r(),this.expect(")");else if(this.tok.k==="id"&&!Rr.has(this.tok.s))n=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let c=()=>{if(this.accept("[")){while(this.is("static")||this.tok.k==="id"&&on.has(this.tok.s))this.p++;let f=this.is("]")?-1:this.constant();if(f===0)this.fail("an array cannot be empty");this.expect("]");let h=c();return(u)=>{let p=h(u);if(p.k==="func"||p.k==="void")this.fail(`array of ${V(p)}`,s);return{k:"arr",of:p,n:f,vol:p.vol,konst:p.konst}}}if(this.accept("(")){let f=this.params(),h=c();return(u)=>{let p=h(u);if(p.k==="arr"||p.k==="func")this.fail(`a function cannot return ${V(p)}`,s);return{k:"func",ret:p,...f}}}return(f)=>f},l=c();return(f)=>a(l(f))},i=r()(t),o=this.attributes();if(i.k==="func"&&X(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:n,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:B});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let n=this.declarator(s.t),r=t.find((i)=>i.name===n.name)??this.fail(`${n.name} is not a parameter`,n.at);r.t=this.decay(n.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),n=this.declarator(s.t,!0),r=this.decay(n.t);if(r.k==="struct"&&n.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",n.at);if(r.k==="void")this.fail("a parameter cannot be void",n.at);if(X(r)&&n.attrs.reg)this.fail("a long does not fit in one register pair",n.at);t.push({name:n.name||void 0,t:r,reg:n.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return $t(t.of);if(t.k==="func")return $t(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let n=this.declareFunction(s);if(this.is("{"))return this.functionBody(n,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],n=s.names.get(t.name);if(n){if(n.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=n.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>I(o.t)!==I(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);return n.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},n.naked||=t.attrs.naked,n.format||=t.attrs.format,n.at=n.t.at,n}let r={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,r),this.globals.push(r),r}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let n={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=n,t.defined=!0,this.fn=n,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,n.params.push(o)}this.expect("{"),n.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let r=++this.clock;for(let i of n.params)i.scope=[0,r];this.fn=void 0}local(t,e,s){let n={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(n),this.declare(n,s)}globalVar(t,e,s=!1){let n=this.scopes.at(-1),r=n.names.get(e.name);if(r){if(r.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(I(r.t)!==I(e.t)&&r.t.k==="arr"&&r.t.n<0)r.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;r={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},n.names.set(e.name,r),this.globals.push(r)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(r.align&&(r.align&r.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(r.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(r.init)this.fail(`${e.name} is already initialized`,e.at);let{n:i,items:o}=this.initializer(r.t),a=o.flatMap((c)=>this.dataItem(c.off,c.t,c.e,c.at));if(r.t.k==="arr"&&r.t.n<0)r.t={...r.t,n:i};r.init=a,r.defined=!0}else if(!t.extern)r.defined=!0;if(r.defined&&r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return r}dataItem(t,e,s,n){let r=O(s,e),i=I(e);if(r.k==="num"&&X(e))return[{off:t,size:2,n:r.v&65535},{off:t+2,size:2,n:r.v>>>16&65535}];if(r.k==="num")return[{off:t,size:i,n:r.v}];let o=r;while(o.k==="cast")o=o.e;if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",n);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",n)}initializer(t){let e=[],s=(u,p,m,k)=>e.push({off:u,t:p,e:m,at:k}),n=!1,r=(u,p)=>{if(n)e=e.filter((m)=>m.off+I(m.t)<=u||m.off>=u+p)},i=new Map,o,a=(u,p)=>{let m=o?.at??this.tok;if(u.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){o??={e:this.assignment(),at:m};let y=o.e;if(y.t.k==="struct"&&y.t.tag===u.tag)return o=void 0,r(p,I(u)),s(p,u,y,m),1}if(u.k==="arr"&&!o){let y=this.is("{")&&this.toks[this.p+1].k==="str"&&u.of.k==="int"&&u.of.size===1;if(y)this.p++;if(this.tok.k==="str"&&u.of.k==="int"&&u.of.size===1){let d=this.stringBytes();if(y)this.accept(","),this.expect("}");let x=u.n<0?d.length+1:u.n;if(d.length>x)this.fail("the string is longer than the array",m);r(p,x);for(let g=0;g<Math.min(x,d.length+1);g++)s(p+g,u.of,T(d[g]??0,tt),m);return x}}if(u.k==="arr"||u.k==="struct"){let y=!o&&this.accept("{");if(!y&&p===0&&this.depthOfInit===0)this.fail("expected { in the initializer");if(y&&!(u.k==="arr"&&u.n<0))r(p,I(u));this.depthOfInit++;let d=c(u,p,y);return this.depthOfInit--,d}let k=!o&&this.accept("{"),E=this.value(o?.e??this.assignment());if(o=void 0,k)this.accept(","),this.expect("}");return this.checkAssign(u,E,m),r(p,I(u)),s(p,u,E,m),1},c=(u,p,m,k=!1)=>{let E=u.k==="struct"?u.tag.members:void 0,y=u.k==="struct"&&u.tag.union,d=E?y?1:E.length:u.n,x=0,g=0;while(o||!this.is("}")){let C=!1;if(o);else if((m||k)&&this.is("[")&&!E){if(this.p++,x=this.constant(),x<0||d>=0&&x>=d)this.fail(`the array has no element ${x}`);this.expect("]"),C=l()}else if((m||k)&&this.is(".")&&E){let et=this.toks[this.p+1].s;if(x=E.findIndex((P)=>P.name===et||!P.name&&P.t.k==="struct"&&P.t.tag.fields.some((K)=>K.name===et)),x<0)this.fail(`no field ${et}`);if(n=!0,E[x].name)this.p+=2,C=l();else C=!0}else if(d>=0&&x>=d){if(!m)return g;this.fail("too many initializers")}k=!1;let A=E?E[x].t:u.of,W=p+(E?E[x].off:x*I(A));if(E&&A.k==="arr"&&A.n<0)this.fail(`${E[x].name} has no size of its own and cannot be initialized`);if(y){let et=`${p} ${this.depthOfInit}`;if((i.get(et)??x)!==x)r(p,I(u));i.set(et,x)}if(C){if(A.k!=="arr"&&A.k!=="struct")this.fail(`${V(A)} has no members`);this.depthOfInit++,c(A,W,!1,!0),this.depthOfInit--}else a(A,W);if(x++,g=Math.max(g,x),!m&&d>=0&&x>=d)return g;if(!m&&!o&&this.is(",")&&(this.is(".",1)||this.is("[",1)))return g;if(!o&&!this.is("}"))this.expect(",")}if(m)this.expect("}");return g},l=()=>{if(n=!0,this.is(".")||this.is("["))return!0;return this.expect("="),!1},f=this.depthOfInit;this.depthOfInit=0;let h=a(t,0);return this.depthOfInit=f,{n:h,items:e}}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:tt,n:t.length+1},defined:!0,init:[...t,0].map((n,r)=>({off:r,size:1,n}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&this.scopes[0].names.has(s.name))this.scopes.at(-1).names.set(s.name,this.scopes[0].names.get(s.name));else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let n=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(n).map((r)=>({k:"expr",e:r})))}while(this.accept(","));this.expect(";")}initialize(t){if(bt(t.t)){let c=this.accept("{"),l=this.tok,f=this.value(this.assignment());if(c)this.accept(","),this.expect("}");return this.checkAssign(t.t,f,l),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:O(f,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let c=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),c)]}let e=[],s=[],n=[],r=new Set,{n:i,items:o}=this.initializer(t.t);for(let{off:c,t:l,e:f,at:h}of o){if(l.k==="struct"){n.push(this.assignTo({k:"sym",s:t,off:c,t:l},f,h));for(let p=0;p<I(l);p++)r.add(c+p);continue}let u=O(f,l);if(u.k==="num"||u.k==="addr"&&!u.s.local)s.push(...this.dataItem(c,l,u,h));else{n.push({k:"assign",t:l,l:{k:"sym",s:t,off:c,t:l},r:u});for(let p=0;p<I(l);p++)r.add(c+p)}}if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let a=I(t.t);if(s.length===0&&r.size>=a);else if(a<=2)for(let c=0;c<a;c++){let l=s.find((f)=>f.off===c&&f.size===1);if(l)e.push({k:"assign",t:tt,l:{k:"sym",s:t,off:c,t:tt},r:T(l.n,tt)});else if(!s.some((f)=>f.off===c)&&!r.has(c)&&!s.some((f)=>f.off===c-1&&f.size===2))e.push({k:"assign",t:tt,l:{k:"sym",s:t,off:c,t:tt},r:T(0,tt)});else s.filter((f)=>f.off===c).forEach((f)=>e.push({k:"assign",t:w,l:{k:"sym",s:t,off:c,t:w},r:f.sym?{k:"addr",s:f.sym,off:f.n,t:w}:T(f.n,w)}))}else{let c={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(c),e.push({k:"copy",t:Lt,l:{k:"addr",s:t,off:0,t:w},r:{k:"addr",s:c,off:0,t:w},n:a})}return[...e,...n]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),n=this.statement(),r=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:n,b:r}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let n=this.condition();return this.expect(";"),{k:"do",c:n,body:s}}case"for":{this.p++,this.expect("("),this.push();let s=++this.clock,n;if(this.startsType()){let a=[];this.localDecl(a),n={k:"block",list:a}}else if(!this.accept(";"))n={k:"expr",e:this.expression()},this.expect(";");let r=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let i=this.is(")")?void 0:this.expression();this.expect(")");let o=this.loopBody();return this.pop(),{k:"for",init:n,c:r,step:i,body:o,scope:[s,this.clock]}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let n={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(n),n.body=this.statement(),this.switches.pop(),n}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let n=[],r=this.newLabel();if(t.s==="case"){let i=Fe(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:r})}else{if(s.def)this.fail("default is repeated",t);s.def=r}if(this.expect(":"),n.push({k:"case",label:r}),!this.is("}"))this.item(n);return{k:"block",list:n}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let n=this.fn.sym.t.ret;if(n.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(n,s,t),{k:"return",e:this.convert(s,n)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((n)=>n.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(r,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(n,r)=>{let i=this.expandMacros(ve(r,e.file).map((c)=>({...c,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${r}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:w};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${r}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=$t(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:O(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),n={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(n);let r=this.lvalueOf(n);return{k:"comma",l:{k:"assign",t:t.t,l:r,r:t},r:{...r},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!bt(t.t))this.fail(`${V(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${V(t.t)}`);return t.t.size===1?O(t,B):t}count(t){return t=this.promote(t),X(t.t)?O(t,w):t}common(t,e){t=this.promote(t),e=this.promote(e);let n=X(t.t)||X(e.t)?[t,e].some((r)=>X(r.t)&&!St(r.t))?ae:pe:St(t.t)&&St(e.t)?B:w;return[O(t,n),O(e,n),n]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let n=this.value(e).t;if(n.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||n.k==="struct"){if(t.k!=="struct"||n.k!=="struct"||t.tag!==n.tag)this.fail(`${V(n)} cannot be converted to ${V(t)}`,s)}if(t.k==="ptr"&&n.k==="int"&&e.k!=="num")this.warn(`${V(n)} used as ${V(t)} without a cast`,s);if(t.k==="int"&&n.k==="ptr")this.warn(`${V(n)} used as ${V(t)} without a cast`,s);if(t.k==="ptr"&&n.k==="ptr"&&t.to.k!=="void"&&n.to.k!=="void"&&t.to.k!=="func"&&V(t.to).replace("signed ","")!==V(n.to).replace("signed ",""))this.warn(`${V(n)} used as ${V(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.assignTo(n,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:O(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(kt[t.toLowerCase()]&jt)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!So.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let n=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.compoundAssign(n,r,s,e));return this.compoundAssign(n,t,s,e)}compoundAssign(t,e,s,n){if(!this.isLvalue(e)||!bt(e.t))this.fail("this cannot be assigned to",n);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",n);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,n),n);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${n.s}`,n);let a=D("*",O(this.promote(s),B),T(I(e.t.to)),B);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:w,t:e.t}}let r=t==="<<"||t===">>",[,i,o]=r?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let n=this.value(this.ternary()),r=this.truth(t),i;if(s.t.k==="int"&&n.t.k==="int")[s,n,i]=this.common(s,n);else if(s.t.k==="ptr")i=s.t,n=O(n,i);else if(n.t.k==="ptr")i=n.t,s=O(s,i);else if(s.t.k==="void"&&n.t.k==="void")i=Lt;else if(s.t.k==="struct"&&n.t.k==="struct"&&s.t.tag===n.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(r.k==="num")return r.v?s:n;return{k:"sel",c:r,a:s,b:n,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,n=s.k==="op"?Eo[s.s]:void 0;if(!n||n<t)return e;this.p++;let r=this.binaryExpr(n+1);e=this.binaryOp(s.s,e,r,s)}}binaryOp(t,e,s,n){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return T(t==="&&"?0:1);return xt("!=",s,T(0,s.t.k==="ptr"?w:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:B}}e=this.value(e),s=this.value(s);let r=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(r){if(!bt(e.t)||!bt(s.t))this.fail(`bad operands of ${t}`,n);return xt(t,O(e,w),O(s,w))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return T((e.off-s.off)/I(e.t.to));let c=D("-",O(e,w),O(s,w),B);return D("/",c,T(I(e.t.to)),B)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${V(e.t.to)} is incomplete`,n);let c=D("*",O(this.promote(s),B),T(I(e.t.to)),B);return D(t,e,c,e.t)}this.fail(`bad operands of ${t}: ${V(e.t)} and ${V(s.t)}`,n)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${V(e.t)} and ${V(s.t)}`,n);if(t==="<<"||t===">>")return e=this.promote(e),D(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",n);return r?xt(t,i,o):D(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:$t(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:$t(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${V(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?T(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?T(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,xe(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!bt(e)||!bt(s.t))this.fail(`${V(s.t)} cannot be converted to ${V(e)}`,t);return O(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${V(e)} is not known`,t);return T(I(e),w)}return this.postfix()}increment(t,e,s,n){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,n));if(!this.isLvalue(t)||!bt(t.t))this.fail("this cannot be incremented",n);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",n);let r=e*(t.t.k==="ptr"?I(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,n);return this.assignTo(t,D("+",O(t,I(t.t)===1?B:w),T(r),w),n)}return{k:"inc",l:t,d:r,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${V(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},{n:o,items:a}=this.initializer(t),c=a.flatMap((l)=>this.dataItem(l.off,l.t,l.e,l.at));if(t.k==="arr"&&t.n<0)i.t={...t,n:o};return i.init=c,this.globals.push(i),this.lvalueOf(i)}let n={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(n),this.literals.add(n),{k:"comma",l:this.initialize(n).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(n),t:n.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${V(t.t)} has no fields`,e);let n=t.t.tag.fields?.find((o)=>o.name===s);if(!n)return this.fail(`${V(t.t)} has no field ${s}`,e);let r=t.t.vol?{...n.t,vol:!0}:n.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+n.off,t:r};if(o.k==="deref")return{k:"deref",p:D("+",o.p,T(n.off),o.p.t),t:r};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:r};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],n=[];if(!this.accept(")")){do n.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let r=this.value(t),i=r.t.k==="ptr"&&r.t.to.k==="func"?r.t.to:r.t.k==="func"?r.t:void 0;if(!i)return this.fail(`${V(t.t)} is not a function`,e);let o=r.k==="addr"&&r.s.kind==="func"?r.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:r,ft:{...i,params:s.map((c)=>({t:c.t.k==="int"?this.promote(c).t:c.t}))},args:s.map((c)=>c.t.k==="int"?this.promote(c):c),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((c,l)=>{if(l>=i.params.length){if(!bt(c.t))this.fail(`${V(c.t)} cannot be a variable argument`,n[l]);return c.t.k==="int"?this.promote(c):c}return this.checkAssign(i.params[l].t,c,n[l]),this.convert(c,i.params[l].t)});return{k:"call",f:o,p:o?void 0:r,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],n=[];for(let r=0;r<t.length;r++){if(t[r]!==37){n.push(t[r]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(r+1,r+24)))??this.fail("bad printf format",e);if(r+=i[0].length,i[5]==="%"){n.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(n,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),n=[]}return[...s,n]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((n)=>n.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,n){let r=e.params.findIndex((l)=>l.name==="format"),i=this.literal(s[r]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,n).filter((l)=>!Array.isArray(l));if(o.some((l)=>l.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,c=(l,f,h)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,n);if(!f(s[a]))this.fail(`${l} does not fit ${V(s[a].t)}`,n);if(h)s[a]=O(s[a],h);a++};for(let l of o){for(let h of[l.width,l.precision])if(h==="*")c("*",(u)=>u.t.k==="int",B);let f="di".includes(l.kind);if(l.kind==="s")c("%s",(h)=>h.t.k==="ptr");else{let h=s[a];if(h&&X(h.t)&&!l.long&&h.k!=="num")this.warn(`%${l.kind} prints only the low 16 bits of a long: use %l${l.kind}`,n);c("%"+l.kind,(u)=>bt(u.t),l.long?f?pe:ae:f||l.kind==="c"?B:w)}}if(a<s.length)this.fail(`${t} has too many arguments`,n)}printf(t,e){let s=this.literal(t[0]),n=s&&this.conversions(s,e),r=(f)=>!/[-+ ]/.test(f.flags)&&f.width!=="*"&&+f.width<256&&f.precision===void 0&&f.kind!=="p"&&f.kind!=="o"&&!(f.kind==="c"&&f.width)&&!(f.kind==="x"&&!f.long&&!["","2","4"].includes(f.width)),i=(f)=>this.scopes[0].names.get(f)??this.fail(`${f} is missing: include <stdio.h>`,e);if(!n||!n.every((f)=>Array.isArray(f)||r(f))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let f=i("__pf_printf"),h=f.t;this.format("printf",h,t,e);let u=t.slice(1).map((p)=>{if(!bt(p.t))this.fail(`${V(p.t)} cannot be a variable argument`,e);return p.t.k==="int"?this.promote(p):p});return{k:"call",f,ft:h,args:[O(t[0],h.params[0].t),...u],t:h.ret}}t.shift();let o=[],a=(f,...h)=>{let u=i(f),p=u.t;o.push({k:"call",f:u,ft:p,args:h.map((m,k)=>O(m,p.params[k].t)),t:p.ret})},c=[],l=()=>{if(c.length===1)a("__pf_chr",T(c[0],tt));else if(c.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(c))));c=[]};for(let f of n){if(Array.isArray(f)){for(let d of f)d===10?c.push(13,10):c.push(d);continue}let{kind:h}=f,u=t.shift()??this.fail("printf has too few arguments",e),p=+f.width,m=T(f.flags.includes("0")?48:32,tt),k=T(p,tt);if("diux".includes(h)&&u.t.k!=="int"&&u.t.k!=="ptr")this.fail(`%${h} needs an integer`,e);let E=u.t.k==="int"?this.promote(u):u,y="di".includes(h);if(X(E.t)&&!f.long&&E.k!=="num"&&"dixu".includes(h))this.warn(`%${h} prints only the low 16 bits of a long: use %l${h}`,e);if(f.long)if(l(),h==="x")a("__pf_hexl",O(E,ae),k,m);else if(y&&!(St(E.t)&&N(E)[0]>=0))a("__pf_long",O(E,pe),k,m);else a("__pf_ulong",O(E,ae),k,m,T(0,tt));else if("diu".includes(h)){l();let d=y&&St(E.t)&&N(E)[0]>=0;if(y&&!d)p?a("__pf_intw",O(E,B),k,m):a("__pf_int",O(E,B));else p?a("__pf_unsw",O(E,w),k,m):a("__pf_uns",O(E,w))}else if(h==="x")if(l(),p===2)a("__pf_hex2",O(E,tt));else if(p===4)a("__pf_hex4",O(E,w));else a("__pf_hex",O(E,w));else if(h==="c"){if(u.t.k!=="int")this.fail("%c needs a character",e);if(u.k==="num")c.push(u.v&255);else l(),a("__pf_chr",O(u,tt))}else{if(u.t.k!=="ptr")this.fail("%s needs a string",e);l(),p?a("__pf_strw",u,k):a("__pf_str",u)}}if(l(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:Lt,e:T(0)};return o.reduce((f,h)=>({k:"comma",l:f,r:h,t:Lt}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,T(t.v,t.long?t.uns?ae:pe:t.uns?w:B);if(t.k==="chr")return this.p++,T(t.v,B);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__func__"&&this.fn)return this.lvalueOf(this.stringSym([...this.fn.sym.name].map((n)=>n.charCodeAt(0))));if(t.s==="__va_start"){let n=this.fn;if(!n||!n.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(n.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!n.va)n.va={name:"",asm:this.asmName(`_${n.sym.name}__va`),kind:"var",t:$t(tt),local:!0,scope:[0,1/0]},n.locals.push(n.va);return this.lvalueOf(n.va)}let s=wo[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return T(e.v,B);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:$t(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}class cn{reader;opts;macros=new Map;once=new Set;depth=0;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:ve(e,"<command line>",this.opts)})}run(t,e){if(++this.depth>40)throw new Mt("includes are nested too deeply",e,1);let s=ve(t,e,this.opts),n=[],r=[],i=()=>r.every((l)=>l.on),o=0,a=[],c=()=>{n.push(...this.expand(a)),a=[]};while(o<s.length){let l=s[o];if(!(l.first&&l.k==="op"&&l.s==="#")){if(i())a.push(l);o++;continue}o++;let f=[];while(o<s.length&&!s[o].first)f.push(s[o++]);let h=f.shift();if(!h)continue;let u=(p)=>{throw new Mt(p,h.file,h.line)};switch(h.s){case"ifdef":case"ifndef":{let m=this.macros.has(f[0]?.s??u("macro name expected"))===(h.s==="ifdef");r.push({on:m,taken:m,parent:i(),at:h});continue}case"if":{let p=i(),m=p&&this.evaluate(f,h)!==0;r.push({on:m,taken:m,parent:p,at:h});continue}case"elif":case"else":{let p=r.at(-1)??u(`#${h.s} without #if`);if(p.taken)p.on=!1;else p.on=p.parent&&(h.s==="else"||this.evaluate(f,h)!==0),p.taken=p.on;continue}case"endif":if(!r.pop())u("#endif without #if");continue}if(!i())continue;switch(c(),h.s){case"define":this.defineMacro(f,u);break;case"undef":this.macros.delete(f[0]?.s);break;case"include":{let p="",m=!1;if(f[0]?.k==="id")f.splice(0,f.length,...this.expand(f));let k=f[0];if(k?.k==="str")p=k.s.slice(1,-1);else if(k?.s==="<"){m=!0;for(let y of f.slice(1)){if(y.s===">")break;p+=y.s}}else u("file name expected after #include");let E=this.reader.read(p,h.file,m)??u(`cannot find ${p}`);if(!this.once.has(E.file))n.push(...this.run(E.text,E.file));break}case"pragma":if(f[0]?.s==="once")this.once.add(h.file);break;case"error":u("#error "+f.map((p)=>p.s).join(" "));break;case"warning":case"line":break;default:u(`unknown directive #${h.s}`)}}if(r.length)throw new Mt("#if is not closed",r.at(-1).at.file,r.at(-1).at.line);return c(),this.depth--,n}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let n={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),n.params=[];while(t.length&&t[0].s!==")"){let r=t.shift();if(r.s==="...")n.variadic=!0;else if(r.k==="id")n.params.push(r.s);else if(r.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(n.variadic)n.params.push("__VA_ARGS__")}this.macros.set(s.s,n)}expand(t){let e=[],s=t.slice().reverse();while(s.length){let n=s.pop(),r=n.k==="id"?this.macros.get(n.s):void 0;if(n.k==="id"&&n.s==="__LINE__"){e.push({...n,k:"num",s:String(n.line),v:n.line});continue}if(n.k==="id"&&n.s==="__FILE__"){e.push({...n,k:"str",s:JSON.stringify(n.file),data:[...n.file].map((c)=>c.charCodeAt(0)&127)});continue}if(!r||n.hide?.has(n.s)){e.push(n);continue}let i=new Set(n.hide);if(i.add(n.s),!r.params){this.pushBody(s,this.substitute(r,[],n),n,i);continue}if(s.at(-1)?.s!=="("){e.push(n);continue}s.pop();let o=[[]],a=0;for(;;){let c=s.pop();if(!c)throw new Mt(`missing ) in the call of macro ${n.s}`,n.file,n.line);if(c.k==="op"&&(c.s==="("||c.s==="["||c.s==="{"))a++;if(c.k==="op"&&c.s===")"&&a===0)break;if(c.k==="op"&&(c.s===")"||c.s==="]"||c.s==="}"))a--;if(c.k==="op"&&c.s===","&&a===0&&!(r.variadic&&o.length>=r.params.length))o.push([]);else o.at(-1).push(c)}if(r.params.length===0&&o.length===1&&o[0].length===0)o.pop();if(r.variadic&&o.length===r.params.length-1)o.push([]);if(o.length!==r.params.length)throw new Mt(`macro ${n.s} takes ${r.params.length} arguments, got ${o.length}`,n.file,n.line);this.pushBody(s,this.substitute(r,o,n),n,i)}return e}pushBody(t,e,s,n){for(let r=e.length-1;r>=0;r--){let i=e[r],o=i.hide?new Set([...i.hide,...n]):n;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let n=[],r=(a)=>a?.k==="id"&&t.params?t.params.indexOf(a.s):-1,i={k:"op",s:"",file:s.file,line:s.line},o=(a,c)=>{if(!a.s)return[c];if(!c.s)return[a];return ve(a.s+c.s,s.file,this.opts).map((l)=>({...l,line:s.line,first:!1}))};for(let a=0;a<t.body.length;a++){let c=t.body[a];if(c.s==="#"&&t.params&&r(t.body[a+1])>=0){let f=e[r(t.body[++a])].map((h,u)=>(u&&h.space?" ":"")+h.s).join("");n.push(...ve(JSON.stringify(f),s.file,this.opts));continue}if(c.s==="##"&&c.k==="op"&&a>0&&a+1<t.body.length){let f=t.body[++a],h=r(f),u=h>=0?e[h].slice():[f];if(t.variadic&&f.s==="__VA_ARGS__"&&t.body[a-2].s===","){if(u.length)n.push(...this.expand(u));else n.pop();continue}n.push(...o(n.pop()??i,u.shift()??i),...u);continue}let l=r(c);if(l<0)n.push(c);else if(t.body[a+1]?.s==="##")n.push(...e[l].length?e[l]:[i]);else n.push(...this.expand(e[l]))}return n.filter((a)=>a!==i)}evaluate(t,e){let s=[];for(let h=0;h<t.length;h++)if(t[h].s==="defined"){let u=t[h+1]?.s==="(",p=t[h+(u?2:1)];s.push({...t[h],k:"num",v:this.macros.has(p?.s)?1:0}),h+=u?3:1}else s.push(t[h]);let n=this.expand(s),r=0,i=()=>{throw new Mt("bad #if expression",e.file,e.line)},o={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},a=()=>{let h=n[r++]??i();if(h.k==="num"||h.k==="chr")return h.v;if(h.k==="id")return 0;if(h.s==="!")return a()?0:1;if(h.s==="-")return-a();if(h.s==="+")return a();if(h.s==="~")return~a();if(h.s==="("){let u=l();if(n[r++]?.s!==")")i();return u}return i()},c=(h)=>{let u=a();for(;;){let p=n[r]?.s,m=n[r]?.k==="op"?o[p]:void 0;if(!m||m<h)return u;r++;let k=c(m+1);u={"||":()=>+(!!u||!!k),"&&":()=>+(!!u&&!!k),"|":()=>u|k,"^":()=>u^k,"&":()=>u&k,"==":()=>+(u===k),"!=":()=>+(u!==k),"<":()=>+(u<k),">":()=>+(u>k),"<=":()=>+(u<=k),">=":()=>+(u>=k),"<<":()=>u<<k,">>":()=>u>>k,"+":()=>u+k,"-":()=>u-k,"*":()=>u*k,"/":()=>k?Math.trunc(u/k):i(),"%":()=>k?u%k:i()}[p]()}},l=()=>{let h=c(1);if(n[r]?.s!=="?")return h;r++;let u=l();if(n[r++]?.s!==":")i();let p=l();return h?u:p},f=l();if(r!==n.length)i();return f}}var Ce=(t)=>be(t,(e)=>e),Kt=(t,e=t.t)=>({k:"sym",s:t,off:0,t:e}),ln=(t,e)=>t?{k:"comma",l:t,r:e,t:e.t}:e,Wt=(t,e)=>t.k==="sym"&&t.s===e&&t.off===0&&I(t.t)===I(e.t);function Es(t){if(t.k==="addr")return t.s;if(t.k==="cast")return I(t.t)===2?Es(t.e):void 0;return t.k==="bin"&&t.op==="+"?Es(t.l)??Es(t.r):void 0}function To(t,e){let s=(n)=>{let r=new Set,i=new Set,o=[...n];while(o.length){let a=o.pop(),c=t.byName.get(a);if(r.has(a)||!c)continue;r.add(a);for(let l of Xe(c.def.body,t).vars)i.add(l);o.push(...c.calls)}return i};return(n)=>s(n.k==="call"&&n.f?[n.f]:[...e.calls])}function Xe(t,e){let s=new Set,n=!1,r=(c)=>{if(c.k==="sym")s.add(c.s);else if(c.k==="deref")i(c.p);else n=!0},i=(c)=>{let l=Es(c);if(l)s.add(l);else n=!0},o=(c)=>{switch(c.k){case"assign":case"inc":case"rmw":r(c.l);break;case"divmod":r(c.q),r(c.m);break;case"lcall":r(c.lo),r(c.hi);break;case"lop":case"copy":i(c.l);break}},a=(c)=>{if(c.k!=="asm")return;n=!0;for(let l of e.unit.globals)if(c.text.toLowerCase().includes(l.asm.toLowerCase()))s.add(l);for(let l of c.args)Xt(l,(f)=>void((f.k==="sym"||f.k==="addr")&&s.add(f.s)))};if("t"in t)Xt(t,o);else G(t,o,a);return{vars:s,memory:n}}function Lo(t){let e=new Set;for(let s of t.unit.globals)for(let n of s.init??[])if(n.sym)e.add(n.sym);for(let s of t.funcs)G(s.def.body,(n)=>void(n.k==="addr"&&e.add(n.s)),(n)=>{if(n.k!=="asm")return;for(let r of t.unit.globals)if(n.text.toLowerCase().includes(r.asm.toLowerCase()))e.add(r)});return e}var Fr=new WeakMap,Co=(t)=>{let e=!1;return G(t,()=>{},(s)=>void(e||=s.k==="break"||s.k==="continue"||s.k==="return"||s.k==="goto"||s.k==="label"||s.k==="case")),e};function Gt(t,e){if(!t)return!1;if("t"in t)return t.k==="assign"&&Wt(t.l,e)?Yt(t.r,e):Yt(t,e);switch(t.k){case"expr":return Gt(t.e,e);case"block":for(let s of t.list){if(Gt(s,e))return!0;if(Ae(s,e))return!1}return!1;case"if":return Gt(t.c,e)||Gt(t.a,e)||Gt(t.b,e);case"for":return Gt(t.init,e)||!(t.init&&Ae(t.init,e))&&(Gt(t.c,e)||Gt(t.body,e)||Gt(t.step,e));default:return Yt(t,e)}}function Ae(t,e){switch(t.k){case"expr":return t.e.k==="assign"&&Wt(t.e.l,e);case"block":return t.list.some((s)=>Ae(s,e));case"if":return!!t.b&&Ae(t.a,e)&&Ae(t.b,e);case"for":return!!t.init&&Ae(t.init,e);default:return!1}}var fn=(t,e)=>{let s=!1;return G(t,()=>{},(n)=>void(s||=n===e)),s};function $r(t,e,s){if(!s.local||s.escaped||s.t.vol)return!1;let n=!1,r=!1,i=(a)=>{if(a===e)return{k:"block",list:[]};if(a.k==="goto"||a.k==="label"||a.k==="asm")r=!0;switch(a.k){case"if":return{...a,a:i(a.a),b:a.b&&i(a.b)};case"while":case"do":case"switch":return{...a,body:i(a.body)};case"for":return{...a,init:a.init&&i(a.init),body:i(a.body)};case"block":return{...a,list:a.list.map(i)};default:return a}};if(n=Yt(i(t),s),G(e,()=>{},(a)=>void(r||=a.k==="goto"||a.k==="asm")),!n)return!0;if(r)return!1;let o=(a)=>{if(a===e)return;switch(a.k){case"block":{let c=a.list.findIndex((f)=>fn(f,e)),l=o(a.list[c]);if(l!==void 0)return l;for(let f of a.list.slice(c+1)){if(Gt(f,s)||Co(f))return!1;if(Ae(f,s))return!0}return}case"if":return o(fn(a.a,e)?a.a:a.b);case"switch":return o(a.body);case"while":case"do":case"for":{if(a.k==="for"&&fn(a.init,e))return!1;let c=o(a.body);if(c!==void 0)return c;return Gt(a.c,s)||a.k==="for"&&Gt(a.step,s)||Gt(a.body,s)?!1:void 0}default:return!1}};return o(t)??!0}function Ss(t){if(t?.k==="comma")return[...Ss(t.l),...Ss(t.r)];return(t?.k==="inc"||t?.k==="assign")&&t.l.k==="sym"?[t]:[]}var qe=(t)=>{while(t.k==="cast"&&I(t.t)>=I(t.e.t)&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t},Ts=(t)=>!t?[]:t.k==="land"?[...Ts(t.l),...Ts(t.r)]:[t];function Ao(t,[e,s],n,r,i){if(I(t.t)===2)return!0;if(St(t.t)||t.t.k==="int"&&t.t.bool||e<0&&s>=0)return!1;return Ts(n).some((o)=>{if(e===-1&&Wt(qe(o),t))return!0;if(o.k!=="cmp"||!Wt(qe(o.l),t))return!1;let[a,c]=N(o.r,i);if(s<0)return e===-1&&o.op==="!="&&o.r.k==="num"&&o.r.v===0||o.op===">"&&a+1+e>=0||o.op===">="&&a+e>=0;return o.op==="<"&&c-1+s<=255||s===1&&o.op==="!="&&o.r.k==="num"&&r!==void 0&&r<=o.r.v&&o.r.v<=255})}function Oo(t){let e=new Map,s=new Set,n=(a,c)=>void(e.get(a)??e.set(a,[]).get(a)).push(c),r=new Set,i=!1;if(G(t,()=>{},(a)=>{if(a.k==="asm")i=!0;if(a.k!=="for")return;for(let c of Ss(a.step)){let l=c.l,f=c.k==="inc"?c.d:Io(c),h=Ts(a.c).find((m)=>m.k==="cmp"&&m.op==="<"&&Wt(qe(m.l),l.s));if(f===void 0||f<=0||h?.k!=="cmp"||!Wt(l,l.s))continue;let u=0,p=(m)=>void((m.k==="assign"||m.k==="inc"||m.k==="rmw")&&m.l.k==="sym"&&m.l.s===l.s&&u++);if(G({...a,init:void 0},p),u!==1)continue;r.add(c),n(l.s,(m)=>{let[,k]=N(h.r,m);return[0,k-1+f]})}}),i)return new Map;G(t,(a)=>{if(a.k==="addr")s.add(a.s);let c=a.k==="divmod"?[a.q,a.m]:a.k==="lcall"?[a.lo,a.hi]:(a.k==="inc"||a.k==="rmw")&&!r.has(a)?[a.l]:[];for(let l of c)if(l.k==="sym")s.add(l.s);if(a.k!=="assign"||a.l.k!=="sym"||r.has(a))return;if(Wt(a.l,a.l.s))n(a.l.s,(l)=>N(O(a.r,a.l.t),l));else s.add(a.l.s)});let o=new Map;for(let a=0;a<4;a++){let c=new Map;for(let[l,f]of e){if(s.has(l)||!l.local||l.param||l.escaped||l.t.vol||!bt(l.t)||I(l.t)>2)continue;let h=f.map((k)=>k(o)),u=[Math.min(...h.map((k)=>k[0])),Math.max(...h.map((k)=>k[1]))],[p,m]=N(Kt(l));if(u[0]>=p&&u[1]<=m)c.set(l,u)}o=c}return o}function Io(t){if(t.k!=="assign"||t.l.k!=="sym")return;let e=qe(t.r.k==="cast"?t.r.e:t.r);return e.k==="bin"&&e.op==="+"&&e.r.k==="num"&&Wt(qe(e.l),t.l.s)?e.r.v:void 0}function Nr(t){let e=[],s=(n)=>{switch(n.k){case"if":return{...n,a:s(n.a),b:n.b&&s(n.b)};case"while":case"do":case"switch":return{...n,body:s(n.body)};case"block":return{...n,list:n.list.map(s)};case"for":{let r=s(n.body);return e.push(e.length),{...n,body:r,id:e.length-1}}default:return n}};return t.def.body=s(t.def.body),e}var un=new WeakSet;function Dr(t,e,s,n){let{def:r}=e,i;if(G(r.body,()=>{},(C)=>void(C.k==="for"&&C.id===s&&(i=C))),!i)return 0;let o=i,a=!1,c=new Set;if(G(o.body,()=>{},(C)=>{if(C.k==="switch"){for(let A of[...C.cases.map((W)=>W.label),C.def])if(A)c.add(A)}if(C.k==="asm"||C.k==="label")a=!0;if(C.k==="case"&&!c.has(C.label))a=!0}),a)return 0;let l=Xe(o.body,t);for(let C of[o.c,o.step]){if(!C)continue;let A=Xe(C,t);A.vars.forEach((W)=>l.vars.add(W)),l.memory||=A.memory}let f=!1,h=To(t,e),u=(C)=>{if(C.k!=="call")return;f=!0,h(C).forEach((A)=>l.vars.add(A))};G({k:"for",c:o.c,step:o.step,body:o.body},u);let p=Fr.get(t);if(!p)Fr.set(t,p=Lo(t));let m=(C)=>{let{s:A}=C;if(A.t.vol||C.t.vol||A.at!==void 0||l.vars.has(A))return!1;return(A.local?!A.escaped&&bt(A.t):!p.has(A))||!l.memory&&!f},k=(C)=>{switch(C.k){case"num":case"addr":return!0;case"sym":return bt(C.t)&&m(C);case"cast":case"neg":case"not":return bt(C.t)&&k(C.e);case"bin":return(C.op!=="/"&&C.op!=="%"?!0:C.r.k==="num"&&C.r.v!==0)&&k(C.l)&&k(C.r);default:return!1}},E=Ss(o.step),y=Oo(r.body),d=o.init,x=d;while(x?.k==="block")x=x.list.at(-1);let g=(C)=>C?.k==="expr"||C?.k==="block"&&C.list.length===1&&g(C.list[0]);for(let C of E){let A=C.l.s;if(!Wt(C.l,A)||!A.local||A.escaped||A.t.vol||!bt(A.t)||I(A.t)>2||un.has(A))continue;if(E.filter((S)=>Wt(S.l,A)).length!==1)continue;let W=(S,H=o.step)=>H===C?S:H.k==="comma"?{...H,l:W(S,H.l),r:W(S,H.r)}:H,et=W(T(0));if([Xe(o.body,t),o.c&&Xe(o.c,t),Xe(et,t)].some((S)=>S?.vars.has(A)))continue;let P=x?.k==="expr"&&x.e.k==="assign"&&Wt(x.e.l,A)?x.e.r:void 0,K=P?.k==="num"?P.v:void 0,mt=(S)=>{if(Wt(S,A))return{k:1,parts:[],n:0};if(S.k==="num")return{k:0,parts:[],n:S.v};if(S.k==="addr")return{k:0,parts:[{...S,off:0,t:w}],n:S.off};if(I(S.t)!==2||S.t.k==="int"&&S.t.bool)return k(S)?{k:0,parts:[S],n:0}:void 0;if(S.k==="cast"&&(I(S.e.t)===2||Wt(S.e,A)))return mt(S.e);if(S.k==="bin"&&(S.op==="+"||S.op==="-")){let H=mt(S.l),U=mt(S.r);if(H&&U&&(S.op==="+"||!U.parts.length)){let st=S.op==="+"?1:-1;return{k:H.k+st*U.k,parts:[...H.parts,...U.parts],n:H.n+st*U.n}}}if(k(S))return{k:0,parts:[S],n:0};if(S.k==="bin"&&(S.op==="<<"||S.op==="*")&&S.r.k==="num"){let H=mt(S.l),U=S.op==="*"?S.r.v:S.r.v>=0&&S.r.v<16?1<<S.r.v:0;if(H)return{k:H.k*U,parts:H.parts.map((st)=>D("*",O(st,w),T(U,w),w)),n:H.n*U}}},M,v;if(C.k==="inc")v=C.d;else{let S=mt(C.r.k==="cast"&&I(C.r.t)===1?C.r.e:C.r);if(!S||(S.k&65535)!==1)continue;if(S.parts.length)M=D("+",S.parts.map((H)=>O(H,w)).reduce((H,U)=>D("+",H,U,w)),T(S.n,w),w);else v=S.n<<16>>16}if(v===0)continue;let z=v!==void 0?[v,v]:N(M,y);if(!Ao(A,z,o.c,K,y))continue;let R=new Map,j=new Map,ct=(S)=>JSON.stringify(S,(H,U)=>{if(H!=="s")return H==="t"?[I(U),St(U)]:U;if(!j.has(U))j.set(U,j.size);return j.get(U)}),lt=[],L=(S)=>{let H=mt(S);if(!H||!(H.k&65535)||I(S.t)!==2)return S;let U=`${H.k&65535} ${H.parts.map(ct).sort().join(" ")}`;if(!lt.includes(U))lt.push(U);if(n!==void 0&&lt.indexOf(U)!==n)return S;let st=R.get(U);if(!st){let Ft={name:"",asm:t.unit.asmName(`_${r.sym.name}__p`),kind:"var",t:w,local:!0,scope:o.scope??[0,1/0]};un.add(Ft),R.set(U,st={l:H,p:Ft})}return D("+",Kt(st.p),T(H.n-st.l.n,w),w)},F=(S)=>{switch(S.k){case"deref":{let H=L(S.p);return H===S.p?{...S,p:F(S.p)}:{...S,p:H}}case"lop":case"copy":case"lcmp":{let H=(U)=>{let st=I(U.t)===2?L(U):U;return st===U?F(U):st};return{...S,l:H(S.l),r:S.r&&H(S.r)}}case"assign":if(S.l.k==="sym"&&un.has(S.l.s)){let H=L(S.r);if(H!==S.r)return{...S,r:H}}}return _e(S,F)},ft=(S)=>{switch(S.k){case"expr":return{...S,e:F(S.e)};case"if":return{...S,c:F(S.c),a:ft(S.a),b:S.b&&ft(S.b)};case"while":case"do":return{...S,c:F(S.c),body:ft(S.body)};case"for":return{...S,init:S.init&&ft(S.init),c:S.c&&F(S.c),step:S.step&&F(S.step),body:ft(S.body)};case"block":return{...S,list:S.list.map(ft)};case"return":return{...S,e:S.e&&F(S.e)};case"switch":return{...S,e:F(S.e),body:ft(S.body)};default:return S}},ut=ft(o.body),Q=o.c&&F(o.c),oe=F(et);if(!R.size)continue;let rt=(S,H)=>({k:"expr",e:{k:"assign",t:S.t,l:Kt(S),r:H}}),se=({k:S,parts:H,n:U})=>{let st=K!==void 0?T(K*S,w):D("*",O(Kt(A),w),T(S,w),w);return D("+",[...H.map((Ft)=>O(Ce(Ft),w)),st].reduce((Ft,Pt)=>D("+",Ft,Pt,w)),T(U,w),w)},Oe=[...R.values()].map((S)=>rt(S.p,se(S.l))),Is=(S,H)=>{let U={name:"",asm:t.unit.asmName(`_${r.sym.name}__${H}`),kind:"var",t:S,local:!0,scope:o.scope??[0,1/0]};return r.locals.push(U),U},pn=[...R.values()].map((S)=>{let H=Kt(S.p);if(v!==void 0)return{k:"inc",t:w,l:H,d:S.l.k*v<<16>>16,post:!1};let U=D("*",Ce(M),T(S.l.k,w),w);if(U.k!=="sym"&&U.k!=="cast"){let st=Is(w,"d");Oe.push(rt(st,U)),U=Kt(st)}return{k:"assign",t:w,l:H,r:D("+",Kt(S.p),U,w)}});r.locals.push(...[...R.values()].map((S)=>S.p));let dn=N(P?O(P,A.t):Kt(A),y),zs=(S,H)=>{if(Q?.k!=="cmp")return;let U=K!==void 0?xt(Q.op,T(K,Q.l.t),Ce(Q.r)):Ce(Q);if(U.k==="num"&&!U.v)return;let st=pn.reduce((fe,ue)=>ln(fe,ue),void 0),Ft={k:"block",list:[...Oe,...S,{k:"do",c:ln(st,H),body:ut}]},Pt=U.k==="num"?Ft:{k:"if",c:U,a:Ft};return K!==void 0&&g(d)?Pt:{k:"block",list:[...d?[d]:[],Pt]}},mn=()=>Q?.k==="cmp"&&Wt(qe(Q.l),A)&&!ht(Q.r)&&k(Q.r)&&!Yt(Q.r,A)&&I(Q.r.t)<=2?Q.r:void 0,ui=()=>{let S=mn();if(!S||Q?.k!=="cmp"||v===void 0||v<1)return;let[H]=dn,[U,st]=N(S,y);if(v>1&&(S.k!=="num"||K===void 0))return;if(Q.op==="!="?v!==1||U<0||K===void 0||(S.k==="num"?S.v<K:K!==0):Q.op!=="<")return;if(H<0)return;let Ft=K!==void 0?T(K,w):O(Kt(A),w),Pt=v>1?T(Math.ceil((st-H)/v),w):D("-",O(Ce(S),w),Ft,w),ue=((Pt.k==="num"?Pt.v:void 0)??st-H+1)<=256?tt:w,Ie=Is(ue,"n");return zs([rt(Ie,O(Pt,ue))],{k:"inc",t:ue,l:Kt(Ie),d:-1,post:!1})},hi=()=>{let S=mn();if(!S||Q?.k!=="cmp"||Q.op!=="<"||z[0]<1)return;let[H]=dn,[,U]=N(S,y);for(let{l:st,p:Ft}of R.values()){let Pt=st.k<<16>>16,fe=st.parts[0];if(Pt<1||st.parts.length!==1||fe.k!=="addr"||fe.s.kind!=="var"||H<0||st.n+Pt*H<0)continue;let ue=fe.s.at!==void 0?fe.s.at:t.top;if(ue+st.n+Pt*(U-1+z[1])>65535||ue+st.n+Pt*U>65535)continue;let Ie=D("+",Ce(fe),D("+",D("*",O(Ce(S),w),T(Pt,w),w),T(st.n,w),w),w);if(Ie.k==="addr")return zs([],{k:"cmp",op:"<",l:Kt(Ft),r:Ie,t:B});let kn=Is(w,"e");return zs([rt(kn,Ie)],{k:"cmp",op:"<",l:Kt(Ft),r:Kt(kn),t:B})}},gn=o.step===C&&!Yt(ut,A)&&$r(r.body,o,A),pi=gn||!Yt(ut,A)&&!Yt(oe,A)&&$r(r.body,o,A),Ms=gn?ui()??hi():void 0;if(!Ms){let S=pi&&!(Q&&Yt(Q,A)),H=pn.reduce((st,Ft)=>ln(st,Ft),S?void 0:{...C}),U={...o,c:Q,step:F(W(H)),body:ut};Ms={k:"block",list:K!==void 0&&g(d)?[...Oe,{...U,init:S?void 0:d}]:[...d?[d]:[],...Oe,{...U,init:void 0}]}}let di=Ms,Ke=(S)=>{if(S===o)return di;switch(S.k){case"if":return{...S,a:Ke(S.a),b:S.b&&Ke(S.b)};case"while":case"do":case"for":case"switch":return{...S,body:Ke(S.body)};case"block":return{...S,list:S.list.map(Ke)};default:return S}};return r.body=Ke(r.body),lt.length}return 0}var Ls={__mul:{code:`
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
    jmp  0`}};var zo=63596;function Mo(t){let e=0,s=1;for(let n of t)s=n.weight??s,e+=s*qs(n)+4*Ne(n);return e}function Ro(t,e,s){let{def:n}=e,r=hn(t,e,s,4);if(e.sym.naked||n.usesBC)return r.func;let i={body:n.body,locals:n.locals},o=Nr(e),a={body:n.body,locals:n.locals},c=[],l=r.quick,f=(p)=>(Object.assign(n,{body:a.body,locals:[...a.locals]}),p.reduce((m,k)=>Dr(t,e,k.id,k.only),0)),h=(p)=>{let m=f(p);if(!m&&p.length)return 0;let k=p.length?hn(t,e,s,1).cost:r.quick;if(k<l)l=k,c=p;return m};for(let p of o){let m=c,k=h([...m,{id:p}]);if(k>1)for(let E=0;E<Math.min(k,3);E++)h([...m,{id:p,only:E}])}if(c.length>1)for(let p of c)h(c.filter((m)=>m!==p));if(f(c),!c.length)return r.func;let u=hn(t,e,s,4);if(u.cost<r.cost)return u.func;return Object.assign(n,i),r.func}function hn(t,e,s,n){let r=(p)=>{try{let m=new Gs(t,e,p,s),k={slots:m.slots,retUses:m.retUses()},E=nn(m.run(),k);if(e.sym.naked)return{code:E,cost:0,gen:m,ctx:k};return E=nn(rn(E,k,!1),k),{code:rn(E,k,!0),cost:Mo(E),gen:m,ctx:k}}catch(m){if(m instanceof ge)return;throw m}},i=new Map,o=(p)=>{let m=[...p].map(([k,E])=>`${k.asm}=${E}`).sort().join();if(!i.has(m))i.set(m,r(p));return i.get(m)},a=o(new Map),c=new Map,l=a.cost,{def:f}=e;if(!e.sym.naked&&!f.usesBC){let p=new Map;for(let d of a.code){let x=d.mem?.sym??(d.op==="lxi"?d.imm?.sym:void 0);if(x)p.set(x,(p.get(x)??0)+(d.weight??1))}let m=f.locals.filter((d)=>!d.escaped&&bt(d.t)&&I(d.t)<=2&&!d.t.vol&&!(d.onStack&&!d.param)&&p.has(d.asm)).sort((d,x)=>p.get(x.asm)-p.get(d.asm)).slice(0,8),k=(d,x)=>d.scope[0]<x.scope[1]&&x.scope[0]<d.scope[1],E=(d)=>{let x=new Map,g=y;for(let C of d)for(let A of Ve(C)===1?["b","c"]:["bc"]){if([...x].some(([P,K])=>k(P,C)&&kt[K]&kt[A]))continue;if(x.has(C))continue;let W=new Map(x).set(C,A),et=o(W);if(et&&et.cost<g.cost)g=et,x=W}if(g.cost<a.cost)a=g,c=x},y=a;for(let d=0;d<Math.min(m.length,n);d++)if(E([m[d],...m.filter((x,g)=>g!==d)]),d===0)l=a.cost}let h=0;for(let p of a.code)h|=Rt(p).defs|(p.op==="jmp"?p.defs??0:0);let u=e.sym.t;if(u.clobbers!==void 0)h=u.clobbers|pt;return{func:{info:e,code:a.code,defs:h&re,slots:a.gen.slots,tables:a.gen.tables,alloc:c},cost:a.cost,quick:l}}function Fo(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),n=0,r=(i)=>{if(i>n)e.push(`    ds   ${i-n}`);n=Math.max(n,i)};for(let i=0;i<s.length;){let o=s[i];r(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===n&&a.length<(o.size===1?32:8))a.push(s[i++]),n+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((c)=>c.sym?c.n?`${c.sym.asm}+${c.n}`:c.sym.asm:Ct(c.n)).join(", "));else{let c=[],l="",f=()=>{if(l.length>1)c.push(`"${l}"`);else if(l)c.push(Ct(l.charCodeAt(0)));l=""};for(let h of a){let u=h.n&255;if(u>=32&&u<127&&u!==34&&u!==39&&u!==92&&u!==59&&u!==47)l+=String.fromCharCode(u);else f(),c.push(Ct(u))}f(),e.push("    db   "+c.join(", "))}}return r(I(t.t)),e}function Hr(t,e,s={}){ir();let n=s.org??0,r=s.stack??30208,i=new cn(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__");for(let[L,F]of Object.entries(s.defines??{}))i.define(L,F);let o=new an(i.run(t,e),(L)=>i.expand(L)),a=o.parse(),c=Cr(a,n<(r||30208)?r||30208:65535),l=new Map;for(let L of c.funcs)l.set(L.sym,Ro(c,L,l));let f=new Set,h=(L)=>{if(L.imm?.sym)f.add(L.imm.sym);if(L.mem?.sym)f.add(L.mem.sym);if(L.to&&L.op!=="label")f.add(L.to);if(L.argSlots?.forEach((F)=>f.add(F)),L.asm)for(let F of L.asm.match(/\b_\w+/g)??[])f.add(F)};for(let L of l.values())L.code.forEach(h);let u=new Set,p=(L)=>{if(u.has(L))return;u.add(L),Ls[L].needs?.forEach(p)};for(let L of f)if(L in Ls)p(L);let m=a.globals.filter((L)=>L.kind==="var"&&L.at===void 0),k=new Set([...f].map((L)=>L.toLowerCase())),E=new Set,y=(L)=>{if(E.has(L)||L.kind!=="var"||L.at!==void 0)return;E.add(L),L.init?.forEach((F)=>F.sym&&y(F.sym))};for(let L of m)if(k.has(L.asm.toLowerCase()))y(L);for(let L of E)if(!L.defined)throw new Le(`${L.name} is declared extern but not defined`);let d=new Map,x=new Map,g=0,C=[...c.funcs].reverse();for(let L=0;L<C.length;){let F=C.filter((ut)=>ut.scc===C[L].scc);L+=F.length;let ft=Math.max(0,...F.map((ut)=>x.get(ut)??0));for(let ut of F)for(let Q of ut.def.locals){if(!k.has(Q.asm.toLowerCase())||d.has(Q.asm))continue;d.set(Q.asm,ft),ft+=ut.recursive?Math.max(2,I(Q.t)):Ve(Q)===1?1:I(Q.t)}g=Math.max(g,ft);for(let ut of F)for(let Q of ut.calls){let oe=c.byName.get(Q);if(oe.scc!==ut.scc)x.set(oe,Math.max(x.get(oe)??0,ft))}}let A=[...E].filter((L)=>L.init),W=[...E].filter((L)=>!L.init).sort((L,F)=>(L.align??1)-(F.align??1)),et=l.get(a.names.get("main")),P=[et,...[...l.values()].filter((L)=>L!==et).reverse()],K=(L)=>{let F=[],ft=[],ut=L;for(let rt of W){let se=rt.align??1;ut=Math.ceil(ut/se)*se,ft.push({name:rt.asm,address:ut,size:I(rt.t)}),ut+=I(rt.t)}let Q=ut,oe=ft.map((rt)=>`${rt.name}: equ ${Ct(rt.address)}`);for(let[rt,se]of d)oe.push(`${rt}: equ ${Ct(Q+se)}`);if(oe.push(`__heap: equ ${Ct(Q+g)}`),F.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${Ct(n)}`,"","__start:"),r)F.push(`    lxi  sp, ${Ct(r)}`);if(F.push(`    lxi  h, ${Ct(s.exit??zo)}`,"    push h"),W.length){let rt=Q-L;if(rt<=256)F.push(`    lxi  h, ${Ct(L)}`,`    mvi  b, ${rt&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else F.push(`    lxi  h, ${Ct(L)}`,`    lxi  b, ${Ct(rt)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let rt of P){F.push("",`${rt.info.sym.asm}:`,...rt.code.map(Qn));for(let se of rt.tables)if(f.has(se.label))F.push(`${se.label}:`,...se.targets.map((Oe)=>`    dw   ${Oe}`))}for(let rt of u)F.push("",`${rt}:${Ls[rt].code}`);if(A.length)F.push("");for(let rt of A){if(rt.align&&rt.align>1)F.push(`    ds   (0-$)&${Ct(rt.align-1)}`);F.push(`${rt.asm}:`,...Fo(rt))}return F.push("","; variables","__end:",...oe,""),{asm:F.join(`
`),end:Q+g,bss:ft}},mt=(L)=>{let F=Pn(L).filter((ut)=>ut.data.length),ft=new Uint8Array(F.at(-1).end-n+1);for(let ut of F)ft.set(ut.data,ut.start-n);return ft},M=mt(K(16384).asm).length,v=K(n+M),z=mt(v.asm),R=new Map;for(let L of Ds(v.asm).split(`
`)){let F=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(L);if(F)R.set(F[2],parseInt(F[1],16))}let j=[...o.warnings],ct=r||30208;if(v.end>ct-64)j.push(`${e}: warning: the program and its variables end at ${Ct(v.end)}, too close to the stack at ${Ct(ct)}`);let lt={b:"B",c:"C",bc:"BC"};return{asm:v.asm,start:n,code:z,end:v.end,warnings:j,functions:P.map((L)=>({name:L.info.sym.name,size:L.code.reduce((F,ft)=>F+Ne(ft),0),registers:[...L.alloc].map(([F,ft])=>`${F.name||"(temp)"}=${lt[ft]}`).join(" "),frame:L.info.recursive?"recursive":""})),map:[...[...R].filter(([L])=>!/^l_\d+$/.test(L)).map(([L,F])=>({name:L,address:F,size:0})),...v.bss,...[...d].map(([L,F])=>({name:L,address:v.end-g+F,size:0}))].sort((L,F)=>L.address-F.address),file:(L)=>L==="bin"?z:Xn(z,n,n+z.length-1,L),listing:()=>Ds(v.asm)}}var $o=(t)=>t.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,(e)=>e.replace(/[^\n]/g," "));function No(t,e){let s=new RegExp(`(?<![A-Za-z0-9_])${e}(?![A-Za-z0-9_])`),n=$o(t).split(`
`).findIndex((r)=>s.test(r));return n<0?null:n+1}function Do(t,e){let s=(i)=>i.replace(/(;|\/\/).*/,"").replace(/\s+/g,"").toLowerCase(),n=s(e);if(!n)return null;let r=t.split(`
`).findIndex((i)=>s(i.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/,"").replace(/[})]\s*;?\s*$/,""))===n);return r<0?null:r+1}function Ho(t,e){let s=t.trimEnd().split(`
`).length;return Math.min(Math.max(e,1),s)}function Ur(t,e,s){if(s instanceof Mt)return s.file===e?Ho(t,s.line):null;if(s instanceof Le){let n=/^(\w+)(?:\(\))? is declared/.exec(s.message)?.[1];return n?No(t,n):null}return s instanceof at?Do(t,s.source):null}var Ye=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),Qt=(t,e)=>`<span class="t-${t}">${Ye(e)}</span>`,Cs=(t)=>new Set(t.split(" ")),Uo=Cs("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),Po=Cs("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),Bo=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function Pr(t){let e="",s=0;for(let n of t.matchAll(Bo)){let r=n[0];e+=Ye(t.slice(s,n.index)),s=n.index+r.length;let i=r[0];if(i==="/")e+=Qt("com",r);else if(/^[ \t]*#/.test(r)){let o=r.indexOf("<");e+=o<0?Qt("pp",r):Qt("pp",r.slice(0,o))+Qt("str",r.slice(o))}else if(i==='"'||i==="'")e+=Qt("str",r);else if(/[0-9]/.test(i))e+=Qt("num",r);else if(Uo.has(r))e+=Qt("kw",r);else if(Po.has(r))e+=Qt("type",r);else if(/^\s*\(/.test(t.slice(s,s+40)))e+=Qt("fn",r);else e+=Ye(r)}return e+Ye(t.slice(s))}var jo=Cs("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),Wo=Cs("a b c d e h l m sp psw");function Xo(t){let e="",s=t,n=(i,o)=>{let a=i.exec(s);if(!a)return!1;return e+=o?Qt(o,a[0]):Ye(a[0]),s=s.slice(a[0].length),!0};if(!n(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))n(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");n(/^\s+/);let r=/^[A-Za-z_.][\w.]*/.exec(s);if(r)e+=Qt(jo.has(r[0].toLowerCase())?"dir":"op",r[0]),s=s.slice(r[0].length);while(s){if(n(/^;.*/,"com"))break;if(n(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(n(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(s);if(i){e+=Wo.has(i[0].toLowerCase())?Qt("reg",i[0]):Ye(i[0]),s=s.slice(i[0].length);continue}n(/^[^;"'A-Za-z_.$?@0-9]+/)||n(/^./)}return e}var Br=(t)=>t.split(`
`).map(Xo).join(`
`);var jr=`// assert(x) prints x with its place and returns to the monitor when x is 0.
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
`;var Wr=`// Characters of the RK86: digits, Latin capitals and small letters (which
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
`;var Xr=`#pragma once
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
`;var qr=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var Yr=`// Variable arguments. They are on the stack in declaration order, so a
// va_list is a pointer that can be copied and passed on.
#pragma once
typedef char *va_list;
#define va_start(ap, last) ((ap) = __va_start)
#define va_arg(ap, type) (*(type *)(((ap) += __va_size(type)) - __va_size(type)))
#define va_copy(to, from) ((to) = (from))
#define va_end(ap) ((void)0)
#define __va_size(type) ((sizeof(type) + 1) & ~1)
`;var Kr=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var Gr=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var Vr=`#pragma once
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
`;var Zr=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
`;var Jr=`#pragma once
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
`;var Qr=`#pragma once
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
`;var ti=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var ei=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var si=`// Register variables, inline assembler and functions with a register interface.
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
`;var ni=`// The BYTE sieve: primes among the odd numbers from 3 to 16381.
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
`;var ri=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var ii=`// Tally: a spreadsheet. Arrows move, typing fills a cell, ENTER keeps it.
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
`;var la={"assert.h":jr,"ctype.h":Wr,"limits.h":Xr,"rk86.h":qr,"stdarg.h":Yr,"stdbool.h":Kr,"stddef.h":Gr,"stdint.h":Vr,"stdio.h":Zr,"stdlib.h":Jr,"string.h":Qr},As={hello:ti,snake:ri,lantern:ei,tally:ii,sieve:ni,registers:si},fa={read(t){let e=la[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function ua(t){let e=performance.now();try{return{output:Hr(t,"source.c",{reader:fa}),error:null,errorLine:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof Mt?s.toString():s.message,errorLine:Ur(t,"source.c",s),ms:performance.now()-e}}}var ha=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),Os=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function pa(t,e){let s=[];for(let n=0;n<t.length;n+=16){let r=[...t.slice(n,n+16)],i=r.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${Os(e+n)}  ${r.map(ha).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var oi="rk86cc-playground-source",li="rk86cc-playground-theme";function da(){try{return localStorage.getItem(li)==="light"?"light":"dark"}catch{return"dark"}}function ma(t){try{localStorage.setItem(li,t)}catch{}}var ai=(t)=>document.body.classList.toggle("theme-light",t==="light");function ga(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function ka(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var ba=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",fi="rk86cc-handoff:",_a=36e5;function xa(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(fi))continue;try{let{ts:n}=JSON.parse(localStorage.getItem(s)??"{}");if(!n||t-n>_a)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var va=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function ci(){let t=(M)=>document.getElementById(M),e=t("source"),s=t("source-colors").firstElementChild,n=t("asm"),r=t("error-line"),i=t("error"),o=t("status"),a=t("bytes"),c=t("run"),l=t("download"),f=t("download-format"),h=t("example"),u=t("reset"),p=t("theme"),m=t("confirm-modal"),k=t("confirm-message"),E=t("confirm-ok"),y=t("confirm-cancel"),d=null,x=(M)=>(k.textContent=M,m.hidden=!1,E.focus(),new Promise((v)=>d=v)),g=(M)=>{m.hidden=!0;let v=d;d=null,v?.(M)};E.addEventListener("click",()=>g(!0)),y.addEventListener("click",()=>g(!1)),m.addEventListener("click",(M)=>M.target===m&&g(!1)),window.addEventListener("keydown",(M)=>{if(m.hidden)return;if(M.key==="Escape")g(!1);if(M.key==="Enter")g(!0)});let C=()=>{s.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`,r.style.transform=`translateY(${-e.scrollTop}px)`},A=()=>{s.innerHTML=Pr(e.value)+`
`,C()};e.addEventListener("scroll",C),ai(da()),p.addEventListener("click",()=>{let M=document.body.classList.contains("theme-light")?"dark":"light";ai(M),ma(M)});let W=async(M,v)=>{if(e.value!==M&&!await x(`Replace the editor contents with ${v}? Your current edits will be lost.`))return;e.value=M,A(),K(),e.focus()};u.addEventListener("click",()=>void W(As.hello,"the hello example"));for(let M of Object.keys(As)){let v=document.createElement("option");v.value=M,v.textContent=`${M}.c`,h.append(v)}h.addEventListener("change",async()=>{let M=h.value;if(h.value="",M)await W(As[M],`examples/${M}.c`)});let et=null,P=(M,v,z="application/octet-stream")=>{let R=URL.createObjectURL(new Blob([v],{type:z})),j=document.createElement("a");j.href=R,j.download=M,document.body.appendChild(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(R),1e3)};l.addEventListener("click",()=>{let M=f.value,v="rk86cc-playground";if(M==="c")return P("rk86cc-playground.c",e.value,"text/plain");let z=et?.output;if(!z)return;if(M==="asm")return P("rk86cc-playground.asm",z.asm,"text/plain");if(M==="lst")return P("rk86cc-playground.lst",z.listing(),"text/plain");if(M==="bin"||M==="rk"||M==="rkr"||M==="pki"||M==="gam")P(`rk86cc-playground.${M}`,z.file(M))}),e.value=localStorage.getItem(oi)??As.hello,c.addEventListener("click",()=>{let M=et?.output;if(!M)return;let v=`data:;name=rk86cc-playground.rk;base64,${ka(M.file("rk"))}`,z=new URL(ba,location.href);if(z.origin===location.origin){xa();let R=va();try{localStorage.setItem(fi+R,JSON.stringify({ts:Date.now(),url:v}))}catch(j){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${j.message}`);return}z.searchParams.set("handoff",R)}else z.searchParams.set("run",v);window.open(z.toString(),"_blank","noopener")});let K=()=>{let M=ua(e.value);et=M;let{output:v,error:z}=M;if(v)n.innerHTML=Br(v.asm);else n.textContent="(no output)";let R=v?.warnings??[];i.textContent=z??R.join(`
`),r.hidden=M.errorLine===null,r.style.setProperty("--line",String(M.errorLine??1)),i.hidden=!z&&R.length===0,i.classList.toggle("warning",!z);let j=[`${M.ms.toFixed(1)} ms`];if(v)j.push(`${v.code.length} bytes, ${Os(v.start)}h–${Os(v.start+v.code.length-1)}h, variables up to ${Os(v.end-1)}h`);if(R.length)j.push(`${R.length} warning${R.length===1?"":"s"}`);o.textContent=j.join(" · "),a.textContent=v?pa(v.code,v.start):"",a.hidden=!v,c.disabled=!v,localStorage.setItem(oi,e.value)},mt=ga(K,()=>Math.max(150,et?.ms??0));e.addEventListener("input",()=>{A(),mt()}),A(),K()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ci);else ci();
