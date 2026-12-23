/* Коробка-ромб: логотип Rombik раскрывается, наружу вылетают товары. three r160 UMD */
(function(){
var T=window.THREE;if(!T)return;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,PI=Math.PI;
function cv(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
function tex(w,h,f,data){var t=new T.CanvasTexture(cv(w,h,f));if(!data)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t}
function env(r){/* студия из светящихся панелей: блики на глазури и металле */
 var s=new T.Scene();s.background=new T.Color('#6d5a4a');
 function p(c,i,w,h,x,y,z){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)}
 p('#ffffff',9,5,5,-5,6,4);p('#ffe2bd',4,3,7,7,1,3);p('#dfe9ff',3,8,3,0,-1,8);p('#ffb45e',2,10,10,0,-7,0);p('#ffffff',5,2,6,-7,0,-2);
 var g=new T.PMREMGenerator(r),e=g.fromScene(s,.04).texture;g.dispose();return e}
function M(c,o){o=o||{};var q=o.phys?new T.MeshPhysicalMaterial():new T.MeshStandardMaterial();q.color.set(c);q.roughness=.55;q.envMapIntensity=.8;for(var k in o)if(k!='phys'){if(q[k]&&q[k].isColor)q[k].set(o[k]);else q[k]=o[k]}return q}
function mesh(g,m,p,x,y,z){var o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;p.add(o);return o}
function lathe(a,n){return new T.LatheGeometry(a.map(function(p){return new T.Vector2(p[0],p[1])}),n||56)}
function smooth(a,n){return new T.SplineCurve(a.map(function(p){return new T.Vector2(p[0],p[1])})).getPoints(n||60).map(function(p){return[Math.max(0,p.x),p.y]})}
function rbox(w,h,d,r,b){b=b==null?Math.min(r,d/2-.001,.05):b;var x=w/2-b,y=h/2-b,q=Math.max(.001,Math.min(r,x,y)),s=new T.Shape();s.moveTo(-x+q,-y);s.lineTo(x-q,-y);s.quadraticCurveTo(x,-y,x,-y+q);s.lineTo(x,y-q);s.quadraticCurveTo(x,y,x-q,y);s.lineTo(-x+q,y);s.quadraticCurveTo(-x,y,-x,y-q);s.lineTo(-x,-y+q);s.quadraticCurveTo(-x,-y,-x+q,-y);var g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:8});g.center();return g}
var noise=tex(256,256,function(x){var d=x.createImageData(256,256);for(var i=0;i<d.data.length;i+=4){var v=110+Math.random()*90;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0)},1);
var kraft=tex(256,256,function(x){x.fillStyle='#888';x.fillRect(0,0,256,256);for(var i=0;i<900;i++){x.strokeStyle='rgba('+(Math.random()>.5?'255,255,255':'0,0,0')+',.10)';x.beginPath();var a=Math.random()*256,b=Math.random()*256;x.moveTo(a,b);x.lineTo(a+Math.random()*26-13,b+Math.random()*8-4);x.stroke()}},1);

