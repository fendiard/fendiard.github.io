// Ilustrasi 3D letak pompa, manometer, panel, dan flow meter. WebGL biasa, tanpa library.
// Satuan meter. X = timur, Y = elevasi, Z = selatan. Titik nol di sudut barat laut bak.
// Ukuran dan elevasi diambil dari gambar kerja BC-001, BC-002, BC-009, BC-032, BC-033, RP-001, RP-003.
(function(){
'use strict';
var K={tanah:[.80,.77,.70],paving:[.88,.87,.83],beton:[.78,.80,.82],air:[.25,.62,.82],pipa:[.12,.36,.60],besi:[.20,.26,.32],kuning:[1,.76,.12],merah:[.80,.15,.15],hijau:[.12,.52,.32],ungu:[.47,.25,.70],putih:[.97,.97,.97],orang:[.93,.45,.18]};
var AIR=72.75,PIPA=76.17,DASAR=70.75,XP=[1,3,5,7];
// ?manometer=lapangan menaruh manometer sesudah gate valve
var lapangan=/[?&]manometer=lapangan/.test(location.search),SM=lapangan?-.62:.13,YM=PIPA+.42;
var kotak=document.getElementById('tigad'),kanvas=document.getElementById('kanvas'),lapis=document.getElementById('label3d'),garis=document.getElementById('garis3d');
if(!kotak)return;
if(lapangan)document.getElementById('letakmano').textContent='Manometer ditaruh sesudah gate valve, sesuai keadaan di lapangan. ';
var U={i:0,P:null,maks:25,tP:'',tz:'',tf:'',tQ:''},gl=null,O=[],T=[],G=[];

function v3(p,q,r){var a=[r[0],r[1],r[2]],n=Math.hypot(a[0],a[1],a[2])||1;return a.map(function(x){return x/n})}
function tri(L,a,b,c,na,nb,nc,k,al){[[a,na],[b,nb],[c,nc]].forEach(function(x){L.push(x[0][0],x[0][1],x[0][2],x[1][0],x[1][1],x[1][2],k[0],k[1],k[2],al)})}
function box(x0,y0,z0,x1,y1,z1,k,al,tepi){
  al=al==null?1:al;var L=al<1?T:O,q=function(a,b,c,d,n){tri(L,a,b,c,n,n,n,k,al);tri(L,a,c,d,n,n,n,k,al)};
  q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1]);q([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1]);
  q([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0]);q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0]);
  q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0]);q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0]);
  if(tepi!==0){var s=[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]];
    [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(function(e){e.forEach(function(i){G.push(s[i][0],s[i][1],s[i][2],0,1,0,.16,.24,.30,tepi||.45)})})}
}
function cyl(p,q,r,k,al,n){
  al=al==null?1:al;n=n||18;var L=al<1?T:O,d=v3(0,0,[q[0]-p[0],q[1]-p[1],q[2]-p[2]]),h=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];
  var u=v3(0,0,[d[1]*h[2]-d[2]*h[1],d[2]*h[0]-d[0]*h[2],d[0]*h[1]-d[1]*h[0]]),w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],m=d.map(function(x){return -x});
  var N=function(i){var a=i/n*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return [0,1,2].map(function(j){return u[j]*c+w[j]*s})},A=function(o,t){return [0,1,2].map(function(j){return o[j]+t[j]*r})};
  for(var i=0;i<n;i++){var a=N(i),b=N(i+1);tri(L,A(p,a),A(p,b),A(q,b),a,b,b,k,al);tri(L,A(p,a),A(q,b),A(q,a),a,b,a,k,al);tri(L,q,A(q,a),A(q,b),d,d,d,k,al);tri(L,p,A(p,b),A(p,a),m,m,m,k,al)}
}
function bola(c,r,k){var n=12,m=8,P=function(i,j){var a=i/n*2*Math.PI,b=j/m*Math.PI;return [Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)]},A=function(t){return [c[0]+t[0]*r,c[1]+t[1]*r,c[2]+t[2]*r]};
  for(var i=0;i<n;i++)for(var j=0;j<m;j++){var a=P(i,j),b=P(i+1,j),d=P(i+1,j+1),e=P(i,j+1);tri(O,A(a),A(b),A(d),a,b,d,k,1);tri(O,A(a),A(d),A(e),a,d,e,k,1)}}
