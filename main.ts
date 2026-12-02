import*as fs from"node:fs"
class E extends Error{}
const M=Math,fl=M.floor,F=c=>{throw new E(c)}
const[D0,VA,RF,NM,NA,NU]="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM!".split(" ")
let C,Mo,K
const rf=(c,r)=>String.fromCharCode(64+c)+r,isE=v=>v instanceof E,mk=(f,r)=>{f.r=r;return f}
const RE2=/\s*(\d+(?:\.\d+)?|"(?:[^"]|"")*"|<>|<=|>=|\$?[A-Za-z]\$?\d+(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|\S)/g
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5}
const OP={"+":(x,y)=>x+y,"-":(x,y)=>x-y,"*":(x,y)=>x*y,"/":(x,y)=>y===0?F(D0):x/y,"^":(x,y)=>x===0&&y===0?F(NU):x===0&&y<0?F(D0):M.pow(x,y)}
const te=n=>{try{return[n(),null]}catch(e){if(isE(e))return[null,e];throw e}}
const un=(op,u)=>()=>{const v=u();if(op==="+")return v;const y=N(v);return op==="%"?y/100:y===0?0:-y}
const bin=(op,L,R)=>()=>{const[l,le]=te(L),[r,re]=te(R);if(le||re)throw le||re;if(op==="&")return T(l)+T(r);if(PR[op]===1){const c=cmp(l,r);return[c===0,c!==0,c<0,c>0,c<=0,c>=0][Object.keys(PR).indexOf(op)]}const o=OP[op](N(l),N(r));return isFinite(o)?o:F(NU)}
const parse=s=>{const t=[...s.matchAll(RE2)].map(m=>m[1]),deps=[];let i=0;const ex=mn=>{let L=pr();for(;;){const x=t[i],p=PR[x];if(!p||p<mn)break;i++;L=bin(x,L,ex(p+1))}return L},pr=()=>{const x=t[i];let n;if(x==="-"||x==="+"){i++;n=un(x,pr())}else{const w=t[i++],w2=w.replace(/\$/g,"");if(w[0]==='"')n=()=>w.slice(1,-1).replace(/""/g,'"');else if(/\d/.test(w[0]))n=()=>+w;else if(/^[A-Z]\d+$/.test(w2)){const c1=w2.charCodeAt(0)-64,r1=+w2.slice(1);if(t[i]===":"){i++;const b=t[i++].replace(/\$/g,""),bc=b.charCodeAt(0)-64,br=+b.slice(1),bd=[c1<bc?c1:bc,r1<br?r1:br,c1>bc?c1:bc,r1>br?r1:br];deps.push(...refs(bd));n=mk(()=>F(VA),bd)}else{const s1=rf(c1,r1);deps.push(s1);n=mk(()=>val(s1),[c1,r1,c1,r1])}}else if(/^[A-Za-z_]/.test(w)){const W=w.toUpperCase();if(W==="TRUE")n=()=>true;else if(W==="FALSE")n=()=>false;else if(t[i]==="("){i++;const a=[];if(t[i]!==")")do{a.push(ex(1))}while(t[i]===","&&++i);i++;const f=FN[W];n=()=>f?f(a):F(NM)}else n=()=>F(NM)}else{n=ex(1);i++}}while(t[i]==="%"){i++;n=un("%",n)}return n};return[ex(1),deps]}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>{if(v===null)return 0;if(typeof v!=="string")return typeof v==="boolean"?v?1:0:v;const m=NR.exec(v);if(!m)F(VA);return parseFloat(m[1])/(m[2]?100:1)}
const T=v=>{if(v===null)return"";if(typeof v!=="number")return typeof v==="boolean"?v?"TRUE":"FALSE":v;return String(Number(v.toPrecision(15)))}
const B=v=>typeof v==="boolean"?v:v===null?false:typeof v==="number"?v!==0:v.toUpperCase()==="TRUE"||(v.toUpperCase()==="FALSE"?false:F(VA))
const I=v=>M.trunc(N(v))
const RK={number:0,string:1,boolean:2},df=o=>o===null?0:typeof o==="number"?0:typeof o==="string"?"":false
const cmp=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);if(typeof a!==typeof b)return RK[typeof a]-RK[typeof b];if(typeof a!=="string")return a<b?-1:a>b?1:0;const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
const raw=r=>{if(r in Mo)return Mo[r];const c=C[r];let v=null;if(c)if(!c.n)v=c.v;else if(K[r])v=new E("#CIRC!");else try{v=c.n()??0}catch(e){if(!isE(e))throw e;v=e}Mo[r]=v;return v}
const val=r=>{const v=raw(r);if(isE(v))throw v;return v}
const refs=b=>{const o=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)o.push(rf(c,r));return o}
const eachC=(x,f)=>{for(const r of refs(x.r))f(raw(r))}
const look=(v,L,ty)=>{let f=-1;for(let i=0;i<L.length;i++){const c=L[i];if(c===null||isE(c)||typeof c!==typeof v)continue;const d=cmp(c,v);if(ty===0&&!d)return i;if(ty!==0){if(ty===1?d>0:d<0)break;f=i}}return f}
const agg=(a,md)=>{let s=0,n=0,b=null;const add=x=>{s+=x;n++;if(b===null||(md===2?x<b:x>b))b=x};for(const x of a){if(x.r)eachC(x,v=>{if(isE(v))throw v;if(typeof v==="number")add(v)});else add(N(x()))}return md===0?(isFinite(s)?s:F(NU)):md===1?(!n?F(D0):isFinite(s/n)?s/n:F(NU)):b===null?0:b}
const dp=(a,k)=>{const s=fl(N(a[0]())),z=s+693899,e=fl(z/146097),doe=z-e*146097,q=fl((doe-fl(doe/1460)+fl(doe/36524)-fl(doe/146096))/365),dy=doe-(365*q+fl(q/4)-fl(q/100)),mp=fl((5*dy+2)/153),d=dy-fl((153*mp+2)/5)+1,m=mp<10?mp+3:mp-9;return s<61||s>2958465?F(NU):k===0?q+e*400+(m<=2):k===1?m:d}
const lkP=a=>{const v=a[0]();return v===null?F(NA):!a[1].r?F(VA):[v,a[1].r]}
const lr=(a,left)=>{const s=T(a[0]()),n=a.length===2?I(a[1]()):1;return n<0?F(VA):left?s.slice(0,n):n===0?"":s.slice(-n)}
const FN={
SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>{let n=0;for(const x of a){if(x.r)eachC(x,v=>{if(typeof v==="number")n++});else{const[v,e]=te(x);if(!e){if(v!==null&&typeof v!=="string")n++;else if(typeof v==="string")try{N(v);n++}catch{}}}}return n},
IF:a=>B(a[0]())?a[1]():a.length===3?a[2]():false,
VLOOKUP:a=>{const[v,[c1,r1,c2,r2]]=lkP(a),col=I(a[2]()),ap=a.length===4?B(a[3]()):true;if(col<1)F(VA);if(col>c2-c1+1)F(RF);const h=look(v,refs([c1,r1,c1,r2]).map(raw),ap?1:0);return h<0?F(NA):val(rf(c1+col-1,r1+h))},
INDEX:a=>{if(!a[0].r)F(VA);const[c1,r1,c2,r2]=a[0].r,L2=a.length===2,w=L2&&r1===r2&&c2>c1,row=L2?(w?1:I(a[1]())):I(a[1]()),col=L2?(w?I(a[1]()):1):I(a[2]());if(row<1||col<1)F(VA);return row>r2-r1+1||col>c2-c1+1?F(RF):val(rf(c1+col-1,r1+row-1))},
MATCH:a=>{const[v,[c1,r1,c2,r2]]=lkP(a),ty=a.length===3?M.sign(I(a[2]())):1;if(r2>r1&&c2>c1)F(NA);const h=look(v,refs(a[1].r).map(raw),ty);return h<0?F(NA):h+1},
CONCAT:a=>{let s="";for(const x of a){if(x.r)eachC(x,v=>{if(isE(v))throw v;s+=T(v)});else s+=T(x())}return s},
LEFT:a=>lr(a,1),RIGHT:a=>lr(a,0),LEN:a=>T(a[0]()).length,
DATE:a=>{const y=I(a[0]()),m=I(a[1]()),d=I(a[2]()),t=y*12+m-1,ny=fl(t/12),nm=t-ny*12+1,Y=nm<=2?ny-1:ny,e=fl(Y/400),q=Y-e*400,s=e*146097+q*365+fl(q/4)-fl(q/100)+fl((153*(nm>2?nm-3:nm+9)+2)/5)+d-1-693899;return s<61||s>2958465?F(NU):s},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)}
const book=text=>{C={};Mo={};const ord=[];for(const ln of text.split("\n")){if(!ln)continue;const[r,b]=ln.split("\t");if(b[0]==="="){const[n2,d2]=parse(b.slice(1));C[r]={n:n2,d:d2};ord.push(r)}else C[r]={v:b[0]==="'"?b.slice(1):b==="TRUE"?true:b==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(b)?+b:b}}const g={};for(const r in C){const c=C[r];if(c.n)g[r]=c.d.filter(t=>C[t]?.n)}K={};const ix={},lw={},on={},st=[];let cn=0;const vis=v=>{const gv=g[v];ix[v]=lw[v]=cn++;st.push(v);on[v]=1;for(const w of gv){if(!(w in ix)){vis(w);lw[v]=M.min(lw[v],lw[w])}else if(on[w])lw[v]=M.min(lw[v],ix[w])}if(lw[v]===ix[v]){const sc=[];let w;do{w=st.pop();on[w]=0;sc.push(w)}while(w!==v);if(sc.length>1||gv.includes(v))for(const m of sc)K[m]=1}};for(const v in g)if(!(v in ix))vis(v);return ord.map(r=>{const v=raw(r);return r+"\t"+(isE(v)?v.message:typeof v==="boolean"?v?"TRUE":"FALSE":typeof v==="string"?JSON.stringify(v):String(v))+"\n"}).join("")}
const{MAKEFUN_INPUT_DIR:iD="/input",MAKEFUN_OUTPUT_DIR:oD="/output"}=process.env
for(const id of fs.readdirSync(iD).sort()){const d=oD+"/"+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+"/values.txt",book(fs.readFileSync(iD+"/"+id+"/workbook.txt","utf8")))}
