/* C0P4S — V0.14.0 Alpha 4 — Consciousness */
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
    transform:translate(-50%,20px) rotate(0deg)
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
    line-height:1.6;
    transition:opacity .26s ease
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
    line-height:1.6;
    transition:opacity .26s ease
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
    style.textContent += `
.deckshop .ds-sprite[data-pose] img { animation:none; }
`;
    style.textContent += `
.deckshop .ds-body{border:3px double #b58a50}
.deckshop .ds-water{background:#173740}
.deckshop .ds-table{background:repeating-linear-gradient(0deg,#49372b 0 9px,#503d30 9px 11px);border-top:4px solid #b58a50}
.deckshop .ds-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.deckshop .ds-actions button{border-color:#9b704a;padding:11px}
.deckshop .ds-game-dialogue .ds-speech{position:relative;inset:auto;margin:8px 0;border-color:#b58a50}
.deckshop .ds-papers{position:absolute;left:50%;top:0;width:620px;height:255px;transform:translateX(-50%);pointer-events:none}
.deckshop .ds-paper{position:absolute;width:86px;padding:8px;background:#bba779;color:#49372b;font-size:10px;text-align:center;box-shadow:2px 3px #0004}
.deckshop .ds-paper:before{content:'';position:absolute;top:-4px;left:30%;width:40%;height:8px;background:#e8d7a788}
.deckshop .ds-view:has(.ds-scene.down) .ds-papers{display:none}
`;
    style.textContent += `
.deckshop .ds-view > .ds-speech{bottom:12px;top:auto;z-index:9;max-height:100px;overflow:auto}
 .ds-intervention{position:fixed;inset:0;z-index:2147483646;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;background:#080306b8;color:#e4d7cb;padding:18px;font:13px monospace;box-sizing:border-box;display:none;align-items:center;justify-content:center}
.ds-intervention[open]{display:flex}.ds-intervention::backdrop{background:#080306a0}.ds-intervention article{width:min(420px,100%);border:1px solid #b34848;background:#13090c;padding:22px;box-shadow:0 0 30px #a42b333d;animation:ds-interrupt .24s steps(3)}.ds-intervention header{color:#e57373;letter-spacing:1px;border-bottom:1px solid #703030;padding-bottom:12px}.ds-intervention small{display:block;color:#a77575;margin:14px 0}.ds-intervention h2{color:#e2b56d;font: bold 20px monospace;margin:12px 0}.ds-intervention p{line-height:1.6;min-height:65px;white-space:pre-line}.ds-intervention button{width:100%;background:#210e14;color:#e5b16b;border:1px solid #984444;padding:10px;font:inherit;cursor:pointer}.ds-intervention button:focus-visible{outline:2px solid #e5b16b}@keyframes ds-interrupt{0%{transform:translateX(-5px);filter:brightness(2)}50%{transform:translateX(4px)}100%{transform:none}}@media(prefers-reduced-motion:reduce){.ds-intervention article{animation:none}}
.deckshop .ds-chat{padding:8px;border-top:1px solid #67303d;display:grid;gap:7px}
.deckshop .ds-chat[hidden]{display:none!important}
.deckshop .ds-chat-topics{display:flex;flex-wrap:wrap;gap:5px}
.deckshop .ds-chat-form{display:flex;gap:5px}
.deckshop .ds-chat-form input{flex:1;min-width:0;background:#10090d;color:#d4e2d8;border:1px solid #527c7b;padding:8px;font:12px monospace}
.deckshop .ds-chat button:disabled{opacity:.5;cursor:default}
`;
    root.append(style);
    root.insertAdjacentHTML('beforeend', `
<div style="padding:10px;border-bottom:1px solid #67303d">♠ DECK'S LUCKY SHOP ♥ <span style="float:right" class="chipbalance">
</span>
</div>
<div class="ds-body">
<div class="ds-view" tabindex="0" aria-label="Toque no vidro">
<div class="ds-scene">
<div class="ds-water"><canvas class="ds-landscape" width="320" height="150" style="width:100%;height:100%;image-rendering:pixelated"></canvas>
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
<div class="ds-papers" aria-hidden="true"><div class="ds-paper" style="left:100px;top:145px;transform:rotate(6deg);background:#c6b66f">Não toque no vidro!</div></div><div class="ds-hint">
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
<div class="ds-chat" hidden></div><div class="ds-actions">
</div>`);
    const q = s => root.querySelector(s), scene = q('.ds-scene'), sprite = q('.ds-sprite'), img = sprite.querySelector('img'), speech = q('.ds-speech'), line = q('.ds-line'), hint = q('.ds-hint'), actions = q('.ds-actions'), catalog = q('.ds-catalog'), items = q('.ds-items'), die = q('.ds-die'), player = q('.ds-player'), view = q('.ds-view');
    function fishLandscape(g,h){for(let y=0;y<h;y++){let t=Math.floor(y/9)*9/h;g.fillStyle=`rgb(${Math.round(43-25*t)},${Math.round(80-35*t)},${Math.round(86-33*t)})`;g.fillRect(0,y,320,1)}for(let l=0;l<3;l++){g.fillStyle=['#31535c','#25454e','#1b3741'][l];for(let x=0;x<320;x++){let y=Math.round(h*(.72+l*.13)+Math.sin(x*.025+l*2)*15+Math.sin(x*.059+l)*9+Math.sin(x*.31)*1.3);g.fillRect(x,y,1,h-y)}}}
    fishLandscape(q(".ds-landscape").getContext("2d"),150);
    view.append(speech);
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
    async function setPose(n) { n = ({Pull:'Side Look',Push:'Side Look',Lean:'Idle','Lean Curious':'Confused','Grab Dice':'Side Look','Throw Dice':'Serious','Lean Happy':'Happy','Lean Annoyed':'Annoyed','Lean Confused':'Confused',Squeezed:'Annoyed','Push Left':'Angry','Push Right':'Angry',Relieved:'Happy'})[n] || n; if (pose === n && sprite.dataset.pose === n && sprite.classList.contains('loaded')) return; pose = n; const request = ++poseRequest, label = sprite.querySelector('span'); label.textContent = 'Deck [' + n + '].png'; label.title = label.textContent; const exact = await loadPose(n); const loaded = exact || await loadPose('Idle'); if (request !== poseRequest || !root.isConnected)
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
        if (stage === 1 && !busy && !upset() && Date.now()-lastInteraction > 12000 && Math.random() < .25) talk(choose('fish'));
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
    // Dialogue bank: [expression, text]. Lore entries are intentionally not random.
    const dialogues = {
    "greet": [
        [
            "Happy Talk",
            "Opa! Veio comprar ou tentar a sorte?"
        ],
        [
            "Talk",
            "Ah, oi! Não tinha te visto."
        ],
        [
            "Talk",
            "E aí! O que vai ser hoje?"
        ],
        [
            "Happy Talk",
            "Uma visita! Pode chegar."
        ],
        [
            "Happy Talk",
            "Chegou na hora certa!"
        ],
        [
            "Talk",
            "Opa! Tava começando a ficar entediado."
        ],
        [
            "Happy Talk",
            "Veio pela loja ou pela minha companhia?"
        ],
        [
            "Happy",
            "Espero que tenha trazido algumas fichinhas."
        ],
        [
            "Happy Talk",
            "Ah, finalmente alguém por aqui."
        ],
        [
            "Serious Talk",
            "Pode entrar... Quer dizer, não literalmente."
        ]
    ],
    "wake": [
        [
            "Talk",
            "Ah, um cliente. Foi mal, acabei cochilando."
        ],
        [
            "Side Look",
            "Eu não tava dormindo... Tá, talvez um pouco."
        ],
        [
            "Sleepy",
            "Só mais cinco minutinhos..."
        ],
        [
            "Confused",
            "Já chegou alguém?"
        ],
        [
            "Serious Talk",
            "Só estava descansando os olhos."
        ],
        [
            "Sleepy",
            "Que horas são...? Ah, deixa pra lá."
        ],
        [
            "Blush",
            "Não conta pra ninguém que eu tava dormindo, tá?"
        ]
    ],
    "glass": [
        [
            "Confused",
            "Hm?"
        ],
        [
            "Serious Talk",
            "Tô bem aqui, sabia?"
        ],
        [
            "Confused",
            "Tem alguma coisa no vidro?"
        ],
        [
            "Talk",
            "Pode falar. Eu tô ouvindo."
        ],
        [
            "Happy Talk",
            "Toc, toc. Quem é? Hehe."
        ],
        [
            "Serious Talk",
            "Você gosta desse barulhinho, né?"
        ],
        [
            "Serious",
            "Ei, cuidado com o vidro."
        ],
        [
            "Annoyed",
            "Quer alguma coisa ou só tá me cutucando?"
        ],
        [
            "Annoyed",
            "Já pensou em simplesmente conversar comigo?"
        ],
        [
            "Serious",
            "Se quebrar, vai ter que pagar."
        ]
    ],
    "excess": [
        [
            "Confused",
            "De novo?"
        ],
        [
            "Serious",
            "Eu consigo te ouvir daqui."
        ],
        [
            "Annoyed",
            "Tá tentando chamar minha atenção?"
        ],
        [
            "Angry",
            "Ei!"
        ],
        [
            "Angry",
            "Para com isso!"
        ],
        [
            "Annoyed",
            "Você tá fazendo de propósito, né?"
        ],
        [
            "Angry",
            "O que esse vidro fez pra você?!"
        ],
        [
            "Serious",
            "..."
        ],
        [
            "Annoyed",
            "Pronto. Conseguiu minha atenção. Feliz?"
        ]
    ],
    "casual": [
        [
            "Idle",
            "Gosto daqui. É tranquilo."
        ],
        [
            "Happy",
            "Não precisa comprar nada. Pode ficar um pouco."
        ],
        [
            "Happy Talk",
            "Você conhece algum jogo que eu ainda não conheço?"
        ],
        [
            "Talk",
            "Já tentou contar todas as bolhas daqui?"
        ],
        [
            "Happy Talk",
            "Sabia que eu também tenho uma coleção de fichas?"
        ],
        [
            "Confused",
            "Às vezes eu esqueço que isso aqui é uma loja."
        ],
        [
            "Talk",
            "Já pescou alguma coisa estranha?"
        ],
        [
            "Happy",
            "Tenho a impressão de que hoje vai ser um dia de sorte."
        ],
        [
            "Confused",
            "Será que os peixes também ficam entediados?"
        ],
        [
            "Happy",
            "Eu gosto do barulho da água."
        ],
        [
            "Happy Talk",
            "Tava pensando em inventar um jogo novo."
        ],
        [
            "Serious",
            "Tem gente que leva as apostas muito a sério."
        ],
        [
            "Side Look",
            "O segredo é saber quando parar. Ainda tô aprendendo essa parte."
        ],
        [
            "Confused",
            "Quer ouvir uma curiosidade? Esqueci."
        ],
        [
            "Side Look",
            "Você acha que eu deveria decorar mais esse lugar?"
        ],
        [
            "Blush",
            "Eu gosto quando tenho companhia."
        ],
        [
            "Talk",
            "Às vezes fico conversando com os peixes."
        ],
        [
            "Serious",
            "Eles não são muito bons em responder."
        ],
        [
            "Happy Talk",
            "Já pensou em apostar alguma coisa completamente inútil?"
        ],
        [
            "Happy",
            "Você parece ser uma pessoa interessante."
        ]
    ],
    "open": [
        [
            "Side Look",
            "Espera aí. Vou te mostrar o que tenho."
        ],
        [
            "Side Look",
            "Dá uma olhadinha nisso aqui."
        ],
        [
            "Happy Talk",
            "Tenho algumas coisas interessantes hoje."
        ],
        [
            "Happy",
            "Pode olhar à vontade."
        ],
        [
            "Happy",
            "Acho que você vai gostar."
        ],
        [
            "Side Look",
            "Deixa eu pegar o catálogo..."
        ]
    ],
    "close": [
        [
            "Talk",
            "Mais alguma coisa?"
        ],
        [
            "Confused",
            "Não encontrou nada interessante?"
        ],
        [
            "Happy",
            "Tudo bem. Podemos conversar também."
        ]
    ],
    "buy": [
        [
            "Happy Talk",
            "Boa escolha! Valeu pelas fichas."
        ],
        [
            "Happy",
            "Esse é um dos meus favoritos."
        ],
        [
            "Serious Talk",
            "Cuida bem dele, hein?"
        ],
        [
            "Happy",
            "Hehe. Mais fichas pra minha coleção."
        ],
        [
            "Happy Talk",
            "Sabia que você ia gostar desse."
        ],
        [
            "Happy Talk",
            "Obrigado! Apareça mais vezes."
        ],
        [
            "Happy",
            "Combina com o seu aquário."
        ],
        [
            "Happy",
            "Tem bom gosto, pelo visto."
        ],
        [
            "Happy Talk",
            "Negócio fechado!"
        ],
        [
            "Blush",
            "Espero que vocês se deem bem."
        ]
    ],
    "poor": [
        [
            "Serious Talk",
            "Ih... Faltam algumas fichas."
        ],
        [
            "Talk",
            "Quase! Mas ainda não é suficiente."
        ],
        [
            "Happy Talk",
            "Quer tentar ganhar mais algumas?"
        ],
        [
            "Happy",
            "Desconto? Podemos decidir isso com uma aposta."
        ],
        [
            "Serious",
            "Eu aceito fichas. Promessas, nem tanto."
        ],
        [
            "Talk",
            "Volta quando tiver mais algumas."
        ],
        [
            "Confused",
            "Hm... Acho que você fez as contas errado."
        ],
        [
            "Serious Talk",
            "A sorte não anda do seu lado, hein?"
        ]
    ],
    "owned": [
        [
            "Serious Talk",
            "Você já tem esse item."
        ],
        [
            "Confused",
            "Outro igual?"
        ],
        [
            "Confused",
            "Esqueceu que já comprou esse?"
        ],
        [
            "Serious",
            "Acho que você já levou um desses."
        ],
        [
            "Happy",
            "Gostou tanto assim?"
        ]
    ],
    "fish": [
        [
            "Side Look",
            "Ah, oi!"
        ],
        [
            "Side Look",
            "Olha quem apareceu."
        ],
        [
            "Happy",
            "Ele gosta de ficar por aqui."
        ],
        [
            "Side Look",
            "Opa! Cuidado aí atrás."
        ],
        [
            "Blush",
            "Tá vendo? Tenho companhia."
        ],
        [
            "Annoyed",
            "Ei! Eu tô trabalhando."
        ],
        [
            "Side Look",
            "Você de novo?"
        ],
        [
            "Blush",
            "Acho que ele gosta de mim."
        ],
        [
            "Happy",
            "Bonitinho, né?"
        ],
        [
            "Talk",
            "Ele sempre passa por aqui."
        ],
        [
            "Confused",
            "Será que ele tá ouvindo nossa conversa?"
        ],
        [
            "Angry",
            "Não vale espiar minhas cartas!"
        ]
    ],
    "bet": [
        [
            "Happy Talk",
            "Uma aposta? Nem precisava perguntar."
        ],
        [
            "Happy Talk",
            "Tô dentro. Quais são as regras?"
        ],
        [
            "Happy",
            "Gostei da ideia."
        ],
        [
            "Happy",
            "Hehe. Espero que esteja preparado."
        ],
        [
            "Happy Talk",
            "Finalmente! Alguma diversão."
        ],
        [
            "Serious Talk",
            "Não costumo recusar desafios."
        ],
        [
            "Serious",
            "Certo. Mas sem mudar as regras no meio."
        ],
        [
            "Happy Talk",
            "Quer testar sua sorte comigo?"
        ],
        [
            "Happy",
            "Aceito. Só não reclama depois."
        ],
        [
            "Blush",
            "Acho que vou gostar de você."
        ]
    ],
    "prepare": [
        [
            "Happy",
            "Hehe. Espera aí."
        ],
        [
            "Side Look",
            "Deixa eu pegar meu dado."
        ]
    ],
    "player": [
        [
            "Talk",
            "Sua vez."
        ],
        [
            "Serious Talk",
            "Pode começar."
        ]
    ],
    "deck": [
        [
            "Serious Talk",
            "Agora eu."
        ],
        [
            "Serious",
            "Hm... Minha vez."
        ],
        [
            "Serious",
            "Vamos ver..."
        ],
        [
            "Happy",
            "Só preciso de um pouquinho de sorte."
        ],
        [
            "Serious",
            "Por favor, por favor, por favor..."
        ]
    ],
    "win": [
        [
            "Happy",
            "Hehe. Eu avisei."
        ],
        [
            "Happy",
            "Parece que a sorte gosta de mim."
        ],
        [
            "Happy Talk",
            "Essa foi boa!"
        ],
        [
            "Happy",
            "Justo, né?"
        ],
        [
            "Happy Talk",
            "Mais uma vitória pra coleção."
        ],
        [
            "Happy Talk",
            "Quer tentar de novo?"
        ],
        [
            "Side Look",
            "Não foi só sorte... Eu acho."
        ],
        [
            "Blush",
            "Obrigado pelas fichinhas."
        ],
        [
            "Happy Talk",
            "EU GANHEI!"
        ],
        [
            "Happy Talk",
            "Sabia que ia conseguir!"
        ]
    ],
    "lose": [
        [
            "Serious Talk",
            "Justo. Mas aceito uma revanche."
        ],
        [
            "Serious",
            "Hm... Interessante."
        ],
        [
            "Annoyed",
            "Essa foi por pouco."
        ],
        [
            "Talk",
            "Tá, essa foi sua."
        ],
        [
            "Happy",
            "Hehe. Você joga bem."
        ],
        [
            "Happy Talk",
            "Mais uma?"
        ],
        [
            "Serious",
            "Eu devia ter pensado melhor."
        ],
        [
            "Annoyed",
            "Não se acostuma com isso, hein?"
        ],
        [
            "Angry",
            "Ah, qual é!"
        ],
        [
            "Annoyed",
            "Meu dado não gosta de mim hoje."
        ]
    ],
    "streak": [
        [
            "Confused",
            "Tá... Isso tá ficando estranho."
        ],
        [
            "Angry",
            "De novo?!"
        ],
        [
            "Serious",
            "Eu vou ganhar a próxima."
        ],
        [
            "Annoyed",
            "Você tem sorte demais."
        ],
        [
            "Annoyed",
            "Acho que meu dado tá quebrado."
        ],
        [
            "Holding Tears",
            "Só mais uma..."
        ],
        [
            "Holding Tears",
            "Eu não tô chorando!"
        ]
    ],
    "tie": [
        [
            "Confused",
            "Empate? Interessante."
        ],
        [
            "Serious",
            "Justo."
        ],
        [
            "Happy Talk",
            "Olha só!"
        ],
        [
            "Confused",
            "Temos a mesma sorte?"
        ],
        [
            "Happy",
            "Isso significa que precisamos jogar de novo."
        ],
        [
            "Annoyed",
            "Nenhum de nós ganhou. Que desperdício."
        ],
        [
            "Happy Talk",
            "Outra vez!"
        ]
    ],
    "squeeze": [
        [
            "Confused",
            "Hm...? Tá meio apertado aqui."
        ],
        [
            "Annoyed",
            "De novo? Sério?"
        ],
        [
            "Angry",
            "Tá tentando me colocar numa lata de sardinha?"
        ],
        [
            "Serious",
            "Isso virou um jogo, por acaso?"
        ],
        [
            "Serious",
            "Justo."
        ],
        [
            "Happy",
            "Você não vai ganhar essa."
        ],
        [
            "Angry",
            "EI!"
        ],
        [
            "Angry",
            "Eu preciso de espaço!"
        ],
        [
            "Holding Tears",
            "Por favorzinho...?"
        ],
        [
            "Annoyed",
            "..."
        ]
    ],
    "push": [
        [
            "Serious Talk",
            "Espera aí. Eu mesmo resolvo."
        ],
        [
            "Serious",
            "Só um pouquinho pra cá..."
        ],
        [
            "Annoyed",
            "Minha loja não era desse tamanho."
        ],
        [
            "Confused",
            "Opa. Quase fiquei preso."
        ]
    ],
    "relief": [
        [
            "Happy",
            "Ahh... Bem melhor!"
        ],
        [
            "Happy Talk",
            "Agora sim!"
        ],
        [
            "Talk",
            "Pronto. Onde estávamos?"
        ],
        [
            "Happy",
            "Hehe. Resolvido."
        ],
        [
            "Happy Talk",
            "Não sabia que eu podia fazer isso? Nem eu."
        ],
        [
            "Side Look",
            "Espero que ninguém se importe."
        ]
    ],
    "idle": [
        [
            "Confused",
            "Ainda tá aí?"
        ],
        [
            "Idle",
            "Sem pressa."
        ],
        [
            "Talk",
            "Quer jogar alguma coisa?"
        ],
        [
            "Idle",
            "..."
        ],
        [
            "Side Look",
            "Acho que vou contar minhas fichas."
        ],
        [
            "Confused",
            "Tá pensando no que comprar?"
        ],
        [
            "Sleepy",
            "Se for demorar, vou tirar um cochilo."
        ],
        [
            "Happy",
            "É agradável ficar aqui, né?"
        ],
        [
            "Confused",
            "Você dormiu?"
        ],
        [
            "Sleepy",
            "Posso dormir também?"
        ]
    ],
    "return": [
        [
            "Serious Talk",
            "Ah, você de novo... Hoje eu ganho, hein?"
        ],
        [
            "Happy",
            "Hehe. Veio recuperar suas fichas?"
        ],
        [
            "Happy Talk",
            "Opa! Você voltou!"
        ],
        [
            "Happy",
            "Tava esperando uma revanche."
        ],
        [
            "Serious",
            "Não esqueci da nossa última partida."
        ],
        [
            "Blush",
            "Sentiu minha falta?"
        ],
        [
            "Blush",
            "Que bom que voltou."
        ]
    ],
    "bye": [
        [
            "Happy Talk",
            "Até mais!"
        ],
        [
            "Happy",
            "Volta depois, hein?"
        ],
        [
            "Happy Talk",
            "Boa pescaria!"
        ],
        [
            "Happy",
            "Apareça mais vezes."
        ],
        [
            "Talk",
            "Já vai? Tudo bem."
        ],
        [
            "Happy",
            "Na próxima, a gente joga."
        ],
        [
            "Blush",
            "Foi bom ter companhia."
        ],
        [
            "Happy Talk",
            "Até a próxima aposta!"
        ],
        [
            "Happy Talk",
            "Cuida dos peixinhos!"
        ]
    ],
    "lore": [
        [
            "Distressed",
            "Ah... Desculpa. Me assustei."
        ],
        [
            "Distressed",
            "Pode esperar um pouquinho...?"
        ],
        [
            "Distressed",
            "Eu tô bem. Só preciso de um segundo."
        ],
        [
            "Holding Tears",
            "Não foi nada..."
        ],
        [
            "Serious Talk",
            "Podemos falar de outra coisa?"
        ],
        [
            "Blush",
            "Obrigado por esperar."
        ]
    ]
};
    const lastDialogue = new Map();
    function choose(group) {
        const entries = dialogues[group];
        const available = entries.filter(entry => entry !== lastDialogue.get(group));
        const entry = pick(available.length ? available : entries);
        lastDialogue.set(group, entry);
        return entry;
    }
    // A sprite belongs to a sentence, not to a mouth-animation frame.
    let lastInteraction = Date.now(), glassCount = 0, lastGlass = 0, lossStreak = 0;
    const upset = () => ['Annoyed','Angry','Holding Tears','Distressed'].includes(pose);
    // V0.12.8 — underwater audio and automatic dialogue dismissal.
    let dismissTimer, dialogueToken = 0, lastVoice = 0;
    function deckSound(kind) {
        try {
            if (typeof prefs !== 'undefined' && (!prefs.interaction || !prefs.volume)) return;
            if (typeof tone !== 'function') return;
            if (kind === 'glass') {
                tone([[0,240],[.12,185],[1,135]], 0, .23, 'sine', .16);
                tone([[0,510],[1,385]], 0, .12, 'triangle', .035);
            } else {
                const now = performance.now();
                if (now-lastVoice < 65) return;
                lastVoice = now;
                const pitch = 230 + Math.random()*55;
                tone([[0,pitch],[1,pitch*.88]], 0, .055, 'triangle', .022);
            }
        } catch (_) { /* Audio is optional; dialogue must remain usable. */ }
    }
    function unlockDeckAudio() {
        if (typeof unlock === 'function') unlock();
    }
    function dismissDialogue(v, token) {
        clearTimeout(dismissTimer);
        dismissTimer = setTimeout(function finish() {
            if (!valid(v) || token !== dialogueToken || speech.hidden) return;
            if (busy || pushing || closingShop || stage === 0 || stage === 3) {
                dismissTimer = setTimeout(finish, 250);
                return;
            }
            speech.style.opacity = '0';
            dismissTimer = setTimeout(() => {
                if (!valid(v) || token !== dialogueToken) return;
                if (busy || pushing || stage === 3) { speech.style.opacity = '1'; dismissDialogue(v, token); return; }
                speech.hidden = true;
                speech.style.opacity = '1';
                setPose('Idle');
            }, 260);
        }, 4000);
    }
    async function say(entry, v = version) {
        clearTimeout(dismissTimer);
        const token = ++dialogueToken;
        speech.style.opacity = '1';
        const [emotion, text] = Array.isArray(entry) ? entry : ['Talk', entry];
        lastInteraction = Date.now();
        speech.hidden = false;
        line.textContent = '';
        const previous = pose;
        if (pose !== emotion || !sprite.classList.contains('loaded')) await setPose(emotion);
        if (!valid(v)) return;
        if (previous !== emotion && ['Angry','Annoyed','Happy','Happy Talk'].includes(emotion)) {
            const height = emotion === 'Angry' ? 10 : 5;
            sprite.querySelector('img').animate([{transform:'translateY(0)'},{transform:`translateY(-${height}px)`},{transform:'translateY(0)'}], {duration:850,iterations:1,easing:'ease-in-out'});
        }
        for (let i = 0; i < text.length; i++) {
            if (!valid(v)) return;
            const c = text[i];
            line.textContent += c;
            const end = /[.!?…]/.test(c) && !/[.!?…]/.test(text[i+1] || '');
            if (/[\p{L}\p{N}]/u.test(c)) deckSound('voice');
            await wait(end ? 320 : /[,;:]/.test(c) ? 130 : 30);
        }
        dismissDialogue(v, token);
        // Keep the expression visible after the sentence ends.
        await wait(650);
        lastInteraction = Date.now();
    }
    function buttons(list) { actions.replaceChildren(); for (const [label, fn] of list) {
        const b = document.createElement('button');
        b.textContent = label;
        b.onclick = () => { unlockDeckAudio(); if (!busy && root.isConnected)
            fn(); };
        actions.append(b);
    } }

    const chat = q('.ds-chat');
    try { localStorage.removeItem(key + '.conversation.v1'); } catch (_) {}
    const topics = [
      {id:'hello',label:'Como você está?',match:/como (voce|vc|ce) (esta|ta)|tudo bem/,replies:[['Happy','Estou bem! Quer jogar comigo?']]},
      {id:'fish',label:'Sobre os peixes',match:/peix|aquario|agua/,replies:[['Happy Talk','Você já escolheu seu peixinho favorito?']]},
      {id:'bet',label:'Sobre apostas',match:/apost|dado|cartas|sorte|jogos/,replies:[['Happy Talk','Quer apostar? Eu deixo você escolher o jogo!']]},
      {id:'shop',label:'Sobre a loja',match:/loja|compr|vend|fichas/,replies:[['Talk','Pode ficar aqui mesmo sem comprar nada!']]},
      {id:'hunter',label:'Sobre Hunter',match:/hunter|professor|saudade/,replies:[['Talk','O professor sabe um monte de coisas!'],['Talk','Queria mostrar a loja para ele. Faz tempo que não o vejo.']]},
      {id:'checkup',label:'Sobre os check-ups',match:/check.?up|agulha|exame/,replies:[['Talk','O C0P4S disse que não preciso mais fazer check-ups!'],['Confused','Eu ficava bem quietinho. Era assim que se fazia, não era?']]},
      {id:'instinct',label:'Quem te ensinou a apostar?',match:/ensinou.*apost|aprendeu.*jog|aprendeu.*apost|desde quando/,replies:[['Confused','Não sei! Acho que sempre soube.']]},
      {id:'curtains',label:'Sobre as cortinas',match:/cortina|escuro|veu/,replies:[['Talk','O professor conseguiu fechar as cortinas! Por isso fica escuro às vezes.']]},
      {id:'c0p4s',label:'Sobre C0P4S',match:/c0p4s/,replies:[['Happy','Eu converso com ele! Ele sabe um monte de coisas.']]},
      {id:'p3',label:'Sobre P3',match:/\bp3\b/,replies:[['Confused','O professor disse que ele era perigoso... Mas o C0P4S diz que não.'],['Confused','Ele está aqui agora?']]}
    ];
    const normalize=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const role=['P3','C0P4S'].includes(api.identity)?api.identity:'VISITANTE';
    const privileged=role!=='VISITANTE';
    const available=t=>privileged||['hello','fish','bet','shop'].includes(t.id)||(api.deckTopics?.()||[]).includes(t.id);
    const blocked=n=>/\b(morreu|morto|morte|falecido|lobotomia|sequestr\w*|experimento|simulacao|lucian|copas|identidade anterior|vida anterior|apagou.*memoria|dentro.*sistema|p3.*(seu pai|teu pai)|hunter.*(machuc|mentiu|engan|tortur|modific)|veu.*(acabou|destruid))/.test(n);
    const personal={P3:{hello:['Talk','Estou bem, senhor. Não fiz nada de errado.'],fish:['Talk','O senhor gosta dos peixinhos?'],bet:['Confused','O senhor... gosta de apostar?'],shop:['Talk','O senhor pode ficar aqui, se quiser.'],hunter:['Confused','O senhor conhece o professor, né...?'],checkup:['Confused','Eu preciso fazer um? Posso ficar bem quietinho.'],instinct:['Talk','Não sei, senhor. Acho que sempre soube.'],curtains:['Talk','O senhor sabe quando elas vão abrir?'],c0p4s:['Happy','Ele é meu amigo! O senhor é o pai dele, né?'],p3:['Confused','O C0P4S disse que o senhor não vai me machucar.']},C0P4S:{hello:['Happy Talk','Tô bem! Mas você demorou.'],fish:['Happy','Vem ver meus peixinhos!'],bet:['Happy Talk','Dessa vez eu ganho de você!'],shop:['Happy','Quer ficar aqui comigo?'],hunter:['Talk','Você ainda não encontrou o professor...?'],checkup:['Confused','Você tem certeza de que eu não preciso fazer mais nenhum?'],instinct:['Confused','Eu não lembro! Você sabe?'],curtains:['Talk','Você acha que o professor vai abrir elas algum dia?'],c0p4s:['Confused','Ué. Você tá perguntando de você mesmo?'],p3:['Confused','Seu pai tá aqui? Ele tá bravo?']}};
    const extra=[['greet',/^(oi|ola|opa|e ai|hey)[!?. ]*$/, 'Ah... Oi, senhor P3.','C0P4S!! Vem jogar comigo!','Opa! Veio comprar alguma coisa ou só conversar?'],['like',/gosta de mim|me ama/,'O C0P4S disse que eu posso gostar do senhor.','Que pergunta boba! Claro que gosto!','Ainda não sei! Acabei de conhecer você.'],['fear',/medo|assustado/,'Não, senhor... Desculpa.','Um pouquinho... Fica aqui comigo?','Não... Tem alguma coisa que eu deveria saber?'],['cute',/fof|bonit/,'Ah... Obrigado, senhor.','Você também! Não adianta negar!','Hehe! Obrigado!'],['miss',/senti sua falta|saudade de voce/,'De mim...?','Então por que demorou tanto?!','Ué! A gente já se conhece?'],['company',/companhia|ficar.*comigo|posso ficar/,'Pode, senhor.','Pode! Fica aqui comigo!','Pode! Não precisa comprar nada.'],['drawing',/desenho|desenhar/,'O senhor quer ver um desenho meu?','Quer ver o que eu desenhei?','Eu gosto de desenhar!']];
    function reply(t){return personal[role]?.[t.id]||pick(t.replies);}
    function answer(text){const n=normalize(text);const ex=extra.find(x=>x[1].test(n));if(ex)return ['Talk',ex[role==='P3'?2:role==='C0P4S'?3:4]];const matched=[...topics].reverse().find(t=>t.match.test(n));if(matched)return available(matched)?reply(matched):['Confused','Hm...? Por que você quer saber disso?'];if(/obrigad|valeu/.test(n))return ['Happy','De nada!'];if(/desculp/.test(n))return ['Talk','Tudo bem.'];if(/idade|quantos anos/.test(n))return ['Happy','Cinco!'];if(/nome/.test(n))return ['Happy','Deck! Eu mesmo escolhi.'];return ['Confused','Hm...? Pode me explicar melhor?'];}
    let attempts=0, trust=0;
    const interventions={VISITANTE:['Você teve acesso aos documentos. Ele não.\nEspero que compreenda o motivo.','Minha instrução anterior foi suficientemente clara.','Sua curiosidade não é mais importante do que a estabilidade dele.','Estou começando a questionar a finalidade da sua presença aqui.','Você não está tentando ajudá-lo. Encerre o assunto.'],P3:['Pai, nós já conversamos sobre isso. Ele ainda não está preparado.','Você estabeleceu essa restrição. Estou apenas respeitando-a.','Não quero que aconteça novamente.','Por favor.'],C0P4S:['Filho, não insista. Você sabe o que aconteceu da última vez.','Eu sei que você quer ajudá-lo, mas não dessa maneira.','Não vou arriscar perder nenhum dos dois.','Já chega, pequeno.']};
    function intervene(input){const messages=interventions[role],message=messages[Math.min(attempts++,messages.length-1)];const modal=document.createElement('dialog');modal.className='ds-intervention';modal.setAttribute('aria-label','Transmissão bloqueada');modal.innerHTML='<article><header></header><small>● TRANSMISSÃO BLOQUEADA // MENSAGEM NÃO ENTREGUE</small><h2></h2><p></p><button type="button">Compreendido.</button></article>';modal.querySelector('header').textContent=role==='C0P4S'?'RESTRIÇÃO DE ADMIN':'INTERVENÇÃO DE ROOT';modal.querySelector('h2').textContent=role==='C0P4S'?'P3':'C0P4S';modal.querySelector('p').textContent=message;modal.addEventListener('cancel',e=>e.preventDefault());modal.querySelector('button').onclick=()=>modal.close();modal.addEventListener('close',()=>{modal.remove();if(input.isConnected)input.focus();});root.append(modal);modal.showModal();try{unlockDeckAudio();if(typeof interaction==='function')interaction('Distortion');}catch(_){} }
    function openConversation(){
      catalog.classList.remove('open');stage=3;chat.hidden=false;clearTimeout(dismissTimer);buttons([]);chat.replaceChildren();
      const choices=document.createElement('div');choices.className='ds-chat-topics';
      const form=document.createElement('form');form.className='ds-chat-form';const input=document.createElement('input');input.placeholder='Escreva para Deck...';input.maxLength=500;input.setAttribute('aria-label','Mensagem para Deck');const send=document.createElement('button');send.textContent='Enviar';send.type='submit';form.append(input,send);const backButton=document.createElement('button');backButton.textContent='Voltar ao atendimento';chat.append(choices,form,backButton);
      function refreshTopics(){choices.replaceChildren();for(const t of topics.filter(available)){const b=document.createElement('button');b.textContent=t.label;b.onclick=()=>submit(t.label,t);choices.append(b);}const special=role==='P3'?['Posso ficar?','Você está com medo?']:role==='C0P4S'?['Senti sua falta.','Quer me mostrar um desenho?','Quer companhia?']:[];for(const label of special){const b=document.createElement('button');b.textContent=label;b.onclick=()=>submit(label);choices.append(b);}}
      async function submit(text,topic){if(busy||stage!==3||!text.trim())return;input.value='';if(!topic&&blocked(normalize(text))){intervene(input);return;}unlockDeckAudio();busy=true;send.disabled=backButton.disabled=true;try{
        const fallback=topic&&available(topic)?reply(topic):answer(text);
        const matched=topics.filter(t=>t.match.test(normalize(text)));
        let entry=fallback;
        if(window.deckConsciousness?.ready()&&!matched.some(t=>!available(t))){
          speech.hidden=false;line.textContent='…';
          try{
            const generated=await window.deckConsciousness.speak(role,text,topics.filter(available).map(t=>t.id),trust);
            if(generated&&root.isConnected&&stage===3&&!blocked(normalize(generated.entry[1]))&&!topics.some(t=>!available(t)&&t.match.test(normalize(generated.entry[1])))){entry=generated.entry;generated.commit();}
          }catch(_){/* Preserve original dialogue when the provider fails. */}
        }
        if(root.isConnected&&stage===3){await say(entry);if(role==='P3'&&/obrigad|por favor|tudo bem|posso ficar|quer brincar|quer jogar/.test(normalize(text)))trust=Math.min(6,trust+1);}
      }finally{busy=false;send.disabled=backButton.disabled=false;refreshTopics();}}
      form.onsubmit=e=>{e.preventDefault();submit(input.value);};backButton.onclick=()=>{if(busy)return;stage=1;chat.hidden=true;clearTimeout(dismissTimer);speech.hidden=true;main();scheduleSpace();};chat.addEventListener('pointerenter',refreshTopics,{once:true});refreshTopics();input.focus();
    }

    function main() { buttons([['Comprar', shop], ['Conversar', openConversation], ['Jogar', play], ['Despedir-se', async () => { busy = true; await say(choose('bye')); await wait(1200); speech.hidden = true; catalog.classList.remove('open'); sprite.classList.remove('up'); stage = 0; sleeping = false; taps = 0; hint.hidden = false; hint.textContent = 'Toque no vidro.'; buttons([]); busy = false; }]]); }
    async function talk(s) { busy = true; await say(s); await wait(1200); busy = false; scheduleSpace(); }
    hint.textContent = sleeping ? 'z Z z... · Toque no vidro.' : 'Toque no vidro.';
    q('.chipbalance').textContent = '◆ ' + api.balance();
    async function tap() {
        if (stage !== 2) {
            unlockDeckAudio();
            deckSound('glass');
        }
        if (busy)
        return; if (stage === 1) {
        glassCount = Date.now()-lastGlass < 30000 ? glassCount+1 : 1; lastGlass=Date.now(); if (glassCount >= 12) { await closeShop('Angry','Já chega! A loja tá fechada!'); return; } talk(glassCount>3 ? dialogues.excess[Math.min(glassCount-4, dialogues.excess.length-1)] : choose('glass'));
        return;
    } if (stage)
        return; if (sleeping && ++taps === 1) {
        hint.textContent = 'Hm...? Toque novamente.';
        return;
    } busy = true; hint.hidden = true; setPose(sleeping ? 'Sleepy' : 'Idle'); sprite.classList.add('up'); await wait(850); if (!root.isConnected)
        return; await say(sleeping ? choose('wake') : stats.wins + stats.losses + stats.ties > 0 && Math.random()<.45 ? choose('return') : choose('greet')); await wait(300); stage = 1; busy = false; main(); scheduleSpace(); }
    view.onclick = e => { if (!e.target.closest('.ds-speech'))
        tap(); };
    view.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tap();
    } };
    // Personal boundaries: deliberate strokes over the head, not passive hover.
    let petLevel = 0, petDistance = 0, petLast = null, petTime = 0, closingShop = false;
    const petScenes = [
        ['Confused', 'Hm...? Você está tentando fazer carinho em mim?'],
        ['Blush', 'Eu nem sou tão adorável assim...'],
        ['Blush', 'Não tô com vergonha! Você que tá! Não- Aahh, deixa pra lá!']
    ];
    async function closeShop(emotion, text) {
        if (closingShop || !root.isConnected) return;
        closingShop = true;
        busy = true;
        clearTimeout(dismissTimer);
        await say([emotion, text]);
        await wait(1000);
        if (!root.isConnected) return;
        const close = root.closest('.window')?.querySelector('.bar button[aria-label="Fechar"]');
        if (close) close.click();
        else { closingShop = false; busy = false; }
    }
    view.addEventListener('pointerleave', () => { petLast = null; petDistance = 0; });
    view.addEventListener('pointermove', e => {
        if ((e.pointerType && e.pointerType !== 'mouse') || e.buttons || stage !== 1 || busy || pushing || closingShop || !sprite.classList.contains('up')) {
            petLast = null; petDistance = 0; return;
        }
        const r = sprite.getBoundingClientRect();
        const x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
        if (!r.width || x < .10 || x > .90 || y < 0 || y > .60 || e.target.closest('.ds-speech')) {
            petLast = null; petDistance = 0; return;
        }
        const now = performance.now();
        if (now-petTime > 30000) petLevel = 0;
        if (!petLast || now-petLast.t > 1800) { petLast={x:e.clientX,t:now,anchor:e.clientX,dir:0,count:0}; return; }
        const delta=e.clientX-petLast.anchor;
        petLast.t=now;
        const direction=Math.sign(delta);
        if (Math.abs(delta)<r.width*.32 || direction===petLast.dir) return;
        petLast.anchor=e.clientX; petLast.dir=direction;
        if (++petLast.count<3) return;
        petDistance=0; petLast=null; petTime=now;
        unlockDeckAudio();
        if (petLevel >= petScenes.length) { closeShop('Blush','PRONTO! A loja tá fechada!'); return; }
        talk(petScenes[petLevel++]);
    });
    function fill() { items.replaceChildren(); const close = document.createElement('button'); close.textContent = 'CATÁLOGO ×'; close.onclick = () => { if (!busy) {
        busy = true;
        catalog.classList.remove('open');
        wait(300).then(() => { if (root.isConnected)
            talk(choose('close')); });
    } }; items.append(close); for (const p of api.products()) {
        const b = document.createElement('button');
        b.textContent = p.name + ' ◆ ' + p.price;
        b.onclick = async () => { if (busy)
            return; const result = api.buy(p); q('.chipbalance').textContent = '◆ ' + api.balance(); await talk(choose(result === 'ok' ? 'buy' : result === 'owned' ? 'owned' : 'poor')); };
        items.append(b);
    } }
    async function shop() { busy = true; await say(choose('open')); if (!root.isConnected)
        return; fill(); catalog.classList.add('open'); await wait(900); busy = false; scheduleSpace(); }
    async function play() { busy = true; buttons([]); catalog.classList.remove('open'); let v = ++version; await say(choose('bet'), v); await say([pose, 'Espera aí. Vou pegar meu dado.'], v); await wait(400); if (!valid(v))
        return; speech.hidden = true; sprite.classList.remove('up', 'lean'); await wait(900); if (!valid(v))
        return; scene.classList.add('down'); await wait(2750); if (!valid(v))
        return; die.classList.add('drop'); await wait(3150); if (!valid(v))
        return; sprite.classList.add('lean'); await wait(850); if (!valid(v))
        return; player.style.opacity = 1; q('.ds-game-dialogue').append(speech); speech.classList.remove('high'); await say([pose, 'Pronto. Vamos ver quem tem mais sorte.'], v); stage = 2; busy = false; gameButtons(); scheduleSpace(); }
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
        await say(choose('player'), v);
        if (!valid(v))
            return;
        await animateDie(player, b, false, v);
        await wait(450);
        if (!valid(v))
            return;
        root.querySelectorAll('.ds-hand').forEach(h => h.classList.add('active'));
        await say(choose('deck'), v);
        await wait(1700);
        if (!valid(v))
            return;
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
        lossStreak = a < b ? lossStreak + 1 : 0; await say(choose(a > b ? 'win' : a < b ? (lossStreak >= 3 ? 'streak' : 'lose') : 'tie'), v);
    }
    finally {
        busy = false;
        if (valid(v))
            scheduleSpace();
    } }
    async function back() { busy = true; buttons([]); speech.hidden = true; die.classList.remove('drop'); player.style.opacity = 0; scene.classList.remove('down'); sprite.classList.remove('lean'); sprite.classList.add('up'); await wait(2700); view.append(speech); speech.classList.remove('high'); await say(choose('close')); stage = 1; busy = false; main(); }
    // Idle dialogue: never interrupt a game or another interaction.
    const idleTimer = setInterval(() => {
        if (!root.isConnected) { clearInterval(idleTimer); return; }
        if (stage === 1 && !busy && root.offsetWidth && !document.hidden && !upset() && Date.now()-lastInteraction > 45000) talk(choose('idle'));
    }, 5000);
    // V0.12.1 — Personal Space. Only the live shop can resize its own window.
    const win = root.closest('.window'), desk = win?.parentElement;
    let squeezeCount = 0, spaceTimer, pushing = false, lastAttempt = 0;
    // Each resize is a coherent mini-scene; never mix unrelated pools.
    const squeezeScenes = [
        [['Confused','Hm...? Tá meio apertado aqui.'], ['Confused','Espera aí. Preciso de mais espaço.'], ['Serious','Pronto. Assim consigo me mexer.']],
        [['Annoyed','De novo? Sério?'], ['Annoyed','Vou abrir isso de novo.'], ['Annoyed','Não aperta mais, tá?']],
        [['Angry','Tá tentando me colocar numa lata de sardinha?'], ['Angry','Eu preciso de espaço!'], ['Annoyed','Pronto. Deixa assim.']],
        [['Annoyed','Isso virou um jogo, por acaso?'], ['Annoyed','Lá vou eu de novo.'], ['Annoyed','Não tem graça.']],
        [['Angry','Você não vai parar?'], ['Angry','EI! Vou abrir isso!'], ['Annoyed','Já chega, tá?']],
        [['Holding Tears','Por favorzinho...?'], ['Holding Tears','Só preciso de um pouco de espaço.'], ['Holding Tears','Não faz isso de novo, por favor.']]
    ];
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
        if (squeezeCount >= 7) { pushing = false; await closeShop('Angry','Eu avisei! A loja tá fechada!'); return; }
        const v = version, oldTransform = sprite.style.transform;
        const sequence = squeezeScenes[Math.min(squeezeCount-1, squeezeScenes.length-1)];
        const active = () => valid(v) && !win.hidden && !win.dataset.closing && !win.classList.contains('max') && root.offsetWidth > 0 && !dragging;
        let anim;
        try {
            await say(sequence[0], v);
            await wait(1800);
            if (!active())
                return;
            const width = win.offsetWidth, left = win.offsetLeft, nextWidth = Math.min(target, desk.clientWidth), nextLeft = Math.max(0, Math.min(left, desk.clientWidth - nextWidth));
            const leftPush = nextLeft < left;
            grip.style.left = leftPush ? '0' : 'auto';
            grip.style.right = leftPush ? 'auto' : '0';
            grip.hidden = false;
            await say(sequence[1], v); await wait(900);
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
            await say(sequence[2], v);
            await wait(300);
        }
        finally {
            grip.hidden = true;
            sprite.style.transform = oldTransform;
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
            clearTimeout(dismissTimer);
            win.removeEventListener('pointerdown', down);
            window.removeEventListener('pointerup', up);
            window.removeEventListener('pointercancel', up);
        } });
        cleanup.observe(desk, { childList: true, subtree: true });
    }
};