function flens(p,arah,r){var d=.035,q=p.slice(),o=p.slice();q[arah]+=d;o[arah]-=d;cyl(o,q,r,K.besi)}
function valve(x,s,r,arah){ // arah 0 = pipa timur barat, 2 = utara selatan
  var a=r*1.5;box(x-a,PIPA-a,s-a,x+a,PIPA+a,s+a,K.pipa,1,.3);cyl([x,PIPA+a,s],[x,PIPA+r*3.4,s],r*.55,K.pipa);cyl([x,PIPA+r*3.4,s],[x,PIPA+r*4.3,s],r*.14,K.besi);
  var R=r*1.7,n=14,y=PIPA+r*4.3;for(var i=0;i<n;i++){var p=i/n*2*Math.PI,q=(i+1)/n*2*Math.PI;cyl([x+R*Math.cos(p),y,s+R*Math.sin(p)],[x+R*Math.cos(q),y,s+R*Math.sin(q)],r*.16,K.pipa,1,6)}
  cyl([x-R,y,s],[x+R,y,s],r*.1,K.pipa,1,6);cyl([x,y,s-R],[x,y,s+R],r*.1,K.pipa,1,6)}

function susun(){
  O=[];T=[];G=[];
  // halaman atas +75,60, halaman bawah +73,60
  box(-2.2,DASAR-.3,-15.6,16.2,75.52,-2,K.tanah);box(-2.2,75.52,-15.6,16.2,75.6,-2,K.paving);
  box(8.15,DASAR-.3,-2,16.2,73.52,11.85,K.tanah);box(8.15,73.52,-2,16.2,73.6,11.85,K.paving);
  box(-.15,DASAR-.3,-2,8.15,73.6,-.15,K.tanah);
  // bak broncaptering, sisi barat dan selatan dibuat tembus pandang
  box(-.15,DASAR-.3,-.15,8.15,DASAR,12,K.beton);box(7.85,DASAR,-.15,8.15,73.9,12,K.beton);box(-.15,DASAR,-.15,7.85,73.9,.15,K.beton);
  box(-.15,DASAR,.15,.15,73.9,12,K.beton,.13);box(.15,DASAR,11.7,7.85,73.9,12,K.beton,.13);
  [2,4,6].forEach(function(x){box(x-.15,DASAR+.01,.15,x+.15,73.7,6.3,K.beton,.22)});box(.15,DASAR+.01,6.15,7.85,73.7,6.45,K.beton,.18);
  box(-.15,73.7,-.15,8.15,73.9,12,K.beton,.16);
  box(.18,DASAR+.03,.18,7.82,AIR,11.67,K.air,.28,.25);
  // pompa mendatar di dasar bak, pipa tegak, dan rangkaian aksesorisnya
  XP.forEach(function(x,i){
    if(i<2){var y=DASAR+.345;box(x-.28,DASAR,1.7,x+.28,DASAR+.17,1.95,K.beton);box(x-.28,DASAR,4.4,x+.28,DASAR+.17,4.65,K.beton);
      cyl([x,y,1.3],[x,y,5.1],.19,K.kuning,1,24);flens([x,y,1.3],2,.26);flens([x,y,5.1],2,.26);
      cyl([x,y,1.3],[x,y,.93],.085,K.pipa);bola([x,y,.93],.088,K.pipa);cyl([x,y,.93],[x,PIPA,.93],.085,K.pipa);flens([x,74.1,.93],1,.15);flens([x,PIPA-.22,.93],1,.15);bola([x,PIPA,.93],.088,K.pipa);
      cyl([x,PIPA,.93],[x,PIPA,-2.33],.085,K.pipa);flens([x,PIPA,.68],2,.15);cyl([x,PIPA,.6],[x,PIPA,.5],.12,K.besi);flens([x,PIPA,.42],2,.15);
      manometer(x,i)}
    else{cyl([x,PIPA,-.4],[x,PIPA,-2.33],.085,K.pipa)}
    flens([x,PIPA,.02],2,.15);valve(x,-.155,.085);flens([x,PIPA,-.33],2,.15);
    box(x-.2,73.6,-.95,x+.2,PIPA-.085,-.6,K.beton,1,.3)});
  // pipa pengumpul 400 mm, lalu berbelok ke utara
  cyl([.72,PIPA,-2.33],[13.77,PIPA,-2.33],.2,K.pipa,1,24);[.72,2,4,6,8.2,11].forEach(function(x){flens([x,PIPA,-2.33],0,.3);box(x+.25,75.6,-2.55,x+.6,PIPA-.18,-2.11,K.beton,1,.3)});
  bola([13.77,PIPA,-2.33],.203,K.pipa);cyl([13.77,PIPA,-2.33],[13.77,PIPA,-15.6],.2,K.pipa,1,24);
  valve(13.77,-4.35,.2);valve(13.77,-14.2,.2);
  cyl([13.77,PIPA-.05,-12.4],[13.77,PIPA+.42,-12.4],.36,K.besi,1,24);
  cyl([13.77,PIPA,-9.6],[13.77,PIPA,-9],.31,K.ungu,1,24);box(13.6,PIPA+.3,-9.45,13.94,PIPA+.72,-9.15,K.ungu);box(13.58,PIPA+.42,-9.4,13.6,PIPA+.64,-9.2,K.putih,1,0);
  [-3.3,-5.2,-7.2,-9.7,-8.9,-11.8,-13].forEach(function(s){flens([13.77,PIPA,s],2,.3)});
  var bx=14.75;cyl([13.77,PIPA,-3.4],[bx,PIPA,-4.3],.2,K.pipa,1,24);cyl([bx,PIPA,-4.3],[bx,PIPA,-14.2],.2,K.pipa,1,24);cyl([bx,PIPA,-14.2],[13.77,PIPA,-15.1],.2,K.pipa,1,24);bola([bx,PIPA,-4.3],.203,K.pipa);bola([bx,PIPA,-14.2],.203,K.pipa);valve(bx,-9.3,.2);
  [-6,-11].forEach(function(s){box(13.5,75.6,s-.2,14.05,PIPA-.18,s+.2,K.beton,1,.3);box(bx-.27,75.6,s-.2,bx+.27,PIPA-.18,s+.2,K.beton,1,.3)});
  // rumah panel 4 x 5 m, lantai +75,80
  box(6.8,75.6,-8.05,7.8,75.7,-4,K.beton);box(7.8,75.6,-8.05,12.8,75.8,-4,K.beton);
  [7.8,10.3,12.8].forEach(function(x){[-8.05,-4].forEach(function(s){box(x-.125,75.6,s-.125,x+.125,78.5,s+.125,K.putih,1,.35)})});
  box(7.9,75.8,-4.07,12.7,78.5,-3.93,K.putih,.2,.2);box(7.9,75.8,-8.12,12.7,78.5,-7.98,K.putih,.14,.2);box(12.73,75.8,-7.95,12.87,78.5,-4.1,K.putih,.2,.2);box(7.73,75.8,-6.9,7.87,78.5,-4.1,K.putih,.14,.2);
  box(6.7,78.5,-8.65,13.4,78.95,-3.4,K.putih,.2,.3);
  [[10.87,11.87],[8.87,9.87]].forEach(function(a){box(a[0],75.9,-4.62,a[1],77.9,-4.12,K.hijau);box(a[0]+.62,77.2,-4.64,a[0]+.86,77.42,-4.62,K.putih,1,0);[.2,.35].forEach(function(d){cyl([a[0]+d,77.45,-4.66],[a[0]+d,77.45,-4.62],.035,K.kuning,1,10)});cyl([a[0]+.5,76.75,-4.68],[a[0]+.5,76.75,-4.62],.05,K.merah,1,12)});
  box(12.2,75.9,-6.57,12.7,77.9,-5.55,K.beton);
  // orang setinggi 1,7 m sebagai pembanding
  cyl([10.2,73.6,1.5],[10.2,75.05,1.5],.2,K.orang,1,16);bola([10.2,75.22,1.5],.13,[.85,.66,.5]);
  // ukuran z pada pompa yang dipilih
  var X=XP[U.i]+.55,s=SM;cyl([X,AIR,s],[X,YM,s],.022,K.merah,1,8);
  [[AIR,.16],[YM,-.16]].forEach(function(a){for(var i=0;i<4;i++)cyl([X,a[0]+a[1]*i/4,s],[X,a[0]+a[1]*(i+1)/4,s],.012+.018*i,K.merah,1,10)});
  cyl([X-.25,AIR,s],[X+.25,AIR,s],.012,K.merah,1,6);cyl([X+.15,YM,s],[XP[U.i]+.05,YM,s],.012,K.merah,1,6);
}
function manometer(x,i){
  cyl([x,PIPA+.08,SM],[x,YM-.15,SM],.022,K.besi,1,10);cyl([x-.04,YM,SM],[x+.05,YM,SM],.17,i===U.i?K.merah:K.besi,1,28);cyl([x-.045,YM,SM],[x-.04,YM,SM],.145,K.putih,1,28);
  var P=i===U.i&&U.P!=null?U.P:0,a=(-135+270*Math.max(0,Math.min(1,P/U.maks)))*Math.PI/180,c=Math.cos(a),n=Math.sin(a);
  cyl([x-.055,YM-c*.03,SM-n*.03],[x-.055,YM+c*.125,SM+n*.125],.009,[.08,.1,.12],1,6);
  for(var j=0;j<=5;j++){var b=(-135+54*j)*Math.PI/180;cyl([x-.05,YM+Math.cos(b)*.115,SM+Math.sin(b)*.115],[x-.05,YM+Math.cos(b)*.138,SM+Math.sin(b)*.138],.005,[.08,.1,.12],1,5)}
}