/* ---------- товары ---------- */
function mug(){var g=new T.Group(),t=tex(1024,512,function(x,w,h){x.fillStyle='#fbf7ee';x.fillRect(0,0,w,h);
  for(var i=0;i<5;i++){var X=i*w/5+90,c=['#8f79cf','#5b93dd','#f2b83a','#e98aa6','#5b93dd'][i];
   x.strokeStyle='#5fa034';x.lineWidth=13;x.lineCap='round';x.beginPath();x.moveTo(X,h-70);x.quadraticCurveTo(X-8,h-160,X,220);x.stroke();
   x.fillStyle='#74b743';[-1,1].forEach(function(s){x.beginPath();x.moveTo(X,h-66);x.quadraticCurveTo(X+s*70,h-120,X+s*60,h-235);x.quadraticCurveTo(X+s*10,h-160,X,h-66);x.fill()});
   x.fillStyle=c;x.beginPath();x.moveTo(X-44,130);x.quadraticCurveTo(X-22,160,X-14,122);x.quadraticCurveTo(X,96,X+14,122);x.quadraticCurveTo(X+22,160,X+44,130);x.quadraticCurveTo(X+52,232,X,236);x.quadraticCurveTo(X-52,232,X-44,130);x.fill();
   x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;x.beginPath();x.moveTo(X-14,140);x.quadraticCurveTo(X-22,190,X-6,220);x.moveTo(X+14,140);x.quadraticCurveTo(X+22,190,X+6,220);x.stroke()}});
 var gl=M('#fff',{phys:1,map:t,roughness:.22,clearcoat:1,clearcoatRoughness:.12}),wh=M('#fbf7ee',{phys:1,roughness:.2,clearcoat:1,side:2});
 mesh(lathe([[.0,-.5],[.34,-.5],[.42,-.47],[.46,-.4],[.47,0],[.485,.4],[.49,.48]]),gl,g);
 mesh(lathe([[.49,.48],[.475,.505],[.455,.48],[.44,.1],[.42,-.38],[.3,-.42],[0,-.43]]),wh,g);
 var c=new T.CatmullRomCurve3([[.43,.3],[.62,.36],[.8,.2],[.8,-.06],[.64,-.26],[.42,-.28]].map(function(p){return new T.Vector3(p[0],p[1],0)}));
 mesh(new T.TubeGeometry(c,60,.085,18,false),M('#8f79cf',{phys:1,roughness:.2,clearcoat:1}),g);return g}
