(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches, fine=matchMedia('(hover:hover) and (min-width:901px)').matches;
if(still)return;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('reveal-3d','in'),900)}}),{threshold:.08});
document.querySelectorAll('main section:not(:first-of-type) h2,.process-item,.studio-shots a').forEach(el=>{el.classList.add('reveal-3d');io.observe(el)});
if(!fine)return;
document.querySelectorAll('.pricing-card,.work-card,.seo-card,.software-card,.web-package-card,.team-card,.studio-shots a').forEach(c=>{
c.classList.add('studio-tilt');
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateX(${((e.clientY-r.top)/r.height-.5)*-5}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*5}deg)`});
c.addEventListener('pointerleave',()=>c.style.transform='')});
const hero=document.querySelector('.agency-hero,.page-hero,.case-hero');if(!hero)return;
const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
s.onload=()=>{try{
const cv=document.createElement('canvas');cv.className='studio-canvas';cv.setAttribute('aria-hidden','true');
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});hero.prepend(cv);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=12;
const g=new THREE.Group();sc.add(g);
const wire=(geo,color,x,y,z)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color,wireframe:true,transparent:true,opacity:.28}));m.position.set(x,y,z);g.add(m)};
wire(new THREE.TorusKnotGeometry(2,.45,100,12),0x6c7cff,4.5,0,-2);
wire(new THREE.IcosahedronGeometry(.8),0x55e6f5,-6,2.5,-1);
wire(new THREE.OctahedronGeometry(.6),0xa978ff,.5,-3,1);
const size=()=>{R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(hero.clientWidth,hero.clientHeight,false);cam.aspect=hero.clientWidth/hero.clientHeight;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
let mx=0,my=0,on=true;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hero);
const tick=()=>{requestAnimationFrame(tick);if(!on)return;g.children.forEach((m,i)=>{m.rotation.x+=.0015*(i+1);m.rotation.y+=.002});g.rotation.y+=(mx*.25-g.rotation.y)*.04;g.rotation.x+=(my*.15+scrollY*.0004-g.rotation.x)*.04;R.render(sc,cam)};tick();
}catch(e){}};
document.body.append(s);
})();
