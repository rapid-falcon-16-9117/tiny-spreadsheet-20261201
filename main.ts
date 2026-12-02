import{readdirSync as A,readFileSync as B,writeFileSync as C,mkdirSync as D}from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR,O=E.MAKEFUN_OUTPUT_DIR;
const VE={e:'#VALUE!'},NA={e:'#N/A'},RF={e:'#REF!'},NM={e:'#NUM!'},DV={e:'#DIV/0!'},NP={e:'#NAME?'},CC={e:'#CIRC!'};
const T=v=>{throw v};
const fin=x=>isFinite(x)?x:NM;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>v===+v?v:v==null?0:v&&v.e?T(v):typeof v=='boolean'?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):T(VE);
const Q=v=>typeof v=='string'?v:v==null?'':v&&v.e?T(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+Number(v.toPrecision(15));
const J=v=>typeof v=='boolean'?v:v&&v.e?T(v):v==null?false:typeof v=='number'?!!v:(m=v.toUpperCase())==='TRUE'?true:m==='FALSE'?false:T(VE);
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const ord=(a,b)=>{let x=rk(a),y=rk(b);if(a===null){a=y?y===1?'':false:0;x=rk(a)}if(b===null){b=x?x===1?'':false:0;y=rk(b)}if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const TK=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function wb(text){
  const at={},fo=[];
  const parse=(s,nl)=>{
    const t=[];let x;
    TK.lastIndex=0;
    while(TK.lastIndex<s.length&&(x=TK.exec(s))){
      if(x[1]||x[2])t.push(['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')]);
      else if(x[3])t.push(['R',x[3]]);
      else if(x[4])t.push(['w',x[4].toUpperCase()]);
      else t.push(x[5]);
    }
    let i=0;
    const O=v=>t[i]===v;
    const B=(n,o)=>()=>{let a=n();while(o.includes(t[i])){const e=t[i++],l=a,r=n();a=()=>bn(e,l(),r())}return a};
    const ng=(a,o)=>()=>{let v=a();return o=='+'?v:(v=N(v))===0?0:-v};
    const P=()=>{
      const e=t[i++];
      if(e[0]==='l')return()=>e[1];
      if(e[0]==='R'){const v=e[1].replaceAll('$','').split(':'),a=co(v[0]),b=co(v[1]||v[0]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],f=v[1]?()=>VE:()=>val(q[0],q[1]);nl.push(f.r=q);return f}
      if(e[0]==='w'){
        if(O('(')){
          i++;
          const a=[];
          if(!O(')')){a.push(C());while(O(',')){i++;a.push(C())}}
          i++;
          return()=>F[e[1]]?F[e[1]](a):NP;
        }
        return()=>e[1]==='TRUE'?true:e[1]==='FALSE'?false:NP;
      }
      if(e[0]==='('){const a=C();i++;return a}
      throw 0;
    };
    const U=()=>O('-')||O('+')?((o)=>ng(U(),o))(t[i++]):P();
    const Y=()=>{let a=U();while(O('%')){i++;const p=a;a=()=>N(p())/100}return a};
    const Pw=B(Y,'^'),R=B(Pw,'*/'),S=B(R,'+-'),K=B(S,'&'),C=B(K,'<>=<=');
    const r=C();
    return r;
  };
  for(const l of text.trim().split('\n')){
    const[g,s]=l.split('\t'),x={k:g,c:g.charCodeAt(0)-64,r:+g.slice(1),f:s[0]==='='};
    if(x.f){const nl=[];x.a=parse(s.slice(1),nl);x.nl=nl;fo.push(x)}
    else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s==+s?+s:s;
    at[x.r*32+x.c]=x;
  }
  const ci=new Set();
  for(const f of fo){const s=new Set(),R=w=>{for(const q of w.nl)for(const h of fo)if(h.c>=q[0]&&h.c<=q[2]&&h.r>=q[1]&&h.r<=q[3]&&!s.has(h)){if(h===f)return 1;s.add(h);if(R(h))return 1}};if(R(f))ci.add(f)}
  const val=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return CC;if(x.v===undefined)try{x.v=x.a()??0}catch(e){x.v=e}return x.v};
  const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
  const ns=a=>a.flatMap(t=>t.r?cl(t.r).filter(v=>{if(v&&v.e)T(v);return v===+v}):[N(t())]);
  const lk=(v,l,t)=>{let f=-1;const y=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x&&x.e||rk(x)!==y)continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
  const W=t=>N(t())|0;
  const sd=(a,l)=>{const t=Q(a[0]());const n=a[1]?W(a[1]):1;if(n<0)T(VE);return l?t.slice(0,n):n===0?'':t.slice(-n)};
  const pt=(a,k)=>{let n=Math.floor(N(a[0]()));if(n<61||n>2958465)T(NM);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
  const Ag=f=>a=>f(ns(a));
  const F={__proto__:null,
    SUM:Ag(x=>fin(x.reduce((p,q)=>p+q,0))),
    AVERAGE:Ag(x=>x.length?fin(x.reduce((p,q)=>p+q,0)/x.length):T(DV)),
    MIN:Ag(x=>x.length?Math.min(...x):0),
    MAX:Ag(x=>x.length?Math.max(...x):0),
    COUNT:a=>{let n=0;for(const t of a){const q=t.r;if(q){for(const v of cl(q))if(v===+v)n++;continue}const v=t();if(v===+v||typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++}return n},
    IF:a=>{const c=J(a[0]());return c?a[1]():a[2]?a[2]():false},
    VLOOKUP:a=>{const v=a[0]();if(v&&v.e)T(v);if(v===null)T(NA);const q=a[1].r;if(!q)T(VE);const c=W(a[2]);const p=a[3]?J(a[3]()):true;if(c<1)T(VE);if(c>q[2]-q[0]+1)T(RF);const k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)T(NA);return val(q[0]+c-1,q[1]+k)},
    INDEX:a=>{const q=a[0].r;if(!q)T(VE);let r=W(a[1]),c=a[2]?W(a[2]):1;if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T(VE);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T(RF);return val(q[0]+c-1,q[1]+r-1)},
    MATCH:a=>{const v=a[0]();if(v&&v.e)T(v);if(v===null)T(NA);const q=a[1].r;if(!q)T(VE);const t=a[2]?Math.sign(W(a[2])):1;if(q[1]!==q[3]&&q[0]!==q[2])T(NA);const k=lk(v,cl(q),t);return k<0?T(NA):k+1},
    CONCAT:a=>{let s='';for(const t of a){const q=t.r;for(const v of q?cl(q):[t()])s+=Q(v)}return s},
    LEFT:a=>sd(a,1),
    RIGHT:a=>sd(a,0),
    LEN:a=>{return Q(a[0]()).length},
    DATE:a=>{const[y,m,d]=a.map(W);if(y<1900||y>9999)T(NM);const s=Date.UTC(y,m-1,1)/864e5+25569+d-1;return s>=61&&s<=2958465?s:T(NM)},
    YEAR:a=>pt(a,0),
    MONTH:a=>pt(a,1),
    DAY:a=>pt(a,2)};
  function bn(o,a,b){
    if(o==='&')return Q(a)+Q(b);
    if('<=>'.includes(o[0])){if(a&&a.e)T(a);if(b&&b.e)T(b);const x=ord(a,b);return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}
    const x=N(a),y=N(b);
    if(o==='+')return fin(x+y);
    if(o==='-')return fin(x-y);
    if(o==='*')return fin(x*y);
    if(o==='/')return y?fin(x/y):T(DV);
    if(x===0&&y<=0)T(y?DV:NM);
    const p=Math.pow(x,y);
    return isNaN(p)?T(NM):fin(p);
  }
  const fm=v=>v&&v.e?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':v+'';
  return fo.map(x=>x.k+'\t'+fm(val(x.c,x.r))+'\n').join('');
}
for(const id of A(I)){D(O+'/'+id,{recursive:true});C(O+'/'+id+'/values.txt',wb(B(I+'/'+id+'/workbook.txt','utf8')));}