function cup(){var g=new T.Group(),t=tex(1024,256,function(x,w,h){x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#d9302f';for(var i=0;i<16;i++)for(var j=0;j<3;j++){x.save();x.translate(i*64+(j%2)*32+16,50+j*78);x.scale(.8,1);x.beginPath();x.moveTo(0,16);x.bezierCurveTo(-26,-6,-12,-22,0,-8);x.bezierCurveTo(12,-22,26,-6,0,16);x.fill();x.restore()}});
 var m=M('#fff',{phys:1,map:t,roughness:.16,clearcoat:1,side:2}),w=M('#fff',{phys:1,roughness:.16,clearcoat:1,side:2});
 mesh(lathe(smooth([[.18,-.3],[.24,-.27],[.42,-.1],[.52,.1],[.56,.3]])),m,g);mesh(lathe(smooth([[.56,.3],[.54,.31],[.5,.12],[.38,-.1],[.2,-.24],[0,-.26]])),w,g);mesh(lathe([[.16,-.36],[.2,-.36],[.18,-.29],[0,-.29]]),w,g);
 mesh(new T.TorusGeometry(.17,.045,12,36,PI*1.25),M('#d9302f',{phys:1,roughness:.16,clearcoat:1}),g,.56,.06,0).rotation.z=-PI*.62;
 var sg=lathe(smooth([[0,-.38],[.3,-.38],[.5,-.36],[.7,-.3],[.86,-.22]]),96),p=sg.attributes.position;for(var i=0;i<p.count;i++){var x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);if(r>.6){var a=Math.atan2(z,x),k=1+.035*Math.cos(a*12)*(r-.6)/.26;p.setX(i,x*k);p.setZ(i,z*k)}}sg.computeVertexNormals();mesh(sg,w,g);
 mesh(new T.TorusGeometry(.35,.012,8,60),M('#d9302f'),g,0,-.365,0).rotation.x=PI/2;return g}
function truck(){var g=new T.Group(),red=M('#c9241f',{phys:1,roughness:.3,clearcoat:1,clearcoatRoughness:.1}),bk=M('#1b1c20',{roughness:.6}),gm=M('#8d9299',{metalness:.9,roughness:.3}),gl=M('#12202e',{phys:1,roughness:.08,clearcoat:1});
 var s=new T.Shape();s.moveTo(-.92,-.12);s.lineTo(-.94,.14);s.quadraticCurveTo(-.92,.2,-.84,.2);s.lineTo(-.28,.22);s.lineTo(-.1,.5);s.quadraticCurveTo(-.07,.54,0,.54);s.lineTo(.36,.54);s.quadraticCurveTo(.43,.54,.46,.48);s.lineTo(.56,.24);s.lineTo(.92,.22);s.quadraticCurveTo(.98,.2,.97,.12);s.lineTo(.94,-.12);s.closePath();
 var b=new T.ExtrudeGeometry(s,{depth:.56,bevelEnabled:true,bevelThickness:.06,bevelSize:.045,bevelSegments:5,curveSegments:10});b.center();mesh(b,red,g,0,.36,0);
 mesh(rbox(.5,.2,.705,.05,.02),gl,g,.16,.545,0);var wf=mesh(rbox(.02,.3,.52,.01,.008),gl,g,-.2,.52,0);wf.rotation.z=-.56;
 mesh(rbox(.3,.03,.6,.01,.01),bk,g,-.55,.42,0);for(var i=0;i<4;i++)mesh(rbox(.05,.05,.34,.01,.01),bk,g,-.62+i*.07,.45,0);
 mesh(rbox(1.7,.1,.4,.04,.03),bk,g,0,.06,0);[-1,1].forEach(function(q){mesh(new T.CylinderGeometry(.02,.02,.7,10),gm,g,.72,.52,q*.24).rotation.z=.5;mesh(new T.CylinderGeometry(.06,.06,.05,20),M('#fff7d8',{emissive:'#ffdf8a',emissiveIntensity:1.1}),g,-1,.32,q*.2).rotation.z=PI/2});
 mesh(rbox(.05,.14,.66,.02,.015),bk,g,-1.02,.14,0);for(i=0;i<4;i++)mesh(new T.CylinderGeometry(.035,.035,.03,14),M('#fff',{emissive:'#fff2c4',emissiveIntensity:.9}),g,.06,.75,-.24+i*.16);mesh(rbox(.06,.05,.62,.02,.015),bk,g,.1,.75,0);
 g.userData.w=[];[[-.62,-.44],[-.62,.44],[.64,-.44],[.64,.44]].forEach(function(p){var w=new T.Group();w.position.set(p[0],-.06,p[1]);g.add(w);g.userData.w.push(w);
  var ty=mesh(lathe([[.16,-.17],[.3,-.18],[.37,-.15],[.4,-.09],[.4,.09],[.37,.15],[.3,.18],[.16,.17]],44),M('#17181b',{roughness:.92}),w);ty.rotation.x=PI/2;
  for(var i=0;i<18;i++)[-1,1].forEach(function(s){var a=(i+(s>0?.5:0))/18*PI*2,k=mesh(rbox(.085,.05,.15,.012,.01),ty.material,w,Math.cos(a)*.405,Math.sin(a)*.405,s*.075);k.rotation.order='ZYX';k.rotation.z=a+PI/2;k.rotation.y=s*.35});
  var o=p[1]>0?1:-1;mesh(new T.CylinderGeometry(.19,.19,.3,28),gm,w).rotation.x=PI/2;for(i=0;i<5;i++)mesh(new T.CylinderGeometry(.036,.036,.04,14),bk,w,Math.cos(i/5*PI*2)*.12,Math.sin(i/5*PI*2)*.12,o*.145).rotation.x=PI/2;mesh(new T.SphereGeometry(.05,16,12),red,w,0,0,o*.15);
  var c=[];for(i=0;i<=90;i++){var a=i/90*PI*12;c.push(new T.Vector3(Math.cos(a)*.05,i/90*.32-.02,Math.sin(a)*.05))}mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c),160,.013,6),M('#ffb000',{metalness:.4,roughness:.3}),g,p[0]*.86,.03,p[1]*.6).rotation.x=p[1]>0?-.35:.35});
 return g}
