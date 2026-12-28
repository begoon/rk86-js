var{readFileSync:Ta,writeFileSync:La,mkdirSync:Ca}=(()=>({}));function ie(t){if(typeof t!=="string")throw TypeError("Path must be a string. Received "+JSON.stringify(t))}function kr(t,e){var s="",r=0,n=-1,i=0,o;for(var a=0;a<=t.length;++a){if(a<t.length)o=t.charCodeAt(a);else if(o===47)break;else o=47;if(o===47){if(n===a-1||i===1);else if(n!==a-1&&i===2){if(s.length<2||r!==2||s.charCodeAt(s.length-1)!==46||s.charCodeAt(s.length-2)!==46){if(s.length>2){var c=s.lastIndexOf("/");if(c!==s.length-1){if(c===-1)s="",r=0;else s=s.slice(0,c),r=s.length-1-s.lastIndexOf("/");n=a,i=0;continue}}else if(s.length===2||s.length===1){s="",r=0,n=a,i=0;continue}}if(e){if(s.length>0)s+="/..";else s="..";r=2}}else{if(s.length>0)s+="/"+t.slice(n+1,a);else s=t.slice(n+1,a);r=a-n-1}n=a,i=0}else if(o===46&&i!==-1)++i;else i=-1}return s}function gi(t,e){var s=e.dir||e.root,r=e.base||(e.name||"")+(e.ext||"");if(!s)return r;if(s===e.root)return s+r;return s+t+r}function is(){var t="",e=!1,s;for(var r=arguments.length-1;r>=-1&&!e;r--){var n;if(r>=0)n=arguments[r];else{if(s===void 0)s=process.cwd();n=s}if(ie(n),n.length===0)continue;t=n+"/"+t,e=n.charCodeAt(0)===47}if(t=kr(t,!e),e)if(t.length>0)return"/"+t;else return"/";else if(t.length>0)return t;else return"."}function br(t){if(ie(t),t.length===0)return".";var e=t.charCodeAt(0)===47,s=t.charCodeAt(t.length-1)===47;if(t=kr(t,!e),t.length===0&&!e)t=".";if(t.length>0&&s)t+="/";if(e)return"/"+t;return t}function _r(t){return ie(t),t.length>0&&t.charCodeAt(0)===47}function xr(){if(arguments.length===0)return".";var t;for(var e=0;e<arguments.length;++e){var s=arguments[e];if(ie(s),s.length>0)if(t===void 0)t=s;else t+="/"+s}if(t===void 0)return".";return br(t)}function ki(t,e){if(ie(t),ie(e),t===e)return"";if(t=is(t),e=is(e),t===e)return"";var s=1;for(;s<t.length;++s)if(t.charCodeAt(s)!==47)break;var r=t.length,n=r-s,i=1;for(;i<e.length;++i)if(e.charCodeAt(i)!==47)break;var o=e.length,a=o-i,c=n<a?n:a,l=-1,f=0;for(;f<=c;++f){if(f===c){if(a>c){if(e.charCodeAt(i+f)===47)return e.slice(i+f+1);else if(f===0)return e.slice(i+f)}else if(n>c){if(t.charCodeAt(s+f)===47)l=f;else if(f===0)l=0}break}var u=t.charCodeAt(s+f),p=e.charCodeAt(i+f);if(u!==p)break;else if(u===47)l=f}var h="";for(f=s+l+1;f<=r;++f)if(f===r||t.charCodeAt(f)===47)if(h.length===0)h+="..";else h+="/..";if(h.length>0)return h+e.slice(i+l);else{if(i+=l,e.charCodeAt(i)===47)++i;return e.slice(i)}}function bi(t){return t}function vr(t){if(ie(t),t.length===0)return".";var e=t.charCodeAt(0),s=e===47,r=-1,n=!0;for(var i=t.length-1;i>=1;--i)if(e=t.charCodeAt(i),e===47){if(!n){r=i;break}}else n=!1;if(r===-1)return s?"/":".";if(s&&r===1)return"//";return t.slice(0,r)}function yr(t,e){if(e!==void 0&&typeof e!=="string")throw TypeError('"ext" argument must be a string');ie(t);var s=0,r=-1,n=!0,i;if(e!==void 0&&e.length>0&&e.length<=t.length){if(e.length===t.length&&e===t)return"";var o=e.length-1,a=-1;for(i=t.length-1;i>=0;--i){var c=t.charCodeAt(i);if(c===47){if(!n){s=i+1;break}}else{if(a===-1)n=!1,a=i+1;if(o>=0)if(c===e.charCodeAt(o)){if(--o===-1)r=i}else o=-1,r=a}}if(s===r)r=a;else if(r===-1)r=t.length;return t.slice(s,r)}else{for(i=t.length-1;i>=0;--i)if(t.charCodeAt(i)===47){if(!n){s=i+1;break}}else if(r===-1)n=!1,r=i+1;if(r===-1)return"";return t.slice(s,r)}}function _i(t){ie(t);var e=-1,s=0,r=-1,n=!0,i=0;for(var o=t.length-1;o>=0;--o){var a=t.charCodeAt(o);if(a===47){if(!n){s=o+1;break}continue}if(r===-1)n=!1,r=o+1;if(a===46){if(e===-1)e=o;else if(i!==1)i=1}else if(e!==-1)i=-1}if(e===-1||r===-1||i===0||i===1&&e===r-1&&e===s+1)return"";return t.slice(e,r)}function xi(t){if(t===null||typeof t!=="object")throw TypeError('The "pathObject" argument must be of type Object. Received type '+typeof t);return gi("/",t)}function vi(t){ie(t);var e={root:"",dir:"",base:"",ext:"",name:""};if(t.length===0)return e;var s=t.charCodeAt(0),r=s===47,n;if(r)e.root="/",n=1;else n=0;var i=-1,o=0,a=-1,c=!0,l=t.length-1,f=0;for(;l>=n;--l){if(s=t.charCodeAt(l),s===47){if(!c){o=l+1;break}continue}if(a===-1)c=!1,a=l+1;if(s===46){if(i===-1)i=l;else if(f!==1)f=1}else if(i!==-1)f=-1}if(i===-1||a===-1||f===0||f===1&&i===a-1&&i===o+1){if(a!==-1)if(o===0&&r)e.base=e.name=t.slice(1,a);else e.base=e.name=t.slice(o,a)}else{if(o===0&&r)e.name=t.slice(1,i),e.base=t.slice(1,a);else e.name=t.slice(o,i),e.base=t.slice(o,a);e.ext=t.slice(i,a)}if(o>0)e.dir=t.slice(0,o-1);else if(r)e.dir="/";return e}var yi="/",wi=":",wa=((t)=>(t.posix=t,t))({resolve:is,normalize:br,isAbsolute:_r,join:xr,relative:ki,_makeLong:bi,dirname:vr,basename:yr,extname:_i,format:xi,parse:vi,sep:yi,delimiter:wi,win32:null,posix:null});class ht extends Error{line;column;source;file;constructor(t,e,s,r=1,n){super(t),this.name="AsmError",this.line=e,this.source=s,this.column=r,this.file=n}}function Et(t){let e=t.match(/\S/);return e?(e.index??0)+1:1}var Ei={B:0,C:1,D:2,E:3,H:4,L:5,M:6,A:7},os={B:0,D:1,H:2,SP:3},wr={B:0,D:1,H:2,PSW:3},cs={NOP:0,HLT:118,RET:201,XCHG:235,EI:251,DI:243,CMA:47,STC:55,CMC:63,DAA:39,RLC:7,RRC:15,RAL:23,RAR:31,PCHL:233,SPHL:249,XTHL:227,RNZ:192,RZ:200,RNC:208,RC:216,RPO:224,RPE:232,RP:240,RM:248},ls={ADD:128,ADC:136,SUB:144,SBB:152,ANA:160,XRA:168,ORA:176,CMP:184},fs={ADI:198,ACI:206,SUI:214,SBI:222,ANI:230,XRI:238,ORI:246,CPI:254},us={JMP:195,JNZ:194,JZ:202,JNC:210,JC:218,JPO:226,JPE:234,JP:242,JM:250,CALL:205,CNZ:196,CZ:204,CNC:212,CC:220,CPO:228,CPE:236,CP:244,CM:252,LDA:58,STA:50,LHLD:42,SHLD:34},Fs=new Set([...Object.keys(cs),...Object.keys(ls),...Object.keys(fs),...Object.keys(us),"MOV","MVI","INR","DCR","LXI","DAD","INX","DCX","PUSH","POP","LDAX","STAX","IN","OUT","RST","DB","DW","DS","ORG","SECTION","END","EQU"]),Si={Z:"JNZ",NZ:"JZ",C:"JNC",NC:"JC",PO:"JPE",PE:"JPO",P:"JM",M:"JP","==":"JNZ","<>":"JZ"},Ti=new Set(["PSW","B","D","H"]);function Li(t,e,s){let r=[];for(let n=t.length-1;n>=0;n--)r.push({text:`	POP ${t[n]}`,orig:e,file:s});return r.push({text:"\tRET",orig:e,file:s}),r}function Or(t,e){let s={counter:{n:0},procCounter:{n:0},includeStack:e?.file?[e.file]:[],readInclude:e?.readInclude};return Ir(t,e?.file,s)}function Ir(t,e,s){let r=t.split(`
`),n=[],i=[],o=null;for(let a=0;a<r.length;a++){let c=r[a],l=a+1,f=$s(c).trim(),u=f.match(/^\.?include\s+(.+)$/i);if(u){let m=u[1].trim(),k=m.match(/^"([^"]*)"$/),w=m.match(/^'([^']*)'$/),b=k?.[1]??w?.[1];if(b===void 0)throw new ht('include requires a quoted filename, e.g. include "foo.inc"',l,c,Et(c),e);if(!s.readInclude)throw new ht("include is not supported in this environment",l,c,Et(c),e);let d;try{d=s.readInclude(b,e)}catch(g){throw new ht(`cannot read include "${b}": ${g.message}`,l,c,Et(c),e)}if(s.includeStack.includes(d.resolvedFile)){let g=[...s.includeStack,d.resolvedFile].join(" -> ");throw new ht(`circular include: ${g}`,l,c,Et(c),e)}s.includeStack.push(d.resolvedFile);let _=Ir(d.source,d.resolvedFile,s);s.includeStack.pop(),n.push(..._);continue}let p=f.match(/^\.?if\s+(\S+)\s*$/i);if(p){let m=p[1].toUpperCase(),k=Si[m];if(!k)throw new ht(`unknown .if condition: ${p[1]}`,l,c,Et(c),e);let w=s.counter.n++;i.push({id:w,sawElse:!1,line:l,source:c}),n.push({text:`	${k} @_if_${w}_else`,orig:l,file:e});continue}if(/^\.?else\s*$/i.test(f)){let m=i[i.length-1];if(!m)throw new ht(".else without .if",l,c,Et(c),e);if(m.sawElse)throw new ht("duplicate .else",l,c,Et(c),e);m.sawElse=!0,n.push({text:`	JMP @_if_${m.id}_exit`,orig:l,file:e}),n.push({text:`@_if_${m.id}_else:`,orig:l,file:e});continue}if(/^\.?endif\s*$/i.test(f)){let m=i.pop();if(!m)throw new ht(".endif without .if",l,c,Et(c),e);let k=m.sawElse?"exit":"else";n.push({text:`@_if_${m.id}_${k}:`,orig:l,file:e});continue}let h=f.match(/^([A-Za-z_]\w*):?\s+\.?proc\b\s*(.*)$/i);if(h&&!Fs.has(h[1].toUpperCase())){if(o)throw new ht("nested .proc not allowed",l,c,Et(c),e);let m=h[1],k=h[2].trim(),w=[];if(k)for(let d of k.split(/[,\s]+/)){if(!d)continue;let _=d.toUpperCase();if(!Ti.has(_))throw new ht(`invalid .proc register: ${d} (expected PSW, B, D, or H)`,l,c,Et(c),e);w.push(_)}let b=s.procCounter.n++;o={regs:w,line:l,source:c,exitLabel:`__proc_${b}_exit`,returnUsed:!1},n.push({text:`${m}:`,orig:l,file:e});for(let d of w)n.push({text:`	PUSH ${d}`,orig:l,file:e});continue}if(/^\.proc(\s|$)/i.test(f)||/^proc\s+\S/i.test(f))throw new ht(".proc requires a label",l,c,Et(c),e);if(/^\.?endp\s*$/i.test(f)){if(!o)throw new ht(".endp without .proc",l,c,Et(c),e);if(o.returnUsed)n.push({text:`${o.exitLabel}:`,orig:l,file:e});n.push(...Li(o.regs,l,e)),o=null;continue}if(/^\.?return\s*$/i.test(f)){if(!o)throw new ht(".return outside .proc",l,c,Et(c),e);if(o.regs.length===0)n.push({text:"\tRET",orig:l,file:e});else o.returnUsed=!0,n.push({text:`	JMP ${o.exitLabel}`,orig:l,file:e});continue}n.push({text:c,orig:l,file:e})}if(i.length){let a=i[i.length-1];throw new ht(".if without .endif",a.line,a.source,Et(a.source),e)}if(o)throw new ht(".proc without .endp",o.line,o.source,Et(o.source),e);return n}var Er=10;function hs(t){let e=$s(t),s=[],r=0,n=!1,i="";for(let o=0;o+2<e.length;o++){let a=e[o];if(n){if(a==="\\"&&o+1<e.length){o++;continue}if(a===i)n=!1;continue}if(a==='"'||a==="'"){n=!0,i=a;continue}if(a!==" "||e[o+1]!=="/"&&e[o+1]!=="\\"||e[o+2]!==" ")continue;let c=o+3;while(c<e.length&&e[c]===" ")c++;let l=c;if(e[c]===".")c++;let f=c;while(f<e.length&&/\w/.test(e[f]))f++;if(f===c)continue;let u=e.slice(l,f).toUpperCase();if(u.startsWith("."))u=u.slice(1);if(!Fs.has(u))continue;s.push(e.slice(r,o)),r=o+2,o+=2}if(s.push(e.slice(r)),s.length>Er)throw Error(`too many statements on one line (max ${Er})`);return s}function zr(t){if(t in cs)return 1;if(t in ls)return 1;if(t==="MOV"||t==="INR"||t==="DCR")return 1;if(t==="PUSH"||t==="POP")return 1;if(t==="DAD"||t==="INX"||t==="DCX")return 1;if(t==="LDAX"||t==="STAX")return 1;if(t==="RST")return 1;if(t==="MVI")return 2;if(t in fs)return 2;if(t==="IN"||t==="OUT")return 2;if(t==="LXI")return 3;if(t in us)return 3;throw Error(`unknown mnemonic: ${t}`)}var ps={"\\":92,'"':34,"'":39,n:10,r:13,t:9,"0":0};function Mr(t){let e=t.slice(1,-1),s=[];for(let r=0;r<e.length;r++){let n=e[r];if(n==="\\"){if(r+1>=e.length)throw Error("dangling '\\' in string");let i=e[r+1];if(!(i in ps))throw Error(`unknown escape sequence '\\${i}'`);s.push(ps[i]),r++}else s.push(n.charCodeAt(0))}return s}function $s(t){let e=!1,s="";for(let r=0;r<t.length;r++){let n=t[r];if(e){if(n==="\\"&&r+1<t.length){r++;continue}if(n===s)e=!1}else if(n==='"'||n==="'")e=!0,s=n;else if(n===";")return t.slice(0,r)}return t}function Ci(t){let e=[],s="",r=!1,n="";for(let i=0;i<t.length;i++){let o=t[i];if(r){if(s+=o,o==="\\"&&i+1<t.length){s+=t[i+1],i++;continue}if(o===n)r=!1}else if(o==='"'||o==="'")r=!0,n=o,s+=o;else if(o===",")e.push(s.trim()),s="";else s+=o}if(s.trim())e.push(s.trim());return e}var Ai=new Set(["ORG","SECTION","END","DB","DW","DS","EQU"]);function Rr(t){if(t.startsWith(".")&&Ai.has(t.slice(1).toUpperCase()))return t.slice(1);return t}var Sr=/^(?:[A-Za-z_]\w*|@\w+|\.\w+)$/;function Tr(t){return Fs.has(Rr(t).toUpperCase())}function ds(t){let e=$s(t).trim();if(!e)return{operands:[]};let s,r=e.indexOf(":");if(r>0&&Sr.test(e.slice(0,r).trim()))s=e.slice(0,r).trim(),e=e.slice(r+1).trim();if(!e)return{label:s,operands:[]};let n=e.search(/\s/),i=n<0?e:e.slice(0,n),o=n<0?"":e.slice(n).trim();if(!s&&o&&Sr.test(i)&&!Tr(i)){let c=o.match(/^\S+/)?.[0]??"";if(Tr(c))s=i,n=o.search(/\s/),i=n<0?o:o.slice(0,n),o=n<0?"":o.slice(n).trim()}let a=Rr(i);if(s&&a.toUpperCase()==="EQU")return{label:s,mnemonic:"EQU",operands:[o],isEqu:!0};return{label:s,mnemonic:a,operands:o?Ci(o):[]}}function Oi(t){let e=[],s=0;while(s<t.length){let r=t[s];if(/\s/.test(r)){s++;continue}if(r==="'"&&s+3<t.length&&t[s+1]==="\\"&&t[s+3]==="'"){let n=t[s+2];if(!(n in ps))throw Error(`unknown escape sequence '\\${n}'`);e.push({kind:"num",val:ps[n]}),s+=4;continue}if(r==="'"&&s+2<t.length&&t[s+2]==="'"){e.push({kind:"num",val:t.charCodeAt(s+1)}),s+=3;continue}if(r==="$"){e.push({kind:"id",val:"$"}),s++;continue}if(r==="@"){let n=s+1;while(n<t.length&&/\w/.test(t[n]))n++;if(n===s+1)throw Error("expected identifier after '@'");e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(r==="."){let n=s+1;while(n<t.length&&/\w/.test(t[n]))n++;if(n===s+1)throw Error("expected identifier after '.'");e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(/[0-9]/.test(r)){let n=s;while(n<t.length&&/[0-9A-Za-z_]/.test(t[n]))n++;let i=t.slice(s,n);if(/^[0-9A-Fa-f]+[hH]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),16)});else if(/^[01]+[bB]$/.test(i))e.push({kind:"num",val:parseInt(i.slice(0,-1),2)});else if(/^[0-9]+$/.test(i))e.push({kind:"num",val:parseInt(i,10)});else if(/^[0-9A-Fa-f]+$/.test(i))throw Error(`invalid number: ${i} (missing 'h' suffix?)`);else throw Error(`invalid number: ${i}`);s=n;continue}if(/[A-Za-z_]/.test(r)){let n=s;while(n<t.length&&/\w/.test(t[n]))n++;e.push({kind:"id",val:t.slice(s,n)}),s=n;continue}if(r==="<"&&t[s+1]==="<"){e.push({kind:"op",val:"<<"}),s+=2;continue}if(r===">"&&t[s+1]===">"){e.push({kind:"op",val:">>"}),s+=2;continue}if("+-*/%&|^~()".includes(r)){e.push({kind:"op",val:r}),s++;continue}throw Error(`unexpected character in expression: '${r}'`)}return e}function Ct(t,e,s=0,r=""){let n=Oi(t),i=0;function o(){return n[i]}function a(){return n[i++]}function c(d){let _=o();return _!==void 0&&_.kind==="op"&&_.val===d}function l(){let d=o();if(!d)throw Error("unexpected end of expression");if(d.kind==="num")return a(),d.val;if(d.kind==="id"){a();let _=d.val;if(_==="$")return s;let g=_.toUpperCase();if(g==="LOW"||g==="HIGH"){if(!c("("))throw Error(`${g} requires parentheses`);a();let q=w();if(!c(")"))throw Error("expected ')'");return a(),g==="LOW"?q&255:q>>8&255}let A=_;if(A.startsWith("@")||A.startsWith(".")){if(!r)throw Error(`local label without scope: ${_}`);A=r+A}let O=A.toUpperCase();if(e.has(O))return e.get(O);throw Error(`unknown symbol: ${_}`)}if(d.kind==="op"&&d.val==="("){a();let _=w();if(!c(")"))throw Error("expected ')'");return a(),_}throw Error(`unexpected token: ${d.val}`)}function f(){if(c("-"))return a(),-f()&65535;if(c("+"))return a(),f();if(c("~"))return a(),~f()&65535;return l()}function u(){let d=f();while(c("*")||c("/")||c("%")){let _=a().val,g=f();if(_==="*")d=d*g&65535;else if(_==="/")d=Math.trunc(d/g)&65535;else d=d%g&65535}return d}function p(){let d=u();while(c("+")||c("-")){let _=a().val,g=u();d=_==="+"?d+g&65535:d-g&65535}return d}function h(){let d=p();while(c("<<")||c(">>")){let _=a().val,g=p();d=_==="<<"?d<<g&65535:d>>>g&65535}return d}function m(){let d=h();while(c("&"))a(),d=d&h();return d}function k(){let d=m();while(c("^"))a(),d=(d^m())&65535;return d}function w(){let d=k();while(c("|"))a(),d=(d|k())&65535;return d}let b=w();if(i<n.length)throw Error(`unexpected token: ${n[i].val}`);return b}function zt(t,e,s){if(e.length!==s)throw Error(`${t} takes ${s} operand${s===1?"":"s"}, got ${e.length}`)}function Re(t,e){let s=Ei[e.toUpperCase()];if(s===void 0)throw Error(`${t}: invalid register '${e}' (expected B C D E H L M A)`);return s}function de(t,e,s){let r=Object.keys(s).join(" "),n=s[e.toUpperCase()];if(n===void 0)throw Error(`${t}: invalid register pair '${e}' (expected ${r})`);return n}function as(t,e){let s=e>=65280&&e<=65535;if(e<-128||e>255&&!s)throw Error(`${t}: 8-bit value out of range: ${e}`);return e&255}function Lr(t,e){if(e<-32768||e>65535)throw Error(`${t}: 16-bit value out of range: ${e}`);return[e&255,e>>8&255]}var Cr={B:0,D:1};function Fr(t,e,s,r=0,n=""){if(t in cs)return zt(t,e,0),[cs[t]];if(t in ls)return zt(t,e,1),[ls[t]|Re(t,e[0])];if(t in fs)return zt(t,e,1),[fs[t],as(t,Ct(e[0],s,r,n))];if(t in us){zt(t,e,1);let[i,o]=Lr(t,Ct(e[0],s,r,n));return[us[t],i,o]}if(t==="MOV"){zt(t,e,2);let i=Re(t,e[0]),o=Re(t,e[1]);if(i===6&&o===6)throw Error("MOV M,M is not a valid instruction (encodes to HLT)");return[64|i<<3|o]}if(t==="MVI")return zt(t,e,2),[6|Re(t,e[0])<<3,as(t,Ct(e[1],s,r,n))];if(t==="INR")return zt(t,e,1),[4|Re(t,e[0])<<3];if(t==="DCR")return zt(t,e,1),[5|Re(t,e[0])<<3];if(t==="LXI"){zt(t,e,2);let[i,o]=Lr(t,Ct(e[1],s,r,n));return[1|de(t,e[0],os)<<4,i,o]}if(t==="DAD")return zt(t,e,1),[9|de(t,e[0],os)<<4];if(t==="INX")return zt(t,e,1),[3|de(t,e[0],os)<<4];if(t==="DCX")return zt(t,e,1),[11|de(t,e[0],os)<<4];if(t==="PUSH")return zt(t,e,1),[197|de(t,e[0],wr)<<4];if(t==="POP")return zt(t,e,1),[193|de(t,e[0],wr)<<4];if(t==="LDAX")return zt(t,e,1),[10|de(t,e[0],Cr)<<4];if(t==="STAX")return zt(t,e,1),[2|de(t,e[0],Cr)<<4];if(t==="IN")return zt(t,e,1),[219,as(t,Ct(e[0],s,r,n))];if(t==="OUT")return zt(t,e,1),[211,as(t,Ct(e[0],s,r,n))];if(t==="RST"){zt(t,e,1);let i=Ct(e[0],s,r,n);if(i<0||i>7)throw Error(`RST: vector out of range 0..7: ${i}`);return[199|i<<3]}throw Error(`cannot encode: ${t} ${e.join(", ")}`)}function $r(t,e,s=0,r=""){let n=[];for(let i of t){let o=s+n.length;if(i.startsWith('"')&&i.endsWith('"')&&i.length>=2||i.startsWith("'")&&i.endsWith("'")&&i.length>=2)for(let a of Mr(i))n.push(a);else n.push(Ct(i,e,o,r)&255)}return n}function Nr(t,e,s=0,r=""){let n=[];for(let i of t){let o=Ct(i,e,s+n.length,r)&65535;n.push(o&255,o>>8&255)}return n}function Dr(t){if(t.length!==1)throw Error("DS takes one operand: count [(fill)]");let e=t[0].match(/^(.+?)\s+\((.+)\)\s*$/);if(e)return{count:e[1],fill:e[2]};return{count:t[0],fill:"0"}}function Ii(t,e,s=0,r=""){let{count:n,fill:i}=Dr(t),o=Ct(n,e,s,r),a=Ct(i,e,s,r)&255;return Array(o).fill(a)}function Ns(t,e,s=0,r=""){let{count:n}=Dr(t);return Ct(n,e,s,r)}function Hr(t){let e=0;for(let s of t)if(s.startsWith('"')&&s.endsWith('"')&&s.length>=2||s.startsWith("'")&&s.endsWith("'")&&s.length>=2)e+=Mr(s).length;else e++;return e}function Ur(t,e){let s=Or(t,e),r=new Map,n=[],i=0,o="",a=!1;for(let h=0;h<s.length&&!a;h++){let{text:m,orig:k,file:w}=s[h];try{for(let b of hs(m)){let d=ds(b);if(d.label){let g=d.label;if(g.startsWith("@")||g.startsWith(".")){if(!o)throw Error(`local label without preceding normal label: ${g}`);g=o+g}else if(!d.isEqu)o=d.label;if(d.isEqu){Br(r,n,g,d.operands[0],i,o,k,m,w);continue}Ds(r,n,g,k,m,w),r.set(g.toUpperCase(),i)}if(!d.mnemonic)continue;let _=d.mnemonic.toUpperCase();if(_==="EQU")continue;if(_==="ORG"){i=Ct(d.operands[0],r,i,o);continue}if(_==="SECTION")continue;if(_==="END"){a=!0;break}if(_==="DB"){i+=Hr(d.operands);continue}if(_==="DW"){i+=d.operands.length*2;continue}if(_==="DS"){i+=Ns(d.operands,r,i,o);continue}i+=zr(_)}}catch(b){if(b instanceof ht)throw b;throw new ht(b.message,k,m,Et(m),w)}}jr(r,n);let c=[],l=null,f=new Set,u="",p=!1;for(let h=0;h<s.length&&!p;h++){let{text:m,orig:k,file:w}=s[h];try{for(let b of hs(m)){let d=ds(b);if(d.label&&!d.label.startsWith("@")&&!d.label.startsWith(".")&&!d.isEqu)u=d.label;if(d.isEqu||!d.mnemonic)continue;let _=d.mnemonic.toUpperCase();if(_==="EQU")continue;let g=l?l.start+l.data.length:0;if(_==="ORG"){if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);let O=Ct(d.operands[0],r,g,u);l={start:O,end:O,data:[]};continue}if(_==="SECTION"){if(!l)throw Error("SECTION before ORG");let O=d.operands[0];if(!O)throw Error("SECTION requires a name");if(f.has(O.toUpperCase()))throw Error(`duplicate section name: ${O}`);f.add(O.toUpperCase()),l.name=O;continue}if(_==="END"){p=!0;break}if(!l)throw Error("code before ORG");let A=_==="DB"?$r(d.operands,r,g,u):_==="DW"?Nr(d.operands,r,g,u):_==="DS"?Ii(d.operands,r,g,u):Fr(_,d.operands,r,g,u);l.data.push(...A)}}catch(b){if(b instanceof ht)throw b;throw new ht(b.message,k,m,Et(m),w)}}if(l&&l.data.length)l.end=l.start+l.data.length-1,c.push(l);return c}var Ar=20;function Fe(t){return t.toString(16).toUpperCase().padStart(4,"0")}function zi(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Mi(t,e){return((t?t.padEnd(Math.max(Ar,t.length+1)):"".padEnd(Ar))+e).trimEnd()}function Pr(t){return t instanceof Error&&/^unknown symbol:/.test(t.message)}function Ds(t,e,s,r,n,i){let o=s.toUpperCase();if(t.has(o)||e.some((a)=>a.name.toUpperCase()===o))throw new ht(`duplicate symbol: ${s}`,r,n,Et(n),i)}function Br(t,e,s,r,n,i,o,a,c){Ds(t,e,s,o,a,c);try{t.set(s.toUpperCase(),Ct(r,t,n,i))}catch(l){if(Pr(l))e.push({name:s,expr:r,pc:n,lastLabel:i,orig:o,line:a,file:c});else throw l}}function jr(t,e){while(e.length>0){let s=!1,r=[];for(let n of e)try{t.set(n.name.toUpperCase(),Ct(n.expr,t,n.pc,n.lastLabel)),s=!0}catch(i){if(Pr(i))r.push(n);else throw new ht(i.message,n.orig,n.line,Et(n.line),n.file)}if(!s){let n=r[0];try{Ct(n.expr,t,n.pc,n.lastLabel)}catch(i){throw new ht(i.message,n.orig,n.line,Et(n.line),n.file)}return}e.length=0,e.push(...r)}}function Ri(t){let e=new Map,s=[],r=0,n="",i=!1;for(let o=0;o<t.length&&!i;o++){let{text:a,orig:c,file:l}=t[o];try{for(let f of hs(a)){let u=ds(f);if(u.label){let h=u.label;if(h.startsWith("@")||h.startsWith(".")){if(!n)throw Error(`local label without preceding normal label: ${h}`);h=n+h}else if(!u.isEqu)n=u.label;if(u.isEqu){Br(e,s,h,u.operands[0],r,n,c,a,l);continue}Ds(e,s,h,c,a,l),e.set(h.toUpperCase(),r)}if(!u.mnemonic)continue;let p=u.mnemonic.toUpperCase();if(p==="EQU")continue;if(p==="ORG"){r=Ct(u.operands[0],e,r,n);continue}if(p==="SECTION")continue;if(p==="END"){i=!0;break}if(p==="DB"){r+=Hr(u.operands);continue}if(p==="DW"){r+=u.operands.length*2;continue}if(p==="DS"){r+=Ns(u.operands,e,r,n);continue}r+=zr(p)}}catch(f){if(f instanceof ht)throw f;throw new ht(f.message,c,a,Et(a),l)}}return jr(e,s),e}function Fi(t,e){let s=Or(t,e),r=Ri(s),n=[],i=0,o="",a=!1;for(let c=0;c<s.length;c++){let{text:l,orig:f,file:u}=s[c];if(a){n.push({orig:f,file:u,prefix:"",display:l,bytes:[]});continue}try{let p=hs(l);for(let h=0;h<p.length;h++){let m=p[h],k=h===0?l:"",w=ds(m);if(w.label&&!w.label.startsWith("@")&&!w.label.startsWith(".")&&!w.isEqu)o=w.label;if(w.isEqu){let _=Ct(w.operands[0],r,i,o);n.push({orig:f,file:u,prefix:"="+Fe(_),display:k,bytes:[]});continue}if(!w.mnemonic){if(w.label)n.push({orig:f,file:u,prefix:Fe(i)+":",display:k,addr:i,bytes:[]});else if(h===0)n.push({orig:f,file:u,prefix:"",display:k,bytes:[]});continue}let b=w.mnemonic.toUpperCase();if(b==="ORG"){i=Ct(w.operands[0],r,i,o),n.push({orig:f,file:u,prefix:Fe(i)+":",display:k,addr:i,bytes:[]});continue}if(b==="SECTION"){n.push({orig:f,file:u,prefix:"",display:k,bytes:[]});continue}if(b==="END"){n.push({orig:f,file:u,prefix:"",display:k,bytes:[]}),a=!0;break}if(b==="DS"){let _=Ns(w.operands,r,i,o);n.push({orig:f,file:u,prefix:Fe(i)+":",display:k,addr:i,bytes:[]}),i+=_;continue}let d=b==="DB"?$r(w.operands,r,i,o):b==="DW"?Nr(w.operands,r,i,o):Fr(b,w.operands,r,i,o);for(let _=0;_<d.length;_+=4){let g=d.slice(_,_+4),A=Fe(i+_)+": "+g.map(zi).join(" ");n.push({orig:f,file:u,prefix:A,display:_===0?k:"",addr:i+_,bytes:g})}if(d.length===0)n.push({orig:f,file:u,prefix:Fe(i)+":",display:k,addr:i,bytes:[]});i+=d.length}}catch(p){if(p instanceof ht)throw p;throw new ht(p.message,f,l,Et(l),u)}}return n}function Hs(t,e){return Fi(t,e).map((s)=>Mi(s.prefix,s.display)).join(`
`)}function $i(t){let e=0,s=0;while(s<t.length-1){let i=t[s];e=e+i+(i<<8)&65535,s+=1}let r=e&65280,n=e&255;return r|n+t[s]&255}function Wr(t,e,s,r,n=0){if(r==="bin")return t;let i=r==="pki"||r==="gam",o=new Uint8Array((i?5:4)+t.length+n+3),a=0;if(i)o[a++]=230;o[a++]=e>>8&255,o[a++]=e&255,o[a++]=s>>8&255,o[a++]=s&255,o.set(t,a),a+=t.length+n;let c=$i(t);return o[a++]=230,o[a++]=c>>8&255,o[a++]=c&255,o}var At={k:"void"},nt={k:"int",size:1,signed:!1},Ve={k:"int",size:1,signed:!0},X={k:"int",size:2,signed:!0},y={k:"int",size:2,signed:!1},me={k:"int",size:4,signed:!0},le={k:"int",size:4,signed:!1},gs={k:"int",size:1,signed:!1,bool:!0},Dt=(t)=>({k:"ptr",to:t});function I(t){switch(t.k){case"int":return t.size;case"ptr":return 2;case"arr":return I(t.of)*Math.max(t.n,0);case"struct":return t.tag.size;case"func":return 2;default:return 1}}var kt=(t)=>t.k==="int"||t.k==="ptr",K=(t)=>t.k==="int"&&t.size===4,Tt=(t)=>t.k==="int"&&t.signed;function tt(t){switch(t.k){case"void":return"void";case"int":return t.bool?"bool":t.size===4?t.signed?"long":"unsigned long":t.size===1?t.signed?"signed char":"char":t.signed?"int":"unsigned";case"ptr":return tt(t.to)+"*";case"arr":return`${tt(t.of)}[${t.n<0?"":t.n}]`;case"struct":return`${t.tag.union?"union":"struct"} ${t.tag.name}`;case"func":return`${tt(t.ret)}(${t.params.map((e)=>tt(e.t)).join(", ")})`}}function Ne(t,e){if(K(e))return Tt(e)?t|0:t>>>0;if(e.k==="int"&&e.size===1)return e.signed?(t&255^128)-128:t&255;if(Tt(e))return(t&65535^32768)-32768;return t&65535}var T=(t,e=X)=>({k:"num",t:e,v:Ne(t,e)}),Ze=(t)=>t.narrow!==void 0?1:I(t.t),Xr=(t)=>({...t.s.at!==void 0?{n:t.s.at+t.off&65535}:{sym:t.s.asm,n:t.off},size:t.s.narrow!==void 0||I(t.t)===1?1:2,...t.t.vol||t.s.t.vol||t.s.at!==void 0?{vol:!0}:{}});function R(t,e){let s=t.t,r=s.k==="int"?s.bool?[0,1]:s.size===4?s.signed?[-2147483648,2147483647]:[0,4294967295]:s.size===1?s.signed?[-128,127]:[0,255]:s.signed?[-32768,32767]:[0,65535]:[0,65535],n=(i,o)=>i>=r[0]&&o<=r[1]?[i,o]:r;switch(t.k){case"num":return[t.v,t.v];case"sym":return t.s.narrow!==void 0?[0,t.s.narrow]:t.off===0&&e?.has(t.s)?n(...e.get(t.s)):r;case"cast":return n(...R(t.e,e));case"cmp":case"lnot":case"land":case"lor":return[0,1];case"comma":return n(...R(t.r,e));case"sel":{let[i,o]=R(t.a,e),[a,c]=R(t.b,e);return n(Math.min(i,a),Math.max(o,c))}case"neg":{let[i,o]=R(t.e,e);return n(-o,-i)}case"lcmp":return[-1,1];case"bin":{let[i,o]=R(t.l,e),[a,c]=R(t.r,e);switch(t.op){case"+":return n(i+a,o+c);case"-":return n(i-c,o-a);case"*":{let l=[i*a,i*c,o*a,o*c];return n(Math.min(...l),Math.max(...l))}case"&":if(a>=0&&i>=0)return[0,Math.min(o,c)];if(a>=0)return[0,c];if(i>=0)return[0,o];return r;case"|":case"^":{if(i<0||a<0)return r;let l=1;while(l<=Math.max(o,c))l*=2;return n(0,l-1)}case"<<":return a===c&&a>=0&&a<32&&i>=0?n(i*2**a,o*2**a):r;case">>":return i>=0?a===c&&a>=0&&a<32?[Math.floor(i/2**a),Math.floor(o/2**a)]:[0,o]:r;case"/":return i>=0&&a>0?[Math.floor(i/c),Math.floor(o/a)]:r;case"%":return i>=0&&a>0?[0,Math.min(o,c-1)]:r}}}return r}function Ht(t){switch(t.k){case"deref":return[t.p];case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":return[t.l,t.r];case"lop":return t.r?[t.l,t.r]:[t.l];case"lcall":return[t.e,t.lo,t.hi];case"neg":case"not":case"lnot":case"cast":case"sign":return[t.e];case"sel":return[t.c,t.a,t.b];case"divmod":return[t.l,t.r,t.q,t.m];case"inc":return[t.l];case"call":return t.p?[t.p,...t.args]:t.args;default:return[]}}var xe=(t,e)=>e(ve(t,(s)=>xe(s,e)));function ve(t,e){let s=t;switch(t.k){case"deref":s={...t,p:e(t.p)};break;case"bin":case"cmp":case"land":case"lor":case"comma":case"assign":case"rmw":case"copy":case"lcmp":case"mulw":case"pair":s={...t,l:e(t.l),r:e(t.r)};break;case"lop":s={...t,l:e(t.l),r:t.r&&e(t.r)};break;case"lcall":s={...t,e:e(t.e),lo:e(t.lo),hi:e(t.hi)};break;case"neg":case"not":case"lnot":case"cast":case"sign":s={...t,e:e(t.e)};break;case"sel":s={...t,c:e(t.c),a:e(t.a),b:e(t.b)};break;case"divmod":s={...t,l:e(t.l),r:e(t.r),q:e(t.q),m:e(t.m)};break;case"inc":s={...t,l:e(t.l)};break;case"call":s={...t,p:t.p&&e(t.p),args:t.args.map(e)};break;default:s={...t}}return s}function Pt(t,e){e(t);for(let s of Ht(t))Pt(s,e)}function Z(t,e,s){if(!t)return;s?.(t);let r=(n)=>n&&Pt(n,e);switch(t.k){case"expr":r(t.e);break;case"if":r(t.c),Z(t.a,e,s),Z(t.b,e,s);break;case"while":case"do":r(t.c),Z(t.body,e,s);break;case"for":Z(t.init,e,s),r(t.c),r(t.step),Z(t.body,e,s);break;case"block":t.list.forEach((n)=>Z(n,e,s));break;case"return":r(t.e);break;case"switch":r(t.e),Z(t.body,e,s);break;case"asm":t.args.forEach(r);break}}function Qt(t,e){let s=(n)=>xe(n,e),r=(n)=>Qt(n,e);switch(t.k){case"expr":return{...t,e:s(t.e)};case"if":return{...t,c:s(t.c),a:r(t.a),b:t.b&&r(t.b)};case"while":case"do":return{...t,c:s(t.c),body:r(t.body)};case"for":return{...t,init:t.init&&r(t.init),c:t.c&&s(t.c),step:t.step&&s(t.step),body:r(t.body)};case"block":return{...t,list:t.list.map(r)};case"return":return{...t,e:t.e&&s(t.e)};case"switch":return{...t,e:s(t.e),body:r(t.body)};case"asm":return{...t,args:t.args.map(s)};default:return t}}var Ni=new Set(["assign","rmw","inc","call","copy","divmod","lop","lcall"]);function pt(t){if(t.k==="sym"&&(t.t.vol||t.s.at!==void 0&&kt(t.s.t)))return!0;return Ni.has(t.k)||!!(t.t.vol&&t.k==="deref")||Ht(t).some(pt)}function z(t,e){if(e.k==="int"&&e.bool)return t.t.k==="int"&&t.t.bool?t:{k:"cast",t:e,e:vt("!=",t,T(0,t.t.k==="ptr"?y:t.t))};if(t.k==="num")return T(t.v,e);if(t.k==="addr"&&I(e)===2)return{...t,t:e};if(I(t.t)===2&&I(e)===2&&t.k==="cast"&&I(t.e.t)===2)return{k:"cast",t:e,e:t.e};if(t.t.k==="int"&&e.k==="int"&&t.t.size===e.size&&t.t.signed===e.signed)return t;if(K(t.t)){if(t.k==="cast"&&K(e))return z(t.e,e);if(!K(e)){if(t.k==="cast"&&kt(t.e.t))return z(t.e,e);if(t.k==="bin"&&"+-*&|^".includes(t.op))return z(N(t.op,z(t.l,y),z(t.r,y),y),e);if(t.k==="bin"&&t.op==="<<"&&t.r.k==="num")return z(t.r.v>15&&!pt(t.l)?T(0,y):N("<<",z(t.l,y),t.r,y),e);if(t.k==="neg"||t.k==="not")return z({...t,e:z(t.e,y),t:y},e);if(t.k==="sel")return{...t,a:z(t.a,e),b:z(t.b,e),t:e}}}return{k:"cast",t:e,e:t}}function qr(...t){if(t.every(([e,s])=>e>=0&&s<=65535))return y;if(t.every(([e,s])=>e>=-32768&&s<=32767))return X}function $e(t,e,s,r){let n=t==="<<"||t===">>";if(e.k==="num"&&s.k==="num"){let c=e.v,l=s.v,f=n?l&255:0;switch(t){case"+":return T(c+l,r);case"-":return T(c-l,r);case"*":return T(Math.imul(c,l),r);case"&":return T(c&l,r);case"|":return T(c|l,r);case"^":return T(c^l,r);case"<<":return T(f>31?0:c<<f,r);case">>":return T(Math.floor(c/2**Math.min(f,40)),r);case"/":if(l)return T(Math.trunc(c/l),r);break;case"%":if(l)return T(c%l,r);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];let i={k:"bin",op:t,l:e,r:s,t:r},o=s.k==="num"&&s.v>=0&&s.v<16;if(!n||o){let c=qr(R(e),R(i),...n?[]:[R(s)]);if(c&&(c===y||t!=="/"&&t!=="%"||s.k==="num"&&s.v!==-1))return z(N(t,z(e,c),n?s:z(s,c),c),r)}if(s.k!=="num")return i;let a=s.v;if(t==="-")return $e("+",e,T(-a,r),r);if(t==="+"||t==="|"||t==="^"||n){if(a===0)return z(e,r)}if(t==="+"&&e.k==="bin"&&e.op==="+"&&e.r.k==="num")return $e("+",e.l,T(e.r.v+a,r),r);if(t==="*"&&a===0&&!pt(e))return T(0,r);if((t==="*"||t==="/")&&a===1)return z(e,r);if(a>0&&Number.isInteger(Math.log2(a))){if(t==="*")return $e("<<",e,T(Math.log2(a)),r);if(R(e)[0]>=0||!Tt(r)){if(t==="/")return $e(">>",e,T(Math.log2(a)),r);if(t==="%")return $e("&",e,T(a-1,r),r)}}if(t==="&"&&a===0&&!pt(e))return T(0,r);if(t==="&"&&(a|0)===-1)return z(e,r);return i}function N(t,e,s,r){if(K(r))return $e(t,e,s,r);if(e.k==="num"&&s.k==="num"){let n=e.v,i=s.v,o=i&65535;switch(t){case"+":return T(n+i,r);case"-":return T(n-i,r);case"*":return T(Math.imul(n,i),r);case"&":return T(n&i,r);case"|":return T(n|i,r);case"^":return T(n^i,r);case"<<":return T(o>15?0:n<<o,r);case">>":return T(o>15?n<0?-1:0:n>>o,r);case"/":if(i)return T(Math.trunc(n/i),r);break;case"%":if(i)return T(n%i,r);break}}if(e.k==="num"&&"+*&|^".includes(t))[e,s]=[s,e];if(t==="-"&&s.k==="num")return N("+",e,T(-s.v,X),r);if(t==="+"&&e.k!=="addr"&&s.k==="addr")[e,s]=[s,e];if(t==="+")if(s.k==="num"){if(s.v===0)return z(e,r);if(e.k==="addr")return{...e,t:r,off:e.off+s.v};let n=ms(e);if(n.k==="bin"&&n.op==="+"&&n.r.k==="num")return N("+",n.l,T(n.r.v+s.v),r)}else{let n=ms(e),i=ms(s);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("+",e,i.l,r),i.r,r);if(n.k==="bin"&&n.op==="+"&&n.r.k==="num")return N("+",N("+",n.l,s,r),n.r,r)}if(s.k==="num"){let n=s.v&65535;if(t==="*"){if(n===0)return pt(e)?{k:"comma",l:e,r:T(0,r),t:r}:T(0,r);if(n===1)return z(e,r);let i=ms(e);if(i.k==="bin"&&i.op==="+"&&i.r.k==="num")return N("+",N("*",i.l,s,r),T(i.r.v*s.v),r);if(i.k==="bin"&&i.op==="*"&&i.r.k==="num")return N("*",i.l,T(Math.imul(i.r.v,s.v)),r);if((n&n-1)===0)return N("<<",e,T(Math.log2(n)),r)}if(t==="<<"||t===">>"){if(n===0)return z(e,r);if(t==="<<"&&n>15&&!pt(e))return T(0,r)}if((t==="/"||t==="%")&&s.v>0&&(R(e)[0]>=0||!Tt(r))&&(n&n-1)===0)return t==="/"?N(">>",e,T(Math.log2(n)),r):N("&",e,T(n-1),r);if(t==="&"){if(n===0&&!pt(e))return T(0,r);let[i,o]=R(e);if(n===65535||i>=0&&(n+1&n)===0&&o<=n)return z(e,r)}if((t==="|"||t==="^")&&n===0)return z(e,r);if(t==="/"&&s.v===1)return z(e,r)}return{k:"bin",op:t,l:e,r:s,t:r}}function ms(t){while(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t}var Di={"==":"==","!=":"!=","<":">",">":"<","<=":">=",">=":"<="},Us={"==":"!=","!=":"==","<":">=",">=":"<",">":"<=","<=":">"};function vt(t,e,s){if(e.k==="num"&&s.k!=="num")return vt(Di[t],s,e);let[r,n]=R(e),[i,o]=R(s);if(!pt(e)&&!pt(s)){let a=T(1),c=T(0);if(n<i)return t==="<"||t==="<="||t==="!="?a:c;if(r>o)return t===">"||t===">="||t==="!="?a:c;if(n<=i&&t==="<=")return a;if(n<=i&&t===">")return c;if(r>=o&&t===">=")return a;if(r>=o&&t==="<")return c;if(r===n&&i===o&&r===i)return t==="=="||t==="<="||t===">="?a:c}if(K(e.t)){let a=qr([r,n],[i,o]);if(a)return vt(t,z(e,a),z(s,a))}if(s.k==="num"){if(t===">"&&s.v<32767)return vt(">=",e,{...s,v:s.v+1});if(t==="<="&&s.v<32767)return vt("<",e,{...s,v:s.v+1});if(t===">="&&s.v===1&&r>=0)return vt("!=",e,{...s,v:0});if(t==="<"&&s.v===1&&r>=0)return vt("==",e,{...s,v:0});let a=e.k==="cast"?e.e:e;if(s.v===0&&(t==="!="||t==="==")&&(a.k==="cmp"||a.k==="land"||a.k==="lor"||a.k==="lnot"))return t==="!="?a:ye(a)}return{k:"cmp",op:t,l:e,r:s,t:X}}function ye(t){if(t.k==="num")return T(t.v?0:1);if(t.k==="cmp")return{...t,op:Us[t.op]};if(t.k==="lnot"&&(t.e.k==="cmp"||t.e.k==="land"||t.e.k==="lor"))return t.e;return{k:"lnot",e:t,t:X}}var V=1;var Ws=8,te=16;var ge=256,we=512,Bt=6,et=24,Y=96,dt=384,oe=511,jt={a:1,b:2,c:4,d:8,e:16,h:32,l:64},re={b:6,d:24,h:96,sp:0,psw:385},bt={...jt,bc:6,de:24,hl:96,dehl:120,psw:385,cy:256,zf:128},Ot=(t)=>{if(t&=65535,t<10)return String(t);let e=t.toString(16).toUpperCase();return(/^[A-F]/.test(e)?"0":"")+e+"h"};function ks(t){let e=t.n;if(t.sym===void 0){if(t.part==="lo")e&=255;if(t.part==="hi")e=e>>8&255;return Ot(e)}e=(e&65535^32768)-32768;let s=e===0?t.sym:e>0?`${t.sym}+${e}`:`${t.sym}-${-e}`;return t.part==="lo"?`LOW(${s})`:t.part==="hi"?`HIGH(${s})`:s}var bs="m",Vr=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),Xs=new Set(["adi","aci","sui","sbi","ani","xri","ori","cpi"]),js={z:128,nz:128,m:128,p:128,pe:128,po:128,c:256,nc:256},qs={z:"nz",nz:"z",c:"nc",nc:"c",m:"p",p:"m",pe:"po",po:"pe"},Kt=(t)=>t.op[0]==="j"&&t.op!=="jmp",_s=(t)=>t.op[0]==="r"&&t.op.slice(1)in js;var Je=(t)=>t.op==="jmp"||t.op==="ret"||t.op==="pchl"||t.op==="hlt",Ps=(t)=>t===void 0?0:t===bs?96:jt[t]??0,Bs=(t)=>t===void 0||t===bs?0:jt[t]??0,Yr=new WeakMap;function $t(t){let e=Yr.get(t);if(!e)Yr.set(t,e=Hi(t));return e}function Hi(t){let{op:e,a:s,b:r}=t,n=(i,o)=>({uses:i,defs:o});if(e==="nop")return n(t.uses??0,0);if(e==="label"||e==="ei"||e==="di")return n(0,0);if(e==="save")return n(0,t.list.some((i)=>i!=="bc")?96:0);if(e==="restore")return n(0,(t.list.some((i)=>i!=="bc")?120:0)&~(t.ret??0));if(e==="mov")return n(Ps(r)|(s===bs?96:0),Bs(s));if(e==="mvi")return n(s===bs?96:0,Bs(s));if(e==="lxi")return n(0,re[s]);if(e==="lda")return n(0,1);if(e==="sta")return n(1,0);if(e==="lhld")return n(0,96);if(e==="shld")return n(96,0);if(e==="ldax")return n(re[s],1);if(e==="stax")return n(1|re[s],0);if(e==="xchg")return n(120,120);if(e==="xthl")return n(96,96);if(Vr.has(e)){let i=1|Ps(s);if(s==="a"&&(e==="xra"||e==="sub"||e==="sbb"))i=0;if(e==="adc"||e==="sbb")i|=256;return n(i,(e==="cmp"?0:1)|384)}if(Xs.has(e))return n(1|(e==="aci"||e==="sbi"?256:0),(e==="cpi"?0:1)|384);if(e==="inr"||e==="dcr")return n(Ps(s),Bs(s)|128);if(e==="inx"||e==="dcx")return n(re[s],re[s]);if(e==="dad")return n(96|re[s],352);if(e==="rlc"||e==="rrc")return n(1,257);if(e==="ral"||e==="rar")return n(257,257);if(e==="cma")return n(1,1);if(e==="daa")return n(385,385);if(e==="stc")return n(0,256);if(e==="cmc")return n(256,256);if(e==="push")return n(s==="psw"&&t.asm===void 0?1:re[s],0);if(e==="pop")return n(0,re[s]);if(e==="sphl")return n(96,0);if(e==="pchl")return t.targets?n(96,0):n(511,511);if(e==="in")return n(0,1);if(e==="out")return n(1,0);if(e==="jmp")return n(t.uses??0,t.defs??0);if(e==="ret")return n(t.uses??0,0);if(e==="call")return n(t.uses??511,t.defs??511);if(Kt(t))return n((js[e.slice(1)]??384)|(t.uses??0),t.defs??0);if(_s(t))return n((js[e.slice(1)]??384)|(t.uses??0),0);if(e==="hlt")return n(0,0);return n(511,511)}var Kr={lxi:10,lda:13,sta:13,lhld:16,shld:16,ldax:7,stax:7,xchg:4,xthl:18,inx:5,dcx:5,dad:10,push:11,pop:10,sphl:5,pchl:5,jmp:10,call:17,ret:10,in:10,out:10,label:0};function Ys(t){if(t.op==="save")return t.list.reduce((e,s)=>e+(s==="bc"?11:27),0);if(t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?10:26),0);if(t.op==="call")return 17+(t.extra??0);if(t.op in Kr)return Kr[t.op];if(t.op==="mov")return t.a==="m"||t.b==="m"?7:5;if(t.op==="mvi")return t.a==="m"?10:7;if(Vr.has(t.op))return t.a==="m"?7:4;if(Xs.has(t.op))return 7;if(t.op==="inr"||t.op==="dcr")return t.a==="m"?10:5;if(Kt(t))return 10;if(_s(t))return 8;return 4}var Ui=new Set(["lxi","lda","sta","lhld","shld","jmp","call"]);function De(t){if(t.op==="label")return 0;if(t.op==="save"||t.op==="restore")return t.list.reduce((e,s)=>e+(s==="bc"?1:4),0);if(Ui.has(t.op)||Kt(t))return 3;if(t.op==="mvi"||Xs.has(t.op)||t.op==="in"||t.op==="out")return 2;return 1}var Pi=3,xs=(t)=>t.reduce((e,s)=>e+Ys(s)+Pi*De(s),0);function Ks(t,e){if(t.op==="xchg"&&t.asm===void 0)return e&-121|(e&24)<<2|(e&96)>>2;if((t.op==="ral"||t.op==="rar")&&!(e&1))return e&-257|1;let s=$t(t);return e&~s.defs|s.uses}var Gr=new WeakMap;function Zr(t){let e=Gr.get(t);if(!e){e={defs:0,exposed:0};let s=new Map,r=0;for(let n=t.length-1;n>=0;n--){let i=t[n],o=$t(i);if(e.defs|=o.defs|(i.op==="call"&&!i.pure?512:0),i.op==="label")s.set(i.to,r);else if(Je(i))r=s.get(i.to??"")??0;else if(Kt(i))r|=s.get(i.to)??0;r=Ks(i,r)}e.exposed=r,Gr.set(t,e)}return e}var ae=(t)=>Zr(t).defs,vs=(t)=>Zr(t).exposed;function Jr(t){if(t.asm!==void 0)return t.op==="label"?`${t.to}:`:`    ${t.asm}`;if(t.op==="label")return`${t.to}:`;let e=[];if(t.a)e.push(t.a);if(t.b)e.push(t.b);if(t.imm)e.push(ks(t.imm));if(t.mem&&(t.op==="lda"||t.op==="sta"||t.op==="lhld"||t.op==="shld"))e.push(ks(t.mem));if(t.to)e.push(t.to);return`    ${t.op.padEnd(5)}${e.join(", ")}`.trimEnd()}var v=(t,e,s)=>({op:t,a:e,b:s}),x=(t,e)=>({op:"mov",a:t,b:e}),st=(t,e)=>({op:"mvi",a:t,imm:typeof e==="number"?{n:e&255}:e}),ft=(t,e)=>({op:"lxi",a:t,imm:typeof e==="number"?{n:e&65535}:e}),mt=(t,e)=>({op:t,imm:{n:e&255}}),xt=(t)=>({op:"label",to:t}),ot=(t,e)=>({op:t===""?"jmp":"j"+t,to:e});var He=new Map;[..."ЮАБЦДЕФГХИЙКЛМНОПЯРСТУЖВЬЫЗШЭЩЧЪ"].forEach((t,e)=>{He.set(t,96+e),He.set(t.toLowerCase(),96+e)});He.set("Ё",101);He.set("ё",101);var Bi={"▘":1,"▝":2,"▀":3,"▗":4,"▚":5,"▐":6,"▜":7,"✿":9,"↑":11,"◀":14,"▼":15,"▖":16,"▌":17,"▞":18,"▛":19,"▄":20,"▙":21,"▟":22,"█":23,"│":27,"─":28,"▶":29,"⌐":30};for(let[t,e]of Object.entries(Bi))He.set(t,e);function Qr(t,e){let s=t.codePointAt(0);if(s<128)return e&&t>="a"&&t<="z"?s-32:s;return He.get(t)}class Ft extends Error{file;line;constructor(t,e,s){super(t);this.file=e;this.line=s}toString(){return`${this.file}:${this.line}: error: ${this.message}`}}var ji=["<<=",">>=","...","->","++","--","<<",">>","<=",">=","==","!=","&&","||","+=","-=","*=","/=","%=","&=","|=","^=","##"],Wi={n:10,r:13,t:9,"0":0,a:7,b:8,f:12,v:11,e:27,"\\":92,"'":39,'"':34,"?":63};function Ee(t,e,s={}){let r=[],n=0,i=1,o=!0,a=!1,c=(u)=>{throw new Ft(u,e,i)},l=(u,p=i)=>{r.push({...u,file:e,line:p,first:o,space:a}),o=!1,a=!1},f=(u)=>{let p=[];n++;while(t[n]!==u){if(n>=t.length||t[n]===`
`)c(`missing ${u}`);if(t[n]==="\\"){if(n++,t[n]===`
`)n++,i++;else if(t[n]==="x"){let k=/^[0-9a-fA-F]+/.exec(t.slice(n+1,n+3));if(!k)return c("bad \\x escape");p.push(parseInt(k[0],16)),n+=1+k[0].length}else if(/[0-7]/.test(t[n])){let k=/^[0-7]{1,3}/.exec(t.slice(n,n+3));p.push(parseInt(k[0],8)&255),n+=k[0].length}else{let k=Wi[t[n]];if(k===void 0)c(`unknown escape \\${t[n]}`);p.push(k),n++}continue}let h=String.fromCodePoint(t.codePointAt(n)),m=Qr(h,!!s.upper);if(m===void 0)c(`character "${h}" is not in the RK86 character set`);p.push(m),n+=h.length}return n++,p};while(n<t.length){let u=t[n];if(u===`
`){n++,i++,o=!0,a=!1;continue}if(u===" "||u==="\t"||u==="\r"||u==="\f"||u==="\uFEFF"){n++,a=!0;continue}if(u==="\\"&&/^\\\r?\n/.test(t.slice(n,n+3))){n=t.indexOf(`
`,n)+1,i++,a=!0;continue}if(t.startsWith("//",n)){while(n<t.length&&t[n]!==`
`)n++;continue}if(t.startsWith("/*",n)){let m=t.indexOf("*/",n+2);if(m<0)c("comment is not closed");for(;n<m;n++)if(t[n]===`
`)i++;n=m+2,a=!0;continue}let p=/^[A-Za-z_]\w*/.exec(t.slice(n,n+128));if(p){let m=p[0];n+=m.length;let k=r.at(-1)?.s==="#"&&r.at(-1)?.first;if((m==="asm"||m==="__asm")&&!k){let w=/^\s*\{/.exec(t.slice(n));if(w){let b=i,d=n+w[0].length,_=d,g=1,A="";for(;d<t.length;d++){let O=t[d];if(A){if(O===`
`)A="";else if(O==="\\")d++;else if(O===A)A=""}else if(O===";"||t.startsWith("//",d)){while(d<t.length&&t[d]!==`
`)d++;d--}else if(O==="'"||O==='"')A=O;else if(O==="{")g++;else if(O==="}"&&--g===0)break}if(g)c("asm block is not closed");for(let O=n;O<d;O++)if(t[O]===`
`)i++;l({k:"asm",s:t.slice(_,d)},b+(w[0].match(/\n/g)?.length??0)),n=d+1;continue}}l({k:"id",s:m});continue}if(p=/^(0[xX][0-9a-fA-F]+|0[bB][01]+|[0-9]+)([uUlL]*)/.exec(t.slice(n,n+64)),p){let m=t[n+p[0].length];if(m&&/[\w.]/.test(m))c(m==="."?"floating point is not supported":`bad number ${p[0]}${m}`);let k=p[1],w=/^0[xXbB]/.test(k)?Number(k):k.length>1&&k[0]==="0"?parseInt(k,8):parseInt(k,10);if(w>4294967295)c(`${k} does not fit in 32 bits`);if(/ll/i.test(p[2]))c("long long is not supported");let b=/u/i.test(p[2]),d=k[0]!=="0"&&!b,_=/l/i.test(p[2])||w>65535||d&&w>32767;n+=p[0].length,l({k:"num",s:p[0],v:w,uns:b||w>(_?2147483647:32767),long:_});continue}if(u==='"'){let m=n,k=i,w=f('"');l({k:"str",s:t.slice(m,n),data:w},k);continue}if(u==="'"){let m=n,k=f("'");if(k.length!==1)c("a character constant must hold one character");l({k:"chr",s:t.slice(m,n),v:k[0]});continue}let h=ji.find((m)=>t.startsWith(m,n))??u;if(!/^[-+*\/%&|^~!<>=?:;,.()\[\]{}#@]/.test(h))c(`unexpected character "${u}"`);n+=h.length,l({k:"op",s:h})}return r}class ke extends Error{}var Xi=["a","e","c","l","d","b"],qi=["hl","de","bc"];function tn(t,e){let s=0;for(let r of t.params)if(r.reg)s|=bt[r.reg];return t.params.map((r,n)=>{if(r.reg)return{r:r.reg};let i=(I(r.t)===1?Xi.slice(0,3):qi).find((o)=>!(bt[o]&s));if(!i)return{slot:e?.def?.params[n]};return s|=bt[i],{r:i}})}function Qe(t){if(t.ret.k==="void")return;if(t.wide)return"dehl";return t.returns??(I(t.ret)===1?"a":"hl")}var Ue={"+":{reg:"add",imm:"adi",comm:!0},"-":{reg:"sub",imm:"sui",comm:!1},"&":{reg:"ana",imm:"ani",comm:!0},"|":{reg:"ora",imm:"ori",comm:!0},"^":{reg:"xra",imm:"xri",comm:!0},cmp:{reg:"cmp",imm:"cpi",comm:!1}},Yi={__mul:{uses:Y|et,defs:V|Y|dt,extra:500},__mul8:{uses:V|et,defs:V|et|Y|dt,extra:300},__udiv:{uses:Y|et,defs:V|et|Y|dt,extra:750},__sdiv:{uses:Y|et,defs:V|et|Y|dt,extra:850},__smod:{uses:Y|et,defs:V|et|Y|dt,extra:850},__sdivmod:{uses:Y|et,defs:V|et|Y|dt,extra:900},__div8:{uses:V|te,defs:V|Ws|dt,extra:400},__shl:{uses:Y|V,defs:V|Y|dt,extra:80},__shr:{uses:Y|V,defs:V|Y|te|dt,extra:200},__sar:{uses:Y|V,defs:V|Y|te|dt,extra:220},__shl8:{uses:V|te,defs:V|te|dt,extra:80},__shr8:{uses:V|te,defs:V|te|dt,extra:100},__scmp:{uses:Y|et,defs:V|dt,extra:40},__copy:{uses:Y|et|Bt,defs:V|Bt|et|Y|dt,extra:500},__mulw:{uses:Y|et,defs:V|et|Y|dt,extra:900},__mulsw:{uses:Y|et,defs:V|et|Y|dt,extra:1050}},Ki={"+":{name:"__ladd",extra:130},"-":{name:"__lsub",extra:130},"&":{name:"__land",extra:130},"|":{name:"__lor",extra:130},"^":{name:"__lxor",extra:130},"+w":{name:"__laddw",r:"word",extra:60},"-w":{name:"__lsubw",r:"word",extra:60},"++":{name:"__linc",extra:20},"--":{name:"__ldec",extra:40},"*":{name:"__lmul",extra:2e3},"/":{name:"__lsdiv",extra:3e3},"%":{name:"__lsmod",extra:3e3},"u/":{name:"__ludiv",extra:2500},"u%":{name:"__lumod",extra:2500},"/r":{name:"__lsdivr",extra:3100},"u/r":{name:"__ludivr",extra:2550},"<<":{name:"__lshl",r:"count",extra:400},">>":{name:"__lsar",r:"count",extra:400},"u>>":{name:"__lshr",r:"count",extra:400},neg:{name:"__lneg",extra:110},not:{name:"__lnot",extra:90}},Ut=(t)=>({op:"call",to:t,pure:t!=="__copy",...Yi[t]}),en=~Bt,_t=(t)=>{let[e,s]=R(t);return e>=0&&s<=255},sn=(...t)=>t.every(_t)||t.every((e)=>R(e)[0]>=-128&&R(e)[1]<=127),Gs=(t)=>t.k==="cast"&&t.t.k==="int"&&!!t.t.bool,ne=(t)=>{while(t.k==="cast"&&!Gs(t)&&t.t.k!=="void")t=t.e;return t},Mt=(t)=>{while(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2)t=t.e;return t},Wt=(t)=>t.k==="sym"?t.s.narrow!==void 0||I(t.t)===1:I(t.t)===1,rn=0,It=()=>"l_"+ ++rn,nn=()=>void(rn=0);class Vs{prog;info;alloc;compiled;memo8=new Map;memo16=new Map;weight=1;breaks=[];continues=[];saveIds=0;allocMask=0;pins=0;exit="";asmBlocks=0;cases=new Map;tables=[];def;ft;slots=new Map;constructor(t,e,s,r){this.prog=t;this.info=e;this.alloc=s;this.compiled=r;this.def=e.def,this.ft=e.sym.t;for(let n of s.values())this.allocMask|=bt[n];for(let n of this.def.locals)if(!n.escaped&&!s.has(n))this.slots.set(n.asm,Ze(n))}fail(t){throw new Ft(t,this.def.file,this.def.line)}best(t){let e,s=1/0;for(let r of t){if(!r)continue;let n=xs(r);if(n<s)e=r,s=n}return e??this.fail("internal error: an expression is too complex for the registers")}after(t,e){return(ae(t)&vs(e)&en)===0}keeps(t,e){return(ae(t)&e)===0}home(t){return t.k==="sym"?this.alloc.get(t.s):void 0}mem(t,e){if(this.def.sym.naked&&t.s.param)this.fail(`parameters of the __naked function ${this.def.sym.name} are in registers`);let s=Xr(t);return e?{...s,size:e}:s}addrImm(t,e=0){return t.s.at!==void 0?{n:t.s.at+t.off+e&65535}:{sym:t.s.asm,n:t.off+e}}g8(t){t=ne(t);let e=this.memo8.get(t);if(!e)this.memo8.set(t,e=this.byte(t));return e}byte(t){switch(t.k){case"num":return[st("a",t.v)];case"addr":return[st("a",{...this.addrImm(t),part:"lo"})];case"sym":{let e=this.home(t);if(e)return[x("a",e==="bc"?"c":e)];return[{op:"lda",mem:this.mem(t,1)}]}case"reg":{if(t.r==="cy")return[{op:"nop",uses:ge},v("sbb","a"),mt("ani",1)];if(t.r==="zf")return this.materialize(t);if(t.r==="sp")return[...this.g16(t),x("a","l")];let e=t.r.at(-1);return e==="a"?[{op:"nop",uses:V}]:[x("a",e)]}case"deref":return this.loadByte(t);case"bin":return this.byteBin(t);case"neg":return[...this.g8(t.e),v("cma"),v("inr","a")];case"not":return[...this.g8(t.e),v("cma")];case"cast":if(Gs(t))return this.g8(t.e);return this.fail("a void value is used");case"cmp":case"lnot":case"land":case"lor":return this.materialize(t);case"comma":return[...this.void(t.l),...this.g8(t.r)];case"sel":return this.select(t,(e)=>this.g8(e));case"assign":return this.assign(t,1);case"inc":return this.inc(t,1);case"rmw":return this.rmw(t);case"call":return this.callFor(t,1);case"lcmp":return[...this.two(t.l,t.r),this.longCall(t.signed?"__lscmp":"__lucmp",Y|et,80)];case"sign":return[...this.high(t.e),v("ral"),v("sbb","a")];default:return this.fail("a struct value is used")}}loadByte(t){let e=t.t.vol,s=Mt(t.p);if(this.home(s)==="bc")return[{op:"ldax",a:"b",vol:e}];if(s.k==="inc"&&s.post&&Math.abs(s.d)<=2){let r=(n)=>Array.from({length:Math.abs(s.d)},()=>v(s.d>0?"inx":"dcx",n));if(this.home(s.l)==="bc")return[{op:"ldax",a:"b",vol:e},...r("b")];if(s.l.k==="sym")return[{op:"lhld",mem:this.mem(s.l)},{...x("a","m"),vol:e},...r("h"),{op:"shld",mem:this.mem(s.l)}]}return[...this.g16(s),{...x("a","m"),vol:e}]}high(t){if(t=Mt(t),this.home(t)==="bc")return[x("a","b")];if(t.k==="sym"&&!Wt(t))return[{op:"lda",mem:{...this.mem(t,1),n:this.mem(t).n+1}}];return[...this.g16(t),x("a","h")]}operand(t,e,s){let r=Ue[t],n=ne(s),i=[];if(n.k==="num"){let c=n.v&255;if(t==="+"&&c===1&&e.length)i.push([...e,v("inr","a")]);if(t==="+"&&c===255&&e.length)i.push([...e,v("dcr","a")]);return i.push([...e,mt(r.imm,c)]),i}let o=this.home(n);if(o)return[[...e,v(r.reg,o==="bc"?"c":o)]];if(n.k==="reg"&&n.r!=="cy"&&n.r!=="zf"&&n.r!=="sp"){let c=n.r.at(-1);if(c!=="a"&&this.keeps(e,jt[c]))return[[...e,v(r.reg,c)]]}if(n.k==="sym")i.push([...e,ft("h",this.addrImm(n)),{...v(r.reg,"m"),mem:this.mem(n,1),vol:this.mem(n).vol}]);if(n.k==="deref"){let c=this.g16(n.p);i.push(this.keeps(c,V)&&this.after(e,c)&&[...e,...c,{...v(r.reg,"m"),vol:n.t.vol}])}let a=this.g8(n);if(this.after(a,e))i.push(this.keeps(e,te)&&[...a,x("e","a"),...e,v(r.reg,"e")]),i.push(this.keeps(e,Ws)&&[...a,x("d","a"),...e,v(r.reg,"d")]),i.push([...a,v("push","psw"),...e,v("pop","d"),v(r.reg,"d")]);if(this.after(e,a))i.push([...e,v("push","psw"),...a,x("e","a"),v("pop","psw"),v(r.reg,"e")]);return i}alu(t,e,s){let r=this.operand(t,this.g8(e),s);if(Ue[t].comm&&ne(s).k!=="num")r.push(...this.operand(t,this.g8(s),e));return this.best(r)}byteWise({op:t,l:e,r:s}){if(t in Ue||t==="<<")return!0;if(t===">>")return _t(e)||s.k==="num"&&s.v>=8&&s.v<16&&(s.v===8||R(e)[0]>=0);if(t==="*")return s.k==="num"&&(s.v&255)!==0;return _t(e)&&_t(s)}byteBin(t){let{op:e,l:s,r}=t,n=()=>[...this.g16(t),x("a","l")];if(e in Ue)return this.alu(e,s,r);if(e==="<<"||e===">>"){if(r.k!=="num"){if(e===">>"&&!_t(s))return n();return[...this.pairAE(s,r),Ut(e==="<<"?"__shl8":"__shr8")]}let i=r.v&65535,o=this.g8(s);if(e==="<<")return i>7?[...this.void(s),st("a",0)]:[...o,...Array.from({length:i},()=>v("add","a"))];if(_t(s))return i>7?[...this.void(s),st("a",0)]:[...o,...this.shiftRight8(i)];if(i>=8&&i<16&&(i===8||R(s)[0]>=0))return[...this.high(s),...this.shiftRight8(i-8)];return n()}if(e==="*"){let i=[];if(r.k==="num"){let o=r.v&255,a=[...this.g8(s)],c=o.toString(2).slice(1);if(c.includes("1"))a.push(x("e","a"));for(let l of c)if(a.push(v("add","a")),l==="1")a.push(v("add","e"));if(o)i.push(a)}if(!this.byteWise(t))i.push(n());return this.best(i)}if(_t(s)&&_t(r))return[...this.pairAE(s,r),Ut("__div8"),...e==="%"?[x("a","d")]:[]];return n()}shiftRight8(t){if(t===0)return[];let e=t>4;return[...Array.from({length:e?8-t:t},()=>v(e?"rlc":"rrc")),mt("ani",255>>t)]}pairAE(t,e){let s=this.g8(t),r=this.g8(e),n=ne(e),i=n.k==="num"?[st("e",n.v)]:this.home(n)?[x("e",this.home(n).at(-1))]:void 0;return this.best([i&&[...s,...i],this.keeps(s,te)&&this.after(r,s)&&[...r,x("e","a"),...s],this.after(s,r)&&[...s,v("push","psw"),...r,x("e","a"),v("pop","psw")]])}select(t,e){let s=It(),r=It();return[...this.cond(t.c,s,!1),...e(t.a),ot("",r),xt(s),...e(t.b),xt(r)]}materialize(t){let e=It(),s=this.cond(t,e,!0),r=s.at(-1);if(r&&Kt(r)&&r.to===e&&!s.slice(0,-1).some((i)=>i.to===e)){let i=s.slice(0,-1);if(r.op==="jc")return[...i,v("sbb","a"),mt("ani",1)];if(r.op==="jnc")return[...i,v("sbb","a"),v("inr","a")];return[...i,st("a",1),r,v("dcr","a"),xt(e)]}let n=It();return[...s,v("xra","a"),ot("",n),xt(e),st("a",1),xt(n)]}g16(t){t=Mt(t);let e=this.memo16.get(t);if(!e)this.memo16.set(t,e=this.word(t));return e}extend(t){if(R(t)[0]>=0)return[x("l","a"),st("h",0)];return[x("l","a"),v("ral"),v("sbb","a"),x("h","a")]}word(t){if(Wt(t)){let e=this.home(t);if(e&&R(t)[0]>=0)return[x("l",e),st("h",0)];let s=[[...this.g8(t),...this.extend(t)]];if(t.k==="deref"&&R(t)[0]>=0)s.push([...this.g16(t.p),{...x("l","m"),vol:t.t.vol},st("h",0)]);return this.best(s)}switch(t.k){case"num":return[ft("h",t.v)];case"addr":return[ft("h",this.addrImm(t))];case"sym":return this.home(t)?[x("h","b"),x("l","c")]:[{op:"lhld",mem:this.mem(t)}];case"deref":{let e=t.t.vol,s=[[...this.g16(t.p),{...x("a","m"),vol:e},v("inx","h"),{...x("h","m"),vol:e},x("l","a")]],r=Mt(t.p);if(r.k==="inc"&&r.post&&r.d===2&&this.home(r.l)==="bc")s.push([{op:"ldax",a:"b",vol:e},v("inx","b"),x("l","a"),{op:"ldax",a:"b",vol:e},v("inx","b"),x("h","a")]);let n=this.popWord(t);if(n)s.push([...n,v("xchg")]);return this.best(s)}case"reg":{if(t.r==="hl")return[{op:"nop",uses:Y}];if(t.r==="sp")return[ft("h",0),v("dad","sp")];return[x("h",t.r[0]),x("l",t.r[1])]}case"cast":return this.g16(t.e);case"neg":return[...this.g16(t.e),v("dcx","h"),...this.complement()];case"not":return[...this.g16(t.e),...this.complement()];case"cmp":case"lnot":case"land":case"lor":return[...this.materialize(t),...this.extend(t)];case"comma":return[...this.void(t.l),...this.g16(t.r)];case"sel":return this.select(t,(e)=>this.g16(e));case"assign":return this.assign(t,2);case"inc":return this.inc(t,2);case"rmw":return this.fail("internal error: word rmw");case"call":return this.callFor(t,2);case"sign":return[...this.g8(t),x("l","a"),x("h","a")];case"bin":{let e=this.wordBin(t);if(_t(t)&&this.byteWise(t))e.push([...this.g8(t),x("l","a"),st("h",0)]);return this.best(e)}default:return this.fail("a struct value is used")}}complement(){return[x("a","h"),v("cma"),x("h","a"),x("a","l"),v("cma"),x("l","a")]}inDE(t){if(t=Mt(t),t.k==="cast"&&I(t.t)===2){let r=t;while(r.k==="cast"&&I(r.t)===2)r=r.e;if(I(r.t)===1)t=r}if(t.k==="num")return[[ft("d",t.v)]];if(t.k==="addr")return[[ft("d",this.addrImm(t))]];if(t.k==="reg"&&t.r==="de")return[[{op:"nop",uses:et}]];let e=this.home(t);if(e==="bc")return[[x("d","b"),x("e","c")]];if(e&&R(t)[0]>=0)return[[x("e",e),st("d",0)]];let s=[[...this.g16(t),v("xchg")]];if(Wt(t)&&R(t)[0]>=0)s.push([...this.g8(t),x("e","a"),st("d",0)]);else if(Wt(t))s.push([...this.g8(t),x("e","a"),v("ral"),v("sbb","a"),x("d","a")]);else if(_t(t)&&(t.k!=="bin"||this.byteWise(t)))s.push([...this.g8(t),x("e","a"),st("d",0)]);if(t.k==="deref"&&!Wt(t)){let r=t.t.vol;s.push([...this.g16(t.p),{...x("e","m"),vol:r},v("inx","h"),{...x("d","m"),vol:r}]);let n=this.popWord(t);if(n)s.push(n)}return s}popWord(t,e="e",s="d"){let r=Mt(t.p);if(r.k!=="inc"||!r.post||r.d!==2||r.l.k!=="sym"||this.home(r.l))return;let n=t.t.vol,i=this.mem(r.l);return[{op:"lhld",mem:i},{...x(e,"m"),vol:n},v("inx","h"),{...x(s,"m"),vol:n},v("inx","h"),{op:"shld",mem:i}]}two(t,e,s=!1){let r=[],n=(i,o)=>{let a=this.g16(i),c=this.g16(o);for(let l of this.inDE(o))r.push(this.keeps(a,et)&&this.after(l,a)&&[...l,...a]),r.push(this.keeps(l,Y)&&this.after(a,l)&&[...a,...l]);r.push(this.after(a,c)&&[...a,v("push","h"),...c,v("xchg"),v("pop","h")]),r.push(this.after(c,a)&&[...c,v("push","h"),...a,v("pop","d")]),r.push(this.keeps(c,et)&&this.after(a,c)&&[...a,v("xchg"),...c,v("xchg")])};if(n(t,e),s)n(e,t);return this.best(r)}wordBin(t){let{op:e,l:s,r}=t,n=[],i=r.k==="num"?r.v&65535:-1,o=(a,c=a)=>[x("a","l"),v(a,"e"),x("l","a"),x("a","h"),v(c,"d"),x("h","a")];switch(e){case"+":{if(i>=0){let a=this.g16(s),c=(i^32768)-32768;if(Math.abs(c)<=4)n.push([...a,...Array.from({length:Math.abs(c)},()=>v(c>0?"inx":"dcx","h"))]);if((i&255)===0)n.push([...a,x("a","h"),mt("adi",i>>8),x("h","a")]);return n.push([...a,ft("d",i),v("dad","d")]),n}if(this.home(Mt(r))==="bc")n.push([...this.g16(s),v("dad","b")]);if(this.home(Mt(s))==="bc")n.push([...this.g16(r),v("dad","b")]);if(s.k==="addr"&&(s.s.align??0)>=256&&s.off===0&&I(s.s.t)<=256&&_t(r)){let a=this.home(ne(r));n.push([...a?[x("l",a.at(-1))]:[...this.g8(r),x("l","a")],st("h",{...this.addrImm(s),part:"hi"})])}return n.push([...this.two(s,r,!0),v("dad","d")]),n}case"-":return[[...this.two(s,r),...o("sub","sbb")]];case"&":case"|":case"^":{let a=Ue[e];if(i<0){if(_t(r)||_t(s)){let[l,f]=_t(r)?[s,r]:[r,s],u=[x("a","l"),v(a.reg,"e"),x("l","a")];if(e!=="&")n.push([...this.two(l,f),...u])}return n.push([...this.two(s,r,!0),...o(a.reg)]),n}let c=(l,f)=>{if(e==="&"?f===255:f===0)return[];if(e==="&"&&f===0)return[st(l,0)];if(e==="|"&&f===255)return[st(l,255)];return[x("a",l),mt(a.imm,f),x(l,"a")]};return[[...this.g16(s),...c("l",i&255),...c("h",i>>8)]]}case"<<":{if(i<0)return[[...this.shiftArgs(s,r),Ut("__shl")]];if(i>15)return[[...this.void(s),ft("h",0)]];if(i>=8)n.push([...this.g8({k:"bin",op:"<<",l:s,r:T(i-8),t:y}),x("h","a"),st("l",0)]);return n.push([...this.g16(s),...Array.from({length:i},()=>v("dad","h"))]),n}case">>":{let a=R(s)[0]<0;if(i<0)return[[...this.shiftArgs(s,r),Ut(a?"__sar":"__shr")]];let c=this.g16(s);if(i>15&&!a)return[[...this.void(s),ft("h",0)]];if(!a){if(i>=8)return[[...this.high(s),...this.shiftRight8(i-8),x("l","a"),st("h",0)]];if(i===7)n.push([...c,v("dad","h"),x("l","h"),v("sbb","a"),mt("ani",1),x("h","a")]);let l=[x("a","h"),v("ora","a"),v("rar"),x("h","a"),x("a","l"),v("rar"),x("l","a")];if(i<=3)n.push([...c,...Array.from({length:i},()=>l).flat()])}else{if(i===8)n.push([...this.high(s),x("l","a"),v("ral"),v("sbb","a"),x("h","a")]);if(i>=15)n.push([...this.high(s),v("ral"),v("sbb","a"),x("l","a"),x("h","a")]);let l=[x("a","h"),v("ral"),x("a","h"),v("rar"),x("h","a"),x("a","l"),v("rar"),x("l","a")];if(i<=2)n.push([...c,...Array.from({length:i},()=>l).flat()])}return n.push([...c,st("a",Math.min(i,15)),Ut(a?"__sar":"__shr")]),n}case"*":{if(i>0){let l=i.toString(2).slice(1),f=[...this.g16(s)];if(l.includes("1"))f.push(x("d","h"),x("e","l"));for(let u of l)if(f.push(v("dad","h")),u==="1")f.push(v("dad","d"));n.push(f)}let[a,c]=_t(s)?[s,r]:[r,s];if(_t(a)){let l=this.g8(a);for(let f of this.inDE(c)){if(this.keeps(l,et)&&this.after(f,l))n.push([...f,...l,Ut("__mul8")]);if(this.keeps(f,V)&&this.after(l,f))n.push([...l,...f,Ut("__mul8")])}if(this.after(l,this.g16(c)))n.push([...l,v("push","psw"),...this.g16(c),v("xchg"),v("pop","psw"),Ut("__mul8")])}return n.push([...this.two(s,r,!0),Ut("__mul")]),n}case"/":case"%":{let a=t.t.k==="int"&&t.t.signed&&(R(s)[0]<0||R(r)[0]<0),c=this.two(s,r);if(a)return[[...c,Ut(e==="/"?"__sdiv":"__smod")]];return[[...c,Ut("__udiv"),...e==="%"?[v("xchg")]:[]]]}}}shiftArgs(t,e){let s=this.g16(t),r=this.g8(e);return this.best([this.keeps(s,V)&&this.after(r,s)&&[...r,...s],this.keeps(r,Y)&&this.after(s,r)&&[...s,...r],this.after(s,r)&&[...s,v("push","h"),...r,v("pop","h")]])}cond(t,e,s){let r=(n)=>[...n,ot(s?"nz":"z",e)];switch(t.k){case"num":return!!t.v===s?[ot("",e)]:[];case"lnot":return this.cond(t.e,e,!s);case"land":case"lor":{if(t.k==="land"!==s)return[...this.cond(t.l,e,s),...this.cond(t.r,e,s)];let n=It();return[...this.cond(t.l,n,!s),...this.cond(t.r,e,s),xt(n)]}case"comma":return[...this.void(t.l),...this.cond(t.r,e,s)];case"cast":if(Gs(t)||I(t.t)>=I(t.e.t))return this.cond(t.e,e,s);break;case"cmp":return this.compare(s?t.op:Us[t.op],t.l,t.r,e);case"reg":if(t.r==="cy")return[{op:"nop",uses:ge},ot(s?"c":"nc",e)];if(t.r==="zf")return[ot(s?"z":"nz",e)];break;case"inc":if(!t.post&&Math.abs(t.d)===1&&Wt(t.l))return r(this.inc(t,0));if(!t.post&&this.home(t.l)==="bc")return r([...this.inc(t,0),x("a","b"),v("ora","c")]);break;case"bin":if(t.op==="&"&&t.r.k==="num"&&(t.r.v&255)===0)return r([...this.high(t.l),mt("ani",t.r.v>>8&255)]);break}return r(this.test(t))}test(t){if(t=Mt(t),this.home(t)==="bc")return[x("a","b"),v("ora","c")];if(sn(t)||Wt(t))return[...this.g8(t),v("ora","a")];return[...this.g16(t),x("a","h"),v("ora","l")]}compare(t,e,s,r){if(e.k==="num"&&s.k!=="num")return this.compare({"<":">",">":"<","<=":">=",">=":"<="}[t]??t,s,e,r);if(t==="=="||t==="!="){let a=ot(t==="=="?"z":"nz",r);if(s.k==="num"&&s.v===0)return[...this.test(e),a];if(sn(e,s))return[...this.best([this.alu("cmp",e,s),ne(s).k!=="num"&&this.alu("cmp",s,e)]),a];let c=[];if(s.k==="num"){let l=this.g16(e),f=s.v&65535;if(f<256)c.push([...l,x("a","l"),mt("xri",f),v("ora","h")]);if(f===65535)c.push([...l,x("a","h"),v("ana","l"),v("inr","a")]);if(65536-f<=3)c.push([...l,...Array.from({length:65536-f},()=>v("inx","h")),x("a","h"),v("ora","l")]);c.push([...l,ft("d",-f),v("dad","d"),x("a","h"),v("ora","l")])}else{let l=Mt(s).k==="addr"?s:e,f=l===s?e:s,[u,p]=this.halves(l,"xri");if(u)c.push([...this.g16(f),x("a","l"),u,x("l","a"),x("a","h"),p,v("ora","l")]);c.push([...this.two(e,s,!0),x("a","l"),v("xra","e"),x("l","a"),x("a","h"),v("xra","d"),v("ora","l")])}return[...this.best(c),a]}if(s.k==="num"&&(t===">"||t==="<=")){let a=e.t.k==="int"&&e.t.signed?32767:65535;if(s.v===a)return t===">"?this.void(e):[...this.void(e),ot("",r)];s={...s,v:s.v+1},t=t===">"?">=":"<"}let n=e.t.k==="int"&&e.t.signed&&(R(e)[0]<0||R(s)[0]<0);if(_t(e)&&_t(s)){let a=[];if(t==="<"||t===">=")a.push([...this.alu("cmp",e,s),ot(t==="<"?"c":"nc",r)]);else a.push([...this.alu("cmp",s,e),ot(t===">"?"c":"nc",r)]);return this.best(a)}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e,r);let i=this.byteCompare(t,e,s,r),o=this.wideCompare(t,e,s,r,n);return i?this.best([i,o]):o}halves(t,e,s=e){let r=Mt(t);if(r.k!=="addr"||r.s.local)return[void 0,void 0];let n=this.addrImm(r);return[{op:e,imm:{...n,part:"lo"}},{op:s,imm:{...n,part:"hi"}}]}byteCompare(t,e,s,r){let n=(h)=>{if(_t(h))return{b:h,k:0};let m=Mt(h);if(m.k!=="bin"||m.op!=="+"&&m.op!=="-"||m.r.k!=="num"||!_t(m.l))return;let k=((m.r.v&65535^32768)-32768)*(m.op==="-"?-1:1);if(Math.abs(k)>255||k<0&&!(h.t.k==="int"&&h.t.signed))return;return{b:m.l,k}},i=n(e),o=n(s);if(!i||!o||i.k===0&&o.k===0)return;let a=i.k-o.k;if(Math.abs(a)>255)return;let c=It(),l=ot("c",a>0===(t==="<")?c:r),f=[...this.g8(i.b)];if(a!==0)f.push(mt(a>0?"adi":"sui",Math.abs(a)),l);let u=(h)=>{if(!h)return!1;let m=0;for(let k of h){if(k===l)return m===0;if(k.op==="push")m++;if(k.op==="pop")m--}return!0},p=this.operand("cmp",f,o.b).filter(u);if(!p.length)return;return[...this.best(p),ot(t==="<"?"c":"nc",r),xt(c)]}wideCompare(t,e,s,r,n){if(s.k==="num"){if(n&&s.v===0)return[...Wt(ne(e))&&R(ne(e))[0]<0&&R(e)[0]>=-128&&R(e)[1]<=127?this.g8(e):this.high(e),v("ora","a"),ot(t==="<"?"m":"p",r)];let u=this.g16(e),p=n?[x("a","h"),mt("xri",128),x("h","a")]:[],h=(s.v^(n?32768:0))&65535;if(h===0)return t==="<"?this.void(e):[...this.void(e),ot("",r)];let m=[[...u,...p,ft("d",-h),v("dad","d"),ot(t==="<"?"nc":"c",r)]],k=ot(t==="<"?"c":"nc",r);if(m.push([...u,...p,x("a","l"),mt("sui",h),x("a","h"),mt("sbi",h>>8),k]),(h&255)===0)m.push([...this.high(e),...n?[mt("xri",128)]:[],mt("cpi",h>>8),k]);return this.best(m)}let i=this.two(e,s),o=ot(t==="<"?"c":"nc",r),a=(u,p,h=this.two(u,p))=>[...h,x("a","l"),v("sub","e"),x("a","h"),v("sbb","d"),o];if(!n){let[u,p]=this.halves(s,"sui","sbi");return this.best([a(e,s,i),u&&[...this.g16(e),x("a","l"),u,x("a","h"),p,o]])}let c=-Math.min(R(e)[0],R(s)[0]),l=c<=3&&Math.max(R(e)[1],R(s)[1])+c<=65535,f=(u)=>N("+",z(u,y),T(c,y),y);return this.best([[...i,Ut("__scmp"),o],l&&a(f(e),f(s))])}void(t){switch(t.k){case"assign":return this.assign(t,0);case"inc":return this.inc(t,0);case"rmw":return this.rmw(t);case"call":return this.call(t);case"copy":return this.copy(t);case"divmod":return this.divmod(t);case"lop":return this.longOp(t);case"lcall":return this.longResult(t);case"comma":return[...this.void(t.l),...this.void(t.r)];case"cast":return this.void(t.e);case"sel":return this.select(t,(e)=>this.void(e));case"land":case"lor":{if(!pt(t))return[];let e=It();return[...this.cond(t.l,e,t.k==="lor"),...this.void(t.r),xt(e)]}}if(!pt(t))return[];if(t.k==="sym"||t.k==="deref"&&t.t.vol)return Wt(t)?this.g8(t):this.g16(t);return Ht(t).flatMap((e)=>this.void(e))}longCall(t,e,s){return{op:"call",to:t,uses:e,defs:V|et|Y|dt,extra:s}}longOp({op:t,l:e,r:s}){let{name:r,r:n,extra:i}=Ki[t];if(!s)return[...this.g16(e),this.longCall(r,Y,i)];if(n==="count")return[...this.shiftArgs(e,s),this.longCall(r,Y|V,i)];return[...this.two(e,s),this.longCall(r,Y|et,i)]}longResult({e:t,lo:e,hi:s}){if(t.k==="comma")return[...this.void(t.l),...this.longResult({k:"lcall",e:t.r,lo:e,hi:s,t:t.t})];let r=(i)=>{if(i.k!=="sym")return this.fail("internal error: long target");return this.home(i)?[x("b","h"),x("c","l")]:[{op:"shld",mem:this.mem(i)}]};return[...t.k==="mulw"?[...this.two(t.l,t.r,!0),Ut(t.signed?"__mulsw":"__mulw")]:t.k==="call"?this.call(t):this.fail("internal error: long value"),...r(e),v("xchg"),...r(s)]}divmod(t){let e=(s,r)=>{if(s.k!=="sym")return this.fail("internal error: divmod target");let n=this.home(s);if(Wt(s))return[...r?[]:[x("a","l")],n?x(n,"a"):{op:"sta",mem:this.mem(s)}];if(n)return r?[x("c","a"),st("b",0)]:[x("b","h"),x("c","l")];return[...r?[x("l","a"),st("h",0)]:[],{op:"shld",mem:this.mem(s)}]};if(!t.signed&&_t(t.l)&&_t(t.r))return[...this.pairAE(t.l,t.r),Ut("__div8"),...e(t.q,!0),x("a","d"),...e(t.m,!0)];return[...this.two(t.l,t.r),Ut(t.signed?"__sdivmod":"__udiv"),...e(t.q,!1),...Wt(t.m)?[x("a","e"),...e(t.m,!0)]:[v("xchg"),...e(t.m,!1)]]}assign(t,e){let{l:s,r}=t,n=Wt(s),i=()=>e===0?[]:n?e===1?[]:this.extend(s):e===1?[x("a","l")]:[];if(s.k==="reg")return[...this.toReg(r,s.r),...e===1?this.g8(s):e===2?this.g16(s):[]];let o=this.home(s),a=ne(r);if(o==="b"||o==="c"){if(e===0&&a.k==="num")return[st(o,a.v)];return[...this.g8(r),x(o,"a"),...i()]}if(o==="bc"){let p=Mt(r);if(e===0&&p.k==="num")return[ft("b",p.v)];if(e===0&&p.k==="addr")return[ft("b",this.addrImm(p))];if(e===0&&Wt(Mt(r.k==="cast"?r.e:r))&&_t(r))return[...this.g8(r),x("c","a"),st("b",0)];if(e===0&&p.k==="deref"&&!Wt(p))return this.popWord(p,"c","b")??[...this.g16(p.p),{...x("c","m"),vol:p.t.vol},v("inx","h"),{...x("b","m"),vol:p.t.vol}];return[...this.g16(r),x("b","h"),x("c","l"),...i()]}if(s.k==="sym"){let p=this.mem(s);return n?[...this.g8(r),{op:"sta",mem:p},...i()]:[...this.g16(r),{op:"shld",mem:p},...i()]}if(s.k!=="deref")return this.fail("internal error: assignment target");let c=s.t.vol,l=Mt(s.p),f=(p)=>({...x("m",p),vol:c});if(n){let p=this.g8(r),h=[],m=this.g16(l);if(this.home(l)==="bc")h.push([...p,{op:"stax",a:"b",vol:c}]);if(l.k==="inc"&&l.post&&Math.abs(l.d)===1){let k=l.d>0?"inx":"dcx";if(this.home(l.l)==="bc")h.push([...p,{op:"stax",a:"b",vol:c},v(k,"b")]);else if(l.l.k==="sym")h.push([...p,{op:"lhld",mem:this.mem(l.l)},f("a"),v(k,"h"),{op:"shld",mem:this.mem(l.l)}])}if(e===0&&a.k==="num")h.push([...m,{...st("m",a.v),vol:c}]);if(e===0&&this.home(a)&&!h.length)h.push([...m,f(this.home(a).at(-1))]);return h.push(this.keeps(p,Y)&&this.after(m,p)&&[...m,...p,f("a")]),h.push(this.keeps(m,V)&&this.after(p,m)&&[...p,...m,f("a")]),h.push(this.keeps(m,te)&&this.after(p,m)&&[...p,x("e","a"),...m,f("e"),...e?[x("a","e")]:[]]),h.push(this.keeps(p,et)&&this.after(m,p)&&[...m,v("xchg"),...p,{op:"stax",a:"d",vol:c}]),h.push(this.after(p,m)&&[...p,v("push","psw"),...m,v("pop","psw"),f("a")]),h.push(this.after(m,p)&&[...m,v("push","h"),...p,v("pop","h"),f("a")]),[...this.best(h),...i()]}let u=Mt(r);if(e===0&&u.k==="num")return[...this.g16(l),{...st("m",u.v),vol:c},v("inx","h"),{...st("m",u.v>>8),vol:c}];if(e===0&&u.k==="addr"){let p=this.addrImm(u);return[...this.g16(l),{...st("m",{...p,part:"lo"}),vol:c},v("inx","h"),{...st("m",{...p,part:"hi"}),vol:c}]}if(e===0&&this.home(u)==="bc")return[...this.g16(l),f("c"),v("inx","h"),f("b")];return[...this.two(l,r),f("e"),v("inx","h"),f("d"),...e?[v("xchg")]:[],...i()]}inc(t,e){let{l:s,d:r,post:n}=t,i=Wt(s),o=Math.abs(r),a=(m,k,w={})=>Array.from({length:o},()=>({...v(m?r>0?"inr":"dcr":r>0?"inx":"dcx",k),...w})),c=(m)=>e===0?m:i?e===1?m:[...m,...this.extend(s)]:e===1?[...m,x("a","l")]:m,l=this.home(s),f=s.k==="sym"?this.mem(s).vol:s.t.vol;if(i){let m=(b,d={})=>({...x("a",b),...d});if(l){if(o>2){if(e&&n)return c([x("e",l),x("a","e"),mt("adi",r),x(l,"a"),x("a","e")]);return c([x("a",l),mt("adi",r),x(l,"a")])}if(!e)return a(!0,l);return c(n?[m(l),...a(!0,l)]:[...a(!0,l),m(l)])}let k,w={vol:f};if(s.k==="sym"){let b=this.mem(s,1);if(w={vol:f,mem:b},o>2){if(e&&n)return c([{op:"lda",mem:b},x("e","a"),mt("adi",r),{op:"sta",mem:b},x("a","e")]);return c([{op:"lda",mem:b},mt("adi",r),{op:"sta",mem:b}])}k=[ft("h",this.addrImm(s))]}else if(s.k==="deref")k=this.g16(s.p);else return this.fail("internal error: increment target");if(!e)return[...k,...a(!0,"m",w)];return c(n?[...k,m("m",w),...a(!0,"m",w)]:[...k,...a(!0,"m",w),m("m",w)])}if(l){let m=[x("h","b"),x("l","c")],k=o<=4?a(!1,"b"):[x("a","c"),mt("adi",r),x("c","a"),x("a","b"),mt("aci",r>>8),x("b","a")];if(!e)return k;return c(n?[...m,...k]:[...k,...m])}if(s.k!=="sym")return this.fail("internal error: increment target");let u=this.mem(s),p=o<=4?a(!1,"h"):[ft("d",r),v("dad","d")],h=[{op:"lhld",mem:u},...p,{op:"shld",mem:u}];if(!e||!n)return c(h);if(o<=2)return c([...h,...Array.from({length:o},()=>v(r>0?"dcx":"inx","h"))]);return c([...h,ft("d",-r),v("dad","d")])}rmw(t){let{l:e,op:s}=t;if(e.k!=="deref")return this.fail("internal error: rmw target");let r=e.t.vol,n=Ue[s],i=this.g16(e.p),o=ne(t.r),a={...x("a","m"),vol:r},c={...x("m","a"),vol:r},l=[],f=o.k==="num"?mt(n.imm,o.v):this.home(o)?v(n.reg,this.home(o).at(-1)):void 0;if(f){if(this.home(Mt(e.p))==="bc")l.push([{op:"ldax",a:"b",vol:r},f,{op:"stax",a:"b",vol:r}]);l.push([...i,a,f,c])}let u=this.g8(o);if(n.comm)l.push(this.keeps(i,V)&&this.after(u,i)&&[...u,...i,{...v(n.reg,"m"),vol:r},c]);return l.push(this.keeps(i,te)&&this.after(u,i)&&[...u,x("e","a"),...i,a,v(n.reg,"e"),c]),l.push(this.after(u,i)&&[...u,v("push","psw"),...i,v("pop","d"),a,v(n.reg,"d"),c]),this.best(l)}copy(t){let{l:e,r:s,n:r}=t,n=()=>{let a=(r>>8)+(r&255?1:0),c=[...this.two(e,s),ft("b",a<<8|r&255),{...Ut("__copy"),extra:39*r}];if(!this.allocMask)return c;let l=++this.saveIds;return[{op:"save",id:l,list:["bc"]},...c,{op:"restore",id:l,list:["bc"],ret:0}]},i=()=>{if(r>8)return;let a=this.two(e,s);for(let c=0;c<r;c++)a.push(v("ldax","d"),x("m","a"),...c<r-1?[v("inx","h"),v("inx","d")]:[]);return a},o=()=>{if(r>16||e.k!=="addr"||s.k!=="addr"||e.s.t.vol||s.s.t.vol)return;let a=(l,f,u)=>({...this.addrImm(l,f),size:u}),c=[];for(let l=0;l+1<r;l+=2)c.push({op:"lhld",mem:a(s,l,2)},{op:"shld",mem:a(e,l,2)});if(r%2)c.push({op:"lda",mem:a(s,r-1,1)},{op:"sta",mem:a(e,r-1,1)});return c};return this.best([n(),i(),o()])}toReg(t,e){let s=bt[e];if(e.length===1){let n=ne(t);if(e==="a")return this.g8(t);if(n.k==="num")return[st(e,n.v)];if(n.k==="reg"&&n.r===e)return[{op:"nop",uses:s}];if(this.home(n))return[x(e,this.home(n).at(-1))];return[...this.g8(t),x(e,"a")]}if(e==="hl")return this.g16(t);if(e==="de")return this.best(this.inDE(t));let r=Mt(t);if(r.k==="num")return[ft("b",r.v)];if(r.k==="addr")return[ft("b",this.addrImm(r))];if(this.home(r)==="bc"||r.k==="reg"&&r.r==="bc")return[{op:"nop",uses:Bt}];if(_t(t))return this.best([[...this.g8(t),x("c","a"),st("b",0)],[...this.g16(t),x("b","h"),x("c","l")]]);return[...this.g16(t),x("b","h"),x("c","l")]}result(t,e){let s=Qe(t.ft);if(!s)return this.fail("a function without a result is used in an expression");if(I(t.ft.ret)===1){let n=s==="a"?[]:s==="cy"?[v("sbb","a"),mt("ani",1)]:[x("a",s.at(-1))];return e===1?n:[...n,...this.extend(t)]}if(e===1)return[x("a",s.at(-1))];return s==="hl"||s==="dehl"?[]:s==="de"?[v("xchg")]:[x("h",s[0]),x("l",s[1])]}callFor(t,e){let s=Qe(t.ft);return s&&bt[s]&Bt?this.call(t,e):[...this.call(t),...this.result(t,e)]}call(t,e){let{f:s,ft:r}=t,n=tn(r,s),i=s&&this.compiled.get(s),o=s?this.prog.byName.get(s)?.scc===this.info.scc:this.info.recursive,a=this.info.recursive&&o,c=r.params.length,l=t.args.slice(c).reverse().flatMap((C)=>[...this.g16(C),v("push","h")]),f=t.args.length-c,u=t.args.slice(0,c).map((C,M)=>{let U=n[M],gt=I(r.params[M].t)===1,ct=gt?[...this.g8(C),v("push","psw")]:[...this.g16(C),v("push","h")];if("slot"in U){if(!U.slot)return this.fail("too many arguments for a call through a pointer: they must fit in registers");let D={sym:U.slot.asm,n:0,size:gt?1:2},B={op:gt?"sta":"shld",mem:D};return{code:[...gt?this.g8(C):this.g16(C),B],push:ct,pop:[v("pop",gt?"psw":"h"),B],target:we,bc:!1}}let{r:G}=U,L=gt?G==="a"?[v("pop","psw")]:(()=>{let D="bc".includes(G)?"b":"de".includes(G)?"d":"h";return G===D?[v("pop",D)]:[v("pop",D),x(G,D)]})():[v("pop",{hl:"h",de:"d",bc:"b"}[G])];return{r:G,code:this.toReg(C,G),push:ct,pop:L,target:bt[G],bc:(bt[G]&Bt)!==0}});if(t.p){let C={op:"shld",mem:{sym:"__jump",n:1,size:2,vol:!0}},M=this.g16(t.p);u.push({code:[...M,C],push:[...M,v("push","h")],pop:[v("pop","h"),C],target:we,bc:!1})}let p=(C)=>{let M=(ct)=>{let G=ct.filter((Q)=>Q.target!==we),L=G.some((Q)=>G.some((Lt)=>Q!==Lt&&ae(Q.pop)&Lt.target)),D=(Q)=>Q.target===we?0:L&&Q.target===V?2:1,B=new Map,W=0;for(let Q of[...ct].sort((Lt,_e)=>D(Lt)-D(_e)))if(B.set(Q,ae(Q.pop)&W?[v("pop","psw"),x(Q.r,"a")]:Q.pop),Q.target!==we)W|=Q.target;return B},U=a?C.filter((ct)=>ct.target===we&&!t.p):[];if(U.length)U.push(...C.filter((ct)=>!U.includes(ct)));let gt=C.filter((ct)=>!U.includes(ct));for(;;){let ct=[],G=M(U),L=gt.slice();while(L.length){let B=L.findIndex((W)=>[...L,...U].every((Q)=>{if(Q===W)return!0;let Lt=G.get(Q)??Q.code;return(ae(W.code)&Q.target)===0&&(ae(Lt)&vs(W.code))===0}));if(B<0)break;ct.unshift(...L.splice(B,1))}if(!L.length)return[...[...G.keys()].reverse().flatMap((B)=>B.push),...[...G.values()].flat(),...ct.flatMap((B)=>B.code)];let D=L.reduce((B,W)=>xs(W.code)>xs(B.code)?W:B);U.push(D),gt=gt.filter((B)=>B!==D)}},h=this.pins,m=[];n.forEach((C)=>{if("r"in C)h|=bt[C.r];else if(C.slot)m.push(C.slot.asm)});let k=s?.at,w=r.clobbers!==void 0?r.clobbers|dt:i&&!a?i.defs:oe,b=Qe(r);if(b)w|=bt[b];if(f)w|=et|(b?0:Y);let d={op:"call",to:t.p?"__jump":k!==void 0?Ot(k):s.asm,uses:h,defs:w,reenters:a,argSlots:m,extra:60,stackArgs:f>0},_=()=>{if(f>4&&(!b||b==="hl"||b==="a"))return[v("xchg"),ft("h",f*2),v("dad","sp"),v("sphl"),v("xchg")];if(!b||b==="hl"||b==="a")return Array.from({length:f},()=>v("pop","d"));return Array.from({length:f*2},()=>v("inx","sp"))},g=a?[...this.slots.keys()]:[],A=p(u);if(f&&ae(l)&vs(A)&en)this.fail("a register variable is overwritten by the variable arguments: copy it to an ordinary variable first");let O=[...l,...A],q=e?e===1?V:Y:b?bt[b]&~Bt:0,at=()=>[..._(),...e?this.result(t,e):[]],j=this.allocMask&&((ae(O)|w)&this.allocMask)!==0;if(!j&&!g.length)return[...O,d,...at()];let J=++this.saveIds,rt=(C,M,U)=>[...C,{op:"save",id:J,list:U},...M,d,...at(),{op:"restore",id:J,list:U,ret:q}],F=t.args.some((C)=>this.changesBC(C))||t.p&&this.changesBC(t.p);if(!j)return rt([],O,g);if(g.push("bc"),!F)return rt([],O,g);if(f)throw new ke;if(g.length>1)throw new ke;if(!u.filter((C)=>C.bc).length)return rt(O,[],g);if(u.length===1&&!t.p){let C=I(r.params[0].t)===1,M=n[0].r;if(C)return rt(this.g8(t.args[0]),[x(M,"a")],g);return rt(this.g16(t.args[0]),[x("b","h"),x("c","l")],g)}throw new ke}changesBC(t){return(t.k==="assign"||t.k==="inc"||t.k==="rmw")&&this.home(t.l)!==void 0||t.k==="divmod"&&!!(this.home(t.q)??this.home(t.m))||t.k==="lcall"&&!!(this.home(t.lo)??this.home(t.hi))||Ht(t).some((e)=>this.changesBC(e))}mark(t){return t.map((e)=>e.weight===void 0?{...e,weight:this.weight}:e)}inLoop(t){let e=this.weight;this.weight=Math.min(e*8,512);let s=t();return this.weight=e,s}regsRead(t){return Ht(t).reduce((e,s)=>e|this.regsRead(s),t.k==="reg"?bt[t.r]??0:0)}list(t){let e=[],s=0;return t.forEach((r,n)=>{if(r.k!=="expr"&&r.k!=="asm"){s=0,e.push(...this.stmt(r));return}let i=r.k==="expr"&&r.e.k==="assign"&&r.e.l.k==="reg"?bt[r.e.l.r]:0,o=r.k==="asm"||!i&&r.e.k==="call",a=i?s&~i:0;if(!o&&r.k==="expr"&&(i||this.regsRead(r.e)))for(let f=n+1;f<t.length;f++){let u=t[f];if(u.k!=="expr"||u.e.k!=="assign")break;let p=this.regsRead(u.e.r);if(!p)break;a|=p&~i}this.pins=o?s:0;let c=r.k==="expr"?this.void(r.e):this.stmt(r);this.pins=0;let l=ae(c)&a&~dt;if(l){let f=[[V,"psw"],[Y,"h"],[et,"d"],[Bt,"b"]],u=f.filter(([p])=>l&p).map(([,p])=>p);if(f.some(([p])=>l&p&&i&p))this.fail("register variables: load the pair as a whole (HL = ...) instead of its halves");e.push(...this.mark([...u.map((p)=>v("push",p)),...c,...[...u].reverse().map((p)=>v("pop",p))]))}else e.push(...this.mark(c));s=i?s|i:0}),e}caseLabel(t){let e=this.cases.get(t);if(!e)this.cases.set(t,e=It());return e}stmt(t){switch(t.k){case"expr":return this.mark(this.void(t.e));case"block":return this.list(t.list);case"if":{let e=It(),s=this.mark(this.cond(t.c,e,!1)),r=this.stmt(t.a);if(!t.b)return[...s,...r,xt(e)];let n=It();return[...s,...r,...this.mark([ot("",n)]),xt(e),...this.stmt(t.b),xt(n)]}case"while":return this.loop(t.c,void 0,t.body,!1);case"do":{let e=It(),s=It(),r=It();this.breaks.push(r),this.continues.push(s);let n=this.inLoop(()=>[xt(e),...this.stmt(t.body),xt(s),...this.mark(this.cond(t.c,e,!0))]);return this.breaks.pop(),this.continues.pop(),[...n,xt(r)]}case"for":return[...t.init?this.stmt(t.init):[],...this.loop(t.c,t.step,t.body,this.runsOnce(t))];case"return":{let e=Qe(this.ft),s=this.retUses();return[...t.e?this.mark(this.toResult(t.e,e)):[],...this.mark(this.exit?[ot("",this.exit)]:[{op:"ret",uses:s}])]}case"break":return this.mark([ot("",this.breaks.at(-1))]);case"continue":return this.mark([ot("",this.continues.at(-1))]);case"goto":return this.mark([ot("",this.caseLabel(t.name))]);case"label":return[xt(this.caseLabel(t.name))];case"case":return[xt(this.caseLabel(t.label))];case"switch":return this.switch(t);case"asm":return this.mark(this.asm(t))}}retUses(){let t=Qe(this.ft);return t?bt[t]:0}toResult(t,e){if(e==="cy")return[...this.g8(t),v("rar")];if(e==="dehl")return t.k==="pair"?this.two(t.l,t.r):this.fail("internal error: long result");return this.toReg(t,e)}loop(t,e,s,r){let n=It(),i=It(),o=e?It():i,a=It();this.breaks.push(a),this.continues.push(o);let c=!t||t.k==="num"&&t.v!==0,l=this.inLoop(()=>[xt(n),...this.stmt(s),...e?[xt(o),...this.mark(this.void(e))]:[],xt(i),...this.mark(c?[ot("",n)]:this.cond(t,n,!0))]);if(this.breaks.pop(),this.continues.pop(),t?.k==="num"&&t.v===0)return[];return[...r||c?[]:this.mark([ot("",i)]),...l,xt(a)]}runsOnce(t){let e=t.init;while(e?.k==="block")e=e.list.at(-1);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.r.k!=="num"||t.c?.k!=="cmp"||t.c.r.k!=="num")return!1;let s=Mt(t.c.l.k==="cast"?t.c.l.e:t.c.l);if(s.k!=="sym"||s.s!==e.e.l.s||s.off!==e.e.l.off)return!1;let n=t.c.l.t.k==="int"&&t.c.l.t.signed?e.e.r.v:e.e.r.v&65535,i=t.c.r.v;return{"<":n<i,"<=":n<=i,">":n>i,">=":n>=i,"==":n===i,"!=":n!==i}[t.c.op]}switch(t){let e=It();this.breaks.push(e);let s=this.stmt(t.body);this.breaks.pop();let r=t.def?this.caseLabel(t.def):e,[n,i]=R(t.e),o=t.cases.filter((u)=>u.v>=n&&u.v<=i).map((u)=>({v:u.v,to:this.caseLabel(u.label)})),a=[],c=o.map((u)=>u.v),l=Math.min(...c),f=Math.max(...c);if(o.length>=7&&f-l<128&&o.length*2>=f-l+1){let u=It(),p=Array.from({length:f-l+1},(h,m)=>o.find((k)=>k.v===l+m)?.to??r);if(this.tables.push({label:u,targets:p}),_t(t.e)){if(a.push(...this.g8(t.e)),l)a.push(mt("sui",l));if(!(n>=l&&i<=f))a.push(mt("cpi",f-l+1),ot("nc",r));a.push(x("l","a"),st("h",0))}else a.push(...this.g16(t.e),ft("d",-l),v("dad","d"),x("a","h"),v("ora","a"),ot("nz",r),x("a","l"),mt("cpi",f-l+1),ot("nc",r));a.push(v("dad","h"),ft("d",{sym:u,n:0}),v("dad","d"),x("e","m"),v("inx","h"),x("d","m"),v("xchg"),{op:"pchl",targets:p})}else if(_t(t.e)||n>=-128&&i<=127){if(o.length)a.push(...this.g8(t.e));else a.push(...this.void(t.e));for(let u of o)a.push(mt("cpi",u.v),ot("z",u.to));a.push(ot("",r))}else{a.push(...this.g16(t.e));let u=0;for(let p of o){let h=(u-p.v&65535^32768)-32768;if(Math.abs(h)<=4)for(let m=0;m<Math.abs(h);m++)a.push(v(h>0?"inx":"dcx","h"));else a.push(ft("d",h),v("dad","d"));u=p.v,a.push(x("a","h"),v("ora","l"),ot("z",p.to))}a.push(ot("",r))}return[...this.mark(a),...s,xt(e)]}asm(t){let e=++this.asmBlocks,s=new Map,r=t.text.split(`
`).flatMap((i)=>i.split(/\s[\/\\](?=\s+[a-zA-Z]{2,4}(?:\s|$))/));for(let i of r){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)s.set(o[1].toLowerCase(),`${this.info.sym.asm}__asm${e}_${o[1].replace(/^[@.]/,"")}`)}let n=[];for(let i of r){let o=/^\s*([@.]?[A-Za-z_]\w*):/.exec(i);if(o)n.push({op:"label",to:s.get(o[1].toLowerCase()),asm:""}),i=i.slice(o[0].length);if(i=i.trim(),!i)continue;i=i.replace(/"[^"]*"|'[^']*'|[@.]?[A-Za-z_]\w*/g,(h)=>s.get(h.toLowerCase())??h),i=i.replace(/\u0001(\d+)\u0002/g,(h,m)=>{let k=t.args[+m];return k.k==="num"?Ot(k.v):ks(this.addrImm(k))});let[,a,c]=/^(\S+)\s*(.*)$/.exec(i),l=a.toLowerCase(),f=c.split(",").map((h)=>h.trim()),u=/^(mov|mvi|lxi|lda|sta|lhld|shld|ldax|stax|xchg|xthl|add|adc|sub|sbb|ana|xra|ora|cmp|adi|aci|sui|sbi|ani|xri|ori|cpi|inr|dcr|inx|dcx|dad|rlc|rrc|ral|rar|cma|stc|cmc|daa|push|pop|sphl|pchl|in|out|jmp|j(z|nz|c|nc|m|p|pe|po)|ret|r(z|nz|c|nc|m|p|pe|po)|call|ei|di|nop|hlt)$/.test(l),p={op:u?l:"raw",asm:i};if(u){if(f[0]&&!/^(jmp|j[a-z]+|call|lda|sta|lhld|shld|in|out|[a-z]{2}i)$/.test(l))p.a=f[0].toLowerCase();if(l==="mvi"||l==="lxi")p.a=f[0].toLowerCase();if(l==="mov")p.b=f[1]?.toLowerCase();if(l[0]==="j")p.to=f[0];if(l==="call"||l[0]==="j"&&![...s.values()].includes(f[0])){p.to=f[0],p.uses=oe;let h=[...this.compiled.values()].find((m)=>m.info.sym.asm.toLowerCase()===f[0].toLowerCase());p.defs=h?h.defs|dt:oe}if(l==="ret"||/^r(z|nz|c|nc|m|p|pe|po)$/.test(l))p.uses=oe}n.push(p)}if(this.allocMask&&n.some((i)=>$t(i).defs&this.allocMask)){let i=++this.saveIds;return[{op:"save",id:i,list:["bc"]},...n,{op:"restore",id:i,list:["bc"],ret:oe&~Bt}]}return n}run(){let{def:t,info:e}=this;if(e.sym.naked)return this.stmt(t.body);let s=[],r=tn(this.ft,e.sym),n=r.reduce((f,u)=>f|("r"in u?bt[u.r]:0),0),i=(f)=>f==="a"?0:f.length===1?1:["hl","de","bc"].indexOf(f)+2,o=t.params.map((f,u)=>({s:f,p:r[u]})).filter((f)=>"r"in f.p).sort((f,u)=>i(f.p.r)-i(u.p.r));for(let{s:f,p:u}of o){let p=this.alloc.get(f),h={sym:f.asm,n:0,size:I(f.t)};if(p){if(p===u.r)continue;if(bt[p]&n)throw new ke;if(p==="bc")s.push(x("b",u.r[0]),x("c",u.r[1]));else s.push(x(p,u.r))}else if(u.r.length===1)s.push(...u.r==="a"?[]:[x("a",u.r)],{op:"sta",mem:h});else if(u.r==="hl")s.push({op:"shld",mem:h});else if(u.r==="de")s.push(v("xchg"),{op:"shld",mem:h});else s.push(x("h","b"),x("l","c"),{op:"shld",mem:h})}t.params.forEach((f,u)=>{let p=this.alloc.get(f);if(!p||"r"in r[u])return;if(bt[p]&n)throw new ke;let h={sym:f.asm,n:0,size:I(f.t)};if(p==="bc")s.push({op:"lhld",mem:h},x("b","h"),x("c","l"));else s.push({op:"lda",mem:h},x(p,"a"))});let{va:a}=t;if(a)if(s.push(ft("h",2),v("dad","sp")),this.alloc.has(a))s.push(x("b","h"),x("c","l"));else s.push({op:"shld",mem:{sym:a.asm,n:0,size:2}});let c=e.frame;if(c)if(this.exit=It(),s.push(ft("h",-c.size),v("dad","sp"),v("sphl")),this.alloc.has(c.fp))s.push(x("b","h"),x("c","l"));else s.push({op:"shld",mem:{sym:c.fp.asm,n:0,size:2}});s.push(...this.stmt(t.body));let l=this.retUses();if(c){let f=this.ft.wide,u=!f&&(l&Y)!==0,p={sym:"__lret",n:0,size:2};if(f)s.push(xt(this.exit),{op:"shld",mem:p},ft("h",c.size),v("dad","sp"),v("sphl"),{op:"lhld",mem:p});else s.push(xt(this.exit),...u?[v("xchg")]:[],ft("h",c.size),v("dad","sp"),v("sphl"),...u?[v("xchg")]:[])}return s.push({op:"ret",uses:l}),s}}function on(t){let e=!1;if(Z(t.body,()=>{},(h)=>void(e||=h.k==="asm")),e)return;let s=new Set(t.locals.filter((h)=>!h.escaped&&kt(h.t)&&I(h.t)<=2)),r=[],n=(h=[],m)=>{let k={uses:new Set,sets:new Set,next:h,live:new Set},w=(d)=>{if(d.k==="assign"&&d.l.k==="sym"&&s.has(d.l.s)&&d.l.off===0&&I(d.l.t)===I(d.l.s.t)){if(w(d.r),!k.uses.has(d.l.s))k.sets.add(d.l.s);return}if(d.k==="land"||d.k==="lor"||d.k==="sel")return b(d);if((d.k==="sym"||d.k==="addr")&&s.has(d.s)&&!k.sets.has(d.s))k.uses.add(d.s);Ht(d).forEach(w)},b=(d)=>Pt(d,(_)=>void((_.k==="sym"||_.k==="addr")&&s.has(_.s)&&!k.sets.has(_.s)&&k.uses.add(_.s)));if(m)w(m);return r.push(k),k},i=new Map,o=(h)=>i.get(h)??i.set(h,n()).get(h),a=(h,m)=>{let k=o(h);return k.next=[m],k},c=n(),l=(h,m,k,w)=>{if(!h)return m;switch(h.k){case"expr":return n([m],h.e);case"block":return h.list.reduceRight((b,d)=>l(d,b,k,w),m);case"if":return n([l(h.a,m,k,w),l(h.b,m,k,w)],h.c);case"while":{let b=n([m],h.c);return b.next.push(l(h.body,b,m,b)),b}case"do":{let b=n([m],h.c),d=l(h.body,b,m,b);return b.next.push(d),d}case"for":{let b=n([m],h.c),d=n([b],h.step);return b.next.push(l(h.body,d,m,d)),l(h.init,b,k,w)}case"return":return n([c],h.e);case"break":return k;case"continue":return w;case"goto":return o(h.name);case"label":return a(h.name,m);case"case":return a(h.label,m);case"switch":return l(h.body,m,m,w),n([...h.cases.map((b)=>o(b.label)),h.def?o(h.def):m],h.e);default:return m}},f=n([l(t.body,c,c,c)]);for(let h=!0;h;){h=!1;for(let m=0;m<r.length;m++){let k=r[m],w=k.live.size;for(let b of k.next)b.uses.forEach((d)=>k.live.add(d)),b.live.forEach((d)=>b.sets.has(d)||k.live.add(d));if(k.live.size!==w)h=!0}}let u=new Map,p=(h)=>{for(let m of h){let k=u.get(m)??u.set(m,new Set).get(m);h.forEach((w)=>k.add(w))}};for(let h of r)p(new Set([...h.uses,...h.sets,...h.live]));return p(new Set([...t.params,...f.live])),(h,m)=>u.get(h)?.has(m)??!1}var Te=(t)=>K(t.t)||Ht(t).some(Te),an=(t)=>t.k==="sym"||t.k==="deref",Zs=(t)=>t.k==="num",fn={k:"cast",t:At,e:T(0)},ce=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):fn,ee=(t,e)=>ce([...t,e]),St=(t,e)=>({k:"assign",t:t.t,l:t,r:z(e,t.t)}),Pe=(t)=>R(t)[0]>=0&&R(t)[1]<=65535,cn=(t)=>R(t)[0]>=-32768&&R(t)[1]<=32767;function Js(t,e,s=y){let r=t.t.vol?{...s,vol:!0}:s;return t.k==="sym"?{k:"sym",s:t.s,off:t.off+e,t:r}:{k:"deref",p:N("+",z(t.p,y),T(e),y),t:r}}var yt=(t)=>Js(t,0),wt=(t,e)=>Js(t,2,e),Se=(t)=>t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:y}:z(t.p,y);function fe(t,e){if(t.k==="cast"&&I(t.t)===2&&I(t.e.t)===2)return fe(t.e,e);if(e.k==="cast"&&I(e.t)===2&&I(e.e.t)===2)return fe(t,e.e);if(t.k==="num"&&e.k==="num")return t.v===e.v;if(t.k==="sym"&&e.k==="sym"||t.k==="addr"&&e.k==="addr")return t.s===e.s&&t.off===e.off;if(t.k==="deref"&&e.k==="deref")return fe(t.p,e.p);return t.k==="bin"&&e.k==="bin"&&t.op===e.op&&fe(t.l,e.l)&&fe(t.r,e.r)}function un(t){if(!K(t.ret)&&!t.params.some((e)=>K(e.t)))return t;return{...t,params:t.params.flatMap((e)=>K(e.t)?[{t:y},{t:y}]:[e]),...K(t.ret)?{ret:y,wide:!0}:{}}}var ln=new WeakMap,Gi={name:"",asm:"__ld",kind:"var",t:{k:"int",size:4,signed:!1},defined:!0};class hn{unit;newTemp;pool=new Map;used=new Map;own=new Set;taken=new Set;labels=0;constructor(t,e,s){this.unit=e;this.newTemp=s;let r=(n)=>void(n.k==="addr"&&this.taken.add(n.s));Z(t.body,r)}temp(t){let e=K(t)?"long":String(I(t)),s=this.pool.get(e)??[];this.pool.set(e,s);let r=this.used.get(e)??0;if(this.used.set(e,r+1),!s[r])this.own.add(s[r]=this.newTemp(t));return{k:"sym",s:s[r],off:0,t}}constant(t,e){let s=ln.get(this.unit);if(!s)ln.set(this.unit,s=new Map);let r=t>>>0,n=s.get(r);if(!n)n={name:"",asm:this.unit.asmName(`long_${r.toString(16)}`),kind:"var",t:e,defined:!0,init:[0,16].map((i)=>({off:i/8,size:2,n:r>>>i&65535}))},s.set(r,n),this.unit.globals.push(n),this.own.add(n);return this.own.add(n),{k:"sym",s:n,off:0,t:e}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(n)=>n.k==="addr"||n.k==="sym"&&!pt(n)||n.k==="cast"&&I(n.t)===2&&I(n.e.t)===2&&s(n.e)||n.k==="bin"&&n.op==="+"&&n.r.k==="num"&&s(n.l);if(s(e))return{pre:[],at:{...t,p:e}};let r=this.temp(y);return{pre:[St(r,e)],at:{...t,p:{...r}}}}mayAlias(t,e){for(let r of[t,e])if(r.k==="sym"&&this.own.has(r.s))return t.k==="sym"&&e.k==="sym"&&t.s===e.s;if(t.k==="sym"&&e.k==="sym")return t.s===e.s&&Math.abs(t.off-e.off)<4;let s=t.k==="sym"?t.s:e.k==="sym"?e.s:void 0;return!(s?.local&&!this.taken.has(s))}place(t,e,s=!1){if(t.k==="num")return{pre:[],at:this.constant(t.v,t.t)};if(t.k==="comma"){let n=this.place(t.r,e,s);return{pre:[...this.effects(t.l),...n.pre],at:n.at}}if(t.k==="cast"&&K(t.e.t))return this.place(t.e,e,s);if(an(t)&&(e||!s))return this.stable(t);if(e&&(t.k==="assign"||t.k==="rmw"||t.k==="inc"&&!t.post))return this.store(t);let r=this.temp(t.t);return{pre:this.into(r,t),at:r}}lop(t,e,s){return{k:"lop",op:t,l:Se(e),r:s,t:At}}copy(t,e){return fe(t,e)?[]:[St(yt(t),yt(e)),St(wt(t),wt(e))]}store(t){let{pre:e,at:s}=this.stable(t.l),r=t.k==="assign"?t.r:t.k==="inc"?N("+",s,T(t.d,t.t),t.t):N(t.op,s,t.r,t.ct);return{pre:[...e,...this.into(s,r)],at:s}}into(t,e){switch(e.k){case"num":return[St(yt(t),T(e.v&65535,y)),St(wt(t),T(e.v>>>16,y))];case"sym":case"deref":{if(fe(e,t))return[];let{pre:s,at:r}=this.stable(e);return[...s,...this.copy(t,r)]}case"cast":{if(K(e.e.t))return this.into(t,e.e);let s=z(this.value(e.e),y);if(R(e.e)[0]>=0)return[St(yt(t),s),St(wt(t),T(0,y))];let r=t.t.vol?this.temp(y):yt(t);return[St(r,s),...t.t.vol?[St(yt(t),r)]:[],St(wt(t),{k:"sign",e:{...r,t:X},t:y})]}case"assign":case"rmw":{let{pre:s,at:r}=this.store(e);return[...s,...this.copy(t,r)]}case"inc":{if(!e.post){let{pre:n,at:i}=this.store(e);return[...n,...this.copy(t,i)]}let{pre:s,at:r}=this.stable(e.l);return[...s,...this.copy(t,r),...this.store({...e,l:r,post:!1}).pre]}case"call":return this.fetch(t,this.call(e));case"comma":return[...this.effects(e.l),...this.into(t,e.r)];case"sel":return[{k:"sel",c:this.cond(e.c),a:ce(this.into(t,e.a)),b:ce(this.into(t,e.b)),t:At}];case"neg":case"not":return[...this.into(t,e.e),this.lop(e.k,t)];case"bin":return e.op==="<<"||e.op===">>"?this.shift(t,e):this.arith(t,e)}throw Error(`internal error: long ${e.k}`)}fetch(t,e){if(e.k==="comma")return[e.l,...this.fetch(t,e.r)];if(t.k==="sym")return[{k:"lcall",e,lo:yt(t),hi:wt(t),t:At}];let s=this.temp(t.t);return[{k:"lcall",e,lo:yt(s),hi:wt(s),t:At},...this.copy(t,s)]}operand(t,e,s){t=z(this.value(t),s);let r=!pt(t);if(Pt(t,(i)=>{if(i.k==="deref"||i.k==="lcmp"||i.k==="sym"&&(i.s===(e.k==="sym"?e.s:void 0)||e.k==="deref"&&(!i.s.local||this.taken.has(i.s)||I(i.s.t)>2)))r=!1}),r)return{pre:[],v:t};let n=this.temp(s);return{pre:[St(n,t)],v:{...n}}}shift(t,e){let{op:s,l:r,r:n}=e,i=Tt(e.t),o=s===">>"&&!i?"u>>":s;if(n.k!=="num"){let f=this.operand(n,t,nt);return[...f.pre,...this.into(t,r),this.lop(o,t,f.v)]}let a=n.v&255;if(a>31){if(s==="<<"||!i)return[...this.effects(r),...this.into(t,T(0,e.t))];a=31}if(a<16)return[...this.into(t,r),...a?[this.lop(o,t,T(a,nt))]:[]];let{pre:c,at:l}=this.place(r,!0);if(s==="<<")return[...c,St(wt(t),N("<<",yt(l),T(a-16),y)),St(yt(t),T(0,y))];if(!i)return[...c,St(yt(t),N(">>",wt(l),T(a-16),y)),St(wt(t),T(0,y))];return[...c,St(yt(t),N(">>",wt(l,X),T(a-16),X)),St(wt(t),{k:"sign",e:wt(l,X),t:y})]}arith(t,e){let{op:s,t:r}=e,{l:n,r:i}=e,o=Tt(r);if(s==="*"&&(Pe(n)&&Pe(i)||cn(n)&&cn(i))){let u=Pe(n)&&Pe(i),p=u?y:X;return this.fetch(t,{k:"mulw",l:this.value(z(n,p)),r:this.value(z(i,p)),signed:!u,t:y})}let a=(u)=>an(u)||Pe(u);if("+*&|^".includes(s)&&i.k!=="num"&&a(n)&&!a(i)&&!pt(n)&&!fe(n,t))[n,i]=[i,n];if("&|^".includes(s)&&Zs(i)){let u=i.v,p=(h,m)=>{if(m===(s==="&"?65535:0))return[];return[St(h,s==="&"&&m===0?T(0,y):N(s,h,T(m,y),y))]};return[...this.into(t,n),...p(yt(t),u&65535),...p(wt(t),u>>>16)]}if("+-".includes(s)&&Zs(i)){let u=(s==="+"?i.v:-i.v)|0;if(Math.abs(u)<=65535){let p=this.into(t,n);if(Math.abs(u)===1)return[...p,this.lop(u>0?"++":"--",t)];return u?[...p,this.lop(u>0?"+w":"-w",t,T(Math.abs(u),y))]:p}}else if("+-&|^".includes(s)&&Pe(i)){let u=this.operand(z(i,y),t,y),p=[...u.pre,...this.into(t,n)];if(s==="+"||s==="-")return[...p,this.lop(s+"w",t,u.v)];return[...p,St(yt(t),N(s,yt(t),u.v,y)),...s==="&"?[St(wt(t),T(0,y))]:[]]}if(s==="*"&&Zs(i)){let u=i.v>>>0;if(u===0)return[...this.effects(n),...this.into(t,i)];let p=u.toString(2).slice(1),h=p.split("1").length-1;if(p.length+h<=5){let m=this.temp(t.t),k=[...this.into(t,n),...this.copy(m,t)];for(let w of p)if(k.push(this.lop("+",t,Se(t))),w==="1")k.push(this.lop("+",t,Se(m)));return k}}let c=this.place(i,!pt(n)),l="/%".includes(s)&&!o?"u"+s:s;if(fe(n,t)||!this.mayAlias(c.at,t))return[...c.pre,...this.into(t,n),this.lop(l,t,Se(c.at))];let f=this.temp(t.t);return[...c.pre,...this.into(f,n),this.lop(l,f,Se(c.at)),...this.copy(t,f)]}compare(t,e,s){let r=Tt(e.t);if(s.k==="num"){let o=s.v>>>16,a=s.v&65535;if(t==="=="||t==="!="){if(s.v===0){let f=e.k==="bin"&&e.op==="&"&&e.r.k==="num"?e.r.v>>>0:4294967295;if(f===0)return ee(this.effects(e),T(t==="=="?1:0));let{pre:u,at:p}=this.place(f===4294967295?e:e.l,!0),h=[f&65535?N("&",yt(p),T(f&65535,y),y):void 0,f>>>16?N("&",wt(p),T(f>>>16,y),y):void 0],[m,k]=h.filter((w)=>w!==void 0);return ee(u,vt(t,k?{k:"bin",op:"|",l:m,r:k,t:y}:m,T(0,y)))}let{pre:c,at:l}=this.place(e,!0);return ee(c,{k:t==="=="?"land":"lor",l:vt(t,yt(l),T(a,y)),r:vt(t,wt(l),T(o,y)),t:X})}if(a===0&&(t==="<"||t===">=")){let c=r?X:y,{pre:l,at:f}=this.place(e,!0);return ee(l,vt(t,wt(f,c),T(o,c)))}}if(t===">"||t==="<=")return this.compare(t===">"?"<":">=",s,e);let n=this.place(e,!pt(s)),i=this.place(s,!0);return ee([...n.pre,...i.pre],{k:"cmp",op:t,l:z({k:"lcmp",l:Se(n.at),r:Se(i.at),signed:r,t:Ve},X),r:T(0),t:X})}call(t){let e=[],s=t.args.flatMap((n,i)=>{if(!K(n.t))return[this.value(n)];let o=t.args.some((c,l)=>l!==i&&pt(c))||!!(t.p&&pt(t.p)),a=this.place(n,!o,!0);return e.push(...a.pre),[yt(a.at),wt(a.at)]}),r=un(t.ft);return ee(e,{...t,ft:r,p:t.p&&this.value(t.p),args:s,t:r.ret})}cond(t){if(!Te(t))return t;if(K(t.t))return this.compare("!=",t,T(0,t.t));return this.value(t)}low(t,e){if(t.k==="sym")return z(yt(t),e);if(t.k==="deref")return z({...t,p:this.value(t.p),t:t.t.vol?{...y,vol:!0}:y},e);if(t.k==="cast")return K(t.e.t)?this.low(t.e,e):z(this.value(t.e),e);if(t.k==="call"){let n=this.call(t);return z(n,e)}if(t.k==="comma")return ee(this.effects(t.l),this.low(t.r,e));if(t.k==="bin"&&t.op===">>"&&t.r.k==="num"&&t.r.v>=8&&t.r.v<32){let n=t.r.v,{pre:i,at:o}=this.place(t.l,!0);if(n>=16){let a=Tt(t.t)?X:y;return ee(i,z(N(">>",wt(o,a),T(n-16),a),e))}if(n===8)return ee(i,z(Js(o,1),e))}let{pre:s,at:r}=this.place(t,!0);return ee(s,z(yt(r),e))}value(t){if(!Te(t))return t;let e=(s)=>this.value(s);switch(t.k){case"cast":if(t.t.k==="void")return ce([...this.effects(t.e),fn]);return K(t.e.t)?this.low(t.e,t.t):{...t,e:e(t.e)};case"cmp":return K(t.l.t)?this.compare(t.op,t.l,t.r):{...t,l:e(t.l),r:e(t.r)};case"lnot":return ye(this.cond(t.e));case"land":case"lor":return{...t,l:this.cond(t.l),r:this.cond(t.r)};case"sel":{let s=this.cond(t.c);return t.t.k==="void"?{...t,c:s,a:ce(this.effects(t.a)),b:ce(this.effects(t.b))}:{...t,c:s,a:e(t.a),b:e(t.b)}}case"comma":return ee(this.effects(t.l),t.t.k==="void"?ce(this.effects(t.r)):e(t.r));case"call":return this.call(t);case"rmw":{if(!K(t.ct))break;let{pre:s,at:r}=this.stable(t.l);return ee(s,St(r,e(z(N(t.op,z(r,t.ct),t.r,t.ct),t.l.t))))}}return ve(t,e)}divmod(t){let e=t.q,s=this.arith(e,{k:"bin",op:"/",l:t.l,r:t.r,t:e.t}),r=s.findIndex((i)=>i.k==="lop"&&(i.op==="/"||i.op==="u/"));if(r<0)throw Error("internal error: long divmod");let n=s[r];return s[r]={...n,op:n.op+"r"},[...s,...this.into(t.m,{k:"sym",s:Gi,off:0,t:t.m.t})]}effects(t){if(!Te(t))return[t];if(t.k==="divmod")return this.divmod(t);if(!K(t.t))return[this.value(t)];switch(t.k){case"assign":case"rmw":case"inc":return this.store(t).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.cond(t.c),a:ce(this.effects(t.a)),b:ce(this.effects(t.b)),t:At}];case"sym":case"deref":if(t.t.vol)return this.into(this.temp(t.t),t)}return pt(t)?this.place(t,!0).pre:[]}stmt(t){this.used.clear();let e=(n)=>this.stmt(n),s=(n)=>(this.used.clear(),this.cond(n)),r=(n)=>(this.used.clear(),Te(n)?ce(this.effects(n)):n);switch(t.k){case"expr":return Te(t.e)?{k:"block",list:this.effects(t.e).map((n)=>({k:"expr",e:n}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&r(t.step),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"return":{if(!t.e||!Te(t.e))return t;if(!K(t.e.t))return{...t,e:this.value(t.e)};let{pre:n,at:i}=this.place(t.e,!0);return{k:"block",list:[...n.map((o)=>({k:"expr",e:o})),{k:"return",e:{k:"pair",l:yt(i),r:wt(i),t:y}}]}}case"switch":return this.switch(t);default:return t}}switch(t){if(!K(t.e.t)){let c=this.value(t.e);return{...t,e:c,body:this.stmt(t.body)}}let{pre:e,at:s}=this.place(t.e,!0),r=e.map((c)=>({k:"expr",e:c})),n=[...new Set(t.cases.map((c)=>c.v>>>16))],i=`long_${++this.labels}`,o={k:"goto",name:t.def??i},a=t.cases.map((c)=>({...c,v:c.v&65535}));if(n.length===1){r.push({k:"if",c:vt("!=",wt(s),T(n[0],y)),a:o});let c=yt(s);r.push({...t,e:c,cases:a,body:this.stmt(t.body)})}else{for(let c of n){let l=t.cases.filter((f)=>f.v>>>16===c).map((f)=>({k:"if",c:vt("==",yt(s),T(f.v&65535,y)),a:{k:"goto",name:f.label}}));r.push({k:"if",c:vt("==",wt(s),T(c,y)),a:{k:"block",list:[...l,o]}})}r.push({...t,e:T(0),cases:[],body:this.stmt(t.body)})}if(!t.def)r.push({k:"label",name:i});return{k:"block",list:r}}}function pn(t,e,s){let r=t.sym.t,n=un(r),i=n!==r||t.locals.some((h)=>K(h.t)),o=!1;if(Z(t.body,(h)=>void(i||=K(h.t)||h.k==="rmw"&&K(h.ct)),(h)=>void(o||=h.k==="asm")),!i)return;t.body=new hn(t,e,s).stmt(t.body),t.sym.t=n;let a=new Set;Z(t.body,(h)=>{if(h.k==="addr"||h.k==="sym"&&(h.off!==0&&h.off!==2||K(h.t)))a.add(h.s)});let c=new Map,l=[],f=(h,m)=>({...h,asm:e.asmName(`${h.asm}_${m}`),t:h.t.vol?{...y,vol:!0}:y}),u=[];for(let h of t.locals){let m=K(h.t)&&!a.has(h)&&!o;if(!K(h.t)){u.push(h);continue}if(m||h.param){let k=[f(h,"lo"),f(h,"hi")];if(u.push(...k),m)c.set(h,k);if(h.param)t.params=t.params.flatMap((w)=>w===h?k:[w]);if(!m)h.param=!1,k.forEach((w,b)=>l.push({k:"expr",e:St({k:"sym",s:h,off:b*2,t:y},{k:"sym",s:w,off:0,t:y})}))}if(!m)h.escaped=!0,u.push(h)}t.locals=u;let p=(h)=>{let m=h.k==="sym"?c.get(h.s):void 0;return m?{...h,s:m[h.off/2],off:0}:h};if(t.body=Qt(t.body,p),l.length)t.body={k:"block",list:[...l,t.body]}}var Xt=(t)=>t.k==="struct",be=(t)=>Xt(t)&&I(t)<=2,Be=(t)=>{let e=I(t)===1?nt:y;return t.vol?{...e,vol:!0}:e},ts=(t)=>Xt(t.t)||t.k==="call"&&Xt(t.ft.ret)||Ht(t).some(ts),gn={k:"cast",t:At,e:T(0)},Le=(t)=>t.length?t.reduceRight((e,s)=>({k:"comma",l:s,r:e,t:e.t})):gn,dn=(t,e)=>Le([...t,e]),Vi=(t,e)=>{let s=!1;return Pt(t,(r)=>void((r.k==="sym"||r.k==="addr")&&r.s===e&&(s=!0))),s};function kn(t){if(!Xt(t.ret)&&!t.params.some((r)=>Xt(r.t)))return t;let e=Xt(t.ret)&&!be(t.ret),s=t.params.map((r)=>!Xt(r.t)?r:{...r,t:be(r.t)?Be(r.t):Dt(r.t)});if(!Xt(t.ret))return{...t,params:s};if(!e)return{...t,params:s,ret:Be(t.ret),returns:void 0};return{...t,params:[{t:Dt(t.ret)},...s],ret:At,returns:void 0}}var bn=new WeakSet,Qs=new WeakMap;function Zi(t){let e=Qs.get(t);if(e!==void 0)return e;let s=t.t;if(t.at!==void 0)return s.clobbers!==void 0;if(!t.def||t.naked)return!1;Qs.set(t,!1);let r=_n(t.def);return Qs.set(t,r),r}function _n(t,e){let s=!0,r=(i)=>i.k==="sym"&&!!i.s.local,n=(i)=>i.k==="cast"?n(i.e):i.k==="addr"&&!!i.s.local||i.k==="sym"&&bn.has(i.s);return Z(t.body,(i)=>{if(!s)return;switch(i.k){case"assign":case"inc":case"rmw":if(!r(i.l))s=!1;break;case"copy":case"lop":if(!n(i.l))s=!1;break;case"lcall":if(!r(i.lo)||!r(i.hi))s=!1;break;case"divmod":if(!r(i.q)||!r(i.m))s=!1;break;case"call":if(!i.f||!Zi(i.f)||i.out&&!n(i.args[0]))s=!1;break}if(s&&e&&!e(i))s=!1},(i)=>void(i.k==="asm"&&(s=!1))),s}var mn=new WeakMap;function xn(t){let e=mn.get(t);if(e)return e;let s={own:!0,calls:[]},r=(n)=>{switch(n.k){case"sym":if(!n.s.local||n.s.param)s.own=!1;return;case"call":s.calls.push(n.f);return;case"comma":return r(n.r);case"sel":return r(n.a),r(n.b);default:s.own=!1}};return Z(t.body,()=>{},(n)=>void(n.k==="return"&&n.e&&r(n.e))),mn.set(t,s),s}function tr(t,e,s=new Set){if(!t?.def||t.naked)return!1;if(s.has(t))return!0;s.add(t);let{own:r,calls:n}=xn(t.def);return(r||e)&&n.every((i)=>tr(i,e,s))}class vn{ret;newTemp;written=new Set;taken=new Set;pool=new Map;used=new Map;constructor(t,e,s){this.ret=e;this.newTemp=s;Z(t.body,(r)=>void(r.k==="addr"&&this.taken.add(r.s)))}temp(t){let e=t.k==="struct"?t.tag:I(t),s=this.pool.get(e)??[];this.pool.set(e,s);let r=this.used.get(e)??0;return this.used.set(e,r+1),s[r]??=this.newTemp(t),{k:"sym",s:s[r],off:0,t}}stable(t){if(t.k==="sym")return{pre:[],at:t};let e=this.value(t.p),s=(n)=>n.k==="addr"||n.k==="sym"&&!pt(n)||n.k==="cast"&&I(n.t)===2&&I(n.e.t)===2&&s(n.e)||n.k==="bin"&&n.op==="+"&&n.r.k==="num"&&s(n.l);if(s(e))return{pre:[],at:{...t,p:e}};let r=this.temp(y);return{pre:[{k:"assign",t:y,l:r,r:z(e,y)}],at:{...t,p:{...r}}}}address(t){return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:Dt(t.t)}:t.p}copy(t,e){let s=this.address(t);if(e.k==="addr"&&s.k==="addr"&&e.s===s.s&&e.off===s.off)return[];return[{k:"copy",t:At,l:s,r:e,n:I(t.t)}]}direct(t,e){if(t.k==="deref"){let s=t.p.k==="cast"?t.p.e:t.p;if(s.k==="sym"&&s.s===this.ret)return!0;return!t.t.vol&&tr(e.f,!1)}if(!t.t.vol&&!t.s.t.vol&&tr(e.f,t.off===0&&I(t.t)===I(t.s.t)))return!0;return!!t.s.local&&!this.taken.has(t.s)&&!t.t.vol&&!t.s.t.vol&&!Vi(e,t.s)}store(t,e){if(t.k==="sym")this.written.add(t.s);switch(e.k){case"sym":return this.copy(t,this.address(e));case"deref":return this.copy(t,this.value(e.p));case"call":{if(be(e.t))return[{k:"assign",t:Be(e.t),l:{...t,t:Be(e.t)},r:this.call(e)}];if(this.direct(t,e))return[this.call(e,this.address(t))];let s=this.temp(e.t);return[this.call(e,this.address(s)),...this.copy(t,this.address(s))]}case"assign":{let{pre:s,at:r}=this.assign(e);return[...s,...this.copy(t,this.address(r))]}case"comma":return[...this.effects(e.l),...this.store(t,e.r)];case"sel":return[{k:"sel",c:this.value(e.c),a:Le(this.store(t,e.a)),b:Le(this.store(t,e.b)),t:At}]}throw Error(`internal error: struct ${e.k}`)}assign(t,e=!1){let s=t.l;if(e&&(t.r.k==="sym"||t.r.k==="deref"||t.r.k==="call")){let i=s.k==="deref"?{...s,p:this.value(s.p)}:s;return{pre:this.store(i,t.r),at:i}}let{pre:r,at:n}=this.stable(s);return{pre:[...r,...this.store(n,t.r)],at:n}}addressOf(t){switch(t.k){case"sym":return{pre:[],p:this.address(t)};case"deref":return{pre:[],p:this.value(t.p)};case"comma":{let s=this.addressOf(t.r);return{pre:[...this.effects(t.l),...s.pre],p:s.p}}case"assign":{let{pre:s,at:r}=this.assign(t);return{pre:s,p:this.address(r)}}case"sel":{let s=this.addressOf(t.a),r=this.addressOf(t.b);if(!s.pre.length&&!r.pre.length)return{pre:[],p:{k:"sel",c:this.value(t.c),a:s.p,b:r.p,t:Dt(t.t)}};break}}let e=this.temp(t.t);return{pre:this.store(e,t),p:this.address(e)}}bits(t){let e=Be(t.t);switch(t.k){case"sym":return{pre:[],e:{...t,t:e}};case"deref":return{pre:[],e:{...t,p:this.value(t.p),t:e}};case"call":return{pre:[],e:this.call(t)};case"comma":{let r=this.bits(t.r);return{pre:[...this.effects(t.l),...r.pre],e:r.e}}case"assign":{let{pre:r,at:n}=this.assign(t);return{pre:r,e:{...n,t:e}}}}let s=this.temp(t.t);return{pre:this.store(s,t),e:{...s,t:e}}}call(t,e){let s=[],r=t.args.map((o)=>{if(!Xt(o.t))return this.value(o);if(be(o.t)){let c=this.bits(o);return s.push(...c.pre),c.e}let a=this.addressOf(o);return s.push(...a.pre),a.p}),n=Xt(t.ft.ret)&&!be(t.ft.ret);if(n)r.unshift(e??this.address(this.temp(t.t)));let i=kn(t.ft);return dn(s,{...t,ft:i,p:t.p&&this.value(t.p),args:r,t:i.ret,...n&&{out:n}})}value(t){if(!ts(t))return t;switch(t.k){case"call":return this.call(t);case"comma":return dn(this.effects(t.l),this.value(t.r));case"cast":if(t.t.k==="void")return Le([...this.effects(t.e),gn])}return ve(t,(e)=>this.value(e))}effects(t){if(!ts(t))return[t];if(!Xt(t.t))return[this.value(t)];switch(t.k){case"assign":return this.assign(t,!0).pre;case"call":return[this.call(t)];case"comma":return[...this.effects(t.l),...this.effects(t.r)];case"sel":return[{k:"sel",c:this.value(t.c),a:Le(this.effects(t.a)),b:Le(this.effects(t.b)),t:At}];case"deref":return this.effects(t.p)}return[]}stmt(t){this.used.clear();let e=(r)=>this.stmt(r),s=(r)=>(this.used.clear(),this.value(r));switch(t.k){case"expr":return ts(t.e)?{k:"block",list:this.effects(t.e).map((r)=>({k:"expr",e:r}))}:t;case"if":return{...t,c:s(t.c),a:e(t.a),b:t.b&&e(t.b)};case"while":case"do":return{...t,c:s(t.c),body:e(t.body)};case"for":return{...t,init:t.init&&e(t.init),c:t.c&&s(t.c),step:t.step&&(this.used.clear(),Le(this.effects(t.step))),body:e(t.body)};case"block":return{...t,list:t.list.map(e)};case"switch":return{...t,e:s(t.e),body:e(t.body)};case"return":{if(!t.e)return t;if(!Xt(t.e.t))return{...t,e:this.value(t.e)};if(be(t.e.t)){let{pre:n,e:i}=this.bits(t.e);return{k:"block",list:[...n.map((o)=>({k:"expr",e:o})),{k:"return",e:i}]}}let r={k:"deref",p:{k:"sym",s:this.ret,off:0,t:this.ret.t},t:t.e.t};return{k:"block",list:[...this.store(r,t.e).map((n)=>({k:"expr",e:n})),{k:"return"}]}}default:return t}}}function yn(t,e,s){let r=t.sym.t,n=kn(r);if(Xt(r.ret))xn(t);let i=n!==r;if(Z(t.body,(f)=>void(i||=ts(f))),!i)return;let o;if(Xt(r.ret)&&!be(r.ret))o={name:"",asm:e.asmName(`_${t.sym.name}__ret`),kind:"var",t:Dt(r.ret),local:!0,param:!0,scope:[0,1/0]},bn.add(o),t.locals.push(o);let a=new vn(t,o,s);t.body=a.stmt(t.body),t.sym.t=n;let c=[],l=o?[o]:[];for(let f of t.params){if(!Xt(f.t)){l.push(f);continue}if(be(f.t)){let m=Be(f.t),k={name:f.name,asm:e.asmName(`${f.asm}_w`),kind:"var",t:m,local:!0,param:!0,scope:f.scope};l.push(k),t.locals.push(k),f.param=!1,c.push({k:"expr",e:{k:"assign",t:m,l:{k:"sym",s:f,off:0,t:m},r:{k:"sym",s:k,off:0,t:m}}});continue}let u={name:f.name,asm:e.asmName(`${f.asm}_p`),kind:"var",t:Dt(f.t),local:!0,param:!0,scope:f.scope};l.push(u),t.locals.push(u),f.param=!1;let p={k:"sym",s:u,off:0,t:u.t};if(!(!f.t.vol&&!a.written.has(f)&&_n(t,(m)=>!(m.k==="assign"||m.k==="inc"||m.k==="rmw"?m.l.k==="sym"&&m.l.s===f:!1))&&Ji(t.body,f))){c.push({k:"expr",e:{k:"copy",t:At,l:{k:"addr",s:f,off:0,t:u.t},r:p,n:I(f.t)}});continue}t.locals=t.locals.filter((m)=>m!==f),t.body=Qt(t.body,(m)=>{if(m.k!=="sym"&&m.k!=="addr"||m.s!==f)return m;let k=N("+",z({...p},y),T(m.off),y);return m.k==="addr"?z(k,m.t):{k:"deref",p:k,t:m.t}})}if(t.params=l,c.length)t.body={k:"block",list:[...c,t.body]}}function Ji(t,e){let s=!0,r=(n,i)=>{if(n.k==="addr"&&n.s===e&&!i)s=!1;if(n.k==="copy"){r(n.l,!1),r(n.r,!0);return}if(n.k==="call"){if(n.p)r(n.p,!1);for(let o of n.args)r(o,!0);return}for(let o of Ht(n))r(o,!1)};return Z(t,()=>{},(n)=>{let i=(o)=>o&&r(o,!1);switch(n.k){case"expr":i(n.e);break;case"if":case"while":case"do":i(n.c);break;case"for":i(n.c),i(n.step);break;case"return":i(n.e);break;case"switch":i(n.e);break;case"asm":n.args.forEach(i);break}}),s}class Oe extends Error{}var Qi={k:"int",size:1,signed:!1},to=(t)=>t.k==="call"?t.f:void 0;function Gt(t,e){if(!t)return!1;let s=!1,r=(n)=>{if((n.k==="sym"||n.k==="addr")&&n.s===e)s=!0};if("t"in t)Pt(t,r);else Z(t,r);return s}function eo(t){for(;;){let e=new Map,s=new Set(t.params);if(t.va)s.add(t.va);let r=(o)=>o.off===0&&I(o.t)===I(o.s.t),n="";Z(t.body,(o)=>{if(o.k==="addr"||o.k==="sym"&&!r(o))s.add(o.s);if(o.k!=="assign"&&o.k!=="inc"&&o.k!=="rmw"||o.l.k!=="sym")return;let{s:a}=o.l;if(!(o.k==="assign"&&(o.r.k==="num"||o.r.k==="addr"&&!o.r.s.local&&o.r.s.kind==="var"))||e.has(a))s.add(a);else e.set(a,o.r)},(o)=>{if(o.k!=="asm")return;n+=o.text;for(let a of o.args)Pt(a,(c)=>void((c.k==="sym"||c.k==="addr")&&s.add(c.s)))});for(let o of e.keys())if(s.has(o)||!o.local||o.param||o.at!==void 0||o.t.vol||!kt(o.t)||I(o.t)>2||n.includes(o.asm))e.delete(o);if(!e.size)return;let i=(o)=>o.k==="num"||o.k==="addr";t.body=Qt(t.body,(o)=>{switch(o.k){case"sym":return e.has(o.s)?z(e.get(o.s),o.t):o;case"assign":return i(o.l)?o.r:o;case"deref":return o.p.k==="addr"&&!o.p.s.local?{k:"sym",s:o.p.s,off:o.p.off,t:o.t}:o;case"bin":return i(o.l)||i(o.r)?N(o.op,o.l,o.r,o.t):o;case"cmp":return i(o.l)||i(o.r)?vt(o.op,o.l,o.r):o;case"cast":return i(o.e)?z(o.e,o.t):o;case"neg":return o.e.k==="num"?T(-o.e.v,o.t):o;case"not":return o.e.k==="num"?T(~o.e.v,o.t):o;case"lnot":return o.e.k==="num"?ye(o.e):o;default:return o}}),t.locals=t.locals.filter((o)=>!e.has(o))}}var Sn=(t)=>t?.k==="block"&&t.list.length===1?Sn(t.list[0]):t;function so(t){let e=Sn(t);if(e?.k!=="expr"||e.e.k!=="assign"||e.e.l.k!=="sym"||e.e.l.off!==0||e.e.r.k!=="num")return;return{s:e.e.l.s,v:e.e.r.v,stmt:e}}var ys=(t)=>{while(t?.k==="cast")t=t.e;return t?.k==="sym"&&t.off===0&&t.s.local&&(t.t.k==="int"||t.t.k==="ptr")&&!t.t.vol?t.s:void 0};function Tn(t){if(t.step?.k!=="inc"||t.step.d!==1||t.c?.k!=="cmp"||t.c.r.k!=="num")return;let e=ys(t.step.l);if(!e||I(e.t)>2||ys(t.c.l)!==e||t.c.op!=="<"&&t.c.op!=="!=")return;return{s:e,limit:t.c.r.v&65535}}function ro(t){if(t.k!=="for")return t;let e=so(t.init),s=Tn(t);if(!e||!s||e.s!==s.s||t.init.k!=="block")return t;let r=s.s;if(e.v<0||e.v>=s.limit||s.limit>32767||Gt(t.body,r))return t;let n=s.limit-e.v;if(I(r.t)===1&&n>256)return t;let i=r.t;if(n<=256&&I(i)===2)r.narrow=255;let o={k:"sym",s:r,off:0,t:i};return{k:"block",list:[{k:"expr",e:{k:"assign",t:i,l:o,r:T(n<=256?n&255:n,i)}},{k:"do",c:{k:"inc",l:{...o},d:-1,post:!1,t:i},body:t.body}]}}function no(t){let e=new Map,s=new Map,r=new Set;Z(t.body,()=>{},(n)=>{if(n.k!=="for")return;let i=Tn(n);if(i&&i.limit<=254&&n.c?.k==="cmp"&&n.c.op==="<")e.set(n.step,i.limit);if(n.step?.k==="inc"&&n.step.d===-1&&n.c?.k==="cmp"&&n.c.r.k==="num"){let o=ys(n.step.l);if(o&&ys(n.c.l)===o&&(n.c.op===">="&&n.c.r.v>=1||n.c.op==="!="&&n.c.r.v===0))e.set(n.step,0)}}),Z(t.body,(n)=>{if(n.k==="addr")r.add(n.s);if(n.k==="lcall"){for(let a of[n.lo,n.hi])if(a.k==="sym")r.add(a.s)}if(n.k!=="assign"&&n.k!=="inc"&&n.k!=="rmw")return;if(n.l.k!=="sym")return;let i=n.l.s,o;if(n.k==="assign"&&n.r.k==="num"&&n.r.v>=0&&n.r.v<=254)o=n.r.v;else if(n.k==="inc")o=e.get(n);if(o===void 0)r.add(i);else s.set(i,Math.max(s.get(i)??0,o))});for(let[n,i]of s)if(n.local&&!n.param&&n.narrow===void 0&&!r.has(n)&&n.t.k==="int"&&n.t.size===2&&!n.t.vol)n.narrow=i}function je(t,e){if(e){if(t.k==="inc"&&t.post)return{...t,post:!1};if(t.k==="comma")return{...t,l:je(t.l,!0),r:je(t.r,!0)};if(t.k==="cast"&&t.t.k==="void")return{...t,e:je(t.e,!0)}}return t}function Ce(t){switch(t.k){case"expr":return{...t,e:je(t.e,!0)};case"if":return{...t,a:Ce(t.a),b:t.b&&Ce(t.b)};case"while":case"do":case"switch":return{...t,body:Ce(t.body)};case"for":return ro({...t,init:t.init&&Ce(t.init),step:t.step&&je(t.step,!0),body:Ce(t.body)});case"block":return{...t,list:t.list.map(Ce)};default:return t}}var wn=(t)=>xe(t,(e)=>e),Ln=(t)=>t.k==="bin"&&(t.op==="*"||t.op==="/"||t.op==="%")||Ht(t).some(Ln);function io(t,e){if(!Gt(t,e.longFormat.s))return t;let s=(r)=>{switch(r.k){case"if":if(r.c.k==="land"&&r.c.l.k==="num")return s({...r,c:r.c.l.v?r.c.r:r.c.l});return r.c.k==="num"?s(r.c.v?r.a:r.b??{k:"block",list:[]}):{...r,a:s(r.a),b:r.b&&s(r.b)};case"while":case"do":case"for":case"switch":return{...r,body:s(r.body)};case"block":return{...r,list:r.list.map(s)};default:return r}};return s(Qt(t,(r)=>r.k==="sym"&&r.s===e.longFormat.s?T(e.longFormat.used?1:0,r.t):r))}function Ae(t,e,s){let r={name:"",asm:e.asmName(`_${t.sym.name}__t`),kind:"var",t:s,local:!0,scope:[0,1/0]};return t.def.locals.push(r),r}function Cn(t,e){if(t.k==="comma")return t={...t,l:je(t.l,!0)},t;if(t.k!=="rmw"&&t.k!=="inc")return t;let s=t.l.t.k==="int"&&t.l.t.bool,r=t.l,n;if(r.k==="deref"&&(pt(r.p)||t.k==="rmw"&&pt(t.r)||Ln(r.p)&&I(r.t)===2)){let a={k:"sym",s:e(y),off:0,t:y};n={k:"assign",t:y,l:a,r:z(r.p,y)},r={...r,p:{...a}}}let i=(o)=>n?{k:"comma",l:n,r:o,t:o.t}:o;if(t.k==="inc"){let o=Math.abs(t.d)===1;if(!s&&(r.k==="sym"||o&&I(r.t)===1))return i({...t,l:r});let a=z(N("+",z(wn(r),y),T(t.d),y),r.t),c={k:"assign",t:r.t,l:r,r:a};return i(t.post?z(N("+",z(c,y),T(-t.d),y),t.t):c)}if(r.k==="deref"&&I(r.t)===1&&"+-&|^".includes(t.op)&&!s)return i({...t,l:r});return i({k:"assign",t:r.t,l:r,r:z(N(t.op,z(wn(r),t.ct),t.r,t.ct),r.t)})}function En(t,e,s=!1){let r=(l)=>{while(l.k==="cast"&&l.t.k==="int"&&!l.t.bool&&R(l.e)[0]>=R(l)[0]&&R(l.e)[1]<=R(l)[1])l=l.e;return l},n=new Set;if(s)Z(t.def.body,(l)=>void(l.k==="addr"&&n.add(l.s)));let i=(l)=>l.k==="sym"&&l.off===0&&!!l.s.local&&!l.s.escaped&&!n.has(l.s)&&!l.s.t.vol&&l.s.t.k==="int"&&!l.s.t.bool,o=(l,f)=>l.k==="num"&&f.k==="num"?l.v===f.v:l.k==="sym"&&f.k==="sym"&&l.s===f.s,a=(l,f,u)=>{if(l.k!=="expr"||f.k!=="expr"&&(f.k!=="return"||!u)||!f.e)return;let p=s&&l.e.k==="rmw"&&l.e.op==="/";if(l.e.k!=="assign"&&!p)return;let h=l.e.l,m=p?{k:"bin",op:"/",l:h,r:l.e.r,t:l.e.ct}:l.e.r;while(!s&&m.k==="cast"&&m.t.k==="int"&&!m.t.bool)m=m.e;if(!i(h)||h.k!=="sym"||h.s.narrow!==void 0||m.k!=="bin"||m.op!=="/")return;if(s&&!(K(m.t)&&K(h.t)&&Tt(h.t)===Tt(m.t)))return;let{l:k,r:w}=m,b=m.t.k==="int"&&m.t.signed&&m.t.size===(s?4:2)&&(R(k)[0]<0||R(w)[0]<0);if(!b&&(R(k)[0]<0&&!(k.t.k==="int"&&!k.t.signed)))return;if(!b&&R(w)[0]<0||!i(r(k))||w.k!=="num"&&!i(r(w)))return;let d=r(k),_=r(w);if(u&&(o(h,d)||o(h,_)))return;let g=!s&&!b&&R(w)[1]<=255,A,O=xe(f.e,(j)=>{if(j.k!=="bin"||j.op!=="%"||!o(r(j.l),d)||!o(r(j.r),_))return j;if(s!==K(j.t))return j;if(b?!(j.t.k==="int"&&j.t.signed&&j.t.size===(s?4:2)):R(j.l)[0]<0||R(j.r)[0]<0)return j;return A??=Ae(t,e,s?b?me:le:b?X:g?Qi:y),z({k:"sym",s:A,off:0,t:A.t},j.t)});if(!A)return;let q=(j)=>{let J=!1;return Pt(O,(rt)=>{if((rt.k==="assign"||rt.k==="inc"||rt.k==="rmw")&&rt.l.k==="sym"&&rt.l.s===j)J=!0;if(rt.k==="lcall"&&[rt.lo,rt.hi].some((F)=>F.k==="sym"&&F.s===j))J=!0}),J};if(Gt(O,h.s)||d.k==="sym"&&q(d.s)||_.k==="sym"&&q(_.s)){t.def.locals=t.def.locals.filter((j)=>j!==A);return}let at={k:"sym",s:A,off:0,t:A.t};return{k:"block",list:[{k:"expr",e:{k:"divmod",l:k,r:w,q:h,m:at,signed:b,t:y}},{...f,e:O}]}},c=(l)=>{switch(l.k){case"if":return{...l,a:c(l.a),b:l.b&&c(l.b)};case"while":case"do":case"for":case"switch":return{...l,body:c(l.body)};case"block":{let f=[];for(let u of l.list){let p=f.at(-1),h=p&&(a(u,p,!1)??a(p,u,!0));if(h)f[f.length-1]=h;else f.push(c(u))}return{...l,list:f}}default:return l}};t.def.body=c(t.def.body)}function An(t,e=65535,s="main"){let r=t.names.get(s);if(r?.kind!=="func"||!r.def)throw new Oe(`${s}() is not defined`);let n=new Map;for(let b of t.globals)n.set(b.asm.toLowerCase(),b);let i=new Map,o=new Set,a=new Set,c=[r],l=(b)=>{if(b.kind==="func"){a.add(b),c.push(b);return}if(o.has(b))return;o.add(b);for(let d of b.init??[])if(d.sym)l(d.sym)};while(c.length){let b=c.pop();if(i.has(b)||b.at!==void 0)continue;if(!b.def)throw new Oe(`${b.name}() is declared but not defined`);let d=b.def,_={sym:b,def:d,calls:new Set,indirect:!1,scc:0,recursive:!1};i.set(b,_),eo(d),d.body=Ce(io(d.body,t)),yn(d,t,(g)=>Ae(_,t,g)),En(_,t,!0),pn(d,t,(g)=>Ae(_,t,g)),no(d),d.body=Qt(d.body,(g)=>Cn(g,(A)=>Ae(_,t,A))),Z(d.body,(g)=>{let A=to(g);if(A)_.calls.add(A),c.push(A);else if(g.k==="call")_.indirect=!0;if(g.k==="addr"||g.k==="sym"){if(!g.s.local)l(g.s);if(g.k==="addr")g.s.escaped=!0}},(g)=>{if(g.k!=="asm")return;for(let A of g.text.match(/\b_\w+/g)??[]){let O=n.get(A.toLowerCase());if(!O)continue;if(O.kind==="func")_.calls.add(O),c.push(O);else l(O)}for(let A of g.args)if(A.k==="addr"&&A.s.kind==="func")a.delete(A.s),_.calls.add(A.s),c.push(A.s)})}for(let b of i.values()){En(b,t);for(let d of[...b.calls])if(!i.has(d))b.calls.delete(d);if(b.indirect){for(let d of a)if(i.has(d))b.calls.add(d)}}for(let b of a)b.addressTaken=!0;let f=[],u=new Map,p=new Map,h=[],m=0,k=0,w=(b)=>{u.set(b,m),p.set(b,m++),h.push(b);for(let _ of b.calls){let g=i.get(_);if(!u.has(g))w(g),p.set(b,Math.min(p.get(b),p.get(g)));else if(h.includes(g))p.set(b,Math.min(p.get(b),u.get(g)))}if(p.get(b)!==u.get(b))return;k++;let d=h.splice(h.indexOf(b));for(let _ of d)_.scc=k,_.recursive=d.length>1||_.calls.has(_.sym),f.push(_)};for(let b of i.values())if(!u.has(b))w(b);for(let b of f){if(!b.recursive)continue;oo(b,t),ao(b,t)}return{funcs:f,byName:i,unit:t,top:e}}function oo(t,e){let s=(r)=>(r.k==="assign"||r.k==="inc"||r.k==="rmw")&&r.l.k==="sym"&&!!r.l.s.local||r.k==="lcall"||Ht(r).some(s);t.def.body=Qt(t.def.body,(r)=>{if(r.k!=="call"||!r.args.some(s))return r;let n=[],i=r.args.map((o)=>{if(o.k==="num"||o.k==="addr"&&!o.s.local)return o;let c={k:"sym",s:Ae(t,e,o.t),off:0,t:o.t};return n.push({k:"assign",t:o.t,l:c,r:o}),{...c}});return n.reduceRight((o,a)=>({k:"comma",l:a,r:o,t:o.t}),{...r,args:i})})}function ao(t,e){let{def:s}=t,r=s.locals.filter((l)=>l.escaped||l.t.k==="arr"||l.t.k==="struct");if(!r.length)return;let n={name:"",asm:e.asmName(`_${t.sym.name}__fp`),kind:"var",t:y,local:!0,scope:[0,1/0]};s.locals.push(n);let i=0,o=[],a=new Map;for(let l of r)a.set(l,i),i+=I(l.t);let c={k:"sym",s:n,off:0,t:y};s.body=Qt(s.body,(l)=>{if(l.k!=="sym"&&l.k!=="addr"||!a.has(l.s))return l;let f=N("+",{...c},T(a.get(l.s)+l.off),l.k==="addr"?l.t:y);return l.k==="addr"?f:{k:"deref",p:f,t:l.t}}),s.body=Qt(s.body,(l)=>{if(l.k!=="lcall"||l.lo.k!=="deref")return Cn(l,(h)=>Ae(t,e,h));let[f,u]=[0,1].map(()=>({k:"sym",s:Ae(t,e,y),off:0,t:y})),p=(h,m)=>({k:"assign",t:h.t,l:h,r:{...m}});return{k:"comma",l:{...l,lo:f,hi:u},r:{k:"comma",l:p(l.lo,f),r:p(l.hi,u),t:l.t},t:l.t}});for(let l of r){if(l.onStack={fp:n,off:a.get(l)},l.narrow=void 0,!l.param)continue;l.escaped=!1,o.push({k:"expr",e:{k:"assign",t:l.t,l:{k:"deref",p:N("+",{...c},T(a.get(l)),y),t:l.t},r:{k:"sym",s:l,off:0,t:l.t}}})}s.locals=s.locals.filter((l)=>!a.has(l)||l.param),s.body={k:"block",list:[...o,s.body]},t.frame={fp:n,size:i}}var co=(t)=>t.a==="m"||t.b==="m";function er(t){let e=!0;while(e){e=!1;let s=new Map;t.forEach((a,c)=>a.op==="label"&&s.set(a.to,c));let r=(a)=>{while(a<t.length&&t[a].op==="label")a++;return a},n=[],i=!1;for(let a=0;a<t.length;a++){let c=t[a];if(c.op==="label")i=!1;else if(i&&c.asm===void 0){e=!0;continue}if(c.asm!==void 0){i=!1,n.push(c);continue}if((c.op==="jmp"||Kt(c))&&s.has(c.to)){let l=r(s.get(c.to)),f=t[l];if(l===r(a+1)||f===c){if(f!==c){e=!0;continue}}else if(f&&f.asm===void 0){if(f.op==="jmp"&&f.to!==c.to)c={...c,to:f.to,uses:f.uses,defs:f.defs},e=!0;else if(f.op==="ret")c=c.op==="jmp"?{...f}:{op:"r"+c.op.slice(1),uses:f.uses},e=!0}let u=t[a+1];if(Kt(c)&&u?.op==="jmp"&&u.asm===void 0&&!u.defs&&s.has(c.to)&&r(a+2)===r(s.get(c.to)))c={...c,op:"j"+qs[c.op.slice(1)],to:u.to},a++,e=!0;else if(Kt(c)&&u?.op==="ret"&&u.asm===void 0&&s.has(c.to)&&r(a+2)===r(s.get(c.to)))c={op:"r"+qs[c.op.slice(1)],uses:u.uses},a++,e=!0}if(n.push(c),Je(c))i=!0}let o=new Set;for(let a of n){if(a.op!=="label"&&a.to)o.add(a.to);a.targets?.forEach((c)=>o.add(c))}t=n.filter((a)=>{if(a.op!=="label"||a.asm!==void 0||o.has(a.to))return!0;return e=!0,!1})}return t}class rs{ctx;after=[];bit=new Map;restores=new Map;labels=new Map;constructor(t,e){this.ctx=e;let s=0;for(let n of e.slots.keys())this.bit.set(n,1n<<BigInt(s++));let r=!0;while(r){r=!1;let n={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i];if(n=this.out(o,n),this.after[i]=n,n=this.before(o,n),o.op==="label"){let a=this.labels.get(o.to);if(!a||a.regs!==n.regs||a.slots!==n.slots)this.labels.set(o.to,n),r=!0}}}}target(t){return t!==void 0&&this.labels.get(t)||{regs:0,slots:0n}}out(t,e){if(t.op==="jmp")return this.target(t.to);if(t.op==="ret"||t.op==="hlt")return{regs:0,slots:0n};if(t.op==="pchl"){let s={regs:0,slots:0n};for(let r of t.targets??[]){let n=this.target(r);s={regs:s.regs|n.regs,slots:s.slots|n.slots}}return s}if(Kt(t)){let s=this.target(t.to);return{regs:e.regs|s.regs,slots:e.slots|s.slots}}return e}listBits(t){let e=0n,s=0;for(let r of t.list)if(r==="bc")s|=Bt;else e|=this.bit.get(r)??0n;return{regs:s,slots:e}}before(t,e){let{regs:s,slots:r}=e;if(t.op==="restore"){this.restores.set(t.id,e);let o=this.listBits(t);return{regs:s&~o.regs&~$t(t).defs|(t.ret??0),slots:r&~o.slots}}if(t.op==="save"){let o=this.listBits(t),a=this.restores.get(t.id)??e;return{regs:s|a.regs&o.regs,slots:r|a.slots&o.slots}}s=Ks(t,s);let n=t.mem,i=n?.sym!==void 0?this.bit.get(n.sym):void 0;if(i!==void 0){if(!(t.op==="sta"||t.op==="shld"||t.a==="m"&&(t.op==="mov"||t.op==="mvi")))r|=i;else if(n.n===0&&n.size>=this.ctx.slots.get(n.sym))r&=~i}for(let o of t.argSlots??[])r|=this.bit.get(o)??0n;if(t.asm!==void 0&&(t.op==="raw"||t.op==="pchl"||t.op==="jmp"&&!this.labels.has(t.to)))s|=oe;return{regs:s,slots:r}}isLiveSlot(t,e){let s=t.sym!==void 0?this.bit.get(t.sym):void 0;return s===void 0||(this.after[e].slots&s)!==0n}}var sr=new Set(["mov","mvi","lxi","lda","lhld","ldax","add","adc","sub","sbb","ana","xra","ora","cmp","adi","aci","sui","sbi","ani","xri","ori","cpi","inr","dcr","inx","dcx","dad","rlc","rrc","ral","rar","cma","stc","cmc","daa","xchg","nop"]);function On(t,e){let s=new rs(t,e),r=[],n={regs:0,slots:0n};for(let i=t.length-1;i>=0;i--){let o=t[i],a=s.out(o,n);if(o.asm===void 0&&!o.vol&&!o.mem?.vol&&o.a!=="sp"){let c=o.a==="m"||o.op==="sta"||o.op==="shld"||o.op==="stax",l=o.mem?.sym!==void 0&&s.bit.has(o.mem.sym)&&(a.slots&s.bit.get(o.mem.sym))===0n,f=$t(o);if(c?l&&(f.defs&a.regs)===0&&o.op!=="call":sr.has(o.op)&&(f.defs&a.regs)===0){n=a;continue}if(o.op==="mov"&&o.a===o.b){n=a;continue}}r.push(o),n=s.before(o,a)}return r.reverse()}var lo=0,ut=()=>"v"+ ++lo,ue=["a","b","c","d","e","h","l"],Rt={b:["b","c"],d:["d","e"],h:["h","l"]},We=()=>({r:Object.fromEntries(ue.map((t)=>[t,ut()])),mem:new Map,stack:[],cy0:!1}),ws=(t)=>({r:{...t.r},mem:new Map(t.mem),stack:t.stack.slice(),z:t.z,cy0:t.cy0});function Es(t,e){let s=new Map,r=(a,c)=>{if(a===c)return a;let l=`${a} ${c}`,f=s.get(l);if(f===void 0)s.set(l,f=ut());return f},n={};for(let a of ue)n[a]=r(t.r[a],e.r[a]);let i=new Map;for(let[a,c]of t.mem){let l=e.mem.get(a);if(l!==void 0)i.set(a,r(c,l))}let o=[];if(t.stack.length===e.stack.length)t.stack.forEach((a,c)=>o.push([r(a[0],e.stack[c][0]),r(a[1],e.stack[c][1])]));return{r:n,mem:i,stack:o,z:t.z!==void 0&&e.z!==void 0?r(t.z,e.z):void 0,cy0:t.cy0&&e.cy0}}var rr=(t)=>t[0]==="#"||t[0]==="<"||t[0]===">";function In(t){let e=new Map,s=(n)=>{if(rr(n))return n;let i=e.get(n);if(i===void 0)e.set(n,i=ut());return i},r={};for(let n of ue)r[n]=s(t.r[n]);return{r,mem:new Map([...t.mem].map(([n,i])=>[n,s(i)])),stack:t.stack.map(([n,i])=>[s(n),s(i)]),z:t.z===void 0?void 0:s(t.z),cy0:t.cy0}}function fo(t){let e=new Map,s=[...Object.values(t.r),...t.mem.values(),...t.stack.flat(),...t.z===void 0?[]:[t.z]];for(let r of s)e.set(r,(e.get(r)??0)+1);for(let[r,n]of t.mem)if(!rr(n)&&e.get(n)===1)t.mem.delete(r)}function uo(t,e){let s=new Map,r=(n,i)=>{if(i===void 0)return!1;if(rr(n))return n===i;let o=s.get(n);if(o===void 0)s.set(n,i);return o===void 0||o===i};return ue.every((n)=>r(t.r[n],e.r[n]))&&[...t.mem].every(([n,i])=>r(i,e.mem.get(n)))&&t.stack.length===e.stack.length&&t.stack.every((n,i)=>r(n[0],e.stack[i][0])&&r(n[1],e.stack[i][1]))&&(t.z===void 0||r(t.z,e.z))&&(!t.cy0||e.cy0)}var ss=(t)=>"#"+(t&255);function zn(t){return t.sym===void 0?[ss(t.n>>8),ss(t.n)]:[`>${t.sym}|${t.n}`,`<${t.sym}|${t.n}`]}function ho(t){if(t.sym===void 0)return ss(t.part==="hi"?t.n>>8:t.n);return`${t.part==="hi"?">":"<"}${t.sym}|${t.n}`}function es(t,e){if(t[0]==="#"&&e[0]==="#")return{n:+t.slice(1)<<8|+e.slice(1)};if(t[0]===">"&&e[0]==="<"&&t.slice(1)===e.slice(1)){let[s,r]=e.slice(1).split("|");return{sym:s,n:+r}}}var Xe=(t,e=0)=>`${t.sym??""}|${t.n+e}`,po=12;function mo(t,e){let s=new rs(t,e),r=new Map;for(let n=0;n<po;n++){let i=Mn(t,e,s,r);if(i)return i}return Mn(t,e,s,void 0)}function Mn(t,e,s,r){let n=!1,i=new Map,o=new Map,a=new Map;t.forEach((b,d)=>b.op==="label"&&a.set(b.to,d));let c=new Set,l=new Set;t.forEach((b,d)=>{if(b.op==="label")return;if(b.to!==void 0&&a.has(b.to)&&a.get(b.to)<=d)c.add(b.to);if(b.asm!==void 0&&b.to!==void 0)l.add(b.to);b.targets?.forEach((_)=>l.add(_))});let f=new Map,u=new Map,p=We(),h=[],m=(b)=>e.slots.has(b.slice(0,b.indexOf("|"))),k=new Map;function w(b,d,_,g,A=!0){let O=[`${b}.${d}`,`${_}.${g}`].sort().join("+"),q=k.get(O);if(!q&&A)k.set(O,q=[ut(),ut()]);return q??[void 0,void 0]}for(let b=0;b<t.length;b++){let d=t[b];if(d.op==="label"){let S=f.get(d.to);if(d.asm!==void 0||l.has(d.to))p=We();else if(S)p=p?Es(p,S):S;if(c.has(d.to)&&!l.has(d.to)){let C=r?.get(d.to);if(!r)p=We();else if(C)p=p?Es(p,C):In(C);if(p)fo(p),o.set(d.to,ws(p))}h.push(d);continue}if(!p)if(d.asm!==void 0)p=We();else{h.push(d);continue}let _=p,g=_.r,A=s.after[b].regs,O=(S)=>(A&S)===0,q=(S,C=!1)=>{_.z=S,_.cy0=C},at=()=>{for(let S of[..._.mem.keys()])if(!m(S))_.mem.delete(S)},j=(S,C)=>{if(!S)return at();if(S.sym===void 0)at();C.forEach((M,U)=>S.vol?_.mem.delete(Xe(S,U)):_.mem.set(Xe(S,U),M))},J=(S,C=0)=>{if(!S||S.vol)return ut();let M=Xe(S,C),U=_.mem.get(M);if(U===void 0)_.mem.set(M,U=ut());return U},rt=()=>d.mem??(()=>{let S=es(g.h,g.l);return S&&S.sym!==void 0?{sym:S.sym,n:S.n,size:1,vol:d.vol}:void 0})(),F=(S,C)=>ue.find((M)=>M!==C&&g[M]===S);if(d.asm!==void 0||d.op==="raw"){let S=$t(d);for(let C of ue)if(S.defs&jt[C])g[C]=ut();if(q(void 0),at(),_.stack=[],d.to!==void 0&&a.has(d.to))f.set(d.to,We());if(h.push(d),Je(d))p=We();continue}switch(d.op){case"mov":{if(d.a==="m"){j(rt(),[g[d.b]]);break}let S=d.b==="m"?J(rt()):g[d.b];if(g[d.a]===S&&!d.vol)continue;if(d.b==="m"&&!d.vol){let C=F(S);if(C){g[d.a]=S,h.push(x(d.a,C));continue}}g[d.a]=S;break}case"mvi":{let S=ho(d.imm);if(d.a==="m"){j(rt(),[S]);let M=F(S);if(M&&!d.vol){h.push({...x("m",M),mem:d.mem});continue}break}if(g[d.a]===S)continue;let C=F(S);if(g[d.a]=S,C){h.push(x(d.a,C));continue}break}case"lxi":{if(d.a==="sp")break;let[S,C]=zn(d.imm),[M,U]=Rt[d.a],gt=es(g[M],g[U]),ct=[g[M],g[U]];if(g[M]=S,g[U]=C,ct[0]===S&&ct[1]===C)continue;if(gt&&gt.sym===d.imm.sym){let G=d.imm.n-gt.n<<16>>16;if(G!==0&&Math.abs(G)<=2){for(let L=0;L<Math.abs(G);L++)h.push(v(G>0?"inx":"dcx",d.a));continue}}if(ct[0]===S||C[0]==="#"&&S[0]==="#"&&ct[1]===C){let[G,L,D]=ct[0]===S?[U,C,"lo"]:[M,S,"hi"];g[G]="";let B=F(L);g[G]=L,h.push(B?x(G,B):d.imm.sym===void 0?st(G,+L.slice(1)):st(G,{...d.imm,part:D}));continue}break}case"lda":{let S=J(d.mem);if(g.a===S)continue;let C=F(S);if(g.a=S,C){h.push(x("a",C));continue}let M=es(g.h,g.l);if(M&&M.sym===d.mem.sym&&M.n===d.mem.n){h.push({...x("a","m"),mem:d.mem,vol:d.mem.vol});continue}break}case"sta":{if(!d.mem.vol&&_.mem.get(Xe(d.mem))===g.a)continue;j(d.mem,[g.a]);break}case"lhld":{let S=J(d.mem),C=J(d.mem,1),M=t[b+1];if(M?.op==="dad"&&(M.a==="b"||M.a==="d")&&M.asm===void 0&&(s.after[b+1].regs&ge)===0){let[gt,ct]=w(C,S,g[Rt[M.a][0]],g[Rt[M.a][1]],!1);if(gt!==void 0){let G=["h","d","b"].find((L)=>g[Rt[L][0]]===gt&&g[Rt[L][1]]===ct);if(G==="h"||G==="d"&&O(et)&&(s.after[b+1].regs&et)===0||G==="b"){if(G==="d")[g.d,g.e]=[g.h,g.l],h.push(v("xchg"));else if(G==="b")h.push(x("h","b"),x("l","c"));g.h=gt,g.l=ct,b++;continue}}}if(g.l===S&&g.h===C)continue;if(g.d===C&&g.e===S){if(O(et)||g.h===g.d&&g.l===g.e)[g.d,g.e,g.h,g.l]=[g.h,g.l,C,S],h.push(v("xchg"));else g.h=C,g.l=S,h.push(x("h","d"),x("l","e"));continue}if(g.b===C&&g.c===S){g.h=C,g.l=S,h.push(x("h","b"),x("l","c"));continue}let U=es(C,S);if(g.h=C,g.l=S,U){h.push(ft("h",U));continue}break}case"shld":{if(!d.mem.vol&&_.mem.get(Xe(d.mem))===g.l&&_.mem.get(Xe(d.mem,1))===g.h)continue;j(d.mem,[g.l,g.h]);break}case"ldax":g.a=ut();break;case"stax":at();break;case"xchg":if([g.d,g.e,g.h,g.l]=[g.h,g.l,g.d,g.e],g.d===g.h&&g.e===g.l)continue;break;case"xra":case"sub":if(d.a==="a"){if(g.a==="#0"&&O(dt))continue;g.a="#0",q("#0",!0)}else{if(d.a==="m")J(rt());g.a=ut(),q(g.a,d.op==="xra")}break;case"ora":case"ana":if(d.a==="a"){if(_.z===g.a&&(O(ge)||_.cy0))continue;q(g.a,!0)}else g.a=ut(),q(g.a,!0);break;case"ani":case"ori":case"xri":g.a=ut(),q(g.a,!0);break;case"add":case"adc":case"sbb":case"adi":case"aci":case"sui":case"sbi":g.a=ut(),q(g.a);break;case"cmp":case"cpi":q(void 0);break;case"inr":case"dcr":{let S=_.cy0,C=ut();if(d.a==="m")j(rt(),[C]);else{let M=d.op==="inr"?1:-1;g[d.a]=g[d.a][0]==="#"?ss(+g[d.a].slice(1)+M):C}q(d.a==="m"?C:g[d.a],S);break}case"inx":case"dcx":{if(d.a==="sp"){_.stack=[];break}let[S,C]=Rt[d.a],M=es(g[S],g[C]);if(M)[g[S],g[C]]=zn({...M,n:M.n+(d.op==="inx"?1:-1)});else g[S]=ut(),g[C]=ut();break}case"dad":{[g.h,g.l]=d.a==="sp"?[ut(),ut()]:w(g.h,g.l,g[Rt[d.a][0]],g[Rt[d.a][1]]),_.cy0=!1;break}case"rlc":case"rrc":case"ral":case"rar":g.a=ut(),_.cy0=!1;break;case"cma":g.a=g.a[0]==="#"?ss(~+g.a.slice(1)):ut();break;case"push":_.stack.push(d.a==="psw"?[g.a,ut()]:[g[Rt[d.a][0]],g[Rt[d.a][1]]]);break;case"pop":{let S=_.stack.pop()??[ut(),ut()];if(d.a==="psw")g.a=S[0],q(void 0);else g[Rt[d.a][0]]=S[0],g[Rt[d.a][1]]=S[1];break}case"save":if(u.set(d.id,ws(_)),d.list.some((S)=>S!=="bc"))g.h=ut(),g.l=ut();break;case"restore":{let S=u.get(d.id),C=$t(d).defs;for(let M of ue)if(C&jt[M])g[M]=ut();for(let M of d.list)if(M==="bc")g.b=S?.r.b??ut(),g.c=S?.r.c??ut();else for(let U of[0,1]){let gt=S?.mem.get(`${M}|${U}`);if(gt)_.mem.set(`${M}|${U}`,gt);else _.mem.delete(`${M}|${U}`)}_.stack=S?.stack.slice()??[];break}case"call":{let S=$t(d).defs;for(let C of ue)if(S&jt[C])g[C]=ut();if(q(void 0),d.stackArgs)_.stack=[];if(!d.pure)at();if(d.reenters)_.mem.clear();break}default:{if(Kt(d)||_s(d))break;let S=$t(d).defs;for(let C of ue)if(S&jt[C])g[C]=ut();if(S&dt)q(void 0);if(d.op==="sphl"||d.op==="xthl")_.stack=[]}}if(h.push(d),d.to!==void 0&&(d.op==="jmp"||Kt(d))&&a.has(d.to)&&!l.has(d.to)){if(a.get(d.to)>b){let S=f.get(d.to);f.set(d.to,S?Es(S,_):ws(_))}else if(r){let S=o.get(d.to);if(!S||!uo(S,_)){let C=i.get(d.to)??S;i.set(d.to,C?Es(C,_):ws(_)),n=!0}}}if(Je(d))p=null}if(!n)return h;for(let[b,d]of i)r.set(b,In(d))}var Ss=["b","c","d","e","h","l"],go=new Set(["add","adc","sub","sbb","ana","xra","ora","cmp"]),ko={b:"bc",d:"de",h:"hl"},bo=new Set(["sta","shld","stax"]);function _o(t,e,s,r){let n=new Set(Object.keys(r)),i=[],o=(c)=>[...c].reduce((l,f)=>l|jt[f],0),a=()=>[...n].reduce((c,l)=>c|jt[r[l]],0);for(let c=s;c<t.length&&c<s+12;c++){let l=t[c];if(l.asm!==void 0||!(sr.has(l.op)||bo.has(l.op))||l.op==="nop")return;let f=$t(l),u=l;if(f.uses&o(n)){if(go.has(l.op)&&l.a&&n.has(l.a))u={...l,a:r[l.a]};else if(l.op==="mov"&&l.b&&n.has(l.b)&&!n.has(l.a))u={...l,b:r[l.b]};else if((l.op==="dad"||l.op==="ldax"||l.op==="stax")&&l.a&&ko[l.a]){let[p,h]=Rt[l.a],m=n.has(p)&&n.has(h)?Object.entries(Rt).find(([,k])=>k[0]===r[p]&&k[1]===r[h]):void 0;if(!m||l.op!=="dad"&&m[0]==="h"||l.op==="dad"&&l.a==="h")return;u={...l,a:m[0]}}else return;if($t(u).uses&o(n))return}if(f.defs&a())return;i.push(u);for(let p of[...n])if(f.defs&jt[p]||(e.after[c].regs&jt[p])===0)n.delete(p);if(!n.size)return{code:i,end:c}}return}function xo(t,e){let s=new rs(t,e),r=[],n=(i)=>!!i&&i.asm===void 0&&i.op!=="label";for(let i=0;i<t.length;i++){let o=t[i];if(!n(o)){r.push(o);continue}let a=t[i+1],c=t[i+2],l=(u,p)=>(s.after[i+u].regs&p)===0;if(n(a)){if(o.op==="xchg"&&a.op==="xchg"){i++;continue}if(o.op==="xchg"&&a.op==="dad"&&a.a==="d"&&l(1,et))continue;if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.b==="m"&&a.a==="a"&&l(1,Y)){r.push({op:"lda",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="lxi"&&o.a==="h"&&a.op==="mov"&&a.a==="m"&&a.b==="a"&&l(1,Y)){r.push({op:"sta",mem:a.mem??{...o.imm,size:1,vol:a.vol}}),i++;continue}if(o.op==="mvi"&&a.op==="mvi"&&o.a!=="m"&&a.a!=="m"&&!o.imm.sym&&!a.imm.sym){let u=Object.entries(Rt).find(([,p])=>p[0]===o.a&&p[1]===a.a||p[1]===o.a&&p[0]===a.a);if(u){let[p,h]=u[1][0]===o.a?[o,a]:[a,o];r.push(ft(u[0],(p.imm.n&255)<<8|h.imm.n&255)),i++;continue}}if(o.op==="mov"&&o.a==="a"&&o.b!=="m"&&(a.op==="inr"||a.op==="dcr")&&a.a==="a"&&n(c)&&c.op==="mov"&&c.a===o.b&&c.b==="a"){if(r.push(v(a.op,o.b)),!l(2,V))r.push(x("a",o.b));i+=2;continue}if(o.op==="mov"&&a.op==="mov"&&n(c)&&c.op==="mov"&&c.a==="a"&&c.b==="m"&&o.a==="h"&&a.a==="l"&&l(2,Y)){let u=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(u){r.push({op:"ldax",a:u,vol:c.vol}),i+=2;continue}}if(o.op==="mov"&&a.op==="mov"&&n(c)&&c.op==="mov"&&c.a==="m"&&c.b==="a"&&o.a==="h"&&a.a==="l"&&l(2,Y)){let u=o.b==="b"&&a.b==="c"?"b":o.b==="d"&&a.b==="e"?"d":"";if(u){r.push({op:"stax",a:u,vol:c.vol}),i+=2;continue}}if(o.op==="xchg"&&a.op==="mov"&&co(a)&&(a.a==="a"||a.b==="a")&&!a.mem){if(n(c)&&c.op==="xchg"){r.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i+=2;continue}if(l(1,et|Y)){r.push({op:a.a==="a"?"ldax":"stax",a:"d",vol:a.vol}),i++;continue}}if(o.op==="mov"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&a.a!=="m"&&l(1,V)&&!o.mem?.vol){r.push({...o,a:a.a}),i++;continue}if(o.op==="mvi"&&o.a==="a"&&a.op==="mov"&&a.b==="a"&&l(1,V)){r.push({...o,a:a.a,mem:a.mem,vol:a.vol}),i++;continue}if(o.op==="mov"&&o.a!=="a"&&o.a!=="m"&&a.a===o.a&&["add","adc","sub","sbb","ana","xra","ora","cmp"].includes(a.op)&&l(1,jt[o.a])){r.push({...a,a:o.b,mem:o.mem,vol:o.vol}),i++;continue}if(o.op==="mov"&&Ss.includes(o.a)&&Ss.includes(o.b)&&o.a!==o.b){let u=a.op==="mov"&&Ss.includes(a.a)&&Ss.includes(a.b)&&a.a!==a.b&&a.a!==o.b&&a.b!==o.a,p=u?{[o.a]:o.b,[a.a]:a.b}:{[o.a]:o.b},h=u?i+2:i+1,m=_o(t,s,h,p);if(m){r.push(...m.code),i=m.end;continue}}if(o.op==="push"&&a.op==="pop"&&o.a!=="psw"&&a.a!=="psw"){if(o.a!==a.a){let[u,p]=Rt[o.a],[h,m]=Rt[a.a];r.push(x(h,u),x(m,p))}i++;continue}if(o.op==="push"&&a.op==="pop"&&o.a==="psw"&&a.a==="psw"){i++;continue}}if(o.op==="push"&&o.a!=="psw"){let u=i+1,p=0,h=0;while(u<t.length&&n(t[u])&&t[u].op!=="push"&&t[u].op!=="pop"&&sr.has(t[u].op)&&u-i<12)p|=$t(t[u]).defs,h|=$t(t[u]).uses,u++;let m=t[u];if(n(m)&&m.op==="pop"&&m.a!=="psw"){let k=re[m.a];if(m.a===o.a&&(p&k)===0){t[u]=v("nop");continue}if(m.a!==o.a&&((p|h)&k)===0){let[w,b]=Rt[o.a],[d,_]=Rt[m.a];if((o.a==="h"&&m.a==="d"||o.a==="d"&&m.a==="h")&&(s.after[i].regs&re[o.a])===0)r.push(v("xchg"));else r.push(x(d,w),x(_,b));t[u]=v("nop");continue}}}if(o.op==="nop")continue;let f=o.imm?.sym===void 0?o.imm?.n:void 0;if(o.op==="cpi"&&f===0){r.push(v("ora","a"));continue}if(o.op==="mvi"&&o.a==="a"&&f===0&&l(0,dt)){r.push(v("xra","a"));continue}if((o.op==="adi"||o.op==="sui")&&f===1){if(l(0,ge)){r.push(v(o.op==="adi"?"inr":"dcr","a"));continue}}if((o.op==="adi"||o.op==="sui")&&f===255){if(l(0,ge)){r.push(v(o.op==="adi"?"dcr":"inr","a"));continue}}if((o.op==="ani"&&f===255||(o.op==="ori"||o.op==="xri")&&f===0)&&l(0,dt))continue;r.push(o)}return r}var vo=(t)=>t.reduce((e,s)=>e+De(s),0),yo=(t)=>t.length*1e5+vo(t);function nr(t,e){t=t.map((r)=>({...r}));let s=-1;for(let r=0;r<12;r++){t=er(t),t=mo(t,e),t=On(t,e),t=xo(t,e);let n=yo(t);if(n===s)break;s=n}return er(On(t,e))}function ir(t,e,s){let r=new rs(t,e),n=new Map;for(let o of t){if(o.op!=="restore")continue;let a=r.restores.get(o.id);n.set(o.id,o.list.filter((c)=>c==="bc"?(a.regs&Bt)!==0:(a.slots&(r.bit.get(c)??0n))!==0n))}let i=[];for(let o of t)if(o.op==="save")for(let a of n.get(o.id)??[])if(a==="bc")i.push(v("push","b"));else i.push({op:"lhld",mem:{sym:a,n:0,size:2}},v("push","h"));else if(o.op==="restore"){let a=[...n.get(o.id)].reverse(),l=a.some((p)=>p!=="bc")&&((o.ret??0)&Y)!==0,f=l&&((o.ret??0)&et)!==0,u=(p,h)=>({op:p,mem:{sym:"__lret",n:h,size:2}});if(f)i.push(u("shld",0),v("xchg"),u("shld",2));else if(l)i.push(v("xchg"));for(let p of a)if(p==="bc")i.push(v("pop","b"));else i.push(v("pop","h"),{op:"shld",mem:{sym:p,n:0,size:2}});if(f)i.push(u("lhld",2),v("xchg"),u("lhld",0));else if(l)i.push(v("xchg"))}else i.push(o);if(s)for(let o=0;o+1<i.length;o++){if(i[o].op!=="call"||i[o].asm!==void 0)continue;if(i[o+1].op!=="ret"||i[o+1].asm!==void 0)continue;i[o]={...i[o],op:"jmp"},i.splice(o+1,1)}return er(i)}var Rn=new Set(["void","char","short","int","long","signed","unsigned","float","double","_Bool","struct","union","enum"]),or=new Set(["const","volatile","restrict","register","auto","inline","__inline","_Noreturn"]),wo=new Set(["typedef","static","extern"]),Fn=new Set(["__at","__align","__reg","__clobbers","__returns","__naked","__printf","__format"]),Eo={A:nt,B:nt,C:nt,D:nt,E:nt,H:nt,L:nt,BC:y,DE:y,HL:y,SP:y,CY:gs,ZF:gs},So={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},To=new Set(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="]);class ar{toks;expandMacros;p=0;scopes=[{names:new Map,tags:new Map,enums:new Map,syms:[]}];globals=[];strings=new Map;labels=new Set;fn;switches=[];loops=0;unique=0;clock=0;gotos=[];userLabels=new Set;literals=new Set;warnings=[];longFormat={s:{name:"__long_format",asm:"__long_format",kind:"var",t:nt},used:!1};constructor(t,e){this.toks=t;this.expandMacros=e;let s=t.at(-1);this.toks=[...t,{k:"eof",s:"end of file",file:s?.file??"",line:s?.line??1}]}parse(){while(this.tok.k!=="eof")this.external();return{globals:this.globals,names:this.scopes[0].names,asmName:(t)=>this.asmName(t),warnings:this.warnings,longFormat:this.longFormat}}get tok(){return this.toks[this.p]}fail(t,e=this.tok){throw new Ft(t,e.file,e.line)}warn(t,e=this.tok){this.warnings.push(`${e.file}:${e.line}: warning: ${t}`)}is(t,e=0){let s=this.toks[this.p+e];return!!s&&(s.k==="op"||s.k==="id")&&s.s===t}accept(t){if(!this.is(t))return!1;return this.p++,!0}expect(t){if(!this.accept(t))this.fail(`expected "${t}" before "${this.tok.s}"`)}ident(){if(this.tok.k!=="id")this.fail(`expected a name before "${this.tok.s}"`);return this.toks[this.p++].s}find(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].names.get(t);if(s)return s}}findTag(t){for(let e=this.scopes.length-1;e>=0;e--){let s=this.scopes[e].tags.get(t);if(s)return s}}asmName(t){let e=t;for(let s=2;this.labels.has(e.toLowerCase());s++)e=`${t}__${s}`;return this.labels.add(e.toLowerCase()),e}push(){this.scopes.push({names:new Map,tags:new Map,enums:new Map,syms:[]})}pop(){let t=++this.clock;for(let e of this.scopes.pop().syms)if(e.scope&&!e.param)e.scope[1]=t}isStaticAssert(){return this.is("_Static_assert")||this.is("static_assert")}staticAssert(){let t=this.tok;this.p++,this.expect("(");let e=this.constant(),s="";if(this.accept(",")){if(this.tok.k!=="str")this.fail("expected a string");s=String.fromCharCode(...this.stringBytes())}if(this.expect(")"),this.expect(";"),!e)this.fail(s?`static assertion failed: ${s}`:"static assertion failed",t)}startsType(t=0){let e=this.toks[this.p+t];if(e.k!=="id")return!1;return Rn.has(e.s)||or.has(e.s)||wo.has(e.s)||this.find(e.s)?.kind==="typedef"}specifiers(t=!1){let e={t:X},s=[],r,n=!1,i=!1,o=this.tok;for(;;){let a=this.tok;if(a.k!=="id")break;if(a.s==="typedef"||a.s==="static"||a.s==="extern")e[a.s]=!0;else if(a.s==="volatile")n=!0;else if(a.s==="const")i=!0;else if(or.has(a.s));else if(a.s==="struct"||a.s==="union"){this.p++,r=this.structType(a.s==="union");continue}else if(a.s==="enum"){this.p++,r=this.enumType();continue}else if(Rn.has(a.s))s.push(a.s);else{let c=this.find(a.s);if(c?.kind!=="typedef"||r||s.length)break;r=c.t}this.p++}if(s.length){if(r)this.fail("conflicting types",o);let a=(c)=>s.includes(c);if(a("float")||a("double"))this.fail("floating point is not supported",o);if(s.filter((c)=>c==="long").length>1)this.fail("long long is not supported",o);if(a("void"))r=At;else if(a("_Bool"))r=gs;else if(a("char"))r=a("signed")?Ve:nt;else if(a("long"))r=a("unsigned")?le:me;else r=a("unsigned")?y:X}if(!r){if(!t&&!e.static&&!e.extern&&!e.typedef&&!n&&!i&&o===this.tok)this.fail(`expected a type before "${this.tok.s}"`);r=X}return e.t=n||i?{...r,vol:n||r.vol,konst:i||r.konst}:r,e}structType(t){let e=this.tok.k==="id"?this.ident():"",s=this.scopes.at(-1),r=e?this.is("{")?s.tags.get(e):this.findTag(e):void 0;if(!r){if(r={name:e||"(unnamed)",size:0,union:t},e)s.tags.set(e,r)}if(this.is("{")){if(r.fields)this.fail(`${e} is already defined`);this.p++;let n=[],i=[],o=0,a=0;while(!this.accept("}")){if(this.isStaticAssert()){this.staticAssert();continue}let c=this.specifiers();do{let l=(f,u)=>{let p=u.k==="arr"&&u.n<0&&!t&&n.length>0&&this.is(";")&&this.toks[this.p+1].s==="}";if(u.k==="func"||u.k==="void"||u.k==="arr"&&u.n<0&&!p||u.k==="struct"&&!u.tag.fields)this.fail(`field ${f} has an incomplete type`);if(n.some((h)=>h.name===f))this.fail(`duplicate field ${f}`);n.push({name:f,t:u,off:t?0:o}),i.push(n.at(-1)),o+=I(u),a=t?Math.max(a,I(u)):o};if(this.is(";")&&c.t.k==="struct"&&c.t.tag.fields){let f=t?0:o;for(let u of c.t.tag.fields)n.push({...u,off:f+u.off});i.push({name:"",t:c.t,off:f}),o+=I(c.t),a=t?Math.max(a,I(c.t)):o}else{let f=this.declarator(c.t);if(this.is(":"))this.fail("bit-fields are not supported");l(f.name,f.t)}}while(this.accept(","));this.expect(";")}r.fields=n,r.members=i,r.size=a}return{k:"struct",tag:r}}enumType(){let t=this.tok.k==="id"?this.ident():"";if(!this.is("{"))return this.scopes.findLast((i)=>i.enums.has(t))?.enums.get(t)??X;let e=0,s=0;this.p++;let r=0;while(!this.accept("}")){let i=this.tok,o=this.ident();if(this.accept("="))r=this.constant();if(this.declare({name:o,asm:"",kind:"enum",t:X,v:Ne(r,X)},i),e=Math.min(e,Ne(r,X)),s=Math.max(s,Ne(r,X)),r++,!this.is("}"))this.expect(",")}let n=e>=0&&s<=255?nt:e>=-128&&s<=127?Ve:X;if(t)this.scopes.at(-1).enums.set(t,n);return n}declare(t,e){let s=this.scopes.at(-1);if(s.names.has(t.name))this.fail(`${t.name} is already declared`,e);return s.names.set(t.name,t),s.syms.push(t),t}attributes(t={}){let e=()=>{let s=this.ident().toLowerCase();if(!(s in bt))this.fail(`${s} is not a register`);return s};while(this.tok.k==="id"&&Fn.has(this.tok.s)){let s=this.ident();if(s==="__naked")t.naked=!0;else if(s==="__printf")t.printf=!0;else if(s==="__format")t.format=!0;else{if(this.expect("("),s==="__at")t.at=this.constant()&65535;else if(s==="__align")t.align=this.constant();else if(s==="__reg")t.reg=e();else if(s==="__returns")t.returns=e();else{t.clobbers=bt.psw&-2;while(!this.is(")"))if(t.clobbers|=bt[e()],!this.is(")"))this.expect(",")}this.expect(")")}}return t}declarator(t,e=!1){let s=this.tok,r="",n=()=>{if(this.accept("*")){let f=!1;while(this.is("const")||this.is("volatile")||this.is("restrict"))f=this.toks[this.p++].s==="volatile"||f;let u=n();return(p)=>u(f?{k:"ptr",to:p,vol:f}:Dt(p))}let a=(f)=>f;if(this.is("(")&&!(e&&(this.is(")",1)||this.startsType(1))))this.p++,a=n(),this.expect(")");else if(this.tok.k==="id"&&!Fn.has(this.tok.s))r=this.ident();else if(!e)this.fail(`expected a name before "${this.tok.s}"`);let c=()=>{if(this.accept("[")){while(this.is("static")||this.tok.k==="id"&&or.has(this.tok.s))this.p++;let f=this.is("]")?-1:this.constant();if(f===0)this.fail("an array cannot be empty");this.expect("]");let u=c();return(p)=>{let h=u(p);if(h.k==="func"||h.k==="void")this.fail(`array of ${tt(h)}`,s);return{k:"arr",of:h,n:f,vol:h.vol,konst:h.konst}}}if(this.accept("(")){let f=this.params(),u=c();return(p)=>{let h=u(p);if(h.k==="arr"||h.k==="func")this.fail(`a function cannot return ${tt(h)}`,s);return{k:"func",ret:h,...f}}}return(f)=>f},l=c();return(f)=>a(l(f))},i=n()(t),o=this.attributes();if(i.k==="func"&&K(i.ret)&&o.returns)this.fail("a long is always returned in DE:HL");if(i.k==="func"&&(o.at!==void 0||o.clobbers!==void 0||o.returns))i={...i,at:o.at,clobbers:o.clobbers,returns:o.returns};return{name:r,t:i,at:s,attrs:o}}params(){let t=[];if(this.accept(")"))return{params:t,old:!0};if(this.is("void")&&this.is(")",1))return this.p+=2,{params:t};if(this.tok.k==="id"&&!this.startsType()){do t.push({name:this.ident(),t:X});while(this.accept(","));this.expect(")");while(this.startsType()){let s=this.specifiers();do{let r=this.declarator(s.t),n=t.find((i)=>i.name===r.name)??this.fail(`${r.name} is not a parameter`,r.at);n.t=this.decay(r.t)}while(this.accept(","));this.expect(";")}return{params:t}}let e=!1;do{if(this.accept("...")){e=!0;break}let s=this.specifiers(),r=this.declarator(s.t,!0),n=this.decay(r.t);if(n.k==="struct"&&r.attrs.reg)this.fail("a struct does not fit in a register: it is passed by address",r.at);if(n.k==="void")this.fail("a parameter cannot be void",r.at);if(K(n)&&r.attrs.reg)this.fail("a long does not fit in one register pair",r.at);t.push({name:r.name||void 0,t:n,reg:r.attrs.reg})}while(this.accept(","));return this.expect(")"),{params:t,variadic:e}}decay(t){if(t.k==="arr")return Dt(t.of);if(t.k==="func")return Dt(t);return t}typeNameHere(){let t=this.specifiers();return this.declarator(t.t,!0).t}external(){if(this.accept(";"))return;if(this.tok.k==="asm")this.fail("asm outside a function: put it in a __naked function");if(this.isStaticAssert())return this.staticAssert();let t=this.tok.k==="id"&&!this.startsType(),e=this.specifiers(t);if(this.accept(";"))return;for(;;){let s=this.declarator(e.t);if(s.t.k==="func"&&!e.typedef){let r=this.declareFunction(s);if(this.is("{"))return this.functionBody(r,s)}else if(t)this.fail(`expected a type before "${s.name}"`,s.at);else if(e.typedef)this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);else this.globalVar(e,s);if(this.accept(";"))return;this.expect(",")}}declareFunction(t){let e=t.t,s=this.scopes[0],r=s.names.get(t.name);if(r){if(r.kind!=="func")this.fail(`${t.name} is already declared`,t.at);let i=r.t;if(!i.old&&!e.old&&(i.params.length!==e.params.length||i.params.some((o,a)=>I(o.t)!==I(e.params[a].t))))this.fail(`${t.name} was declared with other parameters`,t.at);return r.t={...e,at:e.at??i.at,clobbers:e.clobbers??i.clobbers,returns:e.returns??i.returns,params:e.params.map((o,a)=>({...o,reg:o.reg??i.params[a]?.reg}))},r.naked||=t.attrs.naked,r.format||=t.attrs.format,r.at=r.t.at,r}let n={name:t.name,asm:this.asmName("_"+t.name),kind:"func",t:e,at:e.at,naked:t.attrs.naked,printf:t.attrs.printf,format:t.attrs.format};return s.names.set(t.name,n),this.globals.push(n),n}functionBody(t,e){if(t.def)this.fail(`${t.name} is already defined`,e.at);if(t.at!==void 0)this.fail(`${t.name} has a fixed address and cannot have a body`,e.at);let s=t.t;if(s.old)s.old=!1;this.push();let r={sym:t,params:[],locals:[],body:{k:"block",list:[]},file:e.at.file,line:e.at.line};t.def=r,t.defined=!0,this.fn=r,this.gotos=[],this.userLabels=new Set;for(let i of s.params){if(!i.name)this.fail("a parameter needs a name",e.at);let o=this.local(i.name,i.t,e.at);o.param=!0,r.params.push(o)}this.expect("{"),r.body=this.block();for(let i of this.gotos)if(!this.userLabels.has(i.name))this.fail(`label ${i.name} is not defined`,i.at);this.pop();let n=++this.clock;for(let i of r.params)i.scope=[0,n];this.fn=void 0}local(t,e,s){let r={name:t,asm:this.asmName(`_${this.fn.sym.name}__${t}`),kind:"var",t:e,local:!0,scope:[++this.clock,1/0]};return this.fn.locals.push(r),this.declare(r,s)}globalVar(t,e,s=!1){let r=this.scopes.at(-1),n=r.names.get(e.name);if(n){if(n.kind!=="var"||s)this.fail(`${e.name} is already declared`,e.at);if(I(n.t)!==I(e.t)&&n.t.k==="arr"&&n.t.n<0)n.t=e.t}else{let i=s?`_${this.fn.sym.name}__${e.name}`:"_"+e.name;n={name:e.name,asm:this.asmName(i),kind:"var",t:e.t,at:e.attrs.at,align:e.attrs.align},r.names.set(e.name,n),this.globals.push(n)}if(e.t.k==="void"||e.t.k==="struct"&&!e.t.tag.fields)this.fail(`${e.name} has an incomplete type`,e.at);if(n.align&&(n.align&n.align-1)!==0)this.fail("__align takes a power of two",e.at);if(this.accept("=")){if(n.at!==void 0)this.fail(`${e.name} has a fixed address and cannot be initialized`,e.at);if(n.init)this.fail(`${e.name} is already initialized`,e.at);let{n:i,items:o}=this.initializer(n.t),a=o.flatMap((c)=>this.dataItem(c.off,c.t,c.e,c.at));if(n.t.k==="arr"&&n.t.n<0)n.t={...n.t,n:i};n.init=a,n.defined=!0}else if(!t.extern)n.defined=!0;if(n.defined&&n.t.k==="arr"&&n.t.n<0)this.fail(`the size of ${e.name} is not known`,e.at);return n}dataItem(t,e,s,r){let n=z(s,e),i=I(e);if(n.k==="num"&&K(e))return[{off:t,size:2,n:n.v&65535},{off:t+2,size:2,n:n.v>>>16&65535}];if(n.k==="num")return[{off:t,size:i,n:n.v}];let o=n;while(o.k==="cast")o=o.e;if(o.k==="addr"&&i===2){if(o.s.local)this.fail("the address of a local variable is not a constant",r);if(o.s.kind==="func")o.s.addressTaken=!0;return[o.s.at!==void 0?{off:t,size:i,n:o.s.at+o.off}:{off:t,size:i,n:o.off,sym:o.s}]}return this.fail("the initializer is not a constant",r)}initializer(t){let e=[],s=(p,h,m,k)=>e.push({off:p,t:h,e:m,at:k}),r=!1,n=(p,h)=>{if(r)e=e.filter((m)=>m.off+I(m.t)<=p||m.off>=p+h)},i=new Map,o,a=(p,h)=>{let m=o?.at??this.tok;if(p.k==="struct"&&this.depthOfInit>0&&!this.is("{")&&this.tok.k!=="str"){o??={e:this.assignment(),at:m};let b=o.e;if(b.t.k==="struct"&&b.t.tag===p.tag)return o=void 0,n(h,I(p)),s(h,p,b,m),1}if(p.k==="arr"&&!o){let b=this.is("{")&&this.toks[this.p+1].k==="str"&&p.of.k==="int"&&p.of.size===1;if(b)this.p++;if(this.tok.k==="str"&&p.of.k==="int"&&p.of.size===1){let d=this.stringBytes();if(b)this.accept(","),this.expect("}");let _=p.n<0?d.length+1:p.n;if(d.length>_)this.fail("the string is longer than the array",m);n(h,_);for(let g=0;g<Math.min(_,d.length+1);g++)s(h+g,p.of,T(d[g]??0,nt),m);return _}}if(p.k==="arr"||p.k==="struct"){let b=!o&&this.accept("{");if(!b&&h===0&&this.depthOfInit===0)this.fail("expected { in the initializer");if(b&&!(p.k==="arr"&&p.n<0))n(h,I(p));this.depthOfInit++;let d=c(p,h,b);return this.depthOfInit--,d}let k=!o&&this.accept("{"),w=this.value(o?.e??this.assignment());if(o=void 0,k)this.accept(","),this.expect("}");return this.checkAssign(p,w,m),n(h,I(p)),s(h,p,w,m),1},c=(p,h,m,k=!1)=>{let w=p.k==="struct"?p.tag.members:void 0,b=p.k==="struct"&&p.tag.union,d=w?b?1:w.length:p.n,_=0,g=0;while(o||!this.is("}")){let A=!1;if(o);else if((m||k)&&this.is("[")&&!w){if(this.p++,_=this.constant(),_<0||d>=0&&_>=d)this.fail(`the array has no element ${_}`);this.expect("]"),A=l()}else if((m||k)&&this.is(".")&&w){let at=this.toks[this.p+1].s;if(_=w.findIndex((j)=>j.name===at||!j.name&&j.t.k==="struct"&&j.t.tag.fields.some((J)=>J.name===at)),_<0)this.fail(`no field ${at}`);if(r=!0,w[_].name)this.p+=2,A=l();else A=!0}else if(d>=0&&_>=d){if(!m)return g;this.fail("too many initializers")}k=!1;let O=w?w[_].t:p.of,q=h+(w?w[_].off:_*I(O));if(w&&O.k==="arr"&&O.n<0)this.fail(`${w[_].name} has no size of its own and cannot be initialized`);if(b){let at=`${h} ${this.depthOfInit}`;if((i.get(at)??_)!==_)n(h,I(p));i.set(at,_)}if(A){if(O.k!=="arr"&&O.k!=="struct")this.fail(`${tt(O)} has no members`);this.depthOfInit++,c(O,q,!1,!0),this.depthOfInit--}else a(O,q);if(_++,g=Math.max(g,_),!m&&d>=0&&_>=d)return g;if(!m&&!o&&this.is(",")&&(this.is(".",1)||this.is("[",1)))return g;if(!o&&!this.is("}"))this.expect(",")}if(m)this.expect("}");return g},l=()=>{if(r=!0,this.is(".")||this.is("["))return!0;return this.expect("="),!1},f=this.depthOfInit;this.depthOfInit=0;let u=a(t,0);return this.depthOfInit=f,{n:u,items:e}}depthOfInit=0;stringBytes(){let t=[];while(this.tok.k==="str")t.push(...this.toks[this.p++].data);return t}stringSym(t){let e=t.join(),s=this.strings.get(e);if(!s)s={name:"",asm:this.asmName(`str_${this.strings.size+1}`),kind:"var",t:{k:"arr",of:nt,n:t.length+1},defined:!0,init:[...t,0].map((r,n)=>({off:n,size:1,n:r}))},this.strings.set(e,s),this.globals.push(s);return s}localDecl(t){let e=this.specifiers();if(this.accept(";"))return;do{let s=this.declarator(e.t);if(e.typedef){this.declare({name:s.name,asm:"",kind:"typedef",t:s.t},s.at);continue}if(s.t.k==="func"){this.scopes.at(-1).names.set(s.name,this.declareFunction(s));continue}if(e.static||e.extern||s.attrs.at!==void 0){if(e.extern&&this.scopes[0].names.has(s.name))this.scopes.at(-1).names.set(s.name,this.scopes[0].names.get(s.name));else this.globalVar(e,s,!0);continue}if(s.t.k==="void"||s.t.k==="struct"&&!s.t.tag.fields)this.fail(`${s.name} has an incomplete type`,s.at);let r=this.local(s.name,s.t,s.at);if(!this.accept("=")){if(r.t.k==="arr"&&r.t.n<0)this.fail(`the size of ${s.name} is not known`,s.at);continue}t.push(...this.initialize(r).map((n)=>({k:"expr",e:n})))}while(this.accept(","));this.expect(";")}initialize(t){if(kt(t.t)){let c=this.accept("{"),l=this.tok,f=this.value(this.assignment());if(c)this.accept(","),this.expect("}");return this.checkAssign(t.t,f,l),[{k:"assign",t:t.t,l:this.lvalueOf(t),r:z(f,t.t)}]}if(t.t.k==="struct"&&!this.is("{")){let c=this.tok;return[this.assignTo(this.lvalueOf(t),this.assignment(),c)]}let e=[],s=[],r=[],n=new Set,{n:i,items:o}=this.initializer(t.t);for(let{off:c,t:l,e:f,at:u}of o){if(l.k==="struct"){r.push(this.assignTo({k:"sym",s:t,off:c,t:l},f,u));for(let h=0;h<I(l);h++)n.add(c+h);continue}let p=z(f,l);if(p.k==="num"||p.k==="addr"&&!p.s.local)s.push(...this.dataItem(c,l,p,u));else{r.push({k:"assign",t:l,l:{k:"sym",s:t,off:c,t:l},r:p});for(let h=0;h<I(l);h++)n.add(c+h)}}if(t.t.k==="arr"&&t.t.n<0)t.t={...t.t,n:i};let a=I(t.t);if(s.length===0&&n.size>=a);else if(a<=2)for(let c=0;c<a;c++){let l=s.find((f)=>f.off===c&&f.size===1);if(l)e.push({k:"assign",t:nt,l:{k:"sym",s:t,off:c,t:nt},r:T(l.n,nt)});else if(!s.some((f)=>f.off===c)&&!n.has(c)&&!s.some((f)=>f.off===c-1&&f.size===2))e.push({k:"assign",t:nt,l:{k:"sym",s:t,off:c,t:nt},r:T(0,nt)});else s.filter((f)=>f.off===c).forEach((f)=>e.push({k:"assign",t:y,l:{k:"sym",s:t,off:c,t:y},r:f.sym?{k:"addr",s:f.sym,off:f.n,t:y}:T(f.n,y)}))}else{let c={name:"",asm:this.asmName(t.asm+"_init"),kind:"var",t:t.t,defined:!0,init:s};this.globals.push(c),e.push({k:"copy",t:At,l:{k:"addr",s:t,off:0,t:y},r:{k:"addr",s:c,off:0,t:y},n:a})}return[...e,...r]}block(){let t=[];this.push();while(!this.accept("}")){if(this.tok.k==="eof")this.fail("missing }");this.item(t)}return this.pop(),{k:"block",list:t}}item(t){if(this.isStaticAssert())this.staticAssert();else if(this.startsType()&&!this.is(":",1))this.localDecl(t);else t.push(this.statement())}newLabel(){return"case_"+ ++this.unique}loopBody(){this.loops++;let t=this.statement();return this.loops--,t}statement(){let t=this.tok;if(t.k==="asm")return this.p++,this.asmStatement(t.s,t);if(this.accept("{"))return this.block();if(this.accept(";"))return{k:"block",list:[]};if(t.k==="id"){if(this.is(":",1)&&t.s!=="default"&&t.s!=="case"){if(this.p+=2,this.userLabels.has(t.s))this.fail(`label ${t.s} is already defined`,t);this.userLabels.add(t.s);let s=[{k:"label",name:"u_"+t.s}];if(!this.is("}"))this.item(s);return{k:"block",list:s}}switch(t.s){case"if":{this.p++;let s=this.condition(),r=this.statement(),n=this.accept("else")?this.statement():void 0;return{k:"if",c:s,a:r,b:n}}case"while":return this.p++,{k:"while",c:this.condition(),body:this.loopBody()};case"do":{this.p++;let s=this.loopBody();this.expect("while");let r=this.condition();return this.expect(";"),{k:"do",c:r,body:s}}case"for":{this.p++,this.expect("("),this.push();let s=++this.clock,r;if(this.startsType()){let a=[];this.localDecl(a),r={k:"block",list:a}}else if(!this.accept(";"))r={k:"expr",e:this.expression()},this.expect(";");let n=this.is(";")?void 0:this.truth(this.expression());this.expect(";");let i=this.is(")")?void 0:this.expression();this.expect(")");let o=this.loopBody();return this.pop(),{k:"for",init:r,c:n,step:i,body:o,scope:[s,this.clock]}}case"switch":{this.p++,this.expect("(");let s=this.promote(this.expression());this.expect(")");let r={k:"switch",e:s,body:{k:"block",list:[]},cases:[]};return this.switches.push(r),r.body=this.statement(),this.switches.pop(),r}case"case":case"default":{let s=this.switches.at(-1)??this.fail(`${t.s} outside switch`);this.p++;let r=[],n=this.newLabel();if(t.s==="case"){let i=Ne(this.constant(),s.e.t);if(s.cases.some((o)=>o.v===i))this.fail(`case ${i} is repeated`,t);s.cases.push({v:i,label:n})}else{if(s.def)this.fail("default is repeated",t);s.def=n}if(this.expect(":"),r.push({k:"case",label:n}),!this.is("}"))this.item(r);return{k:"block",list:r}}case"break":case"continue":if(this.p++,this.expect(";"),!this.loops&&!(t.s==="break"&&this.switches.length))this.fail(`${t.s} outside a loop`,t);return{k:t.s};case"goto":{this.p++,this.gotos.push({name:this.tok.s,at:this.tok});let s=this.ident();return this.expect(";"),{k:"goto",name:"u_"+s}}case"return":{if(this.p++,this.accept(";"))return{k:"return"};let s=this.value(this.expression());this.expect(";");let r=this.fn.sym.t.ret;if(r.k==="void"){if(s.t.k==="void")return{k:"block",list:[{k:"expr",e:s},{k:"return"}]};this.fail(`${this.fn.sym.name} returns no value`,t)}return this.checkAssign(r,s,t),{k:"return",e:this.convert(s,r)}}case"asm":case"__asm":{this.p++,this.expect("(");let s="";while(this.tok.k==="str")s+=String.fromCharCode(...this.toks[this.p++].data);return this.expect(")"),this.expect(";"),this.asmStatement(s,t)}}}let e=this.expression();return this.expect(";"),{k:"expr",e}}asmStatement(t,e){if(!this.fn)this.fail("asm outside a function",e);let s=[];return t=t.split(`
`).map((r)=>r.replace(/\/\/.*$/,"").replace(/("[^"]*"|'[^']*')|;.*$/g,(n,i)=>i??"")).join(`
`).replace(/\{([^{}]*)\}/g,(r,n)=>{let i=this.expandMacros(Ee(n,e.file).map((c)=>({...c,line:e.line}))),o=[this.toks,this.p];this.toks=[...i,{k:"eof",s:"}",file:e.file,line:e.line}],this.p=0;let a=this.expression();if(this.tok.k!=="eof")this.fail(`bad operand {${n}} in asm`,e);if([this.toks,this.p]=o,a.k==="sym")a={k:"addr",s:a.s,off:a.off,t:y};if(a.k!=="num"&&a.k!=="addr")this.fail(`{${n}} is not a variable or a constant`,e);return s.push(a),`\x01${s.length-1}\x02`}),{k:"asm",text:t,args:s,file:e.file,line:e.line}}condition(){this.expect("(");let t=this.truth(this.expression());return this.expect(")"),t}constant(){let t=this.tok,e=this.ternary();if(e.k!=="num")return this.fail("a constant is needed here",t);return e.v}expression(){let t=this.assignment();while(this.accept(",")){let e=this.assignment();t={k:"comma",l:t,r:e,t:e.t}}return t}value(t){if(t.t.k==="arr"){let e=Dt(t.t.of);if(t.k==="comma")return{...t,r:this.value(t.r),t:e};return t.k==="sym"?{k:"addr",s:t.s,off:t.off,t:e}:{...t.p,t:e}}return t}convert(t,e){return e.k==="struct"?t:z(t,e)}temporary(t,e){let s=this.fn??this.fail("this struct has no address",e),r={name:"",asm:this.asmName(`_${s.sym.name}__s`),kind:"var",t:t.t,local:!0,scope:[0,1/0]};s.locals.push(r);let n=this.lvalueOf(r);return{k:"comma",l:{k:"assign",t:t.t,l:n,r:t},r:{...n},t:t.t}}lvalueOf(t){return{k:"sym",s:t,off:0,t:t.t}}truth(t){if(t=this.value(t),!kt(t.t))this.fail(`${tt(t.t)} cannot be used as a condition`);return t}promote(t){if(t=this.value(t),t.t.k!=="int")this.fail(`an integer is needed here, not ${tt(t.t)}`);return t.t.size===1?z(t,X):t}count(t){return t=this.promote(t),K(t.t)?z(t,y):t}common(t,e){t=this.promote(t),e=this.promote(e);let r=K(t.t)||K(e.t)?[t,e].some((n)=>K(n.t)&&!Tt(n.t))?le:me:Tt(t.t)&&Tt(e.t)?X:y;return[z(t,r),z(e,r),r]}isLvalue(t){return t.k==="sym"||t.k==="deref"||t.k==="reg"||t.k==="comma"&&t.r.k==="sym"&&this.literals.has(t.r.s)}through(t,e){if(t.k!=="comma")return e(t);let s=this.through(t.r,e);return{...t,r:s,t:s.t}}checkAssign(t,e,s){let r=this.value(e).t;if(r.k==="void")this.fail("this expression has no value",s);if(t.k==="struct"||r.k==="struct"){if(t.k!=="struct"||r.k!=="struct"||t.tag!==r.tag)this.fail(`${tt(r)} cannot be converted to ${tt(t)}`,s)}if(t.k==="ptr"&&r.k==="int"&&e.k!=="num")this.warn(`${tt(r)} used as ${tt(t)} without a cast`,s);if(t.k==="int"&&r.k==="ptr")this.warn(`${tt(r)} used as ${tt(t)} without a cast`,s);if(t.k==="ptr"&&r.k==="ptr"&&t.to.k!=="void"&&r.to.k!=="void"&&t.to.k!=="func"&&tt(t.to).replace("signed ","")!==tt(r.to).replace("signed ",""))this.warn(`${tt(r)} used as ${tt(t)} without a cast`,s)}assignTo(t,e,s){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(r)=>this.assignTo(r,e,s));if(!this.isLvalue(t)||t.t.k==="arr"||t.t.k==="func")this.fail("this cannot be assigned to",s);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",s);if(e=this.value(e),this.checkAssign(t.t,e,s),t.t.k==="struct")return{k:"assign",t:t.t,l:t,r:e};if(t.k==="reg")this.noteReg(t.r,!0,s);return{k:"assign",t:t.t,l:t,r:z(e,t.t)}}noteReg(t,e,s){if(!this.fn)this.fail("register variables work only inside functions",s);if(e&&(t==="SP"||t==="CY"||t==="ZF"))this.fail(`${t} cannot be assigned to`,s);if(bt[t.toLowerCase()]&Bt)this.fn.usesBC=!0}assignment(){let t=this.ternary(),e=this.tok;if(e.k!=="op"||!To.has(e.s))return t;this.p++;let s=this.assignment();if(e.s==="=")return this.assignTo(t,s,e);let r=e.s.slice(0,-1);if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(n)=>this.compoundAssign(r,n,s,e));return this.compoundAssign(r,t,s,e)}compoundAssign(t,e,s,r){if(!this.isLvalue(e)||!kt(e.t))this.fail("this cannot be assigned to",r);if(e.t.konst&&e.k!=="reg")this.fail("assignment to a const object",r);if(e.k==="reg")return this.assignTo(e,this.binaryOp(t,e,s,r),r);if(e.t.k==="ptr"){if(t!=="+"&&t!=="-")this.fail(`bad operand of ${r.s}`,r);let a=N("*",z(this.promote(s),X),T(I(e.t.to)),X);if(a.k==="num")return{k:"inc",l:e,d:t==="+"?a.v:-a.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:a,ct:y,t:e.t}}let n=t==="<<"||t===">>",[,i,o]=n?[e,this.count(s),this.promote(e).t]:this.common(e,s);if((t==="+"||t==="-")&&i.k==="num"&&!(e.t.k==="int"&&e.t.bool))return{k:"inc",l:e,d:t==="+"?i.v:-i.v,post:!1,t:e.t};return{k:"rmw",op:t,l:e,r:i,ct:o,t:e.t}}ternary(){let t=this.binaryExpr(1);if(!this.is("?"))return t;let e=this.tok;this.p++;let s=this.value(this.expression());this.expect(":");let r=this.value(this.ternary()),n=this.truth(t),i;if(s.t.k==="int"&&r.t.k==="int")[s,r,i]=this.common(s,r);else if(s.t.k==="ptr")i=s.t,r=z(r,i);else if(r.t.k==="ptr")i=r.t,s=z(s,i);else if(s.t.k==="void"&&r.t.k==="void")i=At;else if(s.t.k==="struct"&&r.t.k==="struct"&&s.t.tag===r.t.tag)i=s.t;else this.fail("the branches of ?: have different types",e);if(n.k==="num")return n.v?s:r;return{k:"sel",c:n,a:s,b:r,t:i}}binaryExpr(t){let e=this.unary();for(;;){let s=this.tok,r=s.k==="op"?So[s.s]:void 0;if(!r||r<t)return e;this.p++;let n=this.binaryExpr(r+1);e=this.binaryOp(s.s,e,n,s)}}binaryOp(t,e,s,r){if(t==="&&"||t==="||"){if(e=this.truth(e),s=this.truth(s),e.k==="num"){if(t==="&&"?!e.v:e.v)return T(t==="&&"?0:1);return vt("!=",s,T(0,s.t.k==="ptr"?y:s.t))}return{k:t==="&&"?"land":"lor",l:e,r:s,t:X}}e=this.value(e),s=this.value(s);let n=["==","!=","<","<=",">",">="].includes(t);if(e.t.k==="ptr"||s.t.k==="ptr"){if(n){if(!kt(e.t)||!kt(s.t))this.fail(`bad operands of ${t}`,r);return vt(t,z(e,y),z(s,y))}if(t==="-"&&e.t.k==="ptr"&&s.t.k==="ptr"){if(e.k==="addr"&&s.k==="addr"&&e.s===s.s)return T((e.off-s.off)/I(e.t.to));let c=N("-",z(e,y),z(s,y),X);return N("/",c,T(I(e.t.to)),X)}if(t==="+"&&s.t.k==="ptr")[e,s]=[s,e];if((t==="+"||t==="-")&&e.t.k==="ptr"&&s.t.k==="int"){if(e.t.to.k==="struct"&&!e.t.to.tag.fields)this.fail(`${tt(e.t.to)} is incomplete`,r);let c=N("*",z(this.promote(s),X),T(I(e.t.to)),X);return N(t,e,c,e.t)}this.fail(`bad operands of ${t}: ${tt(e.t)} and ${tt(s.t)}`,r)}if(e.t.k!=="int"||s.t.k!=="int")this.fail(`bad operands of ${t}: ${tt(e.t)} and ${tt(s.t)}`,r);if(t==="<<"||t===">>")return e=this.promote(e),N(t,e,this.count(s),e.t);let[i,o,a]=this.common(e,s);if((t==="/"||t==="%")&&o.k==="num"&&o.v===0)this.fail("division by zero",r);return n?vt(t,i,o):N(t,i,o,a)}address(t,e){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(s)=>this.address(s,e));if(t.k==="deref")return{...t.p,t:Dt(t.t)};if(t.k==="sym")return{k:"addr",s:t.s,off:t.off,t:Dt(t.t)};if(t.k==="addr"&&t.s.kind==="func")return t;return this.fail("this has no address",e)}indirect(t,e){if(t=this.value(t),t.t.k!=="ptr")return this.fail(`${tt(t.t)} is not a pointer`,e);let s=t.t.to;if(s.k==="func")return t;if(s.k==="void")this.fail("void* cannot be dereferenced",e);if(t.k==="addr"&&t.s.kind==="var")return{k:"sym",s:t.s,off:t.off,t:s};return{k:"deref",p:t,t:s}}unary(){let t=this.tok;if(t.k==="op")switch(t.s){case"+":return this.p++,this.promote(this.unary());case"-":{this.p++;let e=this.promote(this.unary());return e.k==="num"?T(-e.v,e.t):{k:"neg",e,t:e.t}}case"~":{this.p++;let e=this.promote(this.unary());return e.k==="num"?T(~e.v,e.t):{k:"not",e,t:e.t}}case"!":return this.p++,ye(this.truth(this.unary()));case"&":return this.p++,this.address(this.unary(),t);case"*":return this.p++,this.indirect(this.unary(),t);case"++":case"--":return this.p++,this.increment(this.unary(),t.s==="++"?1:-1,!1,t);case"(":if(this.startsType(1)){this.p++;let e=this.typeNameHere();if(this.expect(")"),this.is("{"))return this.postfix(this.compoundLiteral(e,t));let s=this.value(this.unary());if(e.k==="void")return{k:"cast",t:e,e:s};if(!kt(e)||!kt(s.t))this.fail(`${tt(s.t)} cannot be converted to ${tt(e)}`,t);return z(s,e)}}if(t.k==="id"&&t.s==="sizeof"){this.p++;let e;if(this.is("(")&&this.startsType(1))this.p++,e=this.typeNameHere(),this.expect(")");else e=this.unary().t;if(e.k==="void"||e.k==="func"||e.k==="arr"&&e.n<0||e.k==="struct"&&!e.tag.fields)this.fail(`the size of ${tt(e)} is not known`,t);return T(I(e),y)}return this.postfix()}increment(t,e,s,r){if(t.k==="comma"&&this.isLvalue(t))return this.through(t,(i)=>this.increment(i,e,s,r));if(!this.isLvalue(t)||!kt(t.t))this.fail("this cannot be incremented",r);if(t.t.konst&&t.k!=="reg")this.fail("assignment to a const object",r);let n=e*(t.t.k==="ptr"?I(t.t.to):1);if(t.k==="reg"){if(s)this.warn(`${t.r}++ gives the new value`,r);return this.assignTo(t,N("+",z(t,I(t.t)===1?X:y),T(n),y),r)}return{k:"inc",l:t,d:n,post:s,t:t.t}}compoundLiteral(t,e){if(t.k==="void"||t.k==="func"||t.k==="struct"&&!t.tag.fields)this.fail(`${tt(t)} cannot be a compound literal`,e);let s=this.fn;if(!s){let i={name:"",asm:this.asmName("literal"),kind:"var",t,defined:!0},{n:o,items:a}=this.initializer(t),c=a.flatMap((l)=>this.dataItem(l.off,l.t,l.e,l.at));if(t.k==="arr"&&t.n<0)i.t={...t,n:o};return i.init=c,this.globals.push(i),this.lvalueOf(i)}let r={name:"",asm:this.asmName(`_${s.sym.name}__literal`),kind:"var",t,local:!0,scope:[0,1/0]};return s.locals.push(r),this.literals.add(r),{k:"comma",l:this.initialize(r).reduceRight((i,o)=>({k:"comma",l:o,r:i,t:i.t})),r:this.lvalueOf(r),t:r.t}}postfix(t=this.primary()){for(;;){let e=this.tok;if(this.accept("[")){let s=this.expression();this.expect("]"),t=this.indirect(this.binaryOp("+",t,s,e),e)}else if(this.accept("("))t=this.call(t,e);else if(this.is(".")||this.is("->")){if(this.p++,e.s==="->")t=this.indirect(t,e);let s=this.ident();if(t.t.k!=="struct")return this.fail(`${tt(t.t)} has no fields`,e);let r=t.t.tag.fields?.find((o)=>o.name===s);if(!r)return this.fail(`${tt(t.t)} has no field ${s}`,e);let n=t.t.vol?{...r.t,vol:!0}:r.t,i=(o)=>{if(o.k==="sym")return{...o,off:o.off+r.off,t:n};if(o.k==="deref")return{k:"deref",p:N("+",o.p,T(r.off),o.p.t),t:n};if(o.k==="comma"&&o.r.k==="sym"&&!o.r.s.name&&o.r.s.local)return{...o,r:i(o.r),t:n};return i(this.temporary(o,e))};t=i(t)}else if(this.accept("++"))t=this.increment(t,1,!0,e);else if(this.accept("--"))t=this.increment(t,-1,!0,e);else return t}}call(t,e){let s=[],r=[];if(!this.accept(")")){do r.push(this.tok),s.push(this.value(this.assignment()));while(this.accept(","));this.expect(")")}let n=this.value(t),i=n.t.k==="ptr"&&n.t.to.k==="func"?n.t.to:n.t.k==="func"?n.t:void 0;if(!i)return this.fail(`${tt(t.t)} is not a function`,e);let o=n.k==="addr"&&n.s.kind==="func"?n.s:void 0;if(o?.printf)return this.printf(s,e);if(o?.format)this.format(o.name,i,s,e);if(i.old&&!o?.defined){if(s.length&&o)this.warn(`${o.name} is called without a prototype`,e);return{k:"call",f:o,p:o?void 0:n,ft:{...i,params:s.map((c)=>({t:c.t.k==="int"?this.promote(c).t:c.t}))},args:s.map((c)=>c.t.k==="int"?this.promote(c):c),t:i.ret}}if(i.variadic?s.length<i.params.length:s.length!==i.params.length)this.fail(`${o?.name??"the function"} takes ${i.variadic?"at least ":""}${i.params.length} argument${i.params.length===1?"":"s"}, got ${s.length}`,e);let a=s.map((c,l)=>{if(l>=i.params.length){if(!kt(c.t))this.fail(`${tt(c.t)} cannot be a variable argument`,r[l]);return c.t.k==="int"?this.promote(c):c}return this.checkAssign(i.params[l].t,c,r[l]),this.convert(c,i.params[l].t)});return{k:"call",f:o,p:o?void 0:n,ft:i,args:a,t:i.ret}}conversions(t,e){let s=[],r=[];for(let n=0;n<t.length;n++){if(t[n]!==37){r.push(t[n]);continue}let i=/^([-+ 0]*)(\*|\d*)(?:\.(\*|\d*))?([hl]?)([a-zA-Z%])/.exec(String.fromCharCode(...t.slice(n+1,n+24)))??this.fail("bad printf format",e);if(n+=i[0].length,i[5]==="%"){r.push(37);continue}let o=i[5]==="p"?"p":i[5].toLowerCase();if(!"diuxocsp".includes(o)||i[4]==="l"&&!"diuxo".includes(o))this.fail(`printf does not support %${i[4]}${i[5]}`,e);s.push(r,{flags:i[1],width:i[2],precision:i[3],long:i[4]==="l",kind:o}),r=[]}return[...s,r]}literal(t){if(t?.k!=="addr"||t.off||!t.s.init||t.s.t.k!=="arr"||t.s.t.of.k!=="int"||t.s.name&&!t.s.t.of.konst)return;let e=t.s.init.map((r)=>r.n),s=e.indexOf(0);return s<0?e:e.slice(0,s)}format(t,e,s,r){let n=e.params.findIndex((l)=>l.name==="format"),i=this.literal(s[n]);if(!i)return void(this.longFormat.used=!0);let o=this.conversions(i,r).filter((l)=>!Array.isArray(l));if(o.some((l)=>l.long))this.longFormat.used=!0;if(!e.variadic)return;let a=e.params.length,c=(l,f,u)=>{if(a>=s.length)this.fail(`${t} has too few arguments`,r);if(!f(s[a]))this.fail(`${l} does not fit ${tt(s[a].t)}`,r);if(u)s[a]=z(s[a],u);a++};for(let l of o){for(let u of[l.width,l.precision])if(u==="*")c("*",(p)=>p.t.k==="int",X);let f="di".includes(l.kind);if(l.kind==="s")c("%s",(u)=>u.t.k==="ptr");else{let u=s[a];if(u&&K(u.t)&&!l.long&&u.k!=="num")this.warn(`%${l.kind} prints only the low 16 bits of a long: use %l${l.kind}`,r);c("%"+l.kind,(p)=>kt(p.t),l.long?f?me:le:f||l.kind==="c"?X:y)}}if(a<s.length)this.fail(`${t} has too many arguments`,r)}printf(t,e){let s=this.literal(t[0]),r=s&&this.conversions(s,e),n=(f)=>!/[-+ ]/.test(f.flags)&&f.width!=="*"&&+f.width<256&&f.precision===void 0&&f.kind!=="p"&&f.kind!=="o"&&!(f.kind==="c"&&f.width)&&!(f.kind==="x"&&!f.long&&!["","2","4"].includes(f.width)),i=(f)=>this.scopes[0].names.get(f)??this.fail(`${f} is missing: include <stdio.h>`,e);if(!r||!r.every((f)=>Array.isArray(f)||n(f))){if(!t.length||t[0].t.k!=="ptr")this.fail("printf needs a format",e);let f=i("__pf_printf"),u=f.t;this.format("printf",u,t,e);let p=t.slice(1).map((h)=>{if(!kt(h.t))this.fail(`${tt(h.t)} cannot be a variable argument`,e);return h.t.k==="int"?this.promote(h):h});return{k:"call",f,ft:u,args:[z(t[0],u.params[0].t),...p],t:u.ret}}t.shift();let o=[],a=(f,...u)=>{let p=i(f),h=p.t;o.push({k:"call",f:p,ft:h,args:u.map((m,k)=>z(m,h.params[k].t)),t:h.ret})},c=[],l=()=>{if(c.length===1)a("__pf_chr",T(c[0],nt));else if(c.length)a("__pf_str",this.value(this.lvalueOf(this.stringSym(c))));c=[]};for(let f of r){if(Array.isArray(f)){for(let _ of f)_===10?c.push(13,10):c.push(_);continue}let{kind:u}=f,p=t.shift()??this.fail("printf has too few arguments",e),h=+f.width,m=f.flags.includes("0"),k=T(m?48:32,nt),w=T(h,nt);if("diux".includes(u)&&p.t.k!=="int"&&p.t.k!=="ptr")this.fail(`%${u} needs an integer`,e);let b=p.t.k==="int"?this.promote(p):p,d="di".includes(u);if(K(b.t)&&!f.long&&b.k!=="num"&&"dixu".includes(u))this.warn(`%${u} prints only the low 16 bits of a long: use %l${u}`,e);if(f.long)if(l(),u==="x")a("__pf_hexl",z(b,le),w,k);else if(d&&!(Tt(b.t)&&R(b)[0]>=0))a("__pf_long",z(b,me),w,k);else a("__pf_ulong",z(b,le),w,k,T(0,nt));else if("diu".includes(u)){l();let _=d&&Tt(b.t)&&R(b)[0]>=0;if(d&&!_)h?a("__pf_intw",z(b,X),w,k):a("__pf_int",z(b,X));else h?a("__pf_unsw",z(b,y),w,k):a("__pf_uns",z(b,y))}else if(u==="x"){l();let[_,g]=R(b);if(h===2&&m&&_>=0&&g<=255)a("__pf_hex2",z(b,nt));else if(h===4&&m)a("__pf_hex4",z(b,y));else h>1?a("__pf_hexw",z(b,y),w,k):a("__pf_hex",z(b,y))}else if(u==="c"){if(p.t.k!=="int")this.fail("%c needs a character",e);if(p.k==="num")c.push(p.v&255);else l(),a("__pf_chr",z(p,nt))}else{if(p.t.k!=="ptr")this.fail("%s needs a string",e);l(),h?a("__pf_strw",p,w):a("__pf_str",p)}}if(l(),t.length)this.fail("printf has too many arguments",e);if(!o.length)return{k:"cast",t:At,e:T(0)};return o.reduce((f,u)=>({k:"comma",l:f,r:u,t:At}))}primary(){let t=this.tok;if(t.k==="num")return this.p++,T(t.v,t.long?t.uns?le:me:t.uns?y:X);if(t.k==="chr")return this.p++,T(t.v,X);if(t.k==="str")return this.lvalueOf(this.stringSym(this.stringBytes()));if(this.accept("(")){let e=this.expression();return this.expect(")"),e}if(t.k==="id"){this.p++;let e=this.find(t.s);if(!e){if(t.s===this.longFormat.s.name)return this.lvalueOf(this.longFormat.s);if(t.s==="__func__"&&this.fn)return this.lvalueOf(this.stringSym([...this.fn.sym.name].map((r)=>r.charCodeAt(0))));if(t.s==="__va_start"){let r=this.fn;if(!r||!r.sym.t.variadic)return this.fail("va_start works only in a function with ...",t);if(r.sym.naked)this.fail("va_start does not work in a __naked function",t);if(!r.va)r.va={name:"",asm:this.asmName(`_${r.sym.name}__va`),kind:"var",t:Dt(nt),local:!0,scope:[0,1/0]},r.locals.push(r.va);return this.lvalueOf(r.va)}let s=Eo[t.s];if(s)return this.noteReg(t.s,!1,t),{k:"reg",r:t.s.toLowerCase(),t:s};if(this.is("("))this.fail(`${t.s} is not declared: add a prototype or include its header`,t);return this.fail(`${t.s} is not declared`,t)}if(e.kind==="enum")return T(e.v,X);if(e.kind==="typedef")return this.fail(`${t.s} is a type`,t);if(e.format&&!this.is("("))this.longFormat.used=!0;if(e.kind==="func")return{k:"addr",s:e,off:0,t:Dt(e.t)};return this.lvalueOf(e)}return this.fail(`unexpected "${t.s}"`)}}class cr{reader;opts;macros=new Map;once=new Set;depth=0;constructor(t,e={}){this.reader=t;this.opts=e}define(t,e="1"){this.macros.set(t,{body:Ee(e,"<command line>",this.opts)})}run(t,e){if(++this.depth>40)throw new Ft("includes are nested too deeply",e,1);let s=Ee(t,e,this.opts),r=[],n=[],i=()=>n.every((l)=>l.on),o=0,a=[],c=()=>{r.push(...this.expand(a)),a=[]};while(o<s.length){let l=s[o];if(!(l.first&&l.k==="op"&&l.s==="#")){if(i())a.push(l);o++;continue}o++;let f=[];while(o<s.length&&!s[o].first)f.push(s[o++]);let u=f.shift();if(!u)continue;let p=(h)=>{throw new Ft(h,u.file,u.line)};switch(u.s){case"ifdef":case"ifndef":{let m=this.macros.has(f[0]?.s??p("macro name expected"))===(u.s==="ifdef");n.push({on:m,taken:m,parent:i(),at:u});continue}case"if":{let h=i(),m=h&&this.evaluate(f,u)!==0;n.push({on:m,taken:m,parent:h,at:u});continue}case"elif":case"else":{let h=n.at(-1)??p(`#${u.s} without #if`);if(h.taken)h.on=!1;else h.on=h.parent&&(u.s==="else"||this.evaluate(f,u)!==0),h.taken=h.on;continue}case"endif":if(!n.pop())p("#endif without #if");continue}if(!i())continue;switch(c(),u.s){case"define":this.defineMacro(f,p);break;case"undef":this.macros.delete(f[0]?.s);break;case"include":{let h="",m=!1;if(f[0]?.k==="id")f.splice(0,f.length,...this.expand(f));let k=f[0];if(k?.k==="str")h=k.s.slice(1,-1);else if(k?.s==="<"){m=!0;for(let b of f.slice(1)){if(b.s===">")break;h+=b.s}}else p("file name expected after #include");let w=this.reader.read(h,u.file,m)??p(`cannot find ${h}`);if(!this.once.has(w.file))r.push(...this.run(w.text,w.file));break}case"pragma":if(f[0]?.s==="once")this.once.add(u.file);break;case"error":p("#error "+f.map((h)=>h.s).join(" "));break;case"warning":case"line":break;default:p(`unknown directive #${u.s}`)}}if(n.length)throw new Ft("#if is not closed",n.at(-1).at.file,n.at(-1).at.line);return c(),this.depth--,r}defineMacro(t,e){let s=t.shift();if(s?.k!=="id")return e("macro name expected");let r={body:t};if(t[0]?.s==="("&&!t[0].space){t.shift(),r.params=[];while(t.length&&t[0].s!==")"){let n=t.shift();if(n.s==="...")r.variadic=!0;else if(n.k==="id")r.params.push(n.s);else if(n.s!==",")e("bad macro parameter list")}if(!t.shift())e("missing ) in macro parameter list");if(r.variadic)r.params.push("__VA_ARGS__")}this.macros.set(s.s,r)}expand(t){let e=[],s=t.slice().reverse();while(s.length){let r=s.pop(),n=r.k==="id"?this.macros.get(r.s):void 0;if(r.k==="id"&&r.s==="__LINE__"){e.push({...r,k:"num",s:String(r.line),v:r.line});continue}if(r.k==="id"&&r.s==="__FILE__"){e.push({...r,k:"str",s:JSON.stringify(r.file),data:[...r.file].map((c)=>c.charCodeAt(0)&127)});continue}if(!n||r.hide?.has(r.s)){e.push(r);continue}let i=new Set(r.hide);if(i.add(r.s),!n.params){this.pushBody(s,this.substitute(n,[],r),r,i);continue}if(s.at(-1)?.s!=="("){e.push(r);continue}s.pop();let o=[[]],a=0;for(;;){let c=s.pop();if(!c)throw new Ft(`missing ) in the call of macro ${r.s}`,r.file,r.line);if(c.k==="op"&&(c.s==="("||c.s==="["||c.s==="{"))a++;if(c.k==="op"&&c.s===")"&&a===0)break;if(c.k==="op"&&(c.s===")"||c.s==="]"||c.s==="}"))a--;if(c.k==="op"&&c.s===","&&a===0&&!(n.variadic&&o.length>=n.params.length))o.push([]);else o.at(-1).push(c)}if(n.params.length===0&&o.length===1&&o[0].length===0)o.pop();if(n.variadic&&o.length===n.params.length-1)o.push([]);if(o.length!==n.params.length)throw new Ft(`macro ${r.s} takes ${n.params.length} arguments, got ${o.length}`,r.file,r.line);this.pushBody(s,this.substitute(n,o,r),r,i)}return e}pushBody(t,e,s,r){for(let n=e.length-1;n>=0;n--){let i=e[n],o=i.hide?new Set([...i.hide,...r]):r;t.push({...i,file:s.file,line:s.line,first:!1,hide:o})}}substitute(t,e,s){let r=[],n=(a)=>a?.k==="id"&&t.params?t.params.indexOf(a.s):-1,i={k:"op",s:"",file:s.file,line:s.line},o=(a,c)=>{if(!a.s)return[c];if(!c.s)return[a];return Ee(a.s+c.s,s.file,this.opts).map((l)=>({...l,line:s.line,first:!1}))};for(let a=0;a<t.body.length;a++){let c=t.body[a];if(c.s==="#"&&t.params&&n(t.body[a+1])>=0){let f=e[n(t.body[++a])].map((u,p)=>(p&&u.space?" ":"")+u.s).join("");r.push(...Ee(JSON.stringify(f),s.file,this.opts));continue}if(c.s==="##"&&c.k==="op"&&a>0&&a+1<t.body.length){let f=t.body[++a],u=n(f),p=u>=0?e[u].slice():[f];if(t.variadic&&f.s==="__VA_ARGS__"&&t.body[a-2].s===","){if(p.length)r.push(...this.expand(p));else r.pop();continue}r.push(...o(r.pop()??i,p.shift()??i),...p);continue}let l=n(c);if(l<0)r.push(c);else if(t.body[a+1]?.s==="##")r.push(...e[l].length?e[l]:[i]);else r.push(...this.expand(e[l]))}return r.filter((a)=>a!==i)}evaluate(t,e){let s=[];for(let u=0;u<t.length;u++)if(t[u].s==="defined"){let p=t[u+1]?.s==="(",h=t[u+(p?2:1)];s.push({...t[u],k:"num",v:this.macros.has(h?.s)?1:0}),u+=p?3:1}else s.push(t[u]);let r=this.expand(s),n=0,i=()=>{throw new Ft("bad #if expression",e.file,e.line)},o={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,">":7,"<=":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},a=()=>{let u=r[n++]??i();if(u.k==="num"||u.k==="chr")return u.v;if(u.k==="id")return 0;if(u.s==="!")return a()?0:1;if(u.s==="-")return-a();if(u.s==="+")return a();if(u.s==="~")return~a();if(u.s==="("){let p=l();if(r[n++]?.s!==")")i();return p}return i()},c=(u)=>{let p=a();for(;;){let h=r[n]?.s,m=r[n]?.k==="op"?o[h]:void 0;if(!m||m<u)return p;n++;let k=c(m+1);p={"||":()=>+(!!p||!!k),"&&":()=>+(!!p&&!!k),"|":()=>p|k,"^":()=>p^k,"&":()=>p&k,"==":()=>+(p===k),"!=":()=>+(p!==k),"<":()=>+(p<k),">":()=>+(p>k),"<=":()=>+(p<=k),">=":()=>+(p>=k),"<<":()=>p<<k,">>":()=>p>>k,"+":()=>p+k,"-":()=>p-k,"*":()=>p*k,"/":()=>k?Math.trunc(p/k):i(),"%":()=>k?p%k:i()}[h]()}},l=()=>{let u=c(1);if(r[n]?.s!=="?")return u;n++;let p=l();if(r[n++]?.s!==":")i();let h=l();return u?p:h},f=l();if(n!==r.length)i();return f}}var Ie=(t)=>xe(t,(e)=>e),Vt=(t,e=t.t)=>({k:"sym",s:t,off:0,t:e}),lr=(t,e)=>t?{k:"comma",l:t,r:e,t:e.t}:e,Yt=(t,e)=>t.k==="sym"&&t.s===e&&t.off===0&&I(t.t)===I(e.t);function Ts(t){if(t.k==="addr")return t.s;if(t.k==="cast")return I(t.t)===2?Ts(t.e):void 0;return t.k==="bin"&&t.op==="+"?Ts(t.l)??Ts(t.r):void 0}function Lo(t,e){let s=(r)=>{let n=new Set,i=new Set,o=[...r];while(o.length){let a=o.pop(),c=t.byName.get(a);if(n.has(a)||!c)continue;n.add(a);for(let l of qe(c.def.body,t).vars)i.add(l);o.push(...c.calls)}return i};return(r)=>s(r.k==="call"&&r.f?[r.f]:[...e.calls])}function qe(t,e){let s=new Set,r=!1,n=(c)=>{if(c.k==="sym")s.add(c.s);else if(c.k==="deref")i(c.p);else r=!0},i=(c)=>{let l=Ts(c);if(l)s.add(l);else r=!0},o=(c)=>{switch(c.k){case"assign":case"inc":case"rmw":n(c.l);break;case"divmod":n(c.q),n(c.m);break;case"lcall":n(c.lo),n(c.hi);break;case"lop":case"copy":i(c.l);break}},a=(c)=>{if(c.k!=="asm")return;r=!0;for(let l of e.unit.globals)if(c.text.toLowerCase().includes(l.asm.toLowerCase()))s.add(l);for(let l of c.args)Pt(l,(f)=>void((f.k==="sym"||f.k==="addr")&&s.add(f.s)))};if("t"in t)Pt(t,o);else Z(t,o,a);return{vars:s,memory:r}}function Co(t){let e=new Set;for(let s of t.unit.globals)for(let r of s.init??[])if(r.sym)e.add(r.sym);for(let s of t.funcs)Z(s.def.body,(r)=>void(r.k==="addr"&&e.add(r.s)),(r)=>{if(r.k!=="asm")return;for(let n of t.unit.globals)if(r.text.toLowerCase().includes(n.asm.toLowerCase()))e.add(n)});return e}var $n=new WeakMap,Ao=(t)=>{let e=!1;return Z(t,()=>{},(s)=>void(e||=s.k==="break"||s.k==="continue"||s.k==="return"||s.k==="goto"||s.k==="label"||s.k==="case")),e};function Zt(t,e){if(!t)return!1;if("t"in t)return t.k==="assign"&&Yt(t.l,e)?Gt(t.r,e):Gt(t,e);switch(t.k){case"expr":return Zt(t.e,e);case"block":for(let s of t.list){if(Zt(s,e))return!0;if(ze(s,e))return!1}return!1;case"if":return Zt(t.c,e)||Zt(t.a,e)||Zt(t.b,e);case"for":return Zt(t.init,e)||!(t.init&&ze(t.init,e))&&(Zt(t.c,e)||Zt(t.body,e)||Zt(t.step,e));default:return Gt(t,e)}}function ze(t,e){switch(t.k){case"expr":return t.e.k==="assign"&&Yt(t.e.l,e);case"block":return t.list.some((s)=>ze(s,e));case"if":return!!t.b&&ze(t.a,e)&&ze(t.b,e);case"for":return!!t.init&&ze(t.init,e);default:return!1}}var fr=(t,e)=>{let s=!1;return Z(t,()=>{},(r)=>void(s||=r===e)),s};function Nn(t,e,s){if(!s.local||s.escaped||s.t.vol)return!1;let r=!1,n=!1,i=(a)=>{if(a===e)return{k:"block",list:[]};if(a.k==="goto"||a.k==="label"||a.k==="asm")n=!0;switch(a.k){case"if":return{...a,a:i(a.a),b:a.b&&i(a.b)};case"while":case"do":case"switch":return{...a,body:i(a.body)};case"for":return{...a,init:a.init&&i(a.init),body:i(a.body)};case"block":return{...a,list:a.list.map(i)};default:return a}};if(r=Gt(i(t),s),Z(e,()=>{},(a)=>void(n||=a.k==="goto"||a.k==="asm")),!r)return!0;if(n)return!1;let o=(a)=>{if(a===e)return;switch(a.k){case"block":{let c=a.list.findIndex((f)=>fr(f,e)),l=o(a.list[c]);if(l!==void 0)return l;for(let f of a.list.slice(c+1)){if(Zt(f,s)||Ao(f))return!1;if(ze(f,s))return!0}return}case"if":return o(fr(a.a,e)?a.a:a.b);case"switch":return o(a.body);case"while":case"do":case"for":{if(a.k==="for"&&fr(a.init,e))return!1;let c=o(a.body);if(c!==void 0)return c;return Zt(a.c,s)||a.k==="for"&&Zt(a.step,s)||Zt(a.body,s)?!1:void 0}default:return!1}};return o(t)??!0}function Ls(t){if(t?.k==="comma")return[...Ls(t.l),...Ls(t.r)];return(t?.k==="inc"||t?.k==="assign")&&t.l.k==="sym"?[t]:[]}var Ye=(t)=>{while(t.k==="cast"&&I(t.t)>=I(t.e.t)&&!(t.t.k==="int"&&t.t.bool))t=t.e;return t},Cs=(t)=>!t?[]:t.k==="land"?[...Cs(t.l),...Cs(t.r)]:[t];function Oo(t,[e,s],r,n,i){if(I(t.t)===2)return!0;if(Tt(t.t)||t.t.k==="int"&&t.t.bool||e<0&&s>=0)return!1;return Cs(r).some((o)=>{if(e===-1&&Yt(Ye(o),t))return!0;if(o.k!=="cmp"||!Yt(Ye(o.l),t))return!1;let[a,c]=R(o.r,i);if(s<0)return e===-1&&o.op==="!="&&o.r.k==="num"&&o.r.v===0||o.op===">"&&a+1+e>=0||o.op===">="&&a+e>=0;return o.op==="<"&&c-1+s<=255||s===1&&o.op==="!="&&o.r.k==="num"&&n!==void 0&&n<=o.r.v&&o.r.v<=255})}function Io(t){let e=new Map,s=new Set,r=(a,c)=>void(e.get(a)??e.set(a,[]).get(a)).push(c),n=new Set,i=!1;if(Z(t,()=>{},(a)=>{if(a.k==="asm")i=!0;if(a.k!=="for")return;for(let c of Ls(a.step)){let l=c.l,f=c.k==="inc"?c.d:zo(c),u=Cs(a.c).find((m)=>m.k==="cmp"&&m.op==="<"&&Yt(Ye(m.l),l.s));if(f===void 0||f<=0||u?.k!=="cmp"||!Yt(l,l.s))continue;let p=0,h=(m)=>void((m.k==="assign"||m.k==="inc"||m.k==="rmw")&&m.l.k==="sym"&&m.l.s===l.s&&p++);if(Z({...a,init:void 0},h),p!==1)continue;n.add(c),r(l.s,(m)=>{let[,k]=R(u.r,m);return[0,k-1+f]})}}),i)return new Map;Z(t,(a)=>{if(a.k==="addr")s.add(a.s);let c=a.k==="divmod"?[a.q,a.m]:a.k==="lcall"?[a.lo,a.hi]:(a.k==="inc"||a.k==="rmw")&&!n.has(a)?[a.l]:[];for(let l of c)if(l.k==="sym")s.add(l.s);if(a.k!=="assign"||a.l.k!=="sym"||n.has(a))return;if(Yt(a.l,a.l.s))r(a.l.s,(l)=>R(z(a.r,a.l.t),l));else s.add(a.l.s)});let o=new Map;for(let a=0;a<4;a++){let c=new Map;for(let[l,f]of e){if(s.has(l)||!l.local||l.param||l.escaped||l.t.vol||!kt(l.t)||I(l.t)>2)continue;let u=f.map((k)=>k(o)),p=[Math.min(...u.map((k)=>k[0])),Math.max(...u.map((k)=>k[1]))],[h,m]=R(Vt(l));if(p[0]>=h&&p[1]<=m)c.set(l,p)}o=c}return o}function zo(t){if(t.k!=="assign"||t.l.k!=="sym")return;let e=Ye(t.r.k==="cast"?t.r.e:t.r);return e.k==="bin"&&e.op==="+"&&e.r.k==="num"&&Yt(Ye(e.l),t.l.s)?e.r.v:void 0}function Dn(t){let e=[],s=(r)=>{switch(r.k){case"if":return{...r,a:s(r.a),b:r.b&&s(r.b)};case"while":case"do":case"switch":return{...r,body:s(r.body)};case"block":return{...r,list:r.list.map(s)};case"for":{let n=s(r.body);return e.push(e.length),{...r,body:n,id:e.length-1}}default:return r}};return t.def.body=s(t.def.body),e}var ur=new WeakSet;function Hn(t,e,s,r){let{def:n}=e,i;if(Z(n.body,()=>{},(A)=>void(A.k==="for"&&A.id===s&&(i=A))),!i)return 0;let o=i,a=!1,c=new Set;if(Z(o.body,()=>{},(A)=>{if(A.k==="switch"){for(let O of[...A.cases.map((q)=>q.label),A.def])if(O)c.add(O)}if(A.k==="asm"||A.k==="label")a=!0;if(A.k==="case"&&!c.has(A.label))a=!0}),a)return 0;let l=qe(o.body,t);for(let A of[o.c,o.step]){if(!A)continue;let O=qe(A,t);O.vars.forEach((q)=>l.vars.add(q)),l.memory||=O.memory}let f=!1,u=Lo(t,e),p=(A)=>{if(A.k!=="call")return;f=!0,u(A).forEach((O)=>l.vars.add(O))};Z({k:"for",c:o.c,step:o.step,body:o.body},p);let h=$n.get(t);if(!h)$n.set(t,h=Co(t));let m=(A)=>{let{s:O}=A;if(O.t.vol||A.t.vol||O.at!==void 0||l.vars.has(O))return!1;return(O.local?!O.escaped&&kt(O.t):!h.has(O))||!l.memory&&!f},k=(A)=>{switch(A.k){case"num":case"addr":return!0;case"sym":return kt(A.t)&&m(A);case"cast":case"neg":case"not":return kt(A.t)&&k(A.e);case"bin":return(A.op!=="/"&&A.op!=="%"?!0:A.r.k==="num"&&A.r.v!==0)&&k(A.l)&&k(A.r);default:return!1}},w=Ls(o.step),b=Io(n.body),d=o.init,_=d;while(_?.k==="block")_=_.list.at(-1);let g=(A)=>A?.k==="expr"||A?.k==="block"&&A.list.length===1&&g(A.list[0]);for(let A of w){let O=A.l.s;if(!Yt(A.l,O)||!O.local||O.escaped||O.t.vol||!kt(O.t)||I(O.t)>2||ur.has(O))continue;if(w.filter((E)=>Yt(E.l,O)).length!==1)continue;let q=(E,H=o.step)=>H===A?E:H.k==="comma"?{...H,l:q(E,H.l),r:q(E,H.r)}:H,at=q(T(0));if([qe(o.body,t),o.c&&qe(o.c,t),qe(at,t)].some((E)=>E?.vars.has(O)))continue;let j=_?.k==="expr"&&_.e.k==="assign"&&Yt(_.e.l,O)?_.e.r:void 0,J=j?.k==="num"?j.v:void 0,rt=(E)=>{if(Yt(E,O))return{k:1,parts:[],n:0};if(E.k==="num")return{k:0,parts:[],n:E.v};if(E.k==="addr")return{k:0,parts:[{...E,off:0,t:y}],n:E.off};if(I(E.t)!==2||E.t.k==="int"&&E.t.bool)return k(E)?{k:0,parts:[E],n:0}:void 0;if(E.k==="cast"&&(I(E.e.t)===2||Yt(E.e,O)))return rt(E.e);if(E.k==="bin"&&(E.op==="+"||E.op==="-")){let H=rt(E.l),P=rt(E.r);if(H&&P&&(E.op==="+"||!P.parts.length)){let it=E.op==="+"?1:-1;return{k:H.k+it*P.k,parts:[...H.parts,...P.parts],n:H.n+it*P.n}}}if(k(E))return{k:0,parts:[E],n:0};if(E.k==="bin"&&(E.op==="<<"||E.op==="*")&&E.r.k==="num"){let H=rt(E.l),P=E.op==="*"?E.r.v:E.r.v>=0&&E.r.v<16?1<<E.r.v:0;if(H)return{k:H.k*P,parts:H.parts.map((it)=>N("*",z(it,y),T(P,y),y)),n:H.n*P}}},F,S;if(A.k==="inc")S=A.d;else{let E=rt(A.r.k==="cast"&&I(A.r.t)===1?A.r.e:A.r);if(!E||(E.k&65535)!==1)continue;if(E.parts.length)F=N("+",E.parts.map((H)=>z(H,y)).reduce((H,P)=>N("+",H,P,y)),T(E.n,y),y);else S=E.n<<16>>16}if(S===0)continue;let C=S!==void 0?[S,S]:R(F,b);if(!Oo(O,C,o.c,J,b))continue;let M=new Map,U=new Map,gt=(E)=>JSON.stringify(E,(H,P)=>{if(H!=="s")return H==="t"?[I(P),Tt(P)]:P;if(!U.has(P))U.set(P,U.size);return U.get(P)}),ct=[],G=(E)=>{let H=rt(E);if(!H||!(H.k&65535)||I(E.t)!==2)return E;let P=`${H.k&65535} ${H.parts.map(gt).sort().join(" ")}`;if(!ct.includes(P))ct.push(P);if(r!==void 0&&ct.indexOf(P)!==r)return E;let it=M.get(P);if(!it){let Nt={name:"",asm:t.unit.asmName(`_${n.sym.name}__p`),kind:"var",t:y,local:!0,scope:o.scope??[0,1/0]};ur.add(Nt),M.set(P,it={l:H,p:Nt})}return N("+",Vt(it.p),T(H.n-it.l.n,y),y)},L=(E)=>{switch(E.k){case"deref":{let H=G(E.p);return H===E.p?{...E,p:L(E.p)}:{...E,p:H}}case"lop":case"copy":case"lcmp":{let H=(P)=>{let it=I(P.t)===2?G(P):P;return it===P?L(P):it};return{...E,l:H(E.l),r:E.r&&H(E.r)}}case"assign":if(E.l.k==="sym"&&ur.has(E.l.s)){let H=G(E.r);if(H!==E.r)return{...E,r:H}}}return ve(E,L)},D=(E)=>{switch(E.k){case"expr":return{...E,e:L(E.e)};case"if":return{...E,c:L(E.c),a:D(E.a),b:E.b&&D(E.b)};case"while":case"do":return{...E,c:L(E.c),body:D(E.body)};case"for":return{...E,init:E.init&&D(E.init),c:E.c&&L(E.c),step:E.step&&L(E.step),body:D(E.body)};case"block":return{...E,list:E.list.map(D)};case"return":return{...E,e:E.e&&L(E.e)};case"switch":return{...E,e:L(E.e),body:D(E.body)};default:return E}},B=D(o.body),W=o.c&&L(o.c),Q=L(at);if(!M.size)continue;let Lt=(E,H)=>({k:"expr",e:{k:"assign",t:E.t,l:Vt(E),r:H}}),_e=({k:E,parts:H,n:P})=>{let it=J!==void 0?T(J*E,y):N("*",z(Vt(O),y),T(E,y),y);return N("+",[...H.map((Nt)=>z(Ie(Nt),y)),it].reduce((Nt,qt)=>N("+",Nt,qt,y)),T(P,y),y)},lt=[...M.values()].map((E)=>Lt(E.p,_e(E.l))),Jt=(E,H)=>{let P={name:"",asm:t.unit.asmName(`_${n.sym.name}__${H}`),kind:"var",t:E,local:!0,scope:o.scope??[0,1/0]};return n.locals.push(P),P},ns=[...M.values()].map((E)=>{let H=Vt(E.p);if(S!==void 0)return{k:"inc",t:y,l:H,d:E.l.k*S<<16>>16,post:!1};let P=N("*",Ie(F),T(E.l.k,y),y);if(P.k!=="sym"&&P.k!=="cast"){let it=Jt(y,"d");lt.push(Lt(it,P)),P=Vt(it)}return{k:"assign",t:y,l:H,r:N("+",Vt(E.p),P,y)}});n.locals.push(...[...M.values()].map((E)=>E.p));let pr=R(j?z(j,O.t):Vt(O),b),Ms=(E,H)=>{if(W?.k!=="cmp")return;let P=J!==void 0?vt(W.op,T(J,W.l.t),Ie(W.r)):Ie(W);if(P.k==="num"&&!P.v)return;let it=ns.reduce((he,pe)=>lr(he,pe),void 0),Nt={k:"block",list:[...lt,...E,{k:"do",c:lr(it,H),body:B}]},qt=P.k==="num"?Nt:{k:"if",c:P,a:Nt};return J!==void 0&&g(d)?qt:{k:"block",list:[...d?[d]:[],qt]}},dr=()=>W?.k==="cmp"&&Yt(Ye(W.l),O)&&!pt(W.r)&&k(W.r)&&!Gt(W.r,O)&&I(W.r.t)<=2?W.r:void 0,hi=()=>{let E=dr();if(!E||W?.k!=="cmp"||S===void 0||S<1)return;let[H]=pr,[P,it]=R(E,b);if(S>1&&(E.k!=="num"||J===void 0))return;if(W.op==="!="?S!==1||P<0||J===void 0||(E.k==="num"?E.v<J:J!==0):W.op!=="<")return;if(H<0)return;let Nt=J!==void 0?T(J,y):z(Vt(O),y),qt=S>1?T(Math.ceil((it-H)/S),y):N("-",z(Ie(E),y),Nt,y),pe=((qt.k==="num"?qt.v:void 0)??it-H+1)<=256?nt:y,Me=Jt(pe,"n");return Ms([Lt(Me,z(qt,pe))],{k:"inc",t:pe,l:Vt(Me),d:-1,post:!1})},pi=()=>{let E=dr();if(!E||W?.k!=="cmp"||W.op!=="<"||C[0]<1)return;let[H]=pr,[,P]=R(E,b);for(let{l:it,p:Nt}of M.values()){let qt=it.k<<16>>16,he=it.parts[0];if(qt<1||it.parts.length!==1||he.k!=="addr"||he.s.kind!=="var"||H<0||it.n+qt*H<0)continue;let pe=he.s.at!==void 0?he.s.at:t.top;if(pe+it.n+qt*(P-1+C[1])>65535||pe+it.n+qt*P>65535)continue;let Me=N("+",Ie(he),N("+",N("*",z(Ie(E),y),T(qt,y),y),T(it.n,y),y),y);if(Me.k==="addr")return Ms([],{k:"cmp",op:"<",l:Vt(Nt),r:Me,t:X});let gr=Jt(y,"e");return Ms([Lt(gr,Me)],{k:"cmp",op:"<",l:Vt(Nt),r:Vt(gr),t:X})}},mr=o.step===A&&!Gt(B,O)&&Nn(n.body,o,O),di=mr||!Gt(B,O)&&!Gt(Q,O)&&Nn(n.body,o,O),Rs=mr?hi()??pi():void 0;if(!Rs){let E=di&&!(W&&Gt(W,O)),H=ns.reduce((it,Nt)=>lr(it,Nt),E?void 0:{...A}),P={...o,c:W,step:L(q(H)),body:B};Rs={k:"block",list:J!==void 0&&g(d)?[...lt,{...P,init:E?void 0:d}]:[...d?[d]:[],...lt,{...P,init:void 0}]}}let mi=Rs,Ge=(E)=>{if(E===o)return mi;switch(E.k){case"if":return{...E,a:Ge(E.a),b:E.b&&Ge(E.b)};case"while":case"do":case"for":case"switch":return{...E,body:Ge(E.body)};case"block":return{...E,list:E.list.map(Ge)};default:return E}};return n.body=Ge(n.body),ct.length}return 0}var As={__mul:{code:`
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
    jmp  0`}};var Mo=63596;function Ro(t){let e=0,s=1;for(let r of t)s=r.weight??s,e+=s*Ys(r)+4*De(r);return e}function Fo(t,e,s){let{def:r}=e,n=hr(t,e,s,4);if(e.sym.naked||r.usesBC)return n.func;let i={body:r.body,locals:r.locals},o=Dn(e),a={body:r.body,locals:r.locals},c=[],l=n.quick,f=(h)=>(Object.assign(r,{body:a.body,locals:[...a.locals]}),h.reduce((m,k)=>Hn(t,e,k.id,k.only),0)),u=(h)=>{let m=f(h);if(!m&&h.length)return 0;let k=h.length?hr(t,e,s,1).cost:n.quick;if(k<l)l=k,c=h;return m};for(let h of o){let m=c,k=u([...m,{id:h}]);if(k>1)for(let w=0;w<Math.min(k,3);w++)u([...m,{id:h,only:w}])}if(c.length>1)for(let h of c)u(c.filter((m)=>m!==h));if(f(c),!c.length)return n.func;let p=hr(t,e,s,4);if(p.cost<n.cost)return p.func;return Object.assign(r,i),n.func}function hr(t,e,s,r){let n=(h)=>{try{let m=new Vs(t,e,h,s),k={slots:m.slots,retUses:m.retUses()},w=nr(m.run(),k);if(e.sym.naked)return{code:w,cost:0,gen:m,ctx:k};return w=nr(ir(w,k,!1),k),{code:ir(w,k,!0),cost:Ro(w),gen:m,ctx:k}}catch(m){if(m instanceof ke)return;throw m}},i=new Map,o=(h)=>{let m=[...h].map(([k,w])=>`${k.asm}=${w}`).sort().join();if(!i.has(m))i.set(m,n(h));return i.get(m)},a=o(new Map),c=new Map,l=a.cost,{def:f}=e;if(!e.sym.naked&&!f.usesBC){let h=new Map;for(let _ of a.code){let g=_.mem?.sym??(_.op==="lxi"?_.imm?.sym:void 0);if(g)h.set(g,(h.get(g)??0)+(_.weight??1))}let m=f.locals.filter((_)=>!_.escaped&&kt(_.t)&&I(_.t)<=2&&!_.t.vol&&!(_.onStack&&!_.param)&&h.has(_.asm)).sort((_,g)=>h.get(g.asm)-h.get(_.asm)).slice(0,8),k=on(f),w=(_,g)=>_.scope[0]<g.scope[1]&&g.scope[0]<_.scope[1]&&(!k||k(_,g)),b=(_)=>{let g=new Map,A=d;for(let O of _)for(let q of Ze(O)===1?["b","c"]:["bc"]){if([...g].some(([J,rt])=>w(J,O)&&bt[rt]&bt[q]))continue;if(g.has(O))continue;let at=new Map(g).set(O,q),j=o(at);if(j&&j.cost<A.cost)A=j,g=at}if(A.cost<a.cost)a=A,c=g},d=a;for(let _=0;_<Math.min(m.length,r);_++)if(b([m[_],...m.filter((g,A)=>A!==_)]),_===0)l=a.cost}let u=0;for(let h of a.code)u|=$t(h).defs|(h.op==="jmp"?h.defs??0:0);let p=e.sym.t;if(p.clobbers!==void 0)u=p.clobbers|dt;return{func:{info:e,code:a.code,defs:u&oe,slots:a.gen.slots,tables:a.gen.tables,alloc:c},cost:a.cost,quick:l}}function $o(t){let e=[],s=[...t.init??[]].sort((i,o)=>i.off-o.off),r=0,n=(i)=>{if(i>r)e.push(`    ds   ${i-r}`);r=Math.max(r,i)};for(let i=0;i<s.length;){let o=s[i];n(o.off);let a=[];while(i<s.length&&s[i].size===o.size&&s[i].off===r&&a.length<(o.size===1?32:8))a.push(s[i++]),r+=o.size;if(!a.length){i++;continue}if(o.size===2)e.push("    dw   "+a.map((c)=>c.sym?c.n?`${c.sym.asm}+${c.n}`:c.sym.asm:Ot(c.n)).join(", "));else{let c=[],l="",f=()=>{if(l.length>1)c.push(`"${l}"`);else if(l)c.push(Ot(l.charCodeAt(0)));l=""};for(let u of a){let p=u.n&255;if(p>=32&&p<127&&p!==34&&p!==39&&p!==92&&p!==59&&p!==47)l+=String.fromCharCode(p);else f(),c.push(Ot(p))}f(),e.push("    db   "+c.join(", "))}}return n(I(t.t)),e}function Un(t,e,s={}){nn();let r=s.org??0,n=s.stack??30208,i=new cr(s.reader??{read:()=>{return}},{upper:s.upper});i.define("__RK86__");for(let[L,D]of Object.entries(s.defines??{}))i.define(L,D);let o=new ar(i.run(t,e),(L)=>i.expand(L)),a=o.parse(),c=An(a,r<(n||30208)?n||30208:65535),l=new Map;for(let L of c.funcs)l.set(L.sym,Fo(c,L,l));let f=new Set,u=(L)=>{if(L.imm?.sym)f.add(L.imm.sym);if(L.mem?.sym)f.add(L.mem.sym);if(L.to&&L.op!=="label")f.add(L.to);if(L.argSlots?.forEach((D)=>f.add(D)),L.asm)for(let D of L.asm.match(/\b_\w+/g)??[])f.add(D)};for(let L of l.values())L.code.forEach(u);let p=new Set,h=(L)=>{if(p.has(L))return;p.add(L),As[L].needs?.forEach(h)};for(let L of f)if(L in As)h(L);let m=a.globals.filter((L)=>L.kind==="var"&&L.at===void 0),k=new Set([...f].map((L)=>L.toLowerCase())),w=new Set,b=(L)=>{if(w.has(L)||L.kind!=="var"||L.at!==void 0)return;w.add(L),L.init?.forEach((D)=>D.sym&&b(D.sym))};for(let L of m)if(k.has(L.asm.toLowerCase()))b(L);for(let L of w)if(!L.defined)throw new Oe(`${L.name} is declared extern but not defined`);let d=new Map,_=new Map,g=0,A=[...c.funcs].reverse();for(let L=0;L<A.length;){let D=A.filter((W)=>W.scc===A[L].scc);L+=D.length;let B=Math.max(0,...D.map((W)=>_.get(W)??0));for(let W of D)for(let Q of W.def.locals){if(!k.has(Q.asm.toLowerCase())||d.has(Q.asm))continue;d.set(Q.asm,B),B+=W.recursive?Math.max(2,I(Q.t)):Ze(Q)===1?1:I(Q.t)}g=Math.max(g,B);for(let W of D)for(let Q of W.calls){let Lt=c.byName.get(Q);if(Lt.scc!==W.scc)_.set(Lt,Math.max(_.get(Lt)??0,B))}}let O=[...w].filter((L)=>L.init),q=[...w].filter((L)=>!L.init).sort((L,D)=>(L.align??1)-(D.align??1)),at=l.get(a.names.get("main")),j=[at,...[...l.values()].filter((L)=>L!==at).reverse()],J=(L,D)=>{let B=[],W=[],Q=L;for(let lt of q){let Jt=lt.align??1;Q=Math.ceil(Q/Jt)*Jt,W.push({name:lt.asm,address:Q,size:I(lt.t)}),Q+=I(lt.t)}let Lt=Q,_e=W.map((lt)=>`${lt.name}: equ ${Ot(lt.address)}`);for(let[lt,Jt]of d)_e.push(`${lt}: equ ${Ot(Lt+Jt)}`);if(_e.push(`__heap: equ ${Ot(Lt+g)}`),B.push(`; ${e.split("/").at(-1)}, compiled by rk86-cc`,"",`    org  ${Ot(r)}`,"","__start:"),n)B.push(`    lxi  sp, ${Ot(n)}`);if(B.push(`    lxi  h, ${Ot(s.exit??Mo)}`,"    push h"),q.length){let lt=Lt-L;if(D||=lt>256,!D)B.push(`    lxi  h, ${Ot(L)}`,`    mvi  b, ${lt&255}`,"    xra  a","__zero:","    mov  m, a","    inx  h","    dcr  b","    jnz  __zero");else B.push(`    lxi  h, ${Ot(L)}`,`    lxi  b, ${Ot(lt)}`,"__zero:","    mvi  m, 0","    inx  h","    dcx  b","    mov  a, b","    ora  c","    jnz  __zero")}for(let lt of j){B.push("",`${lt.info.sym.asm}:`,...lt.code.map(Jr));for(let Jt of lt.tables)if(f.has(Jt.label))B.push(`${Jt.label}:`,...Jt.targets.map((ns)=>`    dw   ${ns}`))}for(let lt of p)B.push("",`${lt}:${As[lt].code}`);if(O.length)B.push("");for(let lt of O){if(lt.align&&lt.align>1)B.push(`    ds   (0-$)&${Ot(lt.align-1)}`);B.push(`${lt.asm}:`,...$o(lt))}return B.push("","; variables","__end:",..._e,""),{asm:B.join(`
`),end:Lt+g,bss:W,far:D}},rt=(L)=>{let D=Ur(L).filter((W)=>W.data.length),B=new Uint8Array(D.at(-1).end-r+1);for(let W of D)B.set(W.data,W.start-r);return B},F=(L)=>J(r+rt(J(16384,L).asm).length,L),S=F(!1),C=S.far?F(!0):S,M=rt(C.asm),U=new Map;for(let L of Hs(C.asm).split(`
`)){let D=/^([0-9A-F]{4}):.*?\s([A-Za-z_]\w*):/.exec(L);if(D)U.set(D[2],parseInt(D[1],16))}let gt=[...o.warnings],ct=n||30208;if(C.end>ct-64)gt.push(`${e}: warning: the program and its variables end at ${Ot(C.end)}, too close to the stack at ${Ot(ct)}`);let G={b:"B",c:"C",bc:"BC"};return{asm:C.asm,start:r,code:M,end:C.end,warnings:gt,functions:j.map((L)=>({name:L.info.sym.name,size:L.code.reduce((D,B)=>D+De(B),0),registers:[...L.alloc].map(([D,B])=>`${D.name||"(temp)"}=${G[B]}`).join(" "),frame:L.info.recursive?"recursive":""})),map:[...[...U].filter(([L])=>!/^l_\d+$/.test(L)).map(([L,D])=>({name:L,address:D,size:0})),...C.bss,...[...d].map(([L,D])=>({name:L,address:C.end-g+D,size:0}))].sort((L,D)=>L.address-D.address),file:(L)=>L==="bin"?M:Wr(M,r,r+M.length-1,L),listing:()=>Hs(C.asm)}}var No=(t)=>t.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g,(e)=>e.replace(/[^\n]/g," "));function Do(t,e){let s=new RegExp(`(?<![A-Za-z0-9_])${e}(?![A-Za-z0-9_])`),r=No(t).split(`
`).findIndex((n)=>s.test(n));return r<0?null:r+1}function Ho(t,e){let s=(i)=>i.replace(/(;|\/\/).*/,"").replace(/\s+/g,"").toLowerCase(),r=s(e);if(!r)return null;let n=t.split(`
`).findIndex((i)=>s(i.replace(/^.*\b(?:__)?asm\b[^{(]*[{(]/,"").replace(/[})]\s*;?\s*$/,""))===r);return n<0?null:n+1}function Uo(t,e){let s=t.trimEnd().split(`
`).length;return Math.min(Math.max(e,1),s)}function Pn(t,e,s){if(s instanceof Ft)return s.file===e?Uo(t,s.line):null;if(s instanceof Oe){let r=/^(\w+)(?:\(\))? is declared/.exec(s.message)?.[1];return r?Do(t,r):null}return s instanceof ht?Ho(t,s.source):null}var Ke=(t)=>t.replace(/[&<>]/g,(e)=>e==="&"?"&amp;":e==="<"?"&lt;":"&gt;"),se=(t,e)=>`<span class="t-${t}">${Ke(e)}</span>`,Os=(t)=>new Set(t.split(" ")),Po=Os("auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Static_assert asm __asm __naked __clobbers __at"),Bo=Os("char short int long signed unsigned void float double bool size_t uint8_t uint16_t uint32_t int8_t int16_t int32_t va_list"),jo=/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|^[ \t]*#[ \t]*include[ \t]*<[^>\n]*>?|^[ \t]*#[ \t]*\w*|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|\b(?:0[xX][0-9a-fA-F]+|\d+)[uUlL]*\b|[A-Za-z_]\w*/gm;function Bn(t){let e="",s=0;for(let r of t.matchAll(jo)){let n=r[0];e+=Ke(t.slice(s,r.index)),s=r.index+n.length;let i=n[0];if(i==="/")e+=se("com",n);else if(/^[ \t]*#/.test(n)){let o=n.indexOf("<");e+=o<0?se("pp",n):se("pp",n.slice(0,o))+se("str",n.slice(o))}else if(i==='"'||i==="'")e+=se("str",n);else if(/[0-9]/.test(i))e+=se("num",n);else if(Po.has(n))e+=se("kw",n);else if(Bo.has(n))e+=se("type",n);else if(/^\s*\(/.test(t.slice(s,s+40)))e+=se("fn",n);else e+=Ke(n)}return e+Ke(t.slice(s))}var Wo=Os("org db dw ds dd equ end defb defw defs if else endif endm macro include public extern section"),Xo=Os("a b c d e h l m sp psw");function qo(t){let e="",s=t,r=(i,o)=>{let a=i.exec(s);if(!a)return!1;return e+=o?se(o,a[0]):Ke(a[0]),s=s.slice(a[0].length),!0};if(!r(/^\s*[A-Za-z_.$?@][\w.$?@]*:/,"label"))r(/^[A-Za-z_.$?@][\w.$?@]*(?=\s)/,"label");r(/^\s+/);let n=/^[A-Za-z_.][\w.]*/.exec(s);if(n)e+=se(Wo.has(n[0].toLowerCase())?"dir":"op",n[0]),s=s.slice(n[0].length);while(s){if(r(/^;.*/,"com"))break;if(r(/^"(?:[^"\\]|\\.)*"?|^'(?:[^'\\]|\\.)*'?/,"str"))continue;if(r(/^(?:\$[0-9A-Fa-f]+|0[xX][0-9A-Fa-f]+|[0-9][0-9A-Fa-f]*[hH]|[0-9]+[bBdD]?)(?![\w.$?@])/,"num"))continue;let i=/^[A-Za-z_.$?@][\w.$?@]*/.exec(s);if(i){e+=Xo.has(i[0].toLowerCase())?se("reg",i[0]):Ke(i[0]),s=s.slice(i[0].length);continue}r(/^[^;"'A-Za-z_.$?@0-9]+/)||r(/^./)}return e}var jn=(t)=>t.split(`
`).map(qo).join(`
`);var Wn=`// assert(x) prints x with its place and returns to the monitor when x is 0.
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
`;var Xn=`// Characters of the RK86: digits, Latin capitals and small letters (which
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
`;var qn=`#pragma once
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
`;var Yn=`// The Radio-86RK: monitor calls, screen, keyboard.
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
`;var Gn=`#pragma once
#define bool _Bool
#define true 1
#define false 0
`;var Vn=`#pragma once
typedef unsigned size_t;
typedef int ptrdiff_t;
#define NULL ((void *)0)
#define offsetof(type, field) ((unsigned)&((type *)0)->field)
`;var Zn=`#pragma once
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
`;var Jn=`// Console output and input through the monitor. "\\n" becomes CR LF.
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
`;var Qn=`#pragma once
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
`;var ti=`#pragma once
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
`;var ei=`// The smallest program: straight to the monitor, no library code.
#include <rk86.h>

void main() {
    rk_puts("\\r\\nHELLO, WORLD!\\r\\nПРИВЕТ, МИР!\\r\\n");
}
`;var si=`// Lantern: find the keys (K) in a dark maze, then reach the exit (E).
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
`;var ri=`// Register variables, inline assembler and functions with a register interface.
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
`;var ii=`// Snake: arrow keys steer, AR2 quits (F5 in the emulator). Draws straight into the screen memory.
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
`;var oi=`// Tally: a spreadsheet. Arrows move, typing fills a cell, ENTER keeps it.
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
`;var fa={"assert.h":Wn,"ctype.h":Xn,"limits.h":qn,"rk86.h":Yn,"stdarg.h":Kn,"stdbool.h":Gn,"stddef.h":Vn,"stdint.h":Zn,"stdio.h":Jn,"stdlib.h":Qn,"string.h":ti},Is={hello:ei,snake:ii,lantern:si,tally:oi,sieve:ni,registers:ri},ua={read(t){let e=fa[t];return e===void 0?void 0:{file:`/lib/${t}`,text:e}}};function ha(t){let e=performance.now();try{return{output:Un(t,"source.c",{reader:ua}),error:null,errorLine:null,ms:performance.now()-e}}catch(s){return{output:null,error:s instanceof Ft?s.toString():s.message,errorLine:Pn(t,"source.c",s),ms:performance.now()-e}}}var pa=(t)=>t.toString(16).padStart(2,"0").toUpperCase(),zs=(t)=>t.toString(16).padStart(4,"0").toUpperCase();function da(t,e){let s=[];for(let r=0;r<t.length;r+=16){let n=[...t.slice(r,r+16)],i=n.map((o)=>o>=32&&o<127?String.fromCharCode(o):".").join("");s.push(`${zs(e+r)}  ${n.map(pa).join(" ").padEnd(47)}  ${i}`)}return s.join(`
`)}var ai="rk86cc-playground-source",fi="rk86cc-playground-theme";function ma(){try{return localStorage.getItem(fi)==="light"?"light":"dark"}catch{return"dark"}}function ga(t){try{localStorage.setItem(fi,t)}catch{}}var ci=(t)=>document.body.classList.toggle("theme-light",t==="light");function ka(t,e){let s=null;return()=>{if(s!==null)clearTimeout(s);s=setTimeout(t,e())}}function ba(t){let e="";for(let s of t)e+=String.fromCharCode(s);return btoa(e)}var _a=window.rk86ccEmulatorUrl??"https://rk86.ru/index.html",ui="rk86cc-handoff:",xa=36e5;function va(){try{let t=Date.now();for(let e=localStorage.length-1;e>=0;e--){let s=localStorage.key(e);if(!s?.startsWith(ui))continue;try{let{ts:r}=JSON.parse(localStorage.getItem(s)??"{}");if(!r||t-r>xa)localStorage.removeItem(s)}catch{localStorage.removeItem(s)}}}catch{}}var ya=()=>globalThis.crypto?.randomUUID?.()??`${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;function li(){let t=(F)=>document.getElementById(F),e=t("source"),s=t("source-colors").firstElementChild,r=t("asm"),n=t("error-line"),i=t("error"),o=t("status"),a=t("bytes"),c=t("run"),l=t("download"),f=t("download-format"),u=t("example"),p=t("reset"),h=t("theme"),m=t("confirm-modal"),k=t("confirm-message"),w=t("confirm-ok"),b=t("confirm-cancel"),d=null,_=(F)=>(k.textContent=F,m.hidden=!1,w.focus(),new Promise((S)=>d=S)),g=(F)=>{m.hidden=!0;let S=d;d=null,S?.(F)};w.addEventListener("click",()=>g(!0)),b.addEventListener("click",()=>g(!1)),m.addEventListener("click",(F)=>F.target===m&&g(!1)),window.addEventListener("keydown",(F)=>{if(m.hidden)return;if(F.key==="Escape")g(!1);if(F.key==="Enter")g(!0)});let A=()=>{s.style.transform=`translate(${-e.scrollLeft}px, ${-e.scrollTop}px)`,n.style.transform=`translateY(${-e.scrollTop}px)`},O=()=>{s.innerHTML=Bn(e.value)+`
`,A()};e.addEventListener("scroll",A),ci(ma()),h.addEventListener("click",()=>{let F=document.body.classList.contains("theme-light")?"dark":"light";ci(F),ga(F)});let q=async(F,S)=>{if(e.value!==F&&!await _(`Replace the editor contents with ${S}? Your current edits will be lost.`))return;e.value=F,O(),J(),e.focus()};p.addEventListener("click",()=>void q(Is.hello,"the hello example"));for(let F of Object.keys(Is)){let S=document.createElement("option");S.value=F,S.textContent=`${F}.c`,u.append(S)}u.addEventListener("change",async()=>{let F=u.value;if(u.value="",F)await q(Is[F],`examples/${F}.c`)});let at=null,j=(F,S,C="application/octet-stream")=>{let M=URL.createObjectURL(new Blob([S],{type:C})),U=document.createElement("a");U.href=M,U.download=F,document.body.appendChild(U),U.click(),U.remove(),setTimeout(()=>URL.revokeObjectURL(M),1e3)};l.addEventListener("click",()=>{let F=f.value,S="rk86cc-playground";if(F==="c")return j("rk86cc-playground.c",e.value,"text/plain");let C=at?.output;if(!C)return;if(F==="asm")return j("rk86cc-playground.asm",C.asm,"text/plain");if(F==="lst")return j("rk86cc-playground.lst",C.listing(),"text/plain");if(F==="bin"||F==="rk"||F==="rkr"||F==="pki"||F==="gam")j(`rk86cc-playground.${F}`,C.file(F))}),e.value=localStorage.getItem(ai)??Is.hello,c.addEventListener("click",()=>{let F=at?.output;if(!F)return;let S=`data:;name=rk86cc-playground.rk;base64,${ba(F.file("rk"))}`,C=new URL(_a,location.href);if(C.origin===location.origin){va();let M=ya();try{localStorage.setItem(ui+M,JSON.stringify({ts:Date.now(),url:S}))}catch(U){alert(`localStorage is unavailable, so the program cannot go to the emulator: ${U.message}`);return}C.searchParams.set("handoff",M)}else C.searchParams.set("run",S);window.open(C.toString(),"_blank","noopener")});let J=()=>{let F=ha(e.value);at=F;let{output:S,error:C}=F;if(S)r.innerHTML=jn(S.asm);else r.textContent="(no output)";let M=S?.warnings??[];i.textContent=C??M.join(`
`),n.hidden=F.errorLine===null,n.style.setProperty("--line",String(F.errorLine??1)),i.hidden=!C&&M.length===0,i.classList.toggle("warning",!C);let U=[`${F.ms.toFixed(1)} ms`];if(S)U.push(`${S.code.length} bytes, ${zs(S.start)}h–${zs(S.start+S.code.length-1)}h, variables up to ${zs(S.end-1)}h`);if(M.length)U.push(`${M.length} warning${M.length===1?"":"s"}`);o.textContent=U.join(" · "),a.textContent=S?da(S.code,S.start):"",a.hidden=!S,c.disabled=!S,localStorage.setItem(ai,e.value)},rt=ka(J,()=>Math.max(150,at?.ms??0));e.addEventListener("input",()=>{O(),rt()}),O(),J()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",li);else li();
