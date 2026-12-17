/* C0P4S — V0.12.5 Aquarium Life */
window.mountDeck = function (host, api) {
    const root = document.createElement('section');
    root.className = 'deckshop';
    host.append(root);
    const style = document.createElement('style');
    style.textContent = `
.deckshop {
    background:#10090d;
    color:#e5b16b;
    font:12px monospace
}
.deckshop * {
    box-sizing:border-box
}
.deckshop .ds-body {
    display:flex;
    overflow:hidden
}
.deckshop .ds-view {
    height:320px;
    flex:1;
    min-width:0;
    position:relative;
    overflow:hidden;
    background:#142e35;
    cursor:pointer
}
.deckshop .ds-scene {
    position:absolute;
    inset:0;
    transition:transform 2.6s cubic-bezier(.45,.05,.25,1)
}
.deckshop .ds-scene.down {
    transform:translateY(-82px)
}
.deckshop .ds-water {
    position:absolute;
    inset:0 0 -100px;
    background:linear-gradient(#10272e,#17383e)
}
.deckshop .ds-table {
    position:absolute;
    top:255px;
    height:70px;
    width:100%;
    background:#54483c;
    border-top:2px solid #77624d
}
.deckshop .ds-outside {
    position:absolute;
    top:325px;
    height:150px;
    width:100%;
    background:#290d17;
    border-top:3px solid #67303d
}
.deckshop .ds-sprite {
    position:absolute;
    top:12px;
    left:50%;
    width:180px;
    height:232px;
    transform:translate(-50%,400px);
    transition:transform .85s ease-in-out;
    display:grid;
    place-items:center;
    color:#9dbdb6;
    border:1px dashed #658b87;
    background:#214044
}
.deckshop .ds-sprite span {
    text-align:center;
    padding:5px;
    font-size:10px;
    overflow-wrap:anywhere;
    max-width:100%
}
.deckshop .ds-sprite.loaded {
    background:none;
    border:0
}
.deckshop .ds-sprite img {
    width:100%;
    height:100%;
    object-fit:contain;
    image-rendering:pixelated
}
.deckshop .ds-sprite.up {
    transform:translate(-50%,0)
}
.deckshop .ds-sprite.lean {
    transform:translate(-50%,20px) rotate(3deg)
}
.deckshop .ds-die {
    position:absolute;
    top:275px;
    left:50%;
    width:33px;
    height:33px;
    display:grid;
    place-content:center;
    background:#74582c;
    border:2px solid #e5b16b;
    color:#ffda99;
    font-size:26px;
    transform:translate(-50%,-400px) rotate(-65deg);
    opacity:0
}
.deckshop .ds-die.drop {
    opacity:1;
    transform:translate(-50%,0) rotate(0);
    transition:transform 2.8s cubic-bezier(.2,.3,.35,1)
}
.deckshop .ds-player {
    position:absolute;
    top:350px;
    left:50%;
    transform:translateX(-50%);
    width:33px;
    height:33px;
    display:grid;
    place-content:center;
    background:#671b30;
    border:2px solid #d43b54;
    color:#ff8298;
    font-size:26px;
    opacity:0;
    transition:opacity .6s
}
.deckshop .ds-glass {
    position:absolute;
    inset:0 0 auto;
    height:325px;
    background:linear-gradient(120deg,transparent 12%,#c5f7ff06 12% 20%,transparent 20% 70%,#c5f7ff07 70% 74%,transparent 74%);
    pointer-events:none
}
.deckshop .ds-speech {
    position:absolute;
    left:12px;
    right:12px;
    bottom:12px;
    padding:10px;
    background:#0a141be8;
    border:1px solid #527c7b;
    color:#d4e2d8;
    line-height:1.6
}
.deckshop .ds-speech.high {
    bottom:auto;
    top:12px
}
.deckshop .ds-bubble {
    position:absolute;
    border:1px solid #b7e6df35;
    border-radius:50%;
    animation:dsbubble 8s linear infinite;
    pointer-events:none
}
@keyframes dsbubble {
    from {
    top:300px;
    opacity:0
}
20% {
    opacity:1
}
to {
    top:-20px;
    opacity:0
}

}
.deckshop .ds-catalog {
    width:0;
    overflow:hidden;
    transition:width .6s;
    flex-shrink:0;
    background:#1b1015
}
.deckshop .ds-catalog.open {
    width:43%;
    border-left:1px solid #a16d48
}
.deckshop .ds-items {
    padding:8px;
    max-height:275px;
    overflow:auto
}
.deckshop .ds-items button {
    display:block;
    width:100%;
    text-align:left;
    margin:4px 0
}
.deckshop .ds-actions {
    padding:8px;
    display:flex;
    gap:5px;
    flex-wrap:wrap
}
.deckshop button {
    font:11px monospace;
    background:#211018;
    border:1px solid #67303d;
    color:#e5b16b;
    padding:8px;
    cursor:pointer
}
.deckshop [hidden] {
    display:none!important
}
.deckshop .ds-hint {
    position:absolute;
    bottom:25px;
    width:100%;
    text-align:center;
    color:#a5c7bf
}
.deckshop .ds-hand {
    position:absolute;
    top:252px;
    width:38px;
    height:32px;
    object-fit:contain;
    image-rendering:pixelated;
    display:none
}
.deckshop .ds-hand.active {
    display:block
}

`;
    style.textContent += `
.deckshop .ds-die,.deckshop .ds-player {
    width:36px;
    height:36px;
    background:none;
    border:0;
    display:block;
    image-rendering:pixelated
}
.deckshop .ds-rollbubble {
    position:absolute;
    border:1px solid #b7e6df55;
    border-radius:50%;
    pointer-events:none
}

`;
    style.textContent += `
.deckshop .ds-sprite img {
    transform-origin:50% 85%
}
.deckshop .ds-sprite.up img,.deckshop .ds-sprite.lean img {
    animation:none
}
.deckshop .ds-sprite[data-pose="Talk"] img {
    animation:deckTalk .85s ease-out 1
}
.deckshop .ds-sprite[data-pose="Relieved"] img {
    animation:deckRelief 1.2s ease-out both
}
.deckshop .ds-sprite[data-pose="Lean Happy"] img {
    animation:deckHappy 1s ease-in-out 2
}
.deckshop .ds-sprite[data-pose="Sleepy"] img {
    animation:none
}
@keyframes deckFloat {
    0%,100% {
    transform:translateY(0) rotate(-.6deg)
}
50% {
    transform:translateY(-5px) rotate(.6deg)
}

}
@keyframes deckTalk {
    0%,100% {
    transform:translateY(0)
}
50% {
    transform:translateY(-3px) rotate(0deg)
}

}
@keyframes deckRelief {
    0% {
    transform:translateY(-3px) rotate(0deg)
}
60% {
    transform:translateY(2px)
}
100% {
    transform:translateY(0)
}

}
@keyframes deckHappy {
    0%,100% {
    transform:translateY(0)
}
50% {
    transform:translateY(-9px) rotate(0deg)
}

}

`;
    style.textContent += `
.deckshop .ds-sprite {
    top:0;
    width:200px;
    height:258px
}
.deckshop .ds-sprite.lean {
    transform:translate(-50%,0);
    top:90px;
    width:128px;
    height:165px
}
.deckshop .ds-view.game {
    height:320px
}
.deckshop .ds-view.game .ds-speech.high {
    top:auto;
    bottom: auto;
    position:relative;
    left:auto;
    right:auto;
    margin:0;
    min-height:58px
}
.deckshop .ds-game-dialogue {
    padding:0 8px
}
.deckshop .ds-sprite[data-pose="Lean Annoyed"] img,.deckshop .ds-sprite[data-pose="Squeezed"] img {
    animation:deckIrritated .36s ease-out both
}
@keyframes deckIrritated {
    0%,100% {
    transform:translateY(0)
}
40% {
    transform:translateY(-12px)
}
75% {
    transform:translateY(2px)
}

}
.deckshop .ds-sprite.loaded span {
    bottom:8px!important
}
.deckshop .ds-game-dialogue .ds-speech {
    position:relative;
    inset:auto;
    margin:0;
    padding:10px;
    background:#0a141be8;
    border:1px solid #527c7b;
    color:#d4e2d8;
    line-height:1.6
}

`;
    style.textContent += `
.deckshop .ds-fish-layer {
    position:absolute;
    inset:0 0 auto;
    height:255px;
    overflow:hidden;
    pointer-events:none
}
.deckshop .ds-fish-layer canvas {
    position:absolute;
    left:0;
    image-rendering:pixelated;
    opacity:.65;
    filter:brightness(.8) saturate(.8)
}

`;
    root.append(style);
    root.insertAdjacentHTML('beforeend', `
<div style="padding:10px;border-bottom:1px solid #67303d">FISH.EXE // LOJA <span style="float:right" class="chipbalance">
</span>
</div>
<div class="ds-body">
<div class="ds-view" tabindex="0" aria-label="Toque no vidro">
<div class="ds-scene">
<div class="ds-water">
</div>
<div class="ds-fish-layer" aria-hidden="true">
</div>
<div class="ds-bubble" style="left:15%;width:7px;height:7px">
</div>
<div class="ds-bubble" style="left:82%;width:10px;height:10px;animation-delay:3s">
</div>
<div class="ds-sprite">
<span>Deck [Idle].png</span>
<img hidden alt="Deck">
</div>
<div class="ds-table">
</div>
<div class="ds-outside">
</div>
<img class="ds-hand" style="left:35%" alt="">
<img class="ds-hand" style="right:35%" alt="">
<canvas class="ds-die" width="18" height="18">
</canvas>
<canvas class="ds-player" width="18" height="18">
</canvas>
<div class="ds-glass">
</div>
</div>
<div style="position:absolute;top:12px;left:12px;color:#a5c7bf;font-size:9px">▪ ABERTO</div>
<div class="ds-hint">
</div>
<div class="ds-speech" hidden>
<b style="color:#e5b16b">Deck</b>
<div class="ds-line">
</div>
</div>
</div>
<aside class="ds-catalog">
<div class="ds-items">
</div>
</aside>
</div>
<div class="ds-game-dialogue">
</div>
<div class="ds-actions">
</div>`);
    const q = s => root.querySelector(s), scene = q('.ds-scene'), sprite = q('.ds-sprite'), img = sprite.querySelector('img'), speech = q('.ds-speech'), line = q('.ds-line'), hint = q('.ds-hint'), actions = q('.ds-actions'), catalog = q('.ds-catalog'), items = q('.ds-items'), die = q('.ds-die'), player = q('.ds-player'), view = q('.ds-view');
    const wait = ms => new Promise(r => setTimeout(r, ms)), pick = a => a[Math.floor(Math.random() * a.length)], faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    let busy = false, stage = 0, taps = 0, sleeping = Math.random() < .1, version = 0, pose = 'Idle';
    const path = n => new URL('arquivos/imagens/deck/' + encodeURIComponent('Deck [' + n + '].png'), location.href).href;
    let poseRequest = 0;
    const poseCache = new Map();
    function loadPose(n) { if (!poseCache.has(n)) {
        const task = new Promise(resolve => { const probe = new Image(); probe.onload = () => resolve(probe); probe.onerror = () => resolve(null); probe.src = path(n) + (n === 'Idle' ? '?sprite=v0122b' : ''); });
        poseCache.set(n, task);
        if (n === 'Idle')
            task.then(result => { if (!result)
                poseCache.delete(n); });
    } return poseCache.get(n); }
    async function setPose(n) { pose = n; const request = ++poseRequest, label = sprite.querySelector('span'); label.textContent = 'Deck [' + n + '].png'; label.title = label.textContent; const exact = await loadPose(n); const loaded = exact || await loadPose('Idle'); if (request !== poseRequest || !root.isConnected)
        return; sprite.dataset.pose = n; if (loaded) {
        const visible = sprite.querySelector('img');
        const next = loaded.cloneNode();
        next.alt = 'Deck';
        next.title = exact ? label.textContent : 'Sprite ausente: ' + label.textContent + ' — usando Idle';
        next.removeAttribute('hidden');
        next.style.cssText = 'display:block!important;position:absolute;inset:0;width:100%;height:100%;object-fit:contain;image-rendering:pixelated;visibility:visible;opacity:1';
        visible.replaceWith(next);
        sprite.classList.add('loaded');
        label.hidden = !!exact;
        label.style.cssText = exact ? '' : 'position:absolute;bottom:0;z-index:2;background:#10272ed9;color:#b7dce8;font-size:9px';
    }
    else {
        sprite.querySelector('img').hidden = true;
        sprite.classList.remove('loaded');
        label.hidden = false;
        label.style.cssText = '';
        console.warn('[Deck] Idle indisponível:', path('Idle'));
    } }
    // Background fish: use the existing aquarium inventory, never create animals.
    const fishSpecies = [['Dourado', '#e5b16b', '#a37a41', 100], ['Carmim', '#d43b54', '#852337', 100], ['Pérola', '#e8d9cf', '#9e91ac', 100], ['Ônix', '#51465e', '#292333', 100], ['Laranjinha', '#ed9848', '#f4d9b0', 100], ['Melancia', '#d96a83', '#7eac76', 100], ['Betta Real', '#874dc5', '#d778b6', 250], ['Betta Rubi', '#be304d', '#ed9c68', 250], ['Koi', '#e8dfc9', '#cf543e', 500], ['Koi Noturno', '#51465e', '#e5b16b', 500], ['Bolhinha', '#81c3c9', '#447d99', 250], ['Abelhinha', '#e5b16b', '#45312c', 100], ['Fantasma', '#b9c9df', '#77829d', 777], ['Axolote rosa', '#efb0bf', '#c85b89', 500], ['Axolote negro', '#62516e', '#a77b9d', 500], ['Peixe-palhaço', '#ef934b', '#f9e7cf', 150], ['Peixe-anjo', '#e8d9b9', '#64516b', 250], ['Disco', '#66b6c5', '#e5b16b', 250], ['Peixe-lua', '#b6b5cf', '#77758f', 500], ['Cavalo-marinho', '#e5b16b', '#a37a41', 350], ['Camarão cereja', '#d43b54', '#f092a0', 150]];
    const fishLayer = q('.ds-fish-layer');
    let fishTimer;
    function ownedFish() {
        try {
            const data = typeof readLocal === 'function' ? readLocal('c0p4s.fish', { animals: [] }) : JSON.parse(localStorage.getItem('c0p4s.fish') || '{}');
            return (Array.isArray(data?.animals) ? data.animals : []).filter(a => fishSpecies[a.id] && ![13, 14, 20].includes(a.id));
        }
        catch {
            return [];
        }
    }
    function swimFish() {
        if (!root.isConnected)
            return;
        fishTimer = setTimeout(swimFish, 12000 + Math.random() * 16000);
        if (!view.getClientRects().length || !view.offsetWidth || document.hidden || fishLayer.children.length)
            return;
        const animals = ownedFish();
        if (!animals.length)
            return;
        const a = pick(animals), s = fishSpecies[a.id], c = document.createElement('canvas');
        c.width = 48;
        c.height = 40;
        c.style.width = '48px';
        c.style.height = '40px';
        c.style.top = (100 + Math.random() * 95) + 'px';
        const g = c.getContext('2d');
        g.translate(20, 20);
        function r(x, y, w, h, col) { g.fillStyle = col; g.fillRect(x, y, w, h); }
        const h = [10, 17].includes(a.id) ? 15 : [8, 9, 12, 15].includes(a.id) ? 7 : 10;
        r(-11, -h, 20, h * 2, s[1]);
        r(-16, -h + 4, 29, h * 2 - 8, s[1]);
        r(13, -3, 8, 6, s[2]);
        r(20, -9, 7, [6, 7].includes(a.id) ? 25 : 18, s[2]);
        r(-5, -h - 4, 12, 4, s[2]);
        if ([4, 5, 8, 9, 11, 15].includes(a.id))
            r(0, -h, 5, h * 2, s[2]);
        r(-12, -3, 4, 4, '#190b10');
        r(-12, -3, 1, 1, 'white');
        fishLayer.append(c);
        const right = Math.random() < .5, width = fishLayer.clientWidth, start = right ? -55 : width + 55, end = right ? width + 55 : -55, flip = right ? -1 : 1;
        const anim = c.animate([0, .25, .5, .75, 1].map((t, i) => ({ transform: `translate(${start + (end - start) * t}px,${[0, -5, 0, 5, 0][i]}px) scaleX(${flip})`, offset: t })), { duration: 9000 + Math.random() * 6000, easing: 'linear' });
        anim.onfinish = () => c.remove();
        anim.oncancel = () => c.remove();
    }
    fishTimer = setTimeout(swimFish, 5000 + Math.random() * 7000);
    loadPose('Idle');
    root.querySelectorAll('.ds-hand').forEach((h, i) => { h.src = path(i ? 'Hand Right' : 'Hand Left'); h.onerror = () => h.style.visibility = 'hidden'; });
    const key = 'c0p4s.deck.' + api.identity;
    let stats = { wins: 0, losses: 0, ties: 0 };
    try {
        stats = { ...stats, ...JSON.parse(localStorage.getItem(key) || '{}') };
    }
    catch (e) { }
    function remember() { try {
        localStorage.setItem(key, JSON.stringify(stats));
    }
    catch (e) { } }
    function valid(v) { return root.isConnected && v === version; }
    async function say(s, v = version) { speech.hidden = false; line.textContent = ''; for (const c of s) {
        if (!valid(v))
            return;
        line.textContent += c;
        await wait(26);
    } }
    function buttons(list) { actions.replaceChildren(); for (const [label, fn] of list) {
        const b = document.createElement('button');
        b.textContent = label;
        b.onclick = () => { if (!busy && root.isConnected)
            fn(); };
        actions.append(b);
    } }
    function main() { buttons([['Comprar', shop], ['Conversar', () => talk(pick(['Gosto daqui. É tranquilo.', 'Não precisa comprar nada. Pode ficar um pouco.', 'Você conhece algum jogo que eu ainda não conheço?', 'Já tentou contar todas as bolhas daqui?']))], ['Jogar', play]]); }
    async function talk(s) { busy = true; setPose('Talk'); await say(s); await wait(300); setPose(stage === 2 ? 'Lean' : 'Idle'); busy = false; scheduleSpace(); }
    hint.textContent = sleeping ? 'z Z z... · Toque no vidro.' : 'Toque no vidro.';
    q('.chipbalance').textContent = '◆ ' + api.balance();
    async function tap() { if (busy)
        return; if (stage === 1) {
        talk(pick(['Hm?', 'Tô bem aqui, sabia?', 'Tem alguma coisa no vidro?']));
        return;
    } if (stage)
        return; if (sleeping && ++taps === 1) {
        hint.textContent = 'Hm...? Toque novamente.';
        return;
    } busy = true; hint.hidden = true; setPose(sleeping ? 'Sleepy' : 'Idle'); sprite.classList.add('up'); await wait(850); if (!root.isConnected)
        return; await say(sleeping ? 'Ah, um cliente. Foi mal, acabei cochilando.' : stats.wins >= 3 ? 'Ah, você de novo... Hoje eu ganho, hein?' : stats.losses >= 3 ? 'Hehe. Veio recuperar suas fichas?' : pick(['Opa! Veio comprar ou tentar a sorte?', 'Ah, oi! Não tinha te visto.', 'E aí! O que vai ser hoje?'])); await wait(300); stage = 1; busy = false; setPose('Idle'); main(); scheduleSpace(); }
    view.onclick = e => { if (!e.target.closest('.ds-speech'))
        tap(); };
    view.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tap();
    } };
    function fill() { items.replaceChildren(); const close = document.createElement('button'); close.textContent = 'CATÁLOGO ×'; close.onclick = () => { if (!busy) {
        busy = true;
        setPose('Push');
        catalog.classList.remove('open');
        wait(300).then(() => { if (root.isConnected)
            talk('Mais alguma coisa?'); });
    } }; items.append(close); for (const p of api.products()) {
        const b = document.createElement('button');
        b.textContent = p.name + ' ◆ ' + p.price;
        b.onclick = async () => { if (busy)
            return; const result = api.buy(p); await talk(result === 'ok' ? 'Boa escolha! Valeu pelas fichas.' : result === 'owned' ? 'Você já tem esse item.' : 'Ih... Faltam algumas fichas.'); };
        items.append(b);
    } }
    async function shop() { busy = true; await say('Espera aí. Vou te mostrar o que tenho.'); if (!root.isConnected)
        return; setPose('Pull'); fill(); catalog.classList.add('open'); await wait(300); setPose('Idle'); busy = false; scheduleSpace(); }
    async function play() { busy = true; buttons([]); catalog.classList.remove('open'); let v = ++version; await say('Hehe. Espera aí.', v); await wait(400); if (!valid(v))
        return; speech.hidden = true; sprite.classList.remove('up', 'lean'); await wait(900); if (!valid(v))
        return; scene.classList.add('down'); await wait(2750); if (!valid(v))
        return; die.classList.add('drop'); await wait(3150); if (!valid(v))
        return; setPose('Lean'); sprite.classList.add('lean'); await wait(850); if (!valid(v))
        return; player.style.opacity = 1; q('.ds-game-dialogue').append(speech); speech.classList.remove('high'); await say('Pronto. Vamos ver quem tem mais sorte.', v); stage = 2; busy = false; gameButtons(); scheduleSpace(); }
    function gameButtons() { buttons([['Lançar dados', roll], ['Voltar ao atendimento', back]]); }
    const pips = { 1: [[8, 8]], 2: [[4, 4], [12, 12]], 3: [[4, 4], [8, 8], [12, 12]], 4: [[4, 4], [12, 4], [4, 12], [12, 12]], 5: [[4, 4], [12, 4], [8, 8], [4, 12], [12, 12]], 6: [[4, 4], [12, 4], [4, 8], [12, 8], [4, 12], [12, 12]] };
    function drawDie(el, n, wet) { const c = el.getContext('2d'); c.clearRect(0, 0, 18, 18); c.fillStyle = wet ? '#193c50' : '#24262a'; c.fillRect(2, 0, 14, 18); c.fillRect(0, 2, 18, 14); c.fillStyle = wet ? '#b7dce8' : '#f6f4ed'; c.fillRect(2, 1, 14, 16); c.fillRect(1, 2, 16, 14); c.fillStyle = wet ? '#76a9c0' : '#c7c9c4'; c.fillRect(2, 16, 14, 1); c.fillRect(16, 2, 1, 14); c.fillStyle = wet ? '#203e53' : '#202328'; for (const [x, y] of pips[n])
        c.fillRect(x - 1, y - 1, 3, 3); }
    drawDie(die, 3, true);
    drawDie(player, 2, false);
    function rollBubbles() { for (let i = 0; i < 7; i++) {
        const e = document.createElement('div'), s = 3 + Math.random() * 6;
        e.className = 'ds-rollbubble';
        e.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (38 + Math.random() * 24) + '%;top:275px';
        scene.append(e);
        e.animate([{ transform: 'translateY(0)', opacity: 0 }, { opacity: .6, offset: .2 }, { transform: 'translateY(-160px)', opacity: 0 }], { duration: 2000 + i * 100, delay: i * 110 }).onfinish = () => e.remove();
    } }
    async function animateDie(el, n, wet, v) { const duration = wet ? 2500 : 1000; const frames = wet ? [[0, 0, 0, 0], [-32, -90, -65, .25], [25, -65, 125, .5], [-8, -20, 290, .8], [0, 0, 360, 1]] : [[-60, -35, -90, 0], [28, -48, 110, .24], [12, 0, 220, .5], [-12, -16, 290, .65], [5, 0, 350, .85], [0, 0, 360, 1]]; const anim = el.animate(frames.map(([x, y, r, offset]) => ({ transform: `translate(calc(-50% + ${x}px),${y}px) rotate(${r}deg)`, offset })), { duration, easing: wet ? 'cubic-bezier(.2,.35,.3,1)' : 'linear' }); let elapsed = 0; while (elapsed < duration && valid(v)) {
        drawDie(el, 1 + Math.floor(Math.random() * 6), wet);
        const d = Math.min(duration - elapsed, wet ? 100 + elapsed * .08 : 65 + elapsed * .09);
        await wait(d);
        elapsed += d;
    } if (!valid(v)) {
        anim.cancel();
        return;
    } drawDie(el, n, wet); }
    async function roll() { busy = true; const v = version, a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6); try {
        setPose('Lean Curious');
        await say('Sua vez.', v);
        if (!valid(v))
            return;
        await animateDie(player, b, false, v);
        await wait(450);
        if (!valid(v))
            return;
        setPose('Grab Dice');
        root.querySelectorAll('.ds-hand').forEach(h => h.classList.add('active'));
        await say('Agora eu.', v);
        await wait(1700);
        if (!valid(v))
            return;
        setPose('Throw Dice');
        root.querySelectorAll('.ds-hand').forEach(h => h.classList.remove('active'));
        rollBubbles();
        await animateDie(die, a, true, v);
        if (!valid(v))
            return;
        if (a > b)
            stats.losses++;
        else if (a < b)
            stats.wins++;
        else
            stats.ties++;
        remember();
        setPose(a > b ? 'Lean Happy' : a < b ? 'Lean Annoyed' : 'Lean Confused');
        await say(a > b ? 'Hehe. Eu avisei.' : a < b ? 'Justo. Mais uma?' : 'Empate? Interessante.', v);
    }
    finally {
        busy = false;
        if (valid(v))
            scheduleSpace();
    } }
    async function back() { busy = true; buttons([]); speech.hidden = true; die.classList.remove('drop'); player.style.opacity = 0; scene.classList.remove('down'); sprite.classList.remove('lean'); sprite.classList.add('up'); setPose('Idle'); await wait(2700); view.append(speech); speech.classList.remove('high'); await say('Mais alguma coisa?'); stage = 1; busy = false; main(); }
    // V0.12.1 — Personal Space. Only the live shop can resize its own window.
    const win = root.closest('.window'), desk = win?.parentElement;
    let squeezeCount = 0, spaceTimer, pushing = false, lastAttempt = 0;
    const complaints = ['Hm...? Tá meio apertado aqui.', 'De novo? Sério?', 'Tá tentando me colocar numa lata de sardinha?', 'Isso virou um jogo, por acaso?', 'Justo.'];
    const grip = document.createElement('div');
    grip.hidden = true;
    grip.style.cssText = 'position:absolute;top:42%;width:22px;height:34px;background:#315e5b;border:1px dashed #83aaa1;z-index:8;pointer-events:none';
    view.append(grip);
    function eligible() { return win && desk && root.isConnected && root.getClientRects().length && root.offsetWidth > 0 && !win.hidden && !win.dataset.closing && !win.classList.contains('max') && stage > 0 && !busy && !pushing && !dragging; }
    let dragging = false;
    function scheduleSpace() { clearTimeout(spaceTimer); spaceTimer = setTimeout(checkSpace, 450); }
    async function checkSpace() {
        if (!eligible())
            return;
        const target = Math.min(desk.clientWidth, catalog.classList.contains('open') ? 700 : 600);
        const threshold = Math.min(target - 40, catalog.classList.contains('open') ? 570 : 470);
        if (win.offsetWidth >= threshold || Date.now() - lastAttempt < 900)
            return;
        pushing = true;
        busy = true;
        lastAttempt = Date.now();
        squeezeCount++;
        const v = version, oldPose = pose, oldTransform = sprite.style.transform;
        const active = () => valid(v) && !win.hidden && !win.dataset.closing && !win.classList.contains('max') && root.offsetWidth > 0 && !dragging;
        let anim;
        try {
            setPose('Squeezed');
            await say(complaints[Math.min(squeezeCount - 1, 4)], v);
            await wait(1800);
            if (!active())
                return;
            const width = win.offsetWidth, left = win.offsetLeft, nextWidth = Math.min(target, desk.clientWidth), nextLeft = Math.max(0, Math.min(left, desk.clientWidth - nextWidth));
            const leftPush = nextLeft < left;
            setPose(leftPush ? 'Push Left' : 'Push Right');
            grip.style.left = leftPush ? '0' : 'auto';
            grip.style.right = leftPush ? 'auto' : '0';
            grip.hidden = false;
            sprite.style.transform = stage === 2 ? 'translate(-50%,0) rotate(' + (leftPush ? -7 : 7) + 'deg)' : 'translate(-50%,0) rotate(' + (leftPush ? -7 : 7) + 'deg)';
            await wait(900);
            if (!active())
                return;
            const start = performance.now(), duration = document.documentElement.classList.contains('motion-off') ? 0 : 1500;
            await new Promise(resolve => { function frame(now) { if (!active()) {
                resolve();
                return;
            } const t = duration ? Math.min(1, (now - start) / duration) : 1, e = t * t * (3 - 2 * t); win.style.width = Math.round(width + (nextWidth - width) * e) + 'px'; win.style.left = Math.round(left + (nextLeft - left) * e) + 'px'; if (t < 1)
                anim = requestAnimationFrame(frame);
            else
                resolve(); } anim = requestAnimationFrame(frame); });
            if (!active())
                return;
            grip.hidden = true;
            sprite.style.transform = oldTransform;
            setPose('Relieved');
            await say(squeezeCount >= 5 ? 'Hehe. Resolvido.' : pick(['Ahh... Bem melhor!', 'Agora sim!', 'Pronto. Onde estávamos?']), v);
            await wait(300);
        }
        finally {
            grip.hidden = true;
            sprite.style.transform = oldTransform;
            if (root.isConnected)
                setPose(stage === 2 ? 'Lean' : oldPose);
            pushing = false;
            busy = false;
            lastAttempt = Date.now();
        }
    }
    if (win && desk) {
        const observer = new ResizeObserver(() => { if (!pushing)
            scheduleSpace(); });
        observer.observe(win);
        observer.observe(root);
        const down = () => { dragging = true; clearTimeout(spaceTimer); }, up = () => { dragging = false; scheduleSpace(); };
        win.addEventListener('pointerdown', down);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
        const cleanup = new MutationObserver(() => { if (!root.isConnected) {
            observer.disconnect();
            cleanup.disconnect();
            clearTimeout(spaceTimer);
            clearTimeout(fishTimer);
            win.removeEventListener('pointerdown', down);
            window.removeEventListener('pointerup', up);
            window.removeEventListener('pointercancel', up);
        } });
        cleanup.observe(desk, { childList: true, subtree: true });
    }
};
