// Preferências de idioma e tema
const $=s=>document.querySelector(s), root=document.documentElement;
let lang=localStorage.getItem('language')||'pt',dark=localStorage.getItem('theme')==='dark';
const translations=[...document.querySelectorAll('[data-en]')];
translations.forEach(e=>e.dataset.pt=e.textContent);
function update() {
    root.classList.toggle('dark',dark);
    root.lang=lang==='pt'?'pt-BR':'en';
    translations.forEach(e=>e.textContent=e.dataset[lang]);
    $('#pt').classList.toggle('active',lang==='pt');
    $('#en').classList.toggle('active',lang==='en');
    for (const [id, label, locale] of [['pt','Português','pt-BR'],['en','English','en']]) {
        const button=document.getElementById(id);
        button.setAttribute('aria-label',label);
        button.setAttribute('lang',locale);
        button.setAttribute('aria-pressed',String(lang===id));
    }
    const portrait=document.querySelector('.portrait-trigger');
    if(portrait) portrait.setAttribute('aria-label',lang==='pt'?'Ampliar fotografia de Pedro Ataide':'Enlarge photo of Pedro Ataide');
    document.querySelectorAll('.academic-prev,.academic-next').forEach(button=>button.setAttribute('aria-label',button.classList.contains('academic-prev')?(lang==='pt'?'Fotografia anterior':'Previous photo'):(lang==='pt'?'Próxima fotografia':'Next photo')));
    ($('#theme')||$('#tema')).setAttribute('aria-label',lang==='pt'?(dark?'Ativar modo claro':'Ativar modo escuro'):(dark?'Switch to light mode':'Switch to dark mode'));
    ($('#theme')||$('#tema')).setAttribute('aria-pressed',String(dark));
    ($('#theme')||$('#tema')).title=($('#theme')||$('#tema')).getAttribute('aria-label');
    if ($('#landscape') && $('#caption')) {
        $('#landscape').src=dark?'img/amazon.webp':'img/recife.webp';
        $('#landscape').alt=dark?'Amazônia':'Recife Antigo';
        $('#caption').textContent=dark?(lang==='pt'?'Rio da Amazônia — Brasil':'Amazon River — Brazil'):(lang==='pt'?'Recife — Pernambuco, Brasil':'Recife — Pernambuco, Brazil');
    }
    localStorage.setItem('theme',dark?'dark':'light');
    localStorage.setItem('language',lang)
}
$('#pt').onclick=()=> {
    lang='pt';
    update()
};
$('#en').onclick=()=> {
    lang='en';
    update()
};
($('#theme')||$('#tema')).onclick=()=> {
    dark=!dark;
    update()
};
update();

// Abertura: Pokébola, cartão e portfólio
const intro=$('#intro'), welcome=$('#welcome-screen');
if(intro && welcome){
    const main=$('main'), landscape=$('.landscape-band'), card=$('#welcome-card');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let entered=false;
    try { entered=sessionStorage.getItem('portfolio-entered')==='1'; } catch(e){}
    if(entered){ intro.remove(); }
    else {
        main.inert=true;
        if(landscape) landscape.inert=true;
        document.body.classList.add('welcome-active');
        welcome.hidden=false;
        const reveal=()=>{intro.remove(); card.focus({preventScroll:true});};
        if(reduced) reveal();
        else setTimeout(()=>{intro.classList.add('hide'); setTimeout(reveal,320);},1250);
        card.addEventListener('click',()=>{
            try {sessionStorage.setItem('portfolio-entered','1');} catch(e){}
            welcome.hidden=true;
            document.body.classList.remove('welcome-active');
            main.inert=false;
            if(landscape) landscape.inert=false;
            const heading=main.querySelector('h1');
            if(heading){heading.tabIndex=-1; heading.focus({preventScroll:true});}
            window.scrollTo(0,0);
        });
    }
}

// Equipes Pokémon por região
const teams= {
    Kanto:[[3,'Venusaur'],[65,'Alakazam'],[94,'Gengar'],[131,'Lapras'],[143,'Snorlax'],[149,'Dragonite']],Johto:[[160,'Feraligatr'],[169,'Crobat'],[181,'Ampharos'],[214,'Heracross'],[196,'Espeon'],[229,'Houndoom']],Sinnoh:[[395,'Empoleon'],[398,'Staraptor'],[405,'Luxray'],[445,'Garchomp'],[468,'Togekiss'],[467,'Magmortar']],Unova:[[500,'Emboar'],[635,'Hydreigon'],[537,'Seismitoad'],[545,'Scolipede'],[553,'Krookodile'],[609,'Chandelure']],Kalos:[[658,'Greninja'],[663,'Talonflame'],[681,'Aegislash'],[706,'Goodra'],[701,'Hawlucha'],[697,'Tyrantrum']]
};
const paths= {
    Johto:'generation-iv/heartgold-soulsilver/',Sinnoh:'generation-iv/platinum/',Unova:'generation-v/black-white/'
};