function lamp(){var g=new T.Group(),wd=M('#dcae76',{roughness:.5,bumpMap:kraft,bumpScale:.4}),mt=M('#54b59c',{phys:1,roughness:.35,clearcoat:.6}),br=M('#d8d8d8',{metalness:.9,roughness:.25});
 mesh(lathe([[0,-.8],[.34,-.8],[.37,-.78],[.37,-.74],[.34,-.72],[0,-.72]]),wd,g);mesh(new T.CylinderGeometry(.045,.05,.86,20),wd,g,.02,-.33,0).rotation.z=.08;mesh(new T.CylinderGeometry(.075,.075,.14,24),mt,g,-.02,.12,0).rotation.x=PI/2;mesh(new T.CylinderGeometry(.04,.045,.62,20),wd,g,-.2,.35,0).rotation.z=.68;
 var h=new T.Group();h.position.set(-.42,.6,0);h.rotation.z=-1.0;g.add(h);mesh(lathe(smooth([[.09,.16],[.12,.1],[.2,-.02],[.33,-.24],[.4,-.42]])),M('#54b59c',{phys:1,roughness:.35,clearcoat:.6,side:2}),h);mesh(lathe([[0,.34],[.085,.34],[.1,.31],[.1,.15],[0,.15]]),mt,h);mesh(new T.CylinderGeometry(.105,.105,.02,28),br,h,0,.16,0);
 mesh(new T.SphereGeometry(.15,28,20),M('#fff',{emissive:'#ffe7a8',emissiveIntensity:2.2}),h,0,-.2,0);mesh(lathe([[.395,-.4],[.405,-.42],[.39,-.43]]),br,h);return g}
function bunny(){var g=new T.Group(),f=M('#e9d09a',{phys:1,roughness:1,bumpMap:noise,bumpScale:5,sheen:1,sheenRoughness:.6,sheenColor:'#fff3d2'}),wh=M('#f7efe0',{roughness:1,bumpMap:noise,bumpScale:5}),dk=M('#2a1a12',{phys:1,roughness:.12,clearcoat:1}),pk=M('#eeb7a6',{roughness:1});
 function e(p,x,y,z,a,b,c,m,rz){var o=mesh(new T.SphereGeometry(1,40,30),m||f,p,x,y,z);o.scale.set(a,b,c);o.rotation.z=rz||0;return o}
 e(g,0,-.32,0,.36,.42,.31);e(g,0,-.34,.13,.24,.3,.21,wh);var h=new T.Group();h.position.y=.3;g.add(h);e(h,0,0,0,.36,.33,.32);e(h,0,-.09,.2,.18,.14,.17,wh);e(h,-.14,.05,.28,.042,.05,.03,dk);e(h,.14,.05,.28,.042,.05,.03,dk);e(h,0,-.03,.37,.045,.034,.03,M('#c97b72',{roughness:.5}));
 e(h,-.17,.52,-.02,.1,.36,.07,f,.16);e(h,.2,.5,-.02,.1,.34,.07,f,-.24);e(h,-.17,.52,.035,.055,.27,.04,pk,.16);e(h,.2,.5,.035,.055,.25,.04,pk,-.24);
 e(g,-.4,-.2,.08,.11,.26,.11,f,-.75);e(g,.4,-.2,.08,.11,.26,.11,f,.75);e(g,-.2,-.68,.2,.14,.13,.25);e(g,.2,-.68,.2,.14,.13,.25);
 var bm=M('#e2458a',{phys:1,roughness:.35});[-1,1].forEach(function(s){e(g,s*.15,.03,.32,.15,.09,.05,bm,s*.25)});e(g,0,.03,.36,.05,.06,.045,bm);g.userData.h=h;return g}
function snake(){var g=new T.Group(),a=M('#9ccb5a',{phys:1,roughness:.35,clearcoat:.7}),b=M('#cfe59a',{phys:1,roughness:.35,clearcoat:.7}),w=M('#fff',{phys:1,roughness:.12,clearcoat:1}),k=M('#16181c',{roughness:.1});g.userData.s=[];
 for(var i=0;i<11;i++)g.userData.s.push(mesh(new T.SphereGeometry(.135-i*.006,28,20),i%2?b:a,g));
 var h=new T.Group();g.add(h);g.userData.h=h;var q=mesh(new T.SphereGeometry(.25,36,28),a,h);q.scale.set(1.15,.82,1);[-1,1].forEach(function(s){mesh(new T.SphereGeometry(.1,24,18),w,h,.09,.19,s*.12);mesh(new T.SphereGeometry(.052,20,14),k,h,.165,.21,s*.12)});
 var t=mesh(rbox(.16,.05,.012,.02,.005),M('#e23b3b'),h,.34,-.05,0);t.rotation.x=PI/2;return g}
