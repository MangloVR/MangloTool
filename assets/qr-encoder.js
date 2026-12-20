"use strict";
//QR-START
const QT=[[16,10,1],[28,16,1],[44,26,1],[64,18,2],[86,24,2],[108,16,4],[124,18,4],[154,22,4],[182,22,5],[216,26,5]],
AP=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]],GE=[],GL=[];
(()=>{let x=1;for(let i=0;i<255;i++){GE[i]=x;GL[x]=i;x<<=1;if(x&256)x^=285}})();
const gm=(a,b)=>a&&b?GE[(GL[a]+GL[b])%255]:0;
function rsEc(d,n){let g=[1];for(let i=0;i<n;i++){const h=Array(g.length+1).fill(0);g.forEach((c,j)=>{h[j]^=c;h[j+1]^=gm(c,GE[i])});g=h}
 const r=Array(n).fill(0);for(const b of d){const f=b^r.shift();r.push(0);if(f)for(let j=0;j<n;j++)r[j]^=gm(g[j+1],f)}return r}
function pen(M){const n=M.length;let p=0,d=0;
 for(let t=0;t<2;t++)for(let a=0;a<n;a++){let run=1;for(let b=1;b<n;b++){const x=t?M[b][a]:M[a][b],y=t?M[b-1][a]:M[a][b-1];if(x==y){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){d+=M[y][x];if(y<n-1&&x<n-1&&M[y][x]==M[y][x+1]&&M[y][x]==M[y+1][x]&&M[y][x]==M[y+1][x+1])p+=3}
 return p+Math.floor(Math.abs(d*20-n*n*10)/(n*n))*10}
const MK=[(r,c)=>(r+c)%2==0,(r,c)=>r%2==0,(r,c)=>c%3==0,(r,c)=>(r+c)%3==0,(r,c)=>((r>>1)+Math.floor(c/3))%2==0,(r,c)=>r*c%2+r*c%3==0,(r,c)=>(r*c%2+r*c%3)%2==0,(r,c)=>((r+c)%2+r*c%3)%2==0];
function qr(text){
 const data=[...new TextEncoder().encode(text)];let v=0;
 for(let i=0;i<10;i++)if(Math.floor((QT[i][0]*8-4-(i<9?8:16))/8)>=data.length){v=i+1;break}
 if(!v)return null;
 const [D,E,B]=QT[v-1],n=17+4*v,bits=[],put=(x,l)=>{for(let i=l-1;i>=0;i--)bits.push((x>>i)&1)};
 put(4,4);put(data.length,v<10?8:16);data.forEach(b=>put(b,8));
 put(0,Math.min(4,D*8-bits.length));while(bits.length%8)bits.push(0);
 for(let p=236;bits.length<D*8;p^=236^17)put(p,8);
 const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));
 const sh=Math.floor(D/B),nl=D%B,blk=[],ecs=[];let o=0;
 for(let i=0;i<B;i++){const l=sh+(i>=B-nl?1:0),d=cw.slice(o,o+l);o+=l;blk.push(d);ecs.push(rsEc(d,E))}
 const fin=[];for(let i=0;i<=sh;i++)blk.forEach(b=>{if(i<b.length)fin.push(b[i])});
 for(let i=0;i<E;i++)ecs.forEach(e=>fin.push(e[i]));
 const M=Array.from({length:n},()=>Array(n).fill(0)),F=Array.from({length:n},()=>Array(n).fill(0));
 const S=(x,y,val)=>{M[y][x]=val?1:0;F[y][x]=1};
 for(let i=0;i<n;i++){S(6,i,i%2==0);S(i,6,i%2==0)}
 const fp=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=cx+dx,y=cy+dy,d=Math.max(Math.abs(dx),Math.abs(dy));if(x>=0&&y>=0&&x<n&&y<n)S(x,y,d!=2&&d!=4)}};
 fp(3,3);fp(n-4,3);fp(3,n-4);
 const A=AP[v-1],L=A.length-1;
 A.forEach((a,i)=>A.forEach((b,j)=>{if(!((i==0&&j==0)||(i==0&&j==L)||(i==L&&j==0)))for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)S(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}));
 const dfm=(X,k,res)=>{const s=(x,y,val)=>{X[y][x]=val?1:0;if(res)F[y][x]=1};
  let r=k;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);
  const b=(k<<10|r)^0x5412,g=i=>(b>>i)&1;
  for(let i=0;i<6;i++)s(8,i,g(i));s(8,7,g(6));s(8,8,g(7));s(7,8,g(8));for(let i=9;i<15;i++)s(14-i,8,g(i));
  for(let i=0;i<8;i++)s(n-1-i,8,g(i));for(let i=8;i<15;i++)s(8,n-15+i,g(i));s(8,n-8,1);
  if(v>=7){let q=v;for(let i=0;i<12;i++)q=(q<<1)^((q>>>11)*0x1F25);const vb=v<<12|q;
   for(let i=0;i<18;i++){const a=n-11+i%3,c=Math.floor(i/3),bit=(vb>>i)&1;s(a,c,bit);s(c,a,bit)}}};
 dfm(M,0,true);
 let bi=0;const tb=fin.length*8;
 for(let rt=n-1;rt>=1;rt-=2){if(rt==6)rt=5;
  for(let vt=0;vt<n;vt++)for(let j=0;j<2;j++){const x=rt-j,y=((rt+1)&2)==0?n-1-vt:vt;
   if(!F[y][x]){M[y][x]=bi<tb?(fin[bi>>3]>>(7-(bi&7)))&1:0;bi++}}}
 let best=null,bp=1e9;
 for(let k=0;k<8;k++){const X=M.map(r=>r.slice());
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(!F[r][c]&&MK[k](r,c))X[r][c]^=1;
  dfm(X,k,false);const p=pen(X);if(p<bp){bp=p;best=X}}
 return best}
//QR-END
