import f from'node:fs';
let q,V;
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const e=c=>({e:c}),X=v=>v&&v.e!=null;
const Q=/^ *([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?) *(%)? *$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?+v:(q=Q.exec(v))?+q[1]/(q[2]?100:1):e(1);
const T=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?!!v:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:e(1);
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const d=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const O=(a,b)=>{a=a??d(b);b=b??d(a);let x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const L=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){let x=l[j];if(x===null||X(x)||k(x)!=k(v))continue;let o=O(x,v);if(t==0){if(o==0)return j}else if(t==1?o<=0:o>=0)f=j;else break}return f};
const I=a=>{let v=N(ev(a));return X(v)?v:Math.trunc(v)};
const Z=x=>Number.isFinite(x)?x:e(5);
const J=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const A=n=>{let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(V(c,r));return o};
const P=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]{1,2}|[-+*/^&%(),]))/g;
const z=s=>{let o=[];s.replace(P,(m,a,b,c,d,f)=>o.push(a?[0,+a]:b?[1,b.slice(1,-1).replaceAll('""','"')]:c?[2,c.replaceAll('$','')]:d?[3,d.toUpperCase()]:[4,f]));return o};
const p=(s,D)=>{let T=z(s),i=0;
const o=v=>T[i]&&T[i][0]==4&&T[i][1]==v;
const B=(n,ops)=>()=>{let a=n();while(T[i]&&ops.includes(T[i][1])){let v=T[i++][1];a=[7,v,a,n()]}return a};
const Y=()=>{let t=T[i++];if(!t)throw 0;if(t[0]<2)return[0,t[1]];if(t[0]==2){let[a,b]=t[1].split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);let n=b?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];D.push(n);return n}if(t[0]==3){let w=t[1];if(o('(')){i++;let A=[];for(;;){if(o(')'))break;A.push(C());if(!o(','))break;i++}i++;return[4,w,A]}if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];return[3,w]}if(t[1]=='('){let a=C();if(!o(')'))throw 0;i++;return a}throw 0};
const U=()=>{if(o('-')||o('+')){let v=T[i++][1];return[5,v,U()]}return Y()};
const G=()=>{let a=U();while(o('%')){i++;a=[6,a]}return a};
let C=G;for(const q of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])C=B(C,q);
let t=C();if(i<T.length)throw 0;return t};
const bi=(v,a,b)=>{if(v=='&'){let s=T(a),t=T(b);return X(s)?s:X(t)?t:s+t}if('=<>'.includes(v[0])){if(X(a)||X(b))return X(a)?a:b;let o=O(a,b);return v=='='?o==0:v=='<>'?o!=0:v=='<'?o<0:v=='>'?o>0:v=='<='?o<=0:o>=0}let x=N(a),y=N(b);if(X(x)||X(y))return X(x)?x:y;if(v!='^'){if(v=='/')return y==0?e(0):Z(x/y);return Z(v=='+'?x+y:v=='-'?x-y:x*y)}if(x==0&&y==0)return e(5);if(x==0&&y<0)return e(0);let r=x**y;return r!=r?e(5):Z(r)};
const EV=[n=>n[1],n=>V(n[1],n[2]),()=>e(1),()=>e(3),n=>{let f=G[n[1]];return f?f(n[2]):e(3)},n=>{let v=ev(n[2]);if(n[1]=='+')return v;let x=N(v);return X(x)?x:-x||0},n=>{let x=N(ev(n[1]));return X(x)?x:x/100},n=>bi(n[1],ev(n[2]),ev(n[3]))];
const ev=n=>EV[n[0]](n);
const M=a=>{let o=[];for(let n of a){let v=J(n);for(let x of v?A(v):[N(ev(n))]){if(X(x))return x;if(typeof x=='number')o.push(x)}}return o};
const F2=(a,f)=>{let x=M(a);return X(x)?x:f(x)};
const R=x=>x.reduce((s,n)=>s+n,0);
const y=(a,l)=>{if(g(a,1,2))return e(1);let t=T(ev(a[0]));if(X(t))return t;let n=a.length==2?I(a[1]):1;if(X(n))return n;if(n<0)return e(1);return l?t.slice(0,n):t.slice(-n||1/0)};
const H=(a,k)=>{if(g(a,1,1))return e(1);let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return e(5);let d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const g=(a,l,h)=>a.length<l||a.length>h;
const G={
SUM:a=>F2(a,x=>Z(R(x))),
AVERAGE:a=>F2(a,x=>x.length?Z(R(x)/x.length):e(0)),
MIN:a=>F2(a,x=>x.length?Math.min(...x):0),
MAX:a=>F2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let x of a){let v=J(x);if(v){for(let u of A(v))if(typeof u=='number')n++}else{let u=ev(x);n+=u!==null&&!X(N(u))}}return n},
IF:a=>{if(g(a,2,3))return e(1);let c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(g(a,3,4))return e(1);let v=ev(a[0]);if(X(v))return v;if(v===null)return e(4);let n=J(a[1]);if(!n)return e(1);let c=I(a[2]);if(X(c))return c;let u=a.length==4?B(ev(a[3])):true;if(X(u))return u;if(c<1)return e(1);if(c>n[3]-n[1]+1)return e(2);let k=L(v,A([2,n[1],n[2],n[1],n[4]]),u?1:0);return k<0?e(4):V(n[1]+c-1,n[2]+k)},
INDEX:a=>{if(g(a,2,3))return e(1);let n=J(a[0]);if(!n)return e(1);let r=I(a[1]);if(X(r))return r;let c=1;if(a.length==3){c=I(a[2]);if(X(c))return c}else if(n[2]==n[4]&&n[3]>n[1]){c=r;r=1}if(r<1||c<1)return e(1);if(r>n[4]-n[2]+1||c>n[3]-n[1]+1)return e(2);return V(n[1]+c-1,n[2]+r-1)},
MATCH:a=>{if(g(a,2,3))return e(1);let v=ev(a[0]);if(X(v))return v;if(v===null)return e(4);let n=J(a[1]);if(!n)return e(1);let t=1;if(a.length==3){t=I(a[2]);if(X(t))return t;t=Math.sign(t)}if(n[2]!=n[4]&&n[1]!=n[3])return e(4);let k=L(v,A(n),t);return k<0?e(4):k+1},
CONCAT:a=>{let s='';for(let n of a){let v=J(n);for(let x of v?A(v):[ev(n)]){let t=T(x);if(X(t))return t;s+=t}}return s},
LEFT:a=>y(a,1),RIGHT:a=>y(a,0),
LEN:a=>{if(g(a,1,1))return e(1);let t=T(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(g(a,3,3))return e(1);let u=a.map(I);for(let x of u)if(X(x))return x;if(u[0]<1900||u[0]>9999)return e(5);let r=Date.UTC(u[0],u[1]-1,u[2])/864e5+25569;return r>=61&&r<=2958465?r:e(5)},
YEAR:a=>H(a,0),MONTH:a=>H(a,1),DAY:a=>H(a,2)};
const s=v=>X(v)?E[v.e]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
const w=t=>{const at=new Map(),F=[];
for(const l of t.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),u=l.slice(b+1),o=u[0]=='=',x={c,r,f:o,v:u[0]=="'"?u.slice(1):u=='TRUE'?true:u=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u};if(o){x.a=p(u.slice(1),x.n=[]);x.v=void 0}at.set(r*32+c,x);if(o)F.push(x)}
for(const x of F){const o=new Set();for(const n of x.n){if(n[0]==1){const y=at.get(n[2]*32+n[1]);if(y&&y.f)o.add(y)}else for(const y of F)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.add(y)}x.d=o}
for(const x of F){const s=new Set(x.d);for(const y of s){if(y===x){x.c2=1;break}y.d.forEach(z=>s.add(z))}}
V=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.c2)return e(6);if(x.v==null)x.v=ev(x.a)??0;return x.v};
return F.map(x=>String.fromCharCode(64+x.c)+x.r+'\t'+s(V(x.c,x.r))+'\n')};
const ID = process.env.MAKEFUN_INPUT_DIR??'/input';
const OD = process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of f.readdirSync(ID)){let o=OD+'/'+id;f.mkdirSync(o,{recursive:true});f.writeFileSync(o+'/values.txt',w(f.readFileSync(ID+'/'+id+'/workbook.txt','utf8')).join(''))}