function sponge(){var g=new T.Group(),t=tex(256,256,function(x){x.fillStyle='#999';x.fillRect(0,0,256,256);for(var i=0;i<230;i++){var r=2+Math.random()*7;x.fillStyle='rgba(0,0,0,'+(.35+Math.random()*.5)+')';x.beginPath();x.ellipse(Math.random()*256,Math.random()*256,r,r*.75,Math.random()*3,0,7);x.fill()}},1);t.repeat.set(1.3,1.3);
 mesh(rbox(.9,.3,.58,.07),M('#f7c91f',{roughness:.95,bumpMap:t,bumpScale:9}),g,0,.06,0);mesh(rbox(.91,.1,.59,.04,.03),M('#2f8a46',{roughness:1,bumpMap:noise,bumpScale:8}),g,0,-.15,0);return g}
function brick(c,n){var g=new T.Group(),m=M(c,{phys:1,roughness:.24,clearcoat:.8});mesh(rbox(n*.3,.32,.6,.03,.025),m,g);for(var i=0;i<n;i++)for(var j=0;j<2;j++)mesh(lathe([[0,.06],[.075,.06],[.09,.045],[.09,-.03]],28),m,g,(i-(n-1)/2)*.3,.18,(j-.5)*.3);return g}
function bricks(){var g=new T.Group(),a=brick('#1f73d1',3),b=brick('#e8372c',2),c=brick('#ffc21a',2);a.position.y=-.25;b.position.set(-.16,.09,0);c.position.set(.32,.22,0);c.rotation.set(0,.5,.16);g.add(a,b,c);return g}
function pot(){var g=new T.Group(),m=M('#1d2a4a',{phys:1,roughness:.38,clearcoat:.7,side:2}),s=M('#d9dcdf',{metalness:1,roughness:.2}),wd=M('#b77a45',{roughness:.5,bumpMap:kraft,bumpScale:.4});
 mesh(lathe([[0,-.42],[.5,-.42],[.57,-.39],[.6,-.3],[.62,.16],[.62,.19]]),m,g);mesh(lathe([[.61,.17],[.655,.18],[.655,.21],[.61,.22]]),s,g);mesh(lathe(smooth([[.61,.22],[.5,.29],[.3,.36],[.1,.39],[0,.395]])),M('#cfe0e8',{phys:1,roughness:.05,transparent:true,opacity:.45,clearcoat:1,side:2}),g);mesh(lathe([[0,.5],[.09,.5],[.11,.47],[.08,.41],[.05,.38],[0,.38]]),wd,g);
 [-1,1].forEach(function(k){var c=new T.CatmullRomCurve3([[.6,-.16],[.76,-.15],[.8,0],[.76,.15],[.6,.16]].map(function(p){return new T.Vector3(p[0]*k,.04,p[1])}));mesh(new T.TubeGeometry(c,30,.04,12),wd,g)});return g}