// ---------- kamera ----------
var D=Math.PI/180;
var LIHAT={semua:{t:[6.8,73,-1.2],y:-164,p:31,d:29},pompa:{t:[2.4,73.4,1.6],y:-128,p:12,d:14.5},manometer:{t:[2,76.2,-.3],y:-68,p:16,d:5.4},panel:{t:[10.4,76.8,-5.2],y:-20,p:17,d:9.6},debit:{t:[13.9,76.2,-9],y:62,p:30,d:11}};
// y = arah kamera dari titik pandang: 0 utara, -90 barat, 180 selatan, 90 timur
var kini='semua',C=salin(LIHAT.semua),anim=null,minta=false;
function salin(a){return {t:a.t.slice(),y:a.y,p:a.p,d:a.d}}
var W={kuning:'#ffc72c',merah:'#c62828',hijau:'#1b7f4b',ungu:'#783fb2',biru:'#0e6e97'};
// tiap label: titik, teks, warna, {m: medan yang diisi, i: nomor pompa, b: taruh di bawah, k: label kecil}
var PX=[11.37,9.37];
function label(){
  var a=U.i,k=a+1,v=function(t,kosong,nama){return t?nama+t:kosong},f=function(t){return !t};
  var P=function(i,n){return [[XP[i],YM+(n?.15:0),SM],i===a?v(U.tP,'Isi tekanan '+(i+1),'Manometer '+(i+1)+': '):'Manometer '+(i+1),'merah',{m:'P',i:i,kosong:i===a&&f(U.tP)}]};
  var z=[[XP[a]+.55,AIR+1.5,SM],v(U.tz,'Isi tinggi z','z = '),'merah',{m:'z',i:a,kosong:f(U.tz)}],Q=[[13.77,PIPA+.6,-9.3],v(U.tQ,'Isi debit','Debit: '),'ungu',{m:'Q',i:a,kosong:f(U.tQ)}];
  var H=function(i,y){return [[PX[i]+(y?.24:0),y||77.9,-4.5],i===a?v(U.tf,'Isi frekuensi '+(i+1),'Panel '+(i+1)+': '):'Panel pompa '+(i+1),'hijau',{m:'f',i:i,kosong:i===a&&f(U.tf)}]};
  var p=function(i,b){return [[XP[i],DASAR+.55,b?4.6:4],'Pompa '+(i+1),'kuning',{m:'pompa',i:i,k:1}]};
  var R={
    semua:[p(0,1),p(1,1),P(a),z,H(a),Q],
    pompa:[p(0),p(1),P(a),z,[[7.6,AIR,2],'Muka air','biru',{k:1}]],
    manometer:[P(0,1),P(1,1),[[XP[a],PIPA-.1,-.155],'Gate valve','biru',{b:1,k:1}],[[XP[a],PIPA-.1,-1.3],'Ke pipa 400 mm','biru',{b:1,k:1}],[[XP[a],75.2,.93],'Dari pompa '+k,'kuning',{b:1,k:1}]],
    panel:[H(0),H(1),[[12.4,77.8,-6.05],'LV MCC (MDP)','biru',{k:1}],[[PX[a]+.24,77.31,-4.64],'Layar VSD','hijau',{b:1,k:1}]],
    debit:[Q,[[13.77,PIPA+.4,-12.4],'Check valve','biru',{k:1}],[[14.75,PIPA+.2,-7],'Pipa bypass','biru',{b:1,k:1}],[[13.77,PIPA+.8,-4.35],'Gate valve','biru',{k:1}]]};
  return R[kini].filter(function(x){return w>=420||!x[3].k||x[3].m}).map(function(x){var o=x[3]||{};return {p:x[0],t:x[1],w:W[x[2]],m:o.m,i:o.i,b:o.b,k:o.k,kosong:o.kosong}});
}
function tekan(m,i){if(!m||!window.PILIH)return;if(m==='pompa')window.PILIH(kini==='semua'?null:MEDAN[kini],i);else window.PILIH(m,i)}
var MEDAN={pompa:'z',manometer:'P',panel:'f',debit:'Q',semua:null},PANDANG={P:'manometer',z:'pompa',f:'panel',Q:'debit'};

