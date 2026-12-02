import*as fs from"node:fs";
const V="#VALUE!",N="#N/A",R="#REF!",D="#DIV/0!",U="#NUM!",C="#CIRC!",M="#NAME?",I=Math.min,A=Math.max,er=v=>v&&v.e,pn=v=>typeof v=="number",ps=v=>typeof v=="string",pb=v=>typeof v=="boolean";
const tn=v=>{if(pn(v))return v;if(pb(v))return v?1:0;if(v==null)return 0;if(er(v))throw v;let s=v.trim();if(!/^[+-]?\d*\.?\d+([eE][+-]?\d+)?%?$/.test(s))throw V;let n=+s.replace("%","");return/%$/.test(s)?n/100:n};
const tt=v=>{if(ps(v))return v;if(v==null)return"";if(pb(v))return v?"TRUE":"FALSE";if(er(v))throw v;return""+ +v.toPrecision(15)};
const tb=v=>{if(pb(v))return v;if(pn(v))return v!==0;if(v==null)return false;if(er(v))throw v;return/^true$/i.test(v)?true:/^false$/i.test(v)?false:(()=>{throw V})()};
const rk=v=>pn(v)?0:ps(v)?1:2,nd=a=>{if(!a.length)throw V};
const cmp=(a,b)=>{if(er(a))throw a;if(er(b))throw b;a??=pn(b)?0:ps(b)?"":false;b??=pn(a)?0:ps(a)?"":false;let t=rk(a),u=rk(b);if(t-u)return t-u;if(t==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const fi=r=>{if(!isFinite(r))throw U;return r};
function tok(s){let t=[];for(let m of s.matchAll(/\d+\.?\d*|"(?:[^"]|"")*"|(\$?([A-Za-z])\$?(\d+))(?![\w.(])|[_A-Za-z][\w.]*|<>|<=|>=|\S/g)){let x=m[0];if(m[1])t.push(["r",m[2].charCodeAt(0)&31,+m[3]]);else if(/\d/.test(x[0]))t.push(["n",+x]);else if(x[0]=='"')t.push(["s",x.slice(1,-1).replace(/""/g,'"')]);else if(/\w/.test(x[0]))t.push(["w",x]);else t.push(["o",x])}return t}
let K=[],J=0,RF=[],MR;
const vl=x=>Array.isArray(x)?x[0]=="c"?cv(x[1],x[2]):(()=>{throw V})():x;
function pe(b,on){let t=K[J++],n,m=null,k=t[0];if(k=="n"|k=="s")n=t[1];else if(k=="r"){n=["c",t[1],t[2],t[1],t[2]];if(K[J]&&K[J][0]=="o"&&K[J][1]==":"){K[J++];let u=K[J++];n=["g",I(t[1],u[1]),I(t[2],u[2]),A(t[1],u[1]),A(t[2],u[2])]}m=n;RF.push(n);if(!on)n=0}else if(k=="w"){let w=t[1].toUpperCase();if(w=="TRUE"||w=="FALSE")n=w=="TRUE";else if(K[J]&&K[J][0]=="o"&&K[J][1]=="("){K[J++];n=call(w,on)}else{if(on)throw M;n=0}}else if(t[1]=="("){n=pe(0,on);K[J++]}else{let v=vl(pe(50,on));n=!on?0:t[1]=="-"?-tn(v):v}for(;;){let t=K[J];if(!t||t[0]!="o")break;let o=t[1],p="=<><=>=".includes(o)?10:o=="&"?20:o=="+"||o=="-"?30:o=="*"||o=="/"?40:o=="^"?50:o=="%"?60:0;if(p<=b)break;m=null;K[J++];n=ap(o,n,o=="%"?0:pe(p,on),on)}MR=m;return n}
function ap(o,a,b,on){if(!on)return 0;a=vl(a);b=vl(b);if(o=="&")return tt(a)+tt(b);if("=<><=>=".includes(o)){let c=cmp(a,b);return eval("c"+({"=":"==","<>":"!="}[o]||o)+"0")}let x=tn(a),y=tn(b);if(o=="%")return x/100;if(o=="^"){if(x==0&&y<=0)throw y==0?U:D;return fi(x**y)}if(o=="/"&&y==0)throw D;return fi(o=="+"?x+y:o=="-"?x-y:o=="*"?x*y:x/y)}
function call(w,on){let a=[],s;for(;K[J][1]!=")";){s=J;pe(0,false);a.push([MR,s]);if(K[J][1]==",")K[J++]}K[J++];if(!on)return 0;let h=F[w];if(!h)throw M;return h(a)}
const ra=t=>t[0]||(J=t[1],pe(0,true));
const va=t=>vl(ra(t));
const gi=t=>Math.trunc(tn(va(t)));
let cells={},memo={},circ={};
const cv=(c,r)=>{let k=c*1000+r;if(k in memo)return memo[k];let cl=cells[k];if(!cl)return null;if(!cl.k)return cl.v;if(circ[k])return{e:C};let K0=K,J0=J,v;K=cl.k;J=0;try{v=vl(pe(0,true))}catch(e){v=ps(e)?{e}:e}K=K0;J=J0;memo[k]=v;return v};
const ks=x=>{let[a,b,e,f]=x.slice(1),o=[];for(let r=b;r<=f;r++)for(let c=a;c<=e;c++)o.push(c*1000+r);return o};
const rc=x=>Array.isArray(x)?ks(x).map(q=>cv(q/1000|0,q%1000)):null;
const lk=(v,cs,k)=>{let b=-1,w=rk(v);for(let i=0;i<cs.length;i++){let x=cs[i];if(x==null||er(x)||rk(x)!==w)continue;let c=cmp(x,v);if(k==0){if(c==0)return i}else if(k==1?c>0:c<0)break;else b=i}return b};
const dfs=(x,t,s)=>{if(circ[t])return;for(let m of cells[x].r)for(let y of ks(m)){if(!cells[y]?.k)continue;if(y==t){circ[t]=1;return}if(!s[y]){s[y]=1;dfs(y,t,s)}}};
function agg(a,k){nd(a);let s=[];for(let x of a){let y=ra(x),cs=rc(y);if(cs){for(let v of cs){if(er(v))throw v;if(pn(v))s.push(v)}}else s.push(tn(y))}let t=s.reduce((a,b)=>a+b,0);if(k<2)fi(t);if(k==0)return t;if(k==1){if(!s.length)throw D;return t/s.length}return s.length?(k==2?I(...s):A(...s)):0}
function ymd(a,k){if(a.length!=1)throw V;let n=gi(a[0]);if(!(n>=61&&n<=2958465))throw U;let d=new Date((n-25569)*864e5);return+d.toISOString().slice(0,10).split("-")[k]}
function lr(a,l){if(!a.length||a.length>2)throw V;let t=tt(va(a[0])),n=1;if(a.length>1)n=gi(a[1]);if(n<0)throw V;return l?t.slice(0,n):t.slice(t.length-n)}
const vt=a=>{let v=va(a[0]);if(er(v))throw v;if(v==null)throw N;let t=a[1][0];if(!t)throw V;return[v,t,t.slice(1)]};
const F={SUM:a=>agg(a,0),AVERAGE:a=>agg(a,1),MIN:a=>agg(a,2),MAX:a=>agg(a,3),
COUNT:a=>{nd(a);let n=0;for(let x of a){let y;try{y=ra(x)}catch(e){continue}let cs=rc(y);if(cs){for(let v of cs)if(pn(v))n++}else if(pn(y)||pb(y))n++;else if(ps(y))try{tn(y);n++}catch(e){}}return n},
IF:a=>{if(a.length<2||a.length>3)throw V;let c=tb(va(a[0]));return c?va(a[1]):a.length>2?va(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)throw V;let q=vt(a),v=q[0],t=q[2],col=gi(a[2]),ap=a.length>3?tb(va(a[3])):true;if(col<1)throw V;if(col>t[2]-t[0]+1)throw R;let p=lk(v,rc(["g",t[0],t[1],t[0],t[3]]),ap?1:0);if(p<0)throw N;return cv(t[0]+col-1,t[1]+p)},
INDEX:a=>{if(a.length<2||a.length>3)throw V;let t=a[0][0];if(!t)throw V;let q=t.slice(1),row,col,n=gi(a[1]),h=q[3]-q[1]+1,w=q[2]-q[0]+1;if(a.length==2){if(h==1&&w>1)col=n,row=1;else row=n,col=1}else row=n,col=gi(a[2]);if(row<1||col<1)throw V;if(row>h||col>w)throw R;return cv(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(a.length<2||a.length>3)throw V;let q=vt(a),v=q[0],t=q[2],ty=1,n;if(a.length>2)ty=(n=gi(a[2]))>0?1:n<0?-1:0;if(t[3]>t[1]&&t[2]>t[0])throw N;let p=lk(v,rc(q[1]),ty);if(p<0)throw N;return p+1},
CONCAT:a=>{nd(a);let s="";for(let x of a){let y=ra(x),cs=rc(y);if(cs){for(let v of cs)s+=tt(v)}else s+=tt(y)}return s},
LEFT:a=>lr(a,true),RIGHT:a=>lr(a,false),
LEN:a=>{if(a.length!=1)throw V;return tt(va(a[0])).length},
DATE:a=>{if(a.length!=3)throw V;let y=gi(a[0]),m=gi(a[1]),d=gi(a[2]);if(y<1900||y>9999)throw U;let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))throw U;return s},
YEAR:a=>ymd(a,0),MONTH:a=>ymd(a,1),DAY:a=>ymd(a,2)};
const{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OU="/output"}=process.env;
for(let id of fs.readdirSync(IN)){let lines=(fs.readFileSync(IN+"/"+id+"/workbook.txt")+"").split("\n").slice(0,-1);cells={};memo={};circ={};let ord=[];for(let ln of lines){let[ref,ct]=ln.split("\t"),c=ref.charCodeAt(0)&31,r=+ref.slice(1),k=c*1000+r;if(ct[0]=="="){K=tok(ct.slice(1));J=0;RF=[];pe(0,false);cells[k]={r:RF,k:K};ord.push([ref,c,r]);continue}cells[k]={v:ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+\.?\d*$/.test(ct)?+ct:ct)}}for(let k in cells)cells[k].k&&dfs(+k,+k,{[+k]:1});let out="";for(let o of ord){let v=cv(o[1],o[2]);out+=o[0]+"\t"+(v==null?0:pn(v)?v:ps(v)?'"'+v+'"':pb(v)?v?"TRUE":"FALSE":v.e)+"\n"}fs.mkdirSync(OU+"/"+id,{recursive:true});fs.writeFileSync(OU+"/"+id+"/values.txt",out)}