/* ---------- коробка ---------- */
function box(a,d){/* a: сторона, d: глубина; лицом к +z, повёрнута ромбом */
 var g=new T.Group(),out=M('#ff6f00',{roughness:.7,bumpMap:kraft,bumpScale:.5,envMapIntensity:.25}),inn=M('#ff8a12',{roughness:.9,bumpMap:kraft,bumpScale:.6,envMapIntensity:.2}),wh=M('#ffffff',{roughness:.6}),t=.05,h=a/2;
 [[0,h,0],[0,-h,0],[h,0,1],[-h,0,1]].forEach(function(p){mesh(new T.BoxGeometry(p[2]?t:a+t,p[2]?a+t:t,d),out,g,p[0],p[1],-d/2);var i=mesh(new T.PlaneGeometry(p[2]?d:a,p[2]?a:d),inn,g,p[0]-Math.sign(p[0])*(t/2+.002),p[1]-Math.sign(p[1])*(t/2+.002),-d/2);if(p[2])i.rotation.y=p[0]>0?-PI/2:PI/2;else i.rotation.x=p[1]>0?PI/2:-PI/2});
 mesh(new T.BoxGeometry(a,a,t),inn,g,0,0,-d);
 var F=[];for(var i=0;i<4;i++){var r=new T.Group();r.rotation.z=i*PI/2;g.add(r);var hg=new T.Group();hg.position.set(0,h,0);r.add(hg);
  var s=new T.Shape();s.moveTo(-h,0);s.lineTo(h,0);s.lineTo(.012,-h+.012);s.lineTo(-.012,-h+.012);s.closePath();mesh(new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelThickness:.008,bevelSize:.006,bevelSegments:2}),out,hg);
  var q=new T.Shape(),k=.17,w=.045;q.moveTo(-h+k,-k);q.lineTo(h-k,-k);q.lineTo(h-k-w,-k-w);q.lineTo(-h+k+w,-k-w);q.closePath();mesh(new T.ExtrudeGeometry(q,{depth:.006,bevelEnabled:false}),wh,hg,0,0,.031).castShadow=false;
  mesh(new T.ShapeGeometry(s),M('#ffa030',{roughness:.9,side:1,envMapIntensity:.2,bumpMap:kraft,bumpScale:.6}),hg,0,0,-.01);F.push(hg)}
 g.rotation.z=PI/4;g.userData.open=function(u){F.forEach(function(f,i){f.rotation.x=-u*(2.05+(i%2)*.16)})};return g}

function stage(el,o){var r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return null}
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;el.appendChild(r.domElement);
 var s=new T.Scene(),c=new T.PerspectiveCamera(o.fov,1,.1,60);s.environment=env(r);s.add(new T.HemisphereLight(0xfff4e4,0xffa24a,.75));
 var k=new T.DirectionalLight(0xfff3df,2.6);k.position.set(-4,6.5,8);k.castShadow=true;k.shadow.mapSize.set(2048,2048);k.shadow.radius=6;k.shadow.bias=-.0005;k.shadow.normalBias=.02;var q=k.shadow.camera;q.left=q.bottom=-6;q.right=q.top=6;q.far=30;s.add(k);
 function size(){var w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;r.setSize(w,h,false);c.aspect=w/h;o.fit(c,w,h);c.updateProjectionMatrix()}new ResizeObserver(size).observe(el);size();
 var on=false;new IntersectionObserver(function(e){on=e[0].isIntersecting},{threshold:.02}).observe(el);var t=0,l=performance.now();
 (function f(){requestAnimationFrame(f);var n=performance.now(),d=Math.min(.095,(n-l)/1000);l=n;if(!on||document.hidden)return;t+=d;o.tick(t,d);r.render(s,c)})();
 return{s:s,c:c,r:r,size:size}}
function eo(u){return 1-Math.pow(1-u,4)}function back(u){var c=1.5;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)}function cl(u){return Math.min(1,Math.max(0,u))}