// ---------- WebGL ----------
var prog,buf={},uM,uA,w=0,h=0,M;
function mulai(){
  gl=kanvas.getContext('webgl',{antialias:true,alpha:true});
  if(!gl){kotak.classList.add('tanpa');return false}
  var s=function(t,x){var a=gl.createShader(t);gl.shaderSource(a,x);gl.compileShader(a);return a};
  prog=gl.createProgram();
  gl.attachShader(prog,s(gl.VERTEX_SHADER,'attribute vec3 p,n;attribute vec4 c;uniform mat4 m;varying vec4 k;void main(){float a=max(dot(n,normalize(vec3(-.45,.8,.35))),0.),b=max(dot(n,normalize(vec3(.6,.3,-.7))),0.);k=vec4(c.rgb*(.58+.42*a+.14*b),c.a);gl_Position=m*vec4(p,1.);}'));
  gl.attachShader(prog,s(gl.FRAGMENT_SHADER,'precision mediump float;varying vec4 k;void main(){gl_FragColor=vec4(k.rgb*k.a,k.a);}'));
  ['p','n','c'].forEach(function(x,i){gl.bindAttribLocation(prog,i,x)});gl.linkProgram(prog);gl.useProgram(prog);uM=gl.getUniformLocation(prog,'m');
  ['O','T','G'].forEach(function(x){buf[x]=gl.createBuffer()});
  for(var i=0;i<3;i++)gl.enableVertexAttribArray(i);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);
  isi();return true;
}
function isi(){susun();[['O',O],['T',T],['G',G]].forEach(function(x){gl.bindBuffer(gl.ARRAY_BUFFER,buf[x[0]]);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(x[1]),gl.STATIC_DRAW);buf[x[0]+'n']=x[1].length/10})}
function kamera(){
  var a=C.y*D,b=C.p*D,asp=w/h,d=C.d*Math.max(1,1.45/asp),e=[C.t[0]+d*Math.cos(b)*Math.sin(a),C.t[1]+d*Math.sin(b),C.t[2]-d*Math.cos(b)*Math.cos(a)];
  var f=v3(0,0,[C.t[0]-e[0],C.t[1]-e[1],C.t[2]-e[2]]),s=v3(0,0,[-f[2],0,f[0]]),u=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]],o=function(v){return -(v[0]*e[0]+v[1]*e[1]+v[2]*e[2])};
  var F=1/Math.tan(17*D),n=.3,j=120,A=F/asp,p=(j+n)/(n-j),q=2*j*n/(n-j),V=[s,u,[-f[0],-f[1],-f[2]]],B=V.map(o),R=[];
  for(var i=0;i<4;i++){var g=i<3?[V[0][i],V[1][i],V[2][i],0]:[B[0],B[1],B[2],1];R.push(A*g[0],F*g[1],p*g[2]+q*g[3],-g[2])}
  SINAR={e:e,f:f,s:s,u:u,a:asp};return R;
}
var SINAR;
function benda(px,py){ // benda terdekat yang kena ketukan
  var c=2*px/w-1,d=1-2*py/h,t=Math.tan(17*D),r=[0,1,2].map(function(i){return SINAR.f[i]+SINAR.s[i]*c*t*SINAR.a+SINAR.u[i]*d*t}),B=[];
  [0,1].forEach(function(i){var x=XP[i];B.push([x-.3,YM-.4,SM-.3,x+.3,YM+.28,SM+.3,'P',i]);B.push([x-.35,DASAR,1.1,x+.35,DASAR+.75,5.2,'pompa',i]);B.push([PX[i]-.5,75.9,-4.7,PX[i]+.5,77.9,-4.1,'f',i])});
  B.push([13.4,PIPA-.35,-9.7,14.15,PIPA+.8,-8.9,'Q',null]);B.push([.18,AIR-.05,.18,7.82,AIR,11.67,'z',null]);
  var best=null,jr=1e9;B.forEach(function(b){var lo=0,hi=1e9;for(var i=0;i<3;i++){var p=(b[i]-SINAR.e[i])/r[i],q=(b[i+3]-SINAR.e[i])/r[i];lo=Math.max(lo,Math.min(p,q));hi=Math.min(hi,Math.max(p,q))}
    if(lo<=hi){var n=lo+(b[6]==='z'?1000:0);if(n<jr){jr=n;best=b}}});
  return best;
}
function gambar(){
  minta=false;if(!gl)return;
  var r=Math.min(2,window.devicePixelRatio||1),b=kanvas.getBoundingClientRect();w=b.width;h=b.height;if(!w||!h)return;
  if(kanvas.width!==Math.round(w*r)||kanvas.height!==Math.round(h*r)){kanvas.width=Math.round(w*r);kanvas.height=Math.round(h*r)}
  gl.viewport(0,0,kanvas.width,kanvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  M=kamera();gl.uniformMatrix4fv(uM,false,new Float32Array(M));
  var L=function(x,m){gl.bindBuffer(gl.ARRAY_BUFFER,buf[x]);gl.vertexAttribPointer(0,3,gl.FLOAT,false,40,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,40,12);gl.vertexAttribPointer(2,4,gl.FLOAT,false,40,24);gl.drawArrays(m,0,buf[x+'n'])};
  gl.depthMask(true);L('O',gl.TRIANGLES);L('G',gl.LINES);gl.depthMask(false);L('T',gl.TRIANGLES);gl.depthMask(true);
  pasang();
}
function pasang(){
  var a=label(),e=lapis.children,g='';
  while(e.length<a.length){var b=document.createElement('button');b.type='button';lapis.appendChild(b)}
  while(e.length>a.length)lapis.lastChild.remove();
  var ada=[];
  a.map(function(l,i){var p=l.p,x=M[0]*p[0]+M[4]*p[1]+M[8]*p[2]+M[12],y=M[1]*p[0]+M[5]*p[1]+M[9]*p[2]+M[13],q=M[3]*p[0]+M[7]*p[1]+M[11]*p[2]+M[15];return {l:l,i:i,x:(x/q+1)/2*w,y:(1-y/q)/2*h,ok:q>0&&Math.abs(x/q)<1&&Math.abs(y/q)<1}})
  .sort(function(m,n){return m.y-n.y}).forEach(function(m){
    var b=e[m.i];if(b.textContent!==m.l.t)b.textContent=m.l.t;b.style.borderColor=m.l.w;b.className=(m.l.kosong?'isikan ':'')+(m.l.k?'kecil':'');b.disabled=!m.l.m;b.dataset.m=m.l.m||'';b.dataset.i=m.l.i==null?'':m.l.i;b.style.display=m.ok?'':'none';if(!m.ok)return;
    var bw=b.offsetWidth,bh=b.offsetHeight,X=Math.max(4,Math.min(w-bw-4,m.x-bw/2)),Y=m.l.b?m.y+26:m.y-bh-26;if(Y<4)Y=Math.min(h-bh-4,m.y+20);
    for(var k=0;k<12;k++){var t=ada.find(function(z){return X<z.x+z.w+4&&X+bw+4>z.x&&Y<z.y+z.h+4&&Y+bh+4>z.y});if(!t)break;Y=t.y+t.h+5;if(Y+bh>h-4){Y=4;X=Math.min(w-bw-4,X+bw+8)}}
    ada.push({x:X,y:Y,w:bw,h:bh});b.style.transform='translate('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px)';
    var cy=Y+bh/2<m.y?Y+bh:Y;g+='<line x1="'+m.x.toFixed(1)+'" y1="'+m.y.toFixed(1)+'" x2="'+(X+bw/2).toFixed(1)+'" y2="'+cy.toFixed(1)+'" stroke="'+m.l.w+'" stroke-width="2"/><circle cx="'+m.x.toFixed(1)+'" cy="'+m.y.toFixed(1)+'" r="4.5" fill="'+m.l.w+'" stroke="#fff" stroke-width="1.5"/>'});
  garis.setAttribute('viewBox','0 0 '+w+' '+h);garis.innerHTML=g;
}
function ulang(){if(!minta){minta=true;requestAnimationFrame(gambar)}}
function ke(n){
  kini=n;
  var a=salin(C),b=salin(LIHAT[n]);if(n==='manometer')b.t[0]=XP[U.i];if(n==='pompa')b.t[0]=XP[U.i]+1;if(n==='panel'){b.t[0]=PX[U.i]+(U.i?.4:-.3);b.y=U.i?-6:4}
  b.y+=Math.round((a.y-b.y)/360)*360;cancelAnimationFrame(anim);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){C=b;ulang();return}
  var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/700);k=k<0?0:k;var s=k*k*(3-2*k);C={t:a.t.map(function(v,i){return v+(b.t[i]-v)*s}),y:a.y+(b.y-a.y)*s,p:a.p+(b.p-a.p)*s,d:a.d+(b.d-a.d)*s};gambar();if(k<1)anim=requestAnimationFrame(f)})(t0);
}
function dekat(f){C.d=Math.max(2.5,Math.min(48,C.d*f));ulang()}
lapis.addEventListener('click',function(e){var d=e.target.dataset;if(d&&d.m)tekan(d.m,+d.i)});
document.getElementById('dekat').onclick=function(){dekat(.8)};document.getElementById('jauh').onclick=function(){dekat(1.25)};
var J={},jarak=0,geser=0,banyak=false;
kanvas.addEventListener('pointerdown',function(e){J[e.pointerId]=[e.clientX,e.clientY];jarak=0;if(Object.keys(J).length>1)banyak=true;else{geser=0;banyak=false}cancelAnimationFrame(anim);kanvas.setPointerCapture(e.pointerId)});
kanvas.addEventListener('pointermove',function(e){var a=J[e.pointerId];if(!a)return;var dx=e.clientX-a[0],dy=e.clientY-a[1];J[e.pointerId]=[e.clientX,e.clientY];geser+=Math.abs(dx)+Math.abs(dy);var k=Object.keys(J);
  if(k.length>1){var p=J[k[0]],q=J[k[1]],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(jarak)dekat(jarak/d);jarak=d;return}
  C.y+=dx*.35;C.p=Math.max(3,Math.min(85,C.p+dy*.3));ulang()});