// Pré-visualizações flutuantes
const popup=$('#popup');
let current;
function close() {
    if(!popup) return;
    popup.classList.remove("visible");
    document.body.classList.remove("preview-active", "map-preview-active");
    current?.classList.remove("preview-selected");
    if(current?.matches("button")) current.setAttribute("aria-expanded","false");
    popup.setAttribute("aria-hidden","true");
    current=null;
    resetMotion();
}
function show(e) {
    if(!popup || current===e) return;
    close();
    current=e;
    const k=e.dataset.popup;
    popup.replaceChildren();
    if(teams[k]) {
        const grid=document.createElement('div');
        grid.className='team';
        for(const [id,name] of teams[k]) {
            const cell=document.createElement('div'),img=document.createElement('img');
            img.alt=name;
            img.src=k==='Kanto'?`img/Spr_3f_${String(id).padStart(3,'0')}.png`:k==='Kalos'?`https://play.pokemonshowdown.com/sprites/gen5/${name.toLowerCase()}.png`:`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/${paths[k]}${id}.png`;
            img.onerror=()=>img.style.visibility='hidden';
            cell.append(img,document.createTextNode(name));
            grid.append(cell)
        }
        const indicator=document.createElement('div');
        indicator.className='pokemon-audio-indicator';
        indicator.setAttribute('aria-hidden','true');
        for(let i=0;i<4;i++) indicator.append(document.createElement('span'));
        popup.append(indicator,grid)
    }
    else if(k==='cesar') {
        const data={"pt": {"meta": "Bacharelado em Ciência da Computação · 2026 – atualmente", "text": "Estudo Ciência da Computação na CESAR School, localizada no Recife Antigo e integrada ao ecossistema de inovação do Porto Digital. A instituição utiliza metodologias de aprendizagem baseadas em problemas (PBL), aproximando a formação acadêmica dos desafios reais do mercado de tecnologia."}, "en": {"meta": "BSc in Computer Science · 2026 – present", "text": "I study Computer Science at CESAR School, located in Recife Antigo and part of the Porto Digital innovation ecosystem. The institution uses problem-based learning (PBL), connecting academic education with real-world challenges in the technology industry."}}[lang];
        const card=document.createElement('div');
        card.className='cesar-preview';
        card.innerHTML='<div class="cesar-preview-heading"><img src="img/cesar-symbol.png" alt=""><strong><span class="cesar-accent">CESAR</span> School</strong></div><div class="cesar-preview-meta"></div><p></p><img class="cesar-preview-photo" src="img/cesar/1.webp" alt="">';
        card.querySelector('.cesar-preview-meta').textContent=data.meta;
        card.querySelector('p').textContent=data.text;
        popup.append(card);
    }
    else {
        const img=document.createElement('img');
        img.src=`img/${k}.webp`;
        if(k==='portrait')img.className='portrait-preview';
        img.alt= {
            portrait:'Pedro Ataide',map:'Pernambuco',clarice:'Clarice Lispector',tarsila:'A Lua',monet:'Impressão, nascer do sol'
        }[k];
        popup.append(img)
    }
    popup.hidden=false;
    popup.setAttribute("aria-hidden","false");
    if(e.matches("button")) e.setAttribute("aria-expanded","true");
    if(e.closest("section") || k === "map") {
        document.body.classList.add("preview-active");
        if(k === "map") document.body.classList.add("map-preview-active");
        e.classList.add("preview-selected");
    }
    const r=e.getBoundingClientRect(),w=popup.offsetWidth,h=popup.offsetHeight;
    popup.style.left=Math.max(10,Math.min(innerWidth-w-10,r.left))+'px';
    popup.style.top=Math.max(10,r.top-h-8>10?r.top-h-8:Math.min(innerHeight-h-10,r.bottom+8))+'px';
    popup.classList.add('visible');
}

// Movimento proporcional à posição do cursor sobre o nome
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let motionFrame=0, lastTime=0;
const motionKeys=['--dx','--dy','--tilt','--pitch','--yaw'];
let position=[0,0,0,0,0], velocity=[0,0,0,0,0], target=[0,0,0,0,0];
function resetMotion() {
    cancelAnimationFrame(motionFrame);
    motionFrame=0; lastTime=0;
    position.fill(0); velocity.fill(0); target.fill(0);
    if(popup) motionKeys.forEach(key=>popup.style.removeProperty(key));
}
function animateMotion(time) {
    const dt=Math.min(0.025,(time-(lastTime||time-16))/1000);
    lastTime=time;
    let moving=false;
    position.forEach((value,i)=>{
        velocity[i]+=(target[i]-value)*260*dt;
        velocity[i]*=Math.exp(-23*dt);
        position[i]+=velocity[i]*dt;
        if(Math.abs(target[i]-position[i])>.015 || Math.abs(velocity[i])>.05) moving=true;
        else {position[i]=target[i]; velocity[i]=0;}
        popup.style.setProperty(motionKeys[i],`${position[i]}${i<2?'px':'deg'}`);
    });
    motionFrame=moving?requestAnimationFrame(animateMotion):0;
    if(!moving)lastTime=0;
}
function movePreview(event, element) {
    if(current!==element || event.pointerType!=='mouse' || reducedMotion.matches) return;
    const r=element.getBoundingClientRect();
    const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
    const x=clamp((event.clientX-r.left)/r.width*2-1,-1,1);
    const y=clamp((event.clientY-r.top)/r.height*2-1,-1,1);
    const left=parseFloat(popup.style.left), top=parseFloat(popup.style.top);
    target=[clamp(x*38,10-left,innerWidth-popup.offsetWidth-10-left),
        clamp(y*23,10-top,innerHeight-popup.offsetHeight-10-top),x*6,-y*12,x*15];
    if(!motionFrame)motionFrame=requestAnimationFrame(animateMotion);
}
reducedMotion.addEventListener('change',resetMotion);