/* ---------- главная сцена ---------- */
window.RombikHero=function(el,lab,items){
 var K={mug:mug,cup:cup,truck:truck,lamp:lamp,bunny:bunny,snake:snake,sponge:sponge,bricks:bricks,pot:pot};
 var B=box(2.5,1.7),G=new T.Group(),R=new T.Group(),mx=0,my=0,rx=0,ry=0,hov=null,W=[],start=RM?-9:-.9,shut=0,now=0,port=false,st;
 items.forEach(function(it,i){var g=new T.Group(),m=K[it.k]();g.add(m);m.rotation.set(it.r[0],it.r[1],it.r[2]);G.add(g);g.userData.it=it;W.push({g:g,m:m,it:it,i:i,s:1,p:i*1.7})});R.add(B,G);
 st=stage(el,{fov:28,fit:function(c,w,h){port=w/h<.95;c.position.z=Math.max(port?11:10.5,(port?5.1:11.2)/2/Math.tan(14*PI/180)/c.aspect);R.position.y=port?-.35:-.42},tick:function(t){now=t;
  if(shut&&t-shut>.85){start=t;shut=0}
  var o=shut?1-eo(cl((t-shut)/.6)):RM?1:back(cl((t-start)/.95));B.userData.open(o);B.rotation.z=PI/4+(t<start?Math.sin(t*34)*.02*cl(t*2):0);
  rx+=(my*.14-rx)*.06;ry+=(mx*.2-ry)*.06;R.rotation.set(rx,ry,0);
  W.forEach(function(w){var a=port?w.it.v:w.it.h,v=RM?1:cl((t-start-.28-w.i*.075)/1),e=shut?1-eo(cl((t-shut)/.5)):RM?1:back(v),arc=shut?0:Math.sin(v*PI)*1.5,b=RM?0:Math.sin(t*.9+w.p)*.07;
   w.g.visible=e>.01;w.g.position.set(a[0]*e,(a[1]+b)*e,-1+(a[2]+1)*e+arc);w.s+=((hov===w?1.16:1)-w.s)*.14;w.g.scale.setScalar(Math.max(.001,a[3]*(.25+.75*Math.min(1,e))*w.s));
   if(!RM){w.g.rotation.y=Math.sin(t*.45+w.p)*.34+(1-e)*4;w.g.rotation.x=Math.sin(t*.6+w.p)*.09+(1-e)*2}
   var U=w.m.userData,q=RM?1:t;if(U.s){U.s.forEach(function(s,i){s.position.set(.42-i*.17,-.05+i*.012,Math.sin(q*3+i*.75)*.12*(1+i*.07))});U.h.position.set(.72,.05,Math.sin(q*3-.75)*.1);U.h.rotation.y=-Math.cos(q*3-.75)*.3}else if(U.h)U.h.rotation.z=RM?0:Math.sin(t*1.6)*.12;
   if(U.w&&!RM)U.w.forEach(function(x){x.rotation.z+=hov===w?.12:.02})});
  if(hov){var p=hov.g.position.clone();p.y-=hov.it.lo*(port?hov.it.v:hov.it.h)[3];R.localToWorld(p);p.project(st.c);lab.style.transform='translate('+((p.x+1)/2*el.clientWidth)+'px,'+((1-p.y)/2*el.clientHeight)+'px) translate(-50%,8px)'}}});
 if(!st)return false;st.s.add(R);
 var wall=new T.Mesh(new T.PlaneGeometry(40,30),new T.ShadowMaterial({opacity:.2,color:0x7a3000}));wall.position.z=-1.72;wall.receiveShadow=true;st.s.add(wall);
 var ray=new T.Raycaster(),v2=new T.Vector2();
 function pick(e){var b=el.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);mx=v2.x;my=-v2.y;ray.setFromCamera(v2,st.c);var h=ray.intersectObjects([G,B],true)[0];for(var o=h&&h.object;o;o=o.parent){if(o===B)return'box';if(o.userData.it)return W.filter(function(w){return w.g===o})[0]}return null}
 function show(w){hov=w&&w!=='box'?w:null;el.style.cursor=w?'pointer':'';lab.classList.toggle('on',!!hov);if(hov)lab.innerHTML='<b>'+hov.it.n+'</b> '+hov.it.p}
 el.addEventListener('pointermove',function(e){if(e.pointerType==='mouse')show(pick(e))});el.addEventListener('pointerleave',function(){show(null);mx=my=0});
 el.addEventListener('click',function(e){var w=pick(e);if(w==='box'){if(!RM&&!shut)shut=now}else if(w)location.href=w.it.u});
 return true};

