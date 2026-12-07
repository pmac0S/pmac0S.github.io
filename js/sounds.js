// Microinterações sonoras — Web Audio API, sem arquivos externos.
(() => {
    'use strict';
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const key = 'portfolio-sound';
    let enabled = true;
    try { enabled = localStorage.getItem(key) !== 'off'; } catch (_) {}
    let context, hoverVoice, lastHover = -Infinity, unlockPending;
    const selector = 'a[href], button, .hover, [role="button"], [data-popup]';
    const target = node => node instanceof Element ? node.closest(selector) : null;
    const valid = el => el && !el.matches(':disabled,[aria-disabled="true"]');
    const toggle = document.createElement('button');
    toggle.id = 'sound-toggle';
    toggle.type = 'button';
    function refresh() {
        const en = document.documentElement.lang === 'en';
        const label = en ? (enabled ? 'Mute sound effects' : 'Enable sound effects') : (enabled ? 'Desativar efeitos sonoros' : 'Ativar efeitos sonoros');
        toggle.title = label;
        toggle.setAttribute('aria-label', label);
        toggle.setAttribute('aria-pressed', String(enabled));
        toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>${enabled ? '<path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>' : '<path d="m15 9 6 6m0-6-6 6"/>'}</svg>`;
    }
    (document.querySelector('.controls, .controles') || document.body).append(toggle);
    refresh();
    new MutationObserver(refresh).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    let music = null, currentRegion = null;
    const regions = new Set(['Kanto','Johto','Sinnoh','Unova','Kalos']);
    const popup = document.getElementById('popup');
    function showMusicIndicator(active) {
        if (!popup) return;
        popup.classList.toggle('music-playing', active);
    }
    function stopMusic() {
        showMusicIndicator(false);
        const track = music;
        music = null; currentRegion = null;
        if (track) {
            track.pause();
            // Release the media resource and cancel any outstanding download.
            track.removeAttribute('src');
            track.load();
        }
    }
    function playRegion(region) {
        if (!enabled) return;
        if (currentRegion === region) return;
        stopMusic();
        const track = new window.Audio();
        track.preload = 'none';
        track.src = `audio/${region.toLowerCase()}.mp3`;
        track.volume = 0.45;
        music = track; currentRegion = region;
        track.loop = true;
        track.addEventListener('playing', () => { if (music === track && enabled) showMusicIndicator(true); });
        for (const event of ['pause', 'waiting', 'ended', 'error']) {
            track.addEventListener(event, () => { if (music === track) showMusicIndicator(false); });
        }
        track.play().catch(() => { if (music === track) stopMusic(); });
    }
    window.addEventListener('pagehide', stopMusic);
    const regionTarget = node => {
        const el = node instanceof Element ? node.closest('[data-popup]') : null;
        return el && regions.has(el.dataset.popup) ? el : null;
    };
    document.addEventListener('pointerover', e => {
        if (e.pointerType !== 'mouse') return;
        const el = regionTarget(e.target);
        if (el && el !== regionTarget(e.relatedTarget)) playRegion(el.dataset.popup);
    });
    document.addEventListener('pointerout', e => {
        if (e.pointerType !== 'mouse') return;
        const el = regionTarget(e.target);
        if (el && el !== regionTarget(e.relatedTarget) && currentRegion === el.dataset.popup) stopMusic();
    });
    window.addEventListener('blur', stopMusic);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stopMusic(); });
    document.addEventListener('pointerdown', e => {
        const el = regionTarget(e.target);
        if (e.pointerType === 'mouse' && el) playRegion(el.dataset.popup);
    });
    function unlock() {
        if (!enabled) return Promise.resolve(false);
        try {
            context ||= new AudioContextClass({latencyHint:'interactive'});
            if (context.state === 'running') return Promise.resolve(true);
            if (!unlockPending) {
                unlockPending = context.resume()
                    .then(() => enabled && context.state === 'running')
                    .catch(() => false)
                    .finally(() => { unlockPending = null; });
            }
            return unlockPending;
        } catch (_) { return Promise.resolve(false); }
    }
    function stopHover() {
        if (!hoverVoice) return;
        const {osc, gain} = hoverVoice;
        hoverVoice = null;
        const t = context.currentTime;
        try { gain.gain.cancelAndHoldAtTime(t); } catch (_) { gain.gain.cancelScheduledValues(t); }
        gain.gain.setTargetAtTime(.0001,t,.003);
        try { osc.stop(t+.015); } catch (_) {}
    }
    function play(hover) {
        if (!enabled || !context || context.state !== 'running') return;
        if (hover) stopHover();
        const [type,start,end,attack,decay,release,level] = hover ? ['triangle',900,1200,.002,.05,.02,.20] : ['sine',1400,320,.001,.07,.03,.72];
        const t = context.currentTime, duration = attack+decay+release;
        const osc = context.createOscillator(), gain = context.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(start,t);
        osc.frequency.exponentialRampToValueAtTime(end,t+duration);
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.linearRampToValueAtTime(level,t+attack);
        gain.gain.setTargetAtTime(.0001,t+attack,decay/3);
        osc.connect(gain).connect(context.destination);
        osc.onended = () => { osc.disconnect(); gain.disconnect(); if (hoverVoice?.osc === osc) hoverVoice = null; };
        osc.start(t); osc.stop(t+duration+.1);
        if (hover) hoverVoice = {osc,gain};
    }
    function unlockOnGesture() {
        if (enabled && context?.state !== 'running') unlock();
    }
    for (const event of ['pointerdown','keydown','touchend']) window.addEventListener(event,unlockOnGesture,{capture:true,passive:true});
    document.addEventListener('pointerover',e => {
        if (e.pointerType !== 'mouse') return;
        const el = target(e.target);
        if (!valid(el) || el === target(e.relatedTarget) || performance.now()-lastHover < 35) return;
        lastHover = performance.now(); play(true);
    });
    document.addEventListener('pointerout',e => {
        if (e.pointerType === 'mouse' && target(e.target) !== target(e.relatedTarget)) stopHover();
    });
    document.addEventListener('click',e => {
        const el = target(e.target);
        if (!valid(el) || el === toggle) return;
        if (context?.state === 'running') play(false);
        else unlock().then(ok => { if (ok) play(false); });
    },true);
    toggle.addEventListener('click',async () => {
        enabled = !enabled;
        try { localStorage.setItem(key,enabled?'on':'off'); } catch (_) {}
        refresh();
        if (enabled) { if (await unlock()) play(false); }
        else { stopMusic(); stopHover(); if (context?.state === 'running') context.suspend().catch(()=>{}); }
    });
})();
