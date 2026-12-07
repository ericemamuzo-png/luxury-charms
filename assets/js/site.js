const WHATSAPP_NUMBER = "2340000000000"; // Fictional Nigerian-format placeholder; invalid and must be replaced before launch.
const navItems=[['Home','index.html'],['About Us','about.html'],['Services','services.html'],['Project Gallery','gallery.html'],['Reviews','reviews.html'],['Contact Us','contact.html']];
const path=location.pathname.split('/').pop()||'index.html';
const nav=navItems.map(([label,url])=>`<a href="${url}" class="${path===url?'active':''}">${label}</a>`).join('');
const header=`<header><div class="brand-masthead"><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button><a class="brand-lockup" href="index.html"><span class="brand-symbol" aria-hidden="true"></span><span><span class="brand-name">LUXURY CHARMS</span><span class="brand-tag">Crafted for living</span></span></a></div><nav class="main-nav" aria-label="Main navigation">${nav}</nav></header>`;
const footer=`<footer class="site-footer"><div class="footer-top"><div><div class="footer-brand">LUXURY CHARMS</div><p>Thoughtful furniture design, custom woodwork and considered interiors.</p></div><div><div class="footer-heading">Explore</div><div class="footer-links">${navItems.map(([l,u])=>`<a href="${u}">${l}</a>`).join('')}</div></div><div><div class="footer-heading">Start a conversation</div><p>Tell us what you have in mind. We'll help you shape the details.</p><a href="contact.html">Make an enquiry →</a></div></div><div class="footer-bottom"><span>© <span id="year"></span> LUXURY CHARMS</span><span>Fictional demonstration website · Sample imagery and content</span></div></footer>`;
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-site-header]').forEach(el=>el.innerHTML=header);
 document.querySelectorAll('[data-site-footer]').forEach(el=>el.innerHTML=footer);
 document.querySelectorAll('[data-whatsapp]').forEach(el=>el.href=whatsappLink('Hello, I would like to make an enquiry about LUXURY CHARMS.'));
 const toggle=document.querySelector('.menu-toggle'); if(toggle){const navEl=document.querySelector('.main-nav');const setMenu=(open)=>{document.body.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');};toggle.addEventListener('click',()=>setMenu(!document.body.classList.contains('menu-open')));navEl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 const form=document.getElementById('inquiry-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const message=[`Hello LUXURY CHARMS, I'd like to make an enquiry.`,`Name: ${data.get('name')}`,`Phone: ${data.get('phone')}`,`Email: ${data.get('email')||'Not provided'}`,`Service: ${data.get('service')}`,`Project details: ${data.get('message')}`].join('\n');if(!WHATSAPP_NUMBER){alert('The demo WhatsApp number is not configured.');return;}window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener');});
 const galleryGrid=document.querySelector('.gallery-grid');
 if(galleryGrid){
  const galleryImages=[...galleryGrid.querySelectorAll('img')];
  const viewer=document.createElement('div');
  viewer.className='image-viewer';
  viewer.setAttribute('role','dialog');viewer.setAttribute('aria-modal','true');viewer.setAttribute('aria-label','Gallery image viewer');
  viewer.innerHTML=`<button class="viewer-close" type="button" aria-label="Close image viewer">×</button><button class="viewer-prev" type="button" aria-label="Previous image">‹</button><div class="viewer-stage"><img alt=""></div><button class="viewer-next" type="button" aria-label="Next image">›</button><div class="viewer-toolbar"><button type="button" data-zoom-out aria-label="Zoom out">−</button><span data-viewer-count></span><button type="button" data-zoom-in aria-label="Zoom in">+</button><button type="button" data-zoom-reset>Reset</button></div>`;
  document.body.appendChild(viewer);
  const viewImg=viewer.querySelector('.viewer-stage img'),stage=viewer.querySelector('.viewer-stage'),count=viewer.querySelector('[data-viewer-count]');
  let current=0,scale=1,startX=0,startY=0,pinchStart=0,pinchScale=1;
  const resetZoom=()=>{scale=1;viewImg.style.transform='scale(1)';};
  const show=(index)=>{current=(index+galleryImages.length)%galleryImages.length;const source=galleryImages[current];viewImg.src=source.currentSrc||source.src;viewImg.alt=source.alt||'Gallery image';count.textContent=`${current+1} / ${galleryImages.length}`;resetZoom();};
  const close=()=>{viewer.classList.remove('is-open');document.body.classList.remove('viewer-open');};
  galleryGrid.addEventListener('click',event=>{const img=event.target.closest('img');if(!img)return;const index=galleryImages.indexOf(img);if(index<0)return;show(index);viewer.classList.add('is-open');document.body.classList.add('viewer-open');});
  galleryImages.forEach((img,index)=>{img.closest('figure').classList.add('gallery-clickable');img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label',`Open gallery image ${index+1}`);img.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();img.click();}});});
  viewer.querySelector('.viewer-close').addEventListener('click',close);
  viewer.querySelector('.viewer-prev').addEventListener('click',()=>show(current-1));
  viewer.querySelector('.viewer-next').addEventListener('click',()=>show(current+1));
  viewer.querySelector('[data-zoom-in]').addEventListener('click',()=>{scale=Math.min(4,scale+.5);viewImg.style.transform=`scale(${scale})`;});
  viewer.querySelector('[data-zoom-out]').addEventListener('click',()=>{scale=Math.max(1,scale-.5);viewImg.style.transform=`scale(${scale})`;});
  viewer.querySelector('[data-zoom-reset]').addEventListener('click',resetZoom);
  viewer.addEventListener('click',event=>{if(event.target===viewer)close();});
  document.addEventListener('keydown',event=>{if(!viewer.classList.contains('is-open'))return;if(event.key==='Escape')close();if(event.key==='ArrowLeft')show(current-1);if(event.key==='ArrowRight')show(current+1);});
  stage.addEventListener('touchstart',event=>{if(event.touches.length===1){startX=event.touches[0].clientX;startY=event.touches[0].clientY;}else if(event.touches.length===2){pinchStart=Math.hypot(event.touches[0].clientX-event.touches[1].clientX,event.touches[0].clientY-event.touches[1].clientY);pinchScale=scale;}},{passive:true});
  stage.addEventListener('touchmove',event=>{if(event.touches.length===2&&pinchStart){const distance=Math.hypot(event.touches[0].clientX-event.touches[1].clientX,event.touches[0].clientY-event.touches[1].clientY);scale=Math.max(1,Math.min(4,pinchScale*distance/pinchStart));viewImg.style.transform=`scale(${scale})`;event.preventDefault();}},{passive:false});
  stage.addEventListener('touchend',event=>{if(event.changedTouches.length===1&&scale===1){const dx=event.changedTouches[0].clientX-startX,dy=event.changedTouches[0].clientY-startY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))show(current+(dx<0?1:-1));}if(!event.touches.length)pinchStart=0;},{passive:true});
 }
 const hero=document.querySelector('[data-hero-rotator]');if(hero){const slides=JSON.parse(hero.dataset.slides);let i=0;const img=hero.querySelector('img'),caption=hero.querySelector('[data-hero-caption]'),counter=hero.querySelector('[data-hero-index]');setInterval(()=>{hero.classList.add('is-changing');setTimeout(()=>{i=(i+1)%slides.length;img.src=slides[i].src;if(slides[i].srcset)img.srcset=slides[i].srcset;img.alt=slides[i].alt;caption.textContent=slides[i].caption;counter.textContent=`0${i+1} / 0${slides.length}`;hero.classList.remove('is-changing')},650)},5000);}
});
function whatsappLink(message){return WHATSAPP_NUMBER?`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`:'#';}