/* ---------- корзина: коробка наполняется до бесплатной доставки ---------- */
window.RombikCart=function(el){var B=box(2.1,1.7),R=new T.Group(),P=[],tgt=0,cur=0,full=0,fc=0;R.add(B);B.rotation.z=0;R.rotation.x=-1.05;R.rotation.z=.6;
 var cols=['#ffffff','#14213d','#7cc4ff','#ffd23f','#e8372c','#54b59c','#ffffff','#e98aa6'],sl=[[-.52,-.5,.92,.94,.6],[.5,-.55,.94,.82,.5],[-.5,.5,.9,.86,.72],[.52,.42,.88,.96,.66],[-.5,-.5,.86,.8,.42],[.5,-.5,.9,.84,.55],[-.48,.5,.92,.8,.36],[.5,.5,.86,.86,.42]],z=[-1.66,-1.66,-1.66,-1.66,-1.05,-1.15,-.93,-.99];
 sl.forEach(function(q,i){var g=new T.Group();mesh(rbox(q[2],q[3],q[4],.03,.02),M(cols[i],{roughness:.6,bumpMap:kraft,bumpScale:.5}),g);var rb=M(i%2?'#ff8400':'#14213d',{roughness:.4});mesh(rbox(.09,q[3]+.012,q[4]+.012,.005,.004),rb,g);mesh(rbox(q[2]+.012,.09,q[4]+.012,.005,.004),rb,g);g.position.set(q[0],q[1],z[i]+q[4]/2);g.userData.z=g.position.z;g.userData.k=0;R.add(g);P.push(g)});
 var st=stage(el,{fov:26,fit:function(c){c.position.set(0,.3,c.aspect<1?11.6:c.aspect>1.2?12:10);c.lookAt(0,-.7,0)},tick:function(t){cur+=(tgt-cur)*.07;fc+=(full-fc)*.06;P.forEach(function(g,i){var on=cur*8>i+.35||(i===0&&tgt>0);g.userData.k+=((on?1:0)-g.userData.k)*(RM?1:.09);var k=g.userData.k;g.visible=k>.01;g.position.z=g.userData.z+(1-k)*3;g.rotation.z=(1-k)*.8});B.userData.open(1-fc);R.rotation.z=.6+(RM?0:Math.sin(t*.4)*.09)}});if(!st)return null;
 st.s.add(R);var fl=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.16,color:0x5a2600}));fl.position.z=-1.74;fl.receiveShadow=true;R.add(fl);
 return function(u){tgt=Math.min(1,u);full=u>=1?1:0}};
/* ---------- губки ---------- */
window.RombikSponge=function(el,cols,cb){var A=[],hov=-1,sel=0,R=new T.Group();
 cols.forEach(function(c,i){var g=sponge();g.children[0].material.color.set(c);g.children[1].material.color.set(c).multiplyScalar(.55);R.add(g);A.push({g:g,y:0,r:0,x:0,z:0});g.userData.i=i});
 var st=stage(el,{fov:26,fit:function(c){var p=c.aspect<1.2;c.position.set(0,p?5:2.6,p?11.5:Math.max(5.6,14.2/c.aspect));c.lookAt(0,p?0:.12,0);A.forEach(function(a,i){a.x=p?(i%3-1)*1.35:(i-2.5)*1.15;a.z=p?(i<3?-.7:.9):0})},tick:function(t){A.forEach(function(a,i){var y=(i===sel?.62:hov===i?.2:0),sq=i===sel&&!RM?1+Math.sin(t*5)*.03:1;a.y+=(y-a.y)*.12;a.g.position.set(a.x,a.y,a.z);a.r+=((i===sel?1:0)-a.r)*.1;a.g.rotation.set(a.r*.75,a.r*(RM?.3:Math.sin(t*.8)*.5)-.25*(1-a.r),0);a.g.scale.set(sq,1/sq,sq)})}});if(!st)return null;
 st.s.add(R);var fl=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.2}));fl.rotation.x=-PI/2;fl.position.y=-.21;fl.receiveShadow=true;st.s.add(fl);
 var ray=new T.Raycaster(),v=new T.Vector2();function pk(e){var b=el.getBoundingClientRect();v.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(v,st.c);var h=ray.intersectObject(R,true)[0];return h?h.object.parent.userData.i:-1}
 el.addEventListener('pointermove',function(e){hov=pk(e);el.style.cursor=hov>=0?'pointer':''});el.addEventListener('click',function(e){var i=pk(e);if(i>=0){sel=i;cb(i)}});return function(i){sel=i}};
})();