['pointerup','pointercancel'].forEach(function(x){kanvas.addEventListener(x,function(e){delete J[e.pointerId];jarak=0;
  if(x==='pointerup'&&!banyak&&geser<9&&SINAR){var r=kanvas.getBoundingClientRect(),b=benda(e.clientX-r.left,e.clientY-r.top);if(b)tekan(b[6],b[7]==null?U.i:b[7])}})});
kanvas.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&!e.buttons&&SINAR)kanvas.style.cursor=benda(e.offsetX,e.offsetY)?'pointer':''});
kanvas.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();dekat(e.deltaY>0?1.1:.9)},{passive:false});
kanvas.addEventListener('keydown',function(e){var d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];if(d){e.preventDefault();C.y+=d[0];C.p=Math.max(3,Math.min(85,C.p+d[1]));ulang()}else if(e.key==='+')dekat(.85);else if(e.key==='-')dekat(1.18)});
kanvas.addEventListener('webglcontextlost',function(e){e.preventDefault()});kanvas.addEventListener('webglcontextrestored',function(){gl=null;if(mulai())gambar()});
window.TigaD={set:function(u){var lama=U;U=u;if(!gl)return;if(lama.i!==u.i||lama.P!==u.P||lama.maks!==u.maks)isi();ulang()},ke:function(m){if(gl)ke(m?PANDANG[m]:'semua')}};
var siap=function(){if(gl)return;if(window.UKUR)U=window.UKUR;if(mulai()){gambar();if(window.ResizeObserver)new ResizeObserver(ulang).observe(kanvas);else addEventListener('resize',ulang);if(document.fonts)document.fonts.ready.then(ulang)}};
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(x){if(x[0].isIntersecting){io.disconnect();siap()}},{rootMargin:'300px'});io.observe(kotak)}else siap();
})();