// Eventos de interação
document.querySelectorAll('.hover').forEach(e=> {
    if(popup && e.matches('button')) {
        e.setAttribute('aria-controls','popup');
        e.setAttribute('aria-expanded','false');
    }
    e.addEventListener('pointerenter',v=> {
        if(v.pointerType==='mouse'){show(e);movePreview(v,e)}
    });
    e.addEventListener('pointermove',v=>movePreview(v,e));
    e.addEventListener('pointerleave',v=> {
        if(v.pointerType==='mouse')close()
    });
    e.addEventListener('focus',()=>show(e));
    e.addEventListener('blur',close);
    e.addEventListener('click',()=>show(e))
});
document.addEventListener('pointerdown',e=> {
    if(!e.target.closest('.hover')&&!popup?.contains(e.target))close()
});
document.addEventListener('keydown',e=> {
    if(e.key==='Escape')close()
});
window.addEventListener('scroll',close, {
    passive:true
});
window.addEventListener('resize',close);

// Galeria acadêmica
{const track=document.querySelector('.academic-track');if(track){const slides=[...track.children],prev=document.querySelector('.academic-prev'),next=document.querySelector('.academic-next'),count=document.querySelector('.academic-count');let index=0;const offset=i=>slides[i].offsetLeft-slides[0].offsetLeft;function sync(){const end=track.scrollWidth-track.clientWidth;index=track.scrollLeft>=end-3&&end>3?slides.length-1:slides.reduce((best,s,i)=>Math.abs(offset(i)-track.scrollLeft)<Math.abs(offset(best)-track.scrollLeft)?i:best,0);count.textContent=`${index+1} / ${slides.length}`;prev.disabled=track.scrollLeft<3;next.disabled=track.scrollLeft>=end-3;}function move(dir){const i=Math.max(0,Math.min(slides.length-1,index+dir));track.scrollTo({left:offset(i),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}prev.onclick=()=>move(-1);next.onclick=()=>move(1);track.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);sync();}}

// V23 — movimento elástico das fotografias, com a mesma física da página inicial.
document.querySelectorAll('.academic-slide a').forEach(card => {
    const img=card.querySelector('img');
    const pos=[0,0,0,0,0], vel=[0,0,0,0,0], goal=[0,0,0,0,0];
    let frame=0, last=0;
    function animate(time) {
        const dt=Math.min(.025,(time-(last||time-16))/1000);
        last=time;
        let moving=false;
        pos.forEach((value,i)=>{
            vel[i]+=(goal[i]-value)*260*dt;
            vel[i]*=Math.exp(-23*dt);
            pos[i]+=vel[i]*dt;
            if(Math.abs(goal[i]-pos[i])>.015 || Math.abs(vel[i])>.05) moving=true;
            else {pos[i]=goal[i];vel[i]=0;}
            img.style.setProperty(motionKeys[i],`${pos[i]}${i<2?'px':'deg'}`);
        });
        frame=moving?requestAnimationFrame(animate):0;
        if(!moving)last=0;
    }
    function start(){if(!frame)frame=requestAnimationFrame(animate);}
    function move(event){
        if(event.pointerType!=='mouse'||reducedMotion.matches)return;
        const r=card.getBoundingClientRect();
        const clamp=n=>Math.max(-1,Math.min(1,n));
        const x=clamp((event.clientX-r.left)/r.width*2-1);
        const y=clamp((event.clientY-r.top)/r.height*2-1);
        // Amplitude menor para manter a foto dentro da moldura do carrossel.
        const amount=Math.min(12,r.width*.035);
        goal.splice(0,5,x*amount,y*amount*.7,x*2,-y*5,x*6);
        card.classList.add('photo-moving');start();
    }
    function leave(){goal.fill(0);card.classList.remove('photo-moving');start();}
    card.addEventListener('pointerenter',move);
    card.addEventListener('pointermove',move);
    card.addEventListener('pointerleave',leave);
    card.addEventListener('pointercancel',leave);
    reducedMotion.addEventListener('change',()=>{
        cancelAnimationFrame(frame);frame=0;last=0;pos.fill(0);vel.fill(0);goal.fill(0);
        motionKeys.forEach(key=>img.style.removeProperty(key));card.classList.remove('photo-moving');
    });
});

// Keep readable initials if a remote technology icon cannot be loaded.
document.querySelectorAll('.tech-icon img').forEach(img => {
    const fallback = () => { img.hidden = true; img.style.display = 'none'; };
    img.addEventListener('error', fallback);
    if (img.complete && !img.naturalWidth) fallback();
});
