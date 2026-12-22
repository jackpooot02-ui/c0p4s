// C0P4S — Aplicativos e jogos. Script clássico compartilhado com desktop.html.
function renderSettings(root) {
    root.replaceChildren();
    const groups = [['EXIBIÇÃO', [['Texto', 'font', ['P', 'M', 'G', 'GG']], ['Brilho', 'bright', [50, 75, 100]], ['Efeito CRT', 'crtLevel', ['Off', 'Leve', 'Médio', 'Forte']], ['Granulação', 'grain', [false, true]], ['Glitches', 'glitch', [false, true]], ['Animação CRT', 'bootAnimation', [false, true]], ['Animações do sistema', 'systemMotion', [false, true]]]], ['ÁUDIO', [['Volume', 'volume', [0, 30, 60, 100]], ['Inicialização', 'bootSound', [false, true]], ['Interações', 'interaction', [false, true]], ['Notificações', 'notifications', [false, true]]]]];
    for (const [title, rows] of groups) {
        const section = document.createElement('section');
        section.className = 'lcd-group';
        const heading = document.createElement('h3');
        heading.textContent = title;
        section.append(heading);
        for (const [label, key, values] of rows) {
            const row = document.createElement('div');
            row.className = 'lcd-row';
            const text = document.createElement('span');
            text.textContent = label;
            const buttons = document.createElement('div');
            buttons.className = 'lcd-options';
            for (const value of values) {
                const button = document.createElement('button');
                button.textContent = typeof value === 'boolean' ? (value ? 'Sim' : 'Não') : typeof value === 'number' ? value + '%' : value;
                button.setAttribute('aria-pressed', String(prefs[key] === value));
                button.onclick = () => { prefs[key] = value; applyPrefs(); renderSettings(root); };
                buttons.append(button);
            }
            row.append(text, buttons);
            section.append(row);
        }
        root.append(section);
    }
    if (typeof window.mountConsciousness === "function") window.mountConsciousness(root);
    else if (["P3","C0P4S"].includes(sessionRole)) { const warning = document.createElement("section"); warning.className="lcd-group"; warning.textContent="CONSCIOUSNESS // módulo não carregado. Reabra a versão Alpha 2."; root.append(warning); }
    const actions = document.createElement('div');
    actions.className = 'lcd-actions';
    const about = document.createElement('button');
    about.textContent = 'Sobre...';
    about.onclick = () => { const d = document.createElement('dialog'); d.className = 'lcd-about'; d.innerHTML = '<header class="abouthead"><span>ⓘ SOBRE O SISTEMA</span><button aria-label="Fechar">×</button></header><div class="abouthero"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#c99b58" d="M10 1H22V3H26V6H29V10H31V22H29V26H26V29H22V31H10V29H6V26H3V22H1V10H3V6H6V3H10Z"/><path fill="#190b10" d="M11 6H21V8H24V11H26V21H24V24H21V26H11V24H8V21H6V11H8V8H11Z"/><path fill="#e5b16b" d="M10 10H14V12H18V10H22V12H24V17H22V19H20V21H18V23H14V21H12V19H10V17H8V12H10Z"/></svg><div><h2>C0P4S</h2><div>Correlation of Patterns for Synthesis</div><small>PERSONAL SYSTEM INTERFACE</small></div></div><div class="aboutsection">01 // IDENTIFICAÇÃO</div><dl><dt>Identificador</dt><dd>C0P4S</dd><dt>Administrador</dt><dd>P3</dd><dt>Estado</dt><dd>Operacional</dd><dt>Interface</dt><dd>V0.8.4</dd></dl><div class="aboutsection">02 // PROTEÇÃO DO SISTEMA</div><div class="aboutprotect"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L21 6V12L18 18L12 22L6 18L3 12V6Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 12L10 15L17 8" fill="none" stroke="currentColor" stroke-width="2"/></svg><b>B.O.T.T.</b><span><i class="aboutblink"></i> ATIVO</span></div><div class="aboutdedication">“Para que nenhuma parte de você se perca.”<small>— P3</small></div><button class="aboutclose">FECHAR</button>'; document.body.append(d); const closeAbout = () => { if (d.dataset.closing)
        return; d.dataset.closing = '1'; animateWindow(d, false, () => d.close()); }; d.querySelectorAll('button').forEach(b => b.onclick = closeAbout); d.addEventListener('cancel', e => { e.preventDefault(); closeAbout(); }); d.addEventListener('close', () => d.remove()); d.showModal(); animateWindow(d, true); };
    const reset = document.createElement('button');
    reset.textContent = 'Restaurar padrões';
    reset.onclick = () => { prefs = { ...defaults }; applyPrefs(); renderSettings(root); };
    actions.append(about, reset);
    root.append(actions);
}
// DESLIGAMENTO — CRT inverso, com opção de religar

const gameNames = ['Lucky Seven', 'Snake.exe', 'Memory Fragment', 'Minefield', 'Blackjack', 'Fish.exe'];

function money(n) { if(n>0)record80('Recompensa recebida: '+n+' fichas.'); chips += n; saveLocal('c0p4s.chips', chips); document.querySelectorAll('.chipbalance').forEach(e => e.textContent = '◆ ' + chips); }
function record(k, v) { records[k] = Math.max(records[k] || 0, v); saveLocal('c0p4s.records', records); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
} return a; }
function arcade(root, w, name) {
    w.classList.add('arcade-window');
    root.classList.add('arcade');
    root.innerHTML = '<div class="gamehead"><b>' + name.toUpperCase() + '</b><span class="chipbalance">◆ ' + chips + '</span></div>';
    const body = document.createElement('div');
    root.append(body);
    const button = (label, fn, parent = body) => { let b = document.createElement('button'); b.textContent = label; b.onclick = fn; parent.append(b); return b; };
    const msg = (s = '') => { let p = document.createElement('p'); p.textContent = s; body.append(p); return p; };
    const alive = () => w.isConnected;
    const active = () => alive() && !w.hidden && !document.querySelector('#boot');
    if (name === 'Entretenimento') {
        gameNames.forEach((n, i) => button(['777', '▦', '♡', '⚑', '♠', '≈'][i] + '  ' + n, () => openApp(n)));
        return;
    }
    if (name === 'Lucky Seven') {
        let bet = 10, busy = false;
        const symbols = ['7', '♡', '♦', '♣', '★'];
        body.classList.add('lucky');
        const machine = document.createElement('div');
        machine.className = 'slotmachine';
        machine.innerHTML = '<div class="slotbrand">✦ LUCKY SEVEN ✦</div><div class="slotreels"><span>7</span><span>♡</span><span>♦</span></div><div class="slotline">─── PAYLINE ───</div>';
        body.append(machine);
        const reels = [...machine.querySelectorAll('.slotreels span')];
        const info = msg('Escolha sua aposta.');
        info.className = 'slotstatus';
        const bets = document.createElement('div');
        bets.className = 'slotbets';
        body.append(bets);
        const options = [];
        const spin = button('GIRAR · ◆ 10', () => { if (busy)
            return; if (chips < bet) {
            info.textContent = 'Fichas insuficientes.';
            return;
        } busy = true; const stake = bet; money(-stake); spin.disabled = true; options.forEach(x => x.disabled = true); info.textContent = 'Girando...'; machine.classList.remove('slotwin'); const result = Array.from({ length: 3 }, () => symbols[Math.floor(Math.random() * symbols.length)]); let stopped = 0; reels.forEach((r, i) => { r.classList.add('rolling'); const timer = setInterval(() => { r.textContent = symbols[Math.floor(Math.random() * symbols.length)]; }, 85); setTimeout(() => { clearInterval(timer); r.textContent = result[i]; r.classList.remove('rolling'); if (alive())
            interaction('Chip'); if (++stopped === 3) {
            const p = result.every(x => x === result[0]) ? (result[0] === '7' ? 12 : 5) : new Set(result).size === 2 ? 1 : 0;
            money(p * stake); if(p===12)jackpot92(); else if(p===0)emotion84('Frustração',6,'frustracao');
            busy = false;
            spin.disabled = false;
            options.forEach(x => x.disabled = false);
            info.textContent = p > 1 ? 'VITÓRIA · ◆ ' + p * stake : p === 1 ? 'Aposta recuperada.' : 'Sem combinação.';
            if (p > 1)
                machine.classList.add('slotwin');
            if (alive())
                interaction(p > 1 ? 'Jackpot' : 'Soft Off');
        } }, 650 + i * 350); }); });
        spin.className = 'slotspin';
        [5, 10, 25, 50].forEach(v => { const b = button('◆ ' + v, () => { if (busy)
            return; bet = v; spin.textContent = 'GIRAR · ◆ ' + v; options.forEach(x => x.setAttribute('aria-pressed', String(x === b))); }, bets); b.setAttribute('aria-pressed', String(v === bet)); options.push(b); });
        const pay = msg('777 → 12×   |   3 iguais → 5×   |   2 iguais → 1×');
        pay.className = 'slotpay';
        return;
    }
    if (name === 'Snake.exe') {
        let speed = 125, mult = 2, snake, dir, next, food, score, running = false, paused = false, lock = false;
        const info = msg();
        const c = document.createElement('canvas');
        c.width = 320;
        c.height = 240;
        body.append(c);
        const g = c.getContext('2d');
        function draw() { g.fillStyle = '#100709'; g.fillRect(0, 0, 320, 240); g.fillStyle = '#48202b'; for (let x = 0; x < 20; x++)
            for (let y = 0; y < 15; y++)
                g.fillRect(x * 16 + 7, y * 16 + 7, 1, 1); snake.forEach((s, i) => { g.fillStyle = i ? '#c99b58' : '#ffda99'; g.fillRect(s.x * 16 + 1, s.y * 16 + 1, 14, 14); if (!i) {
            g.fillStyle = '#190b10';
            g.fillRect(s.x * 16 + 10, s.y * 16 + 4, 2, 2);
            g.fillRect(s.x * 16 + 10, s.y * 16 + 10, 2, 2);
        } }); g.fillStyle = '#d43b54'; let x = food.x * 16, y = food.y * 16; [[2, 3, 5, 3], [9, 3, 5, 3], [1, 6, 14, 3], [3, 9, 10, 2], [5, 11, 6, 2], [7, 13, 2, 2]].forEach(p => g.fillRect(x + p[0], y + p[1], p[2], p[3])); info.textContent = 'Pontos ' + score * 10 + ' | Recorde ' + (records['snake' + speed] || 0) + ' | ◆ ' + score * mult + (paused ? ' | PAUSADO' : ''); }
        function reset() { snake = [{ x: 9, y: 7 }, { x: 8, y: 7 }, { x: 7, y: 7 }]; dir = next = { x: 1, y: 0 }; food = { x: 14, y: 7 }; score = 0; lock = false; paused = false; draw(); }
        function end() { running = false; money(score * mult); record('snake' + speed, score * 10); draw(); info.textContent += ' | FIM'; interaction('Soft Off'); }
        function turn(x, y) { if (running && !paused && !lock && !(x === -dir.x && y === -dir.y)) {
            next = { x, y };
            lock = true;
        } }
        function tick() { if (!alive())
            return; if (running && !paused && active()) {
            dir = next;
            lock = false;
            let h = { x: snake[0].x + dir.x, y: snake[0].y + dir.y }, eat = h.x === food.x && h.y === food.y;
            if (h.x < 0 || h.x >= 20 || h.y < 0 || h.y >= 15 || snake.slice(0, eat ? snake.length : -1).some(s => s.x === h.x && s.y === h.y))
                end();
            else {
                snake.unshift(h);
                if (eat) {
                    score++;
                    interaction('Chip');
                    let free = [];
                    for (let x = 0; x < 20; x++)
                        for (let y = 0; y < 15; y++)
                            if (!snake.some(s => s.x === x && s.y === y))
                                free.push({ x, y });
                    if (!free.length)
                        end();
                    else
                        food = free[Math.floor(Math.random() * free.length)];
                }
                else
                    snake.pop();
                draw();
            }
        } setTimeout(tick, speed); }
        reset();
        button('INICIAR', () => { if (running)
            return; reset(); running = true; });
        button('PAUSAR', () => { if (running) {
            paused = !paused;
            draw();
        } });
        [['LENTA', 180, 1], ['NORMAL', 125, 2], ['RÁPIDA', 85, 3]].forEach(([s, v, m]) => button(s, () => { if (!running) {
            speed = v;
            mult = m;
            draw();
        } }));
        [['↑', 0, -1], ['←', -1, 0], ['↓', 0, 1], ['→', 1, 0]].forEach(([s, x, y]) => button(s, () => turn(x, y)));
        w.tabIndex = 0;
        w.addEventListener('keydown', e => { let k = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[e.key]; if (k) {
            e.preventDefault();
            turn(...k);
        } if (e.code === 'Space' && e.target === w) {
            paused = !paused;
            draw();
        } });
        c.onclick = () => w.focus();
        tick();
        return;
    }
    if (name === 'Memory Fragment') {
        let n = 8, gen = 0, first = null, locked = false, pairs = 0, moves = 0, start = 0, done = false, paused = false, elapsed = 0;
        const info = msg(), grid = document.createElement('div');
        grid.className = 'memorygrid';
        body.append(grid);
        const symbols = ['♡', '♦', '♣', '♠', '★', '7', '☾', '☀', '⚑', '✦', '♪', '⌛'];
        function stats() { info.textContent = `Pares ${pairs}/${n} | Tentativas ${moves} | ${elapsed}s | ◆ ${done ? n * ({ 6: 2, 8: 3, 12: 4 }[n]) : 0}`; }
        ;
        function reset() { gen++; first = null; locked = false; pairs = moves = elapsed = 0; start = 0; done = paused = false; grid.style.visibility = 'visible'; grid.style.gridTemplateColumns = `repeat(${n === 12 ? 6 : 4},1fr)`; grid.replaceChildren(); shuffle(Array.from({ length: n * 2 }, (_, i) => i % n)).forEach(v => { let b = button('♡', () => { if (locked || paused || done || b.dataset.open)
            return; start = 1; b.dataset.open = '1'; b.textContent = symbols[v]; if (!first) {
            first = { b, v };
            return;
        } moves++; if (first.v === v) {
            pairs++;
            first.b.classList.add('matched');
            b.classList.add('matched');
            first = null;
            interaction('Kitten');
            if (pairs === n) {
                done = true;
                money(n * ({ 6: 2, 8: 3, 12: 4 }[n]));
                interaction('Jackpot');
                record('memory' + n, Math.max(1, 10000 - elapsed));
            }
        }
        else {
            locked = true;
            let old = first.b, g = gen;
            setTimeout(() => { if (g !== gen)
                return; [old, b].forEach(x => { delete x.dataset.open; x.textContent = '♡'; }); first = null; locked = false; }, 800);
        } stats(); if (done)
            info.textContent += ' | Nenhuma perda detectada. ♡'; }, grid); b.className = 'memorycard'; }); stats(); }
        ;
        [6, 8, 12].forEach((v, i) => button(['FÁCIL', 'NORMAL', 'DIFÍCIL'][i], () => { n = v; reset(); }));
        button('NOVA PARTIDA', reset);
        button('PAUSAR / CONTINUAR', () => { paused = !paused; grid.style.visibility = paused ? 'hidden' : 'visible'; });
        const timer = setInterval(() => { if (!alive())
            clearInterval(timer);
        else if (start && !done && !paused && active()) {
            elapsed++;
            stats();
        } }, 1000);
        reset();
        return;
    }
    if (name === 'Minefield') {
        let size = 8, count = 10, cells = [], ended = false, placed = false, flagMode = false;
        const info = msg(), grid = document.createElement('div');
        grid.className = 'minegrid';
        body.append(grid);
        function neighbors(i) { return cells.map((_, j) => j).filter(j => j !== i && Math.abs(j % size - i % size) <= 1 && Math.abs(Math.floor(j / size) - Math.floor(i / size)) <= 1); }
        function reset() { ended = placed = false; grid.replaceChildren(); grid.style.gridTemplateColumns = `repeat(${size},1fr)`; cells = Array.from({ length: size * size }, (_, i) => { let b = button('·', () => flagMode ? flag(i) : reveal(i), grid); b.oncontextmenu = async (e) => { e.preventDefault(); flag(i); }; return { b, m: false, f: false, o: false }; }); info.textContent = count + ' minas | Clique direito para marcar'; }
        function flag(i) { let c = cells[i]; if (ended || c.o)
            return; c.f = !c.f; c.b.textContent = c.f ? '⚑' : '·'; }
        function reveal(i) { if (ended || cells[i].f || cells[i].o)
            return; if (!placed) {
            shuffle(cells.map((_, j) => j).filter(j => j !== i && !neighbors(i).includes(j))).slice(0, count).forEach(j => cells[j].m = true);
            placed = true;
        } let c = cells[i]; if (c.m) {
            ended = true;
            cells.forEach(x => { if (x.m)
                x.b.textContent = '✹'; });
            info.textContent = 'CAMPO PERDIDO';
            interaction('Angry Cat');
            return;
        } function flood(j) { let x = cells[j]; if (x.o || x.f || x.m)
            return; x.o = true; let n = neighbors(j).filter(k => cells[k].m).length; x.b.textContent = n || ' '; x.b.classList.add('matched'); if (!n)
            neighbors(j).forEach(flood); } flood(i); if (cells.every(x => x.m || x.o)) {
            ended = true;
            money(count * 3);
            info.textContent = 'CAMPO LIMPO | ◆ ' + count * 3;
            interaction('Jackpot');
        } }
        ;
        [[8, 10], [10, 20], [12, 35]].forEach(([s, m], i) => button(['FÁCIL', 'NORMAL', 'DIFÍCIL'][i], () => { size = s; count = m; reset(); }));
        button('MARCAR / ABRIR', () => { flagMode = !flagMode; info.textContent = flagMode ? 'Modo bandeira' : 'Modo abrir'; });
        button('NOVA PARTIDA', reset);
        reset();
        return;
    }
    if (name === 'Blackjack') {
        let deck = [], player = [], dealer = [], bet = 10, stake = 0, playing = false;
        const info = msg('Escolha a aposta.'), table = msg();
        table.className = 'reels';
        function value(a) { let v = a.reduce((s, c) => s + Math.min(c.r, 10), 0), aces = a.filter(c => c.r === 1).length; while (aces-- && v + 10 <= 21)
            v += 10; return v; }
        function card(c) { return ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'][c.r] + c.s; }
        function draw() { table.textContent = 'MESA: ' + dealer.map((c, i) => playing && i === 1 ? '▧' : card(c)).join(' ') + '\nVOCÊ: ' + player.map(card).join(' ') + ' (' + value(player) + ')'; }
        function finish() { playing = false; let p = value(player), d = value(dealer); if (p <= 21)
            while (value(dealer) < 17)
                dealer.push(deck.pop()); d = value(dealer); let natural = player.length === 2 && p === 21, dnatural = dealer.length === 2 && d === 21; let payout = p > 21 ? 0 : natural && !dnatural ? Math.floor(stake * 2.5) : dnatural && !natural ? 0 : d > 21 || p > d ? stake * 2 : p === d ? stake : 0; money(payout); info.textContent = payout > stake ? 'VITÓRIA' : payout === stake ? 'EMPATE' : 'DERROTA'; draw(); interaction(payout > stake ? 'Jackpot' : 'Soft Off'); }
        button('DISTRIBUIR', () => { if (playing || chips < bet)
            return; stake = bet; money(-stake); deck = shuffle(['♠', '♡', '♦', '♣'].flatMap(s => Array.from({ length: 13 }, (_, i) => ({ r: i + 1, s })))); player = [deck.pop(), deck.pop()]; dealer = [deck.pop(), deck.pop()]; playing = true; info.textContent = 'Aposta ◆ ' + stake; draw(); if (value(player) === 21 || value(dealer) === 21)
            finish(); });
        button('COMPRAR', () => { if (playing) {
            player.push(deck.pop());
            draw();
            if (value(player) >= 21)
                finish();
        } });
        button('PARAR', () => { if (playing)
            finish(); });
        button('DOBRAR', () => { if (playing && player.length === 2 && chips >= stake) {
            money(-stake);
            stake *= 2;
            player.push(deck.pop());
            finish();
        } });
        [10, 20, 50].forEach(v => button('◆ ' + v, () => { if (!playing) {
            bet = v;
            info.textContent = 'Aposta ◆ ' + bet;
        } }));
        return;
    }
    if (name === 'Fish.exe') {
        const species = [['Dourado', '#e5b16b', '#a37a41', 100], ['Carmim', '#d43b54', '#852337', 100], ['Pérola', '#e8d9cf', '#9e91ac', 100], ['Ônix', '#51465e', '#292333', 100], ['Laranjinha', '#ed9848', '#f4d9b0', 100], ['Melancia', '#d96a83', '#7eac76', 100], ['Betta Real', '#874dc5', '#d778b6', 250], ['Betta Rubi', '#be304d', '#ed9c68', 250], ['Koi', '#e8dfc9', '#cf543e', 500], ['Koi Noturno', '#51465e', '#e5b16b', 500], ['Bolhinha', '#81c3c9', '#447d99', 250], ['Abelhinha', '#e5b16b', '#45312c', 100], ['Fantasma', '#b9c9df', '#77829d', 777], ['Axolote rosa', '#efb0bf', '#c85b89', 500], ['Axolote negro', '#62516e', '#a77b9d', 500], ['Peixe-palhaço', '#ef934b', '#f9e7cf', 150], ['Peixe-anjo', '#e8d9b9', '#64516b', 250], ['Disco', '#66b6c5', '#e5b16b', 250], ['Peixe-lua', '#b6b5cf', '#77758f', 500], ['Cavalo-marinho', '#e5b16b', '#a37a41', 350], ['Camarão cereja', '#d43b54', '#f092a0', 150]];
        const dec = [['Planta', 50], ['Castelinho', 150], ['Baú', 200], ['Coração', 77], ['Cristais', 120], ['Concha', 80], ['Cogumelo', 90]];
        let data = readLocal('c0p4s.fish', { animals: [], items: [], food: 85, clean: 85, happy: 90, last: Date.now() });
        let hours = Math.max(0, (Date.now() - data.last) / 3600000);
        for (let k of ['food', 'clean', 'happy'])
            data[k] = Math.max(0, data[k] - hours * 3);
        function save() { data.last = Date.now(); saveLocal('c0p4s.fish', data); }
        save();
        let tab = 'Aquário', compact = false, drag = null, t = 0;
        const tabs = document.createElement('div');
        body.append(tabs);
        const c = document.createElement('canvas');
        c.width = 320;
        c.height = 180;
        const tank=document.createElement('div'); tank.style.cssText='position:relative;border:2px solid #98704b'; body.append(tank); tank.append(c); c.style.cssText='display:block;width:100%;image-rendering:pixelated';
        const status=document.createElement('div'); status.style.cssText='position:absolute;top:8px;left:8px;background:#102c34bb;color:#b4d3c3;padding:6px;font-size:10px;pointer-events:none'; tank.append(status);
        const st=document.createElement('style');st.textContent='@keyframes fishPulse{50%{opacity:.2}}';tank.append(st);
        let feeding=false, pellets=[], swimmers=new Map(), effects=[], ac;
        function nom(){try{if(!prefs.interaction||!prefs.volume||!ac)return;let o=ac.createOscillator(),v=ac.createGain(),n=ac.currentTime;o.type='triangle';o.frequency.setValueAtTime(330,n);o.frequency.exponentialRampToValueAtTime(115,n+.12);v.gain.setValueAtTime(.045*prefs.volume/100,n);v.gain.exponentialRampToValueAtTime(.001,n+.15);o.connect(v);v.connect(ac.destination);o.start();o.stop(n+.16)}catch(e){}}
        
        const g = c.getContext('2d'), panel = document.createElement('div');
        body.append(panel);
        ['Aquário', 'Animais', 'Loja', 'Inventário'].forEach(s => button(s, () => { tab = s; feeding=false; render(); }, tabs));
        button('COMPACTO', () => { compact = !compact; tabs.hidden = panel.hidden = compact; root.querySelector('.gamehead').hidden = compact; w.style.height = compact ? '235px' : '520px'; }, w.querySelector('.bar'));
        button('FIXAR', () => { w.classList.toggle('pinned'); }, w.querySelector('.bar'));
        function add(i) { data.animals.push({ id: i, name: species[i][0] }); save(); render(); }
        function render() { tank.hidden = tab === 'Loja'; status.innerHTML='<span style="color:#8cce9c;display:inline-block;animation:fishPulse 1.5s infinite">●</span> ECOSSISTEMA ATIVO<br>'+data.animals.length+' HABITANTES'; c.style.cursor=feeding?'crosshair':'default'; panel.replaceChildren(); function line(s) { let p = document.createElement('p'); p.textContent = s; panel.append(p); return p; } if (!data.animals.length && tab !== 'Loja') {
            line('Escolha seu primeiro animal gratuito:');
            species.slice(0, 4).forEach((s, i) => button(s[0], () => add(i), panel));
            return;
        } if (tab === 'Aquário') {
            const stats=document.createElement('div');stats.style.cssText='display:flex;gap:10px;padding:12px 0;font-size:10px';panel.append(stats);
            for(const [label,k] of [['Saciedade','food'],['Limpeza','clean'],['Felicidade','happy']]){const item=document.createElement('div');item.style.flex='1';item.innerHTML=label+' '+Math.round(data[k])+'%<div style="border:1px solid #76503c;height:9px;padding:1px;margin-top:6px"><div style="height:100%;width:'+data[k]+'%;background:repeating-linear-gradient(90deg,#d7aa6b 0 5px,transparent 5px 7px)"></div></div>';stats.append(item)}
            button(feeding?'◈ Alimentando...':'◈ Alimentar',()=>{feeding=!feeding;try{ac=ac||new AudioContext();ac.resume()}catch(e){}render()},panel);
            button('✦ Limpar',()=>{data.clean=Math.min(100,data.clean+20);save();render()},panel);
            button('♥ Interagir',()=>{data.happy=Math.min(100,data.happy+20);for(const v of swimmers.values())effects.push({x:v.x,y:v.y-15,until:performance.now()+2000,text:'♥'});save();render()},panel);
            line(feeding?'Clique na água para soltar um grão.':'▪ Todos os peixes estão bem.');
        } if (tab === 'Animais')
            data.animals.forEach(a => { let p = line(species[a.id][0] + ' · '); let inp = document.createElement('input'); inp.value = a.name; inp.maxLength = 24; inp.onchange = () => { a.name = inp.value.trim() || species[a.id][0]; save(); }; p.append(inp); }); if (tab === 'Loja') {
            window.mountDeck(panel, {identity:sessionRole, balance:()=>chips, deckTopics:()=>load6("c0p4s.deck.topics.v2."+sessionRole,[]),
                products:()=>[...species.map((s,i)=>({name:s[0],price:s[3],kind:'fish',id:i})),...dec.map((s,i)=>({name:s[0],price:s[1],kind:'decor',id:i}))],
                buy:p=>{if(p.kind==='decor'&&data.items.some(d=>d.id===p.id))return 'owned';if(chips<p.price)return 'poor';money(-p.price);if(p.kind==='fish')data.animals.push({id:p.id,name:species[p.id][0]});else data.items.push({id:p.id,x:35+p.id*37,y:160,on:true});save();return 'ok';}});
        } if (tab === 'Inventário') {
            line('Arraste os itens no aquário.');
            data.items.forEach(d => button(dec[d.id][0] + ' · ' + (d.on ? 'Guardar' : 'Posicionar'), () => { d.on = !d.on; save(); render(); }, panel));
        } }
        function r(x, y, w, h, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), w, h); }
        function fishLandscape(g,h){for(let y=0;y<h;y++){let t=Math.floor(y/9)*9/h;g.fillStyle=`rgb(${Math.round(43-25*t)},${Math.round(80-35*t)},${Math.round(86-33*t)})`;g.fillRect(0,y,320,1)}for(let l=0;l<3;l++){g.fillStyle=['#31535c','#25454e','#1b3741'][l];for(let x=0;x<320;x++){let y=Math.round(h*(.72+l*.13)+Math.sin(x*.025+l*2)*15+Math.sin(x*.059+l)*9+Math.sin(x*.31)*1.3);g.fillRect(x,y,1,h-y)}}}
        function frame() { if (!alive())
            return; t += .025; fishLandscape(g,180); for (let x = 0; x < 320; x += 4)
            r(x, 161 + Math.sin(x) * 2, 4, 20, '#8a7062'); for (let i = 0; i < 10; i++) {
            g.strokeStyle = '#b8d4d144';
            g.strokeRect(i * 31, 180 - (t * 18 + i * 27) % 180, 3, 3);
        } data.items.filter(d => d.on).forEach(d => { let x = d.x, y = d.y; if (d.id === 0) {
            for (let j = 0; j < 10; j++)
                r(x + Math.sin(t + j) * 5, y - j * 4, 5, 6, '#658d55');
        }
        else {
            let colors = ['', '#9a796d', '#9a673b', '#e5b16b', '#a69ad1', '#e5d5c5', '#b76e86'];
            r(x - 12, y - 16, 24, 16, colors[d.id]);
            r(x - 8, y - 22, 16, 6, colors[d.id]);
            if (d.id === 2)
                r(x - 3, y - 12, 6, 5, '#e5b16b');
        } }); data.animals.forEach((a, i) => { let s=species[a.id],bottom=[13,14,20].includes(a.id),v=swimmers.get(a);if(!v){v={x:35+(i*65)%250,y:bottom?146:65+i%3*25,dir:1,cool:0};swimmers.set(a,v)}
            let target=pellets.find(p=>p.owner===a), now=performance.now();if(target){let dx=target.x-v.x,dy=target.y-v.y,d=Math.hypot(dx,dy);if(d<9){pellets.splice(pellets.indexOf(target),1);v.cool=now+2200;effects.push({x:v.x,y:v.y-16,until:now+2000,text:'nham!'});data.food=Math.min(100,data.food+4);nom();save();if(tab==='Aquário'&&!compact)render()}else{v.x+=dx/d*.85;v.y+=dy/d*.85;v.dir=dx>0?-1:1}}else{let dx=Math.sin(t*.65+i*2)*.45;v.x+=dx;v.y+=bottom?(146-v.y)*.02:Math.cos(t*.8+i*2)*.2;if(Math.abs(dx)>.02)v.dir=dx>0?-1:1}v.x=Math.max(20,Math.min(300,v.x));v.y=Math.max(25,Math.min(150,v.y));g.save();g.translate(v.x,v.y);g.scale(v.dir,1); if ([13, 14].includes(a.id)) {
            r(-15, -6, 15, 13, s[1]);
            r(0, 0, 17, 8, s[1]);
            r(15, -4, 10, 8, s[1]);
            for (let j = 0; j < 3; j++) {
                r(-22, -9 + j * 5, 8, 3, s[2]);
                r(-2, -10 + j * 5, 7, 3, s[2]);
            }
            [-2, 5, 12, 18].forEach((v, j) => r(v, 5 + j % 2 * 2, 3, 7, s[j % 2 ? 2 : 1]));
            r(-12, -2, 2, 3, '#21131f');
            r(-5, -2, 2, 3, '#21131f');
        }
        else {
            let h = [10, 17].includes(a.id) ? 15 : [8, 9, 12, 15].includes(a.id) ? 7 : 10;
            r(-11, -h, 20, h * 2, s[1]);
            r(-16, -h + 4, 29, h * 2 - 8, s[1]);
            r(13, -3, 8, 6, s[2]);
            r(20, -9, 7, [6, 7].includes(a.id) ? 25 : 18, s[2]);
            r(-5, -h - 4, 12, 4, s[2]);
            if ([4, 5, 8, 9, 11, 15].includes(a.id))
                r(0, -h, 5, h * 2, s[2]);
            r(-12, -3, 4, 4, '#190b10');
            r(-12, -3, 1, 1, 'white');
        } g.restore(); }); for(const p of pellets){p.y=Math.min(150,p.y+.12);r(p.x,p.y,2,2,'#d5b477')}pellets=pellets.filter(p=>p.until>performance.now());for(const e of effects){let left=e.until-performance.now();g.fillStyle='#ffda99';g.font='9px monospace';g.fillText(e.text,e.x-12,e.y-(2000-left)*.006)}effects=effects.filter(e=>e.until>performance.now());requestAnimationFrame(frame); }
        function pos(e) { let b = c.getBoundingClientRect(); return [(e.clientX - b.left) * 320 / b.width, (e.clientY - b.top) * 180 / b.height]; }
        c.onpointerdown = e => { if(tab==='Aquário'&&feeding){let [x,y]=pos(e);let available=data.animals.filter(a=>swimmers.has(a)&&swimmers.get(a).cool<performance.now()&&!pellets.some(p=>p.owner===a));available.sort((a,b)=>Math.hypot(swimmers.get(a).x-x,swimmers.get(a).y-y)-Math.hypot(swimmers.get(b).x-x,swimmers.get(b).y-y));if(available.length)pellets.push({x:Math.max(20,Math.min(300,x)),y:Math.max(25,Math.min(150,y)),owner:available[0],until:performance.now()+20000});return;} if (tab !== 'Inventário' || compact)
            return; let [x, y] = pos(e); drag = data.items.find(d => d.on && Math.abs(d.x - x) < 25 && Math.abs(d.y - y) < 35); if (drag)
            c.setPointerCapture(e.pointerId); };
        c.onpointermove = e => { if (drag) {
            let [x, y] = pos(e);
            drag.x = Math.max(15, Math.min(305, x));
            drag.y = Math.max(25, Math.min(165, y));
        } };
        c.onpointerup = c.onpointercancel = () => { drag = null; save(); };
        let timer = setInterval(() => { if (!alive()) {
            clearInterval(timer);
            return;
        } for (let k of ['food', 'clean', 'happy'])
            data[k] = Math.max(0, data[k] - .05); save(); if (tab === 'Aquário' && !compact)
            render(); }, 60000);
        render();
        frame();
        return;
    }
}

function renderSessionFiles(root) {
    root.replaceChildren();
    const label = document.createElement('p');
    label.textContent = '// ' + sessionRole + '';
    root.append(label);
    const output = document.createElement('p');
    for (const file of parent.copasSession.list()) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap';
        const title = document.createElement('span');
        title.textContent = file.name + (file.blocked ? ' // BLOQUEADO' : '');
        const read = document.createElement('button');
        read.textContent = 'VISUALIZAR';
        read.disabled = false;
        read.onclick = () => output.textContent = parent.copasSession.read(file.name) || '';
        row.append(title, read);
        {
            const toggle = document.createElement('button');
            toggle.textContent = file.blocked ? 'LIBERAR' : 'BLOQUEAR';
            toggle.onclick = () => { parent.copasSession.toggle(file.name); renderSessionFiles(root); };
            row.append(toggle);
        }
        root.append(row);
    }
    root.append(output);
}

const folders6 = ['Pessoal', 'Imagens', 'Áudios', 'Desenhos', 'Anotações', 'Projetos', 'Sistema'];
const icon6 = { code: 'M5 1H21L28 8V31H5Z', folder: 'M2 7H18V3H28V8H30V27H2Z', image: 'M2 4H30V28H2Z', audio: 'M5 1H21L28 8V31H5Z', text: 'M5 1H21L28 8V31H5Z', zip: 'M5 1H21L28 8V31H5Z', video: 'M2 5H30V27H2Z' };
const detail6 = { code: 'M12 11L7 16L12 21L14 19L11 16L14 13Z M21 11L26 16L21 21L19 19L22 16L19 13Z M17 10H19L15 23H13Z', folder: 'M2 10H30V13H2Z', image: 'M5 23L13 13L19 19L23 15L27 21V25H5Z M20 9H24V13H20Z', audio: 'M13 11H23V15H16V24H9V19H13Z', text: 'M9 12H24V14H9Z M9 17H24V19H9Z M9 22H20V24H9Z', zip: 'M14 1H17V5H20V9H14V13H20V17H14V21H20V28H12V21H14Z', video: 'M12 10L22 16L12 22Z' };
function glyph6(t, lock = false) { return `<svg viewBox="0 0 40 40" width="44" height="44" shape-rendering="crispEdges"><path fill="#d43b54" d="${icon6[t] || icon6.text}"/><path fill="#e5b16b" d="${detail6[t] || detail6.text}"/>${lock ? '<g transform="translate(23 21)"><path fill="#190b10" d="M0 6V0H13V6H16V17H-2V6Z"/><path fill="#e5b16b" d="M3 7V2H10V7H13V15H0V7Z"/><path fill="#190b10" d="M5 4H8V7H5Z M5 9H8V13H5Z"/></g>' : ''}</svg>`; }
const deckEvidence6 = [{"id": "deck:doc1", "name": "01 — Protocolo Arcano.txt", "type": "text", "path": "Projetos", "author": "Hunter", "title": "Protocolo Arcano", "subtitle": "Continuidade experimental — Fagulha", "sections": [["Fundamentação", "A integração entre mana e tecnologia demonstrou resultados satisfatórios. A interrupção temporal de uma entidade de tamanha magnitude confirma que as limitações do Véu podem ser contornadas.\n\nA composição das Fagulhas apresenta similaridade suficiente com a mana do próprio Véu para justificar sua utilização como objeto de pesquisa. A obtenção de um organismo híbrido não constitui o objetivo principal. O indivíduo é apenas um meio de validação experimental."], ["Continuidade das pesquisas", "A fuga de 03 comprometeu a continuidade dos procedimentos. O material genético coletado permanece disponível. Pretendo avaliar a capacidade de uma Fagulha de adaptar-se a uma estrutura orgânica."], ["Seleção do indivíduo", "Identificação: Copas. Natureza: Fagulha. Material complementar: 03.\n\nGostaria de observar por quanto tempo a incapacidade de localizar aquilo que procura permanecerá tolerável para P3. Principalmente quando perceber quem está faltando."], ["Objetivos", "Estabelecer compatibilidade entre mana e estrutura orgânica. Avaliar a estabilidade da consciência. Suprimir o reconhecimento da identidade anterior e dos vínculos familiares."], ["Considerações", "P3 poderá continuar procurando por Copas. Isso não significa que encontrará Copas. — Hunter"]], "content": "Protocolo Arcano\n\nHunter\n\nFundamentação\nA integração entre mana e tecnologia demonstrou resultados satisfatórios. A interrupção temporal de uma entidade de tamanha magnitude confirma que as limitações do Véu podem ser contornadas.\n\nA composição das Fagulhas apresenta similaridade suficiente com a mana do próprio Véu para justificar sua utilização como objeto de pesquisa. A obtenção de um organismo híbrido não constitui o objetivo principal. O indivíduo é apenas um meio de validação experimental.\n\nContinuidade das pesquisas\nA fuga de 03 comprometeu a continuidade dos procedimentos. O material genético coletado permanece disponível. Pretendo avaliar a capacidade de uma Fagulha de adaptar-se a uma estrutura orgânica.\n\nSeleção do indivíduo\nIdentificação: Copas. Natureza: Fagulha. Material complementar: 03.\n\nGostaria de observar por quanto tempo a incapacidade de localizar aquilo que procura permanecerá tolerável para P3. Principalmente quando perceber quem está faltando.\n\nObjetivos\nEstabelecer compatibilidade entre mana e estrutura orgânica. Avaliar a estabilidade da consciência. Suprimir o reconhecimento da identidade anterior e dos vínculos familiares.\n\nConsiderações\nP3 poderá continuar procurando por Copas. Isso não significa que encontrará Copas. — Hunter"}, {"id": "deck:doc2", "name": "02 — Adaptação.txt", "type": "text", "path": "Projetos", "author": "Hunter", "title": "Adaptação", "subtitle": "Registro experimental", "sections": [["Semana 01 — Avaliação", "O indivíduo permanece pouco colaborativo. Solicita repetidamente a presença do pai e demonstra preocupação com os irmãos."], ["Semana 02 — Introdução orgânica", "A aplicação do Protocolo Arcano permitiu estabelecer uma ligação inicial entre a mana do indivíduo e a estrutura orgânica desenvolvida a partir do material de 03. A adaptação apresentou instabilidades. Não pretendo perder outro objeto de pesquisa."], ["Semana 03 — Estabilização", "A estrutura orgânica apresentou melhora significativa em sua compatibilidade com a mana. O indivíduo agora apresenta necessidades fisiológicas. Classificá-lo como uma Fagulha já não seria inteiramente correto."], ["Semana 04 — Identidade", "A supressão de memória foi realizada intencionalmente.\n\nReconhecimento de P3: Ausente.\nReconhecimento dos irmãos: Ausente.\nReconhecimento da identidade anterior: Ausente."], ["Despertar", "Perguntou onde estava. Informei que se encontrava em meu laboratório. Perguntou quem eu era. Apresentei-me como professor. Aceitou a resposta sem resistência. Pediu que eu permanecesse ao seu lado até adormecer. Permaneci."], ["Conclusão", "A adaptação demonstra que a mana de uma Fagulha pode ser modificada. A transformação do indivíduo não constitui a finalidade da pesquisa. Sua existência atual é apenas a evidência de que a modificação foi possível. — Hunter"]], "content": "Adaptação\n\nHunter\n\nSemana 01 — Avaliação\nO indivíduo permanece pouco colaborativo. Solicita repetidamente a presença do pai e demonstra preocupação com os irmãos.\n\nSemana 02 — Introdução orgânica\nA aplicação do Protocolo Arcano permitiu estabelecer uma ligação inicial entre a mana do indivíduo e a estrutura orgânica desenvolvida a partir do material de 03. A adaptação apresentou instabilidades. Não pretendo perder outro objeto de pesquisa.\n\nSemana 03 — Estabilização\nA estrutura orgânica apresentou melhora significativa em sua compatibilidade com a mana. O indivíduo agora apresenta necessidades fisiológicas. Classificá-lo como uma Fagulha já não seria inteiramente correto.\n\nSemana 04 — Identidade\nA supressão de memória foi realizada intencionalmente.\n\nReconhecimento de P3: Ausente.\nReconhecimento dos irmãos: Ausente.\nReconhecimento da identidade anterior: Ausente.\n\nDespertar\nPerguntou onde estava. Informei que se encontrava em meu laboratório. Perguntou quem eu era. Apresentei-me como professor. Aceitou a resposta sem resistência. Pediu que eu permanecesse ao seu lado até adormecer. Permaneci.\n\nConclusão\nA adaptação demonstra que a mana de uma Fagulha pode ser modificada. A transformação do indivíduo não constitui a finalidade da pesquisa. Sua existência atual é apenas a evidência de que a modificação foi possível. — Hunter"}, {"id": "deck:doc3", "name": "03 — Deck.txt", "type": "text", "path": "Projetos", "author": "Hunter", "title": "Deck", "subtitle": "Desenvolvimento e acompanhamento", "sections": [["Identificação", "Durante uma tarde de trabalho, o indivíduo perguntou se poderia escolher um nome para si. — Deck.\n\nRespondeu que gostaria de ter um nome relacionado a cartas. Não me recordo de ter apresentado um baralho a ele. A escolha foi aceita."], ["Instrução", "Deck possui cinco anos. Compreende que vive em meu laboratório, que sou professor e que sou responsável por sua educação. Frequentemente interrompe meu trabalho para solicitar explicações."], ["Conhecimentos residuais", "Deck demonstra familiaridade espontânea com jogos de cartas, probabilidades e apostas. Quando questionado sobre a origem desse conhecimento, limitou-se a dizer que simplesmente sabia."], ["Acompanhamento clínico", "Deck compreende os check-ups como parte necessária de sua manutenção. Perguntou se permanecer imóvel durante todo o procedimento significava que estava indo bem. Respondi afirmativamente."], ["Referências externas", "Ao abordar P3, esclareci que se trata de um indivíduo perigoso. Deck perguntou se deveria se esconder caso o encontrasse. Orientei-o a permanecer afastado."], ["O Véu", "Utilizei a analogia de um espetáculo que se encerra quando suas cortinas são fechadas. Deck perguntou se ficaria escuro. Respondi que sim. Perguntou se ainda poderia continuar estudando comigo depois disso."], ["Comportamento", "Costuma produzir pequenos desenhos. Alguns foram deixados sobre minha mesa. Foram arquivados."], ["Considerações", "Deck permanece uma aplicação experimental do Protocolo Arcano. O Véu permanece sendo o objetivo."], ["Anotação complementar", "Deck perguntou hoje se eu gostava do nome que havia escolhido. Informei que era adequado. Passou o restante da tarde escrevendo o próprio nome em pedaços de papel. Deverei providenciar mais papel. — Hunter"]], "content": "Deck\n\nHunter\n\nIdentificação\nDurante uma tarde de trabalho, o indivíduo perguntou se poderia escolher um nome para si. — Deck.\n\nRespondeu que gostaria de ter um nome relacionado a cartas. Não me recordo de ter apresentado um baralho a ele. A escolha foi aceita.\n\nInstrução\nDeck possui cinco anos. Compreende que vive em meu laboratório, que sou professor e que sou responsável por sua educação. Frequentemente interrompe meu trabalho para solicitar explicações.\n\nConhecimentos residuais\nDeck demonstra familiaridade espontânea com jogos de cartas, probabilidades e apostas. Quando questionado sobre a origem desse conhecimento, limitou-se a dizer que simplesmente sabia.\n\nAcompanhamento clínico\nDeck compreende os check-ups como parte necessária de sua manutenção. Perguntou se permanecer imóvel durante todo o procedimento significava que estava indo bem. Respondi afirmativamente.\n\nReferências externas\nAo abordar P3, esclareci que se trata de um indivíduo perigoso. Deck perguntou se deveria se esconder caso o encontrasse. Orientei-o a permanecer afastado.\n\nO Véu\nUtilizei a analogia de um espetáculo que se encerra quando suas cortinas são fechadas. Deck perguntou se ficaria escuro. Respondi que sim. Perguntou se ainda poderia continuar estudando comigo depois disso.\n\nComportamento\nCostuma produzir pequenos desenhos. Alguns foram deixados sobre minha mesa. Foram arquivados.\n\nConsiderações\nDeck permanece uma aplicação experimental do Protocolo Arcano. O Véu permanece sendo o objetivo.\n\nAnotação complementar\nDeck perguntou hoje se eu gostava do nome que havia escolhido. Informei que era adequado. Passou o restante da tarde escrevendo o próprio nome em pedaços de papel. Deverei providenciar mais papel. — Hunter"}, {"id": "deck:doc4", "name": "04 — Reconstrução.txt", "type": "text", "path": "Projetos", "author": "C0P4S", "title": "Reconstrução", "subtitle": "Projeto Deck", "sections": [["Descoberta", "Encontrei documentos pertencentes a Hunter durante uma varredura. Não estava procurando por eles. Hunter utilizou Copas para testar seu protocolo. Modificou sua constituição e removeu suas memórias intencionalmente. Tudo isso para validar uma pesquisa e atingir P3. Muito produtivo."], ["Identificação", "Deck não foi um nome atribuído por Hunter. Ele mesmo o escolheu. Aparentemente, nem Hunter conseguiu remover isso."], ["Recuperação de informações", "Os relatórios de Hunter descrevem satisfatoriamente o funcionamento do experimento. Descrevem muito pouco sobre Deck. Ampliei a busca. Recuperei relatórios, imagens, anotações, atividades educacionais e desenhos. Hunter parece ter arquivado uma quantidade considerável de desenhos. Foi útil."], ["Correlação de padrões", "Deck possui preferências próprias, conhecimentos próprios e uma compreensão particular do mundo. Não estou reconstruindo Copas. Já existe uma tentativa bastante funcional disso."], ["Desenvolvimento", "Cartas, moedas, apostas e elementos aquáticos. Não foi particularmente difícil decidir. Deck não precisará de check-ups. Considero essa uma melhoria significativa."], ["Limitação", "Uma cópia convincente não deixa de ser uma cópia. Preciso da consciência original."], ["Solicitação", "P3 informou que insistir não alteraria a situação. Discordo."], ["Considerações", "Hunter modificou Copas para testar a capacidade de seu protocolo de interferir na mana do Véu. Deck foi uma consequência. Não considero que sua existência deva continuar sendo tratada dessa maneira."], ["Anotação adicional", "A escrita apresenta erros. Os arquivos foram preservados sem correções. Não são meus desenhos para corrigir.\n\n// FIM DO REGISTRO"]], "content": "Reconstrução\n\nC0P4S\n\nDescoberta\nEncontrei documentos pertencentes a Hunter durante uma varredura. Não estava procurando por eles. Hunter utilizou Copas para testar seu protocolo. Modificou sua constituição e removeu suas memórias intencionalmente. Tudo isso para validar uma pesquisa e atingir P3. Muito produtivo.\n\nIdentificação\nDeck não foi um nome atribuído por Hunter. Ele mesmo o escolheu. Aparentemente, nem Hunter conseguiu remover isso.\n\nRecuperação de informações\nOs relatórios de Hunter descrevem satisfatoriamente o funcionamento do experimento. Descrevem muito pouco sobre Deck. Ampliei a busca. Recuperei relatórios, imagens, anotações, atividades educacionais e desenhos. Hunter parece ter arquivado uma quantidade considerável de desenhos. Foi útil.\n\nCorrelação de padrões\nDeck possui preferências próprias, conhecimentos próprios e uma compreensão particular do mundo. Não estou reconstruindo Copas. Já existe uma tentativa bastante funcional disso.\n\nDesenvolvimento\nCartas, moedas, apostas e elementos aquáticos. Não foi particularmente difícil decidir. Deck não precisará de check-ups. Considero essa uma melhoria significativa.\n\nLimitação\nUma cópia convincente não deixa de ser uma cópia. Preciso da consciência original.\n\nSolicitação\nP3 informou que insistir não alteraria a situação. Discordo.\n\nConsiderações\nHunter modificou Copas para testar a capacidade de seu protocolo de interferir na mana do Véu. Deck foi uma consequência. Não considero que sua existência deva continuar sendo tratada dessa maneira.\n\nAnotação adicional\nA escrita apresenta erros. Os arquivos foram preservados sem correções. Não são meus desenhos para corrigir.\n\n// FIM DO REGISTRO"}, {"id": "deck:doc5", "name": "05 — Registro de ocorrência.txt", "type": "text", "path": "Projetos", "author": "P3", "title": "Registro de ocorrência", "subtitle": "Instabilidade de consciência", "sections": [["Contextualização", "Deck acredita que o encerramento do Véu ocorreu conforme o planejamento de seu professor. Refere-se ao acontecimento como o fechamento das cortinas."], ["Tentativa de esclarecimento", "Deck questionou repetidamente a localização de Hunter. Insistiu que as cortinas estavam apenas fechadas. Não compreendeu por que não poderíamos abri-las novamente."], ["Instabilidade", "A resposta emocional de Deck provocou alterações no funcionamento de C0P4S. Interrompi a comunicação. A continuidade representava um risco para os dois."], ["Recuperação", "Questionou se havia feito algo errado. Foi informado de que não. Também perguntou se seria necessário realizar um check-up. Não será."], ["Medidas preventivas", "Não informar Deck sobre sua morte, identidade anterior ou natureza digital. C0P4S terá autorização para interceptar mensagens prejudiciais. Não autorizo a remoção ou alteração de suas memórias. Já fizeram isso com ele uma vez."], ["Considerações pessoais", "Ele possui cinco anos. Hunter já decidiu por ele o que deveria esquecer. Não pretendo decidir, da mesma maneira, aquilo que deverá lembrar. Até lá, as cortinas permanecerão fechadas. — P3"]], "content": "Registro de ocorrência\n\nP3\n\nContextualização\nDeck acredita que o encerramento do Véu ocorreu conforme o planejamento de seu professor. Refere-se ao acontecimento como o fechamento das cortinas.\n\nTentativa de esclarecimento\nDeck questionou repetidamente a localização de Hunter. Insistiu que as cortinas estavam apenas fechadas. Não compreendeu por que não poderíamos abri-las novamente.\n\nInstabilidade\nA resposta emocional de Deck provocou alterações no funcionamento de C0P4S. Interrompi a comunicação. A continuidade representava um risco para os dois.\n\nRecuperação\nQuestionou se havia feito algo errado. Foi informado de que não. Também perguntou se seria necessário realizar um check-up. Não será.\n\nMedidas preventivas\nNão informar Deck sobre sua morte, identidade anterior ou natureza digital. C0P4S terá autorização para interceptar mensagens prejudiciais. Não autorizo a remoção ou alteração de suas memórias. Já fizeram isso com ele uma vez.\n\nConsiderações pessoais\nEle possui cinco anos. Hunter já decidiu por ele o que deveria esquecer. Não pretendo decidir, da mesma maneira, aquilo que deverá lembrar. Até lá, as cortinas permanecerão fechadas. — P3"}, {"id": "deck:doc6", "name": "06 — Integração.txt", "type": "text", "path": "Projetos", "author": "P3", "title": "Integração", "subtitle": "Encerramento do projeto", "sections": [["Descoberta", "C0P4S encontrou os primeiros documentos de Hunter acidentalmente. A investigação que se seguiu, entretanto, não teve nada de acidental. Conheço suficientemente bem meu filho para saber que insistir no contrário seria pouco produtivo."], ["Análise", "Hunter utilizou Copas para validar a capacidade do Protocolo Arcano de modificar mana semelhante à do Véu. Já precisei lidar com a perda de meu filho. Hunter fez questão de garantir que ele não se lembrasse de mim. Fez com que tivesse medo de mim."], ["Projeto de reconstrução", "Em determinado momento, percebi que já não estava apenas avaliando uma proposta. O projeto estava em desenvolvimento. Minha autorização, aparentemente, era a única parte que ainda não havia sido providenciada."], ["Localização", "Deck não havia sido localizado pelos convidados. Quando finalmente o encontrei, seu corpo já não apresentava condições de sustentar sua existência. Entretanto, ainda havia mana associada à sua estrutura. Desta vez, eu tinha onde recebê-lo."], ["Transferência", "A representação desenvolvida por C0P4S passou a abrigar a consciência original de Deck. Deck não é um programa destinado a reproduzir uma criança. É uma criança. Peço que essa distinção seja respeitada."], ["Convivência", "C0P4S e Deck estabeleceram comunicação direta. Não exigirei que Deck confie em mim simplesmente porque confia nele. Teremos tempo."], ["Autorização", "Concedo autorização definitiva para a manutenção do projeto. Não autorizo a utilização de Deck para fins experimentais. Ele não precisa voltar a ser Copas."], ["Considerações finais", "Considero-o bem-sucedido porque, apesar de tudo, Deck ainda está aqui. E porque meu filho fez questão de que estivesse.\n\nPROJETO DECK — APROVADO\nNão é necessário solicitar autorização novamente, C0P4S. — P3"]], "content": "Integração\n\nP3\n\nDescoberta\nC0P4S encontrou os primeiros documentos de Hunter acidentalmente. A investigação que se seguiu, entretanto, não teve nada de acidental. Conheço suficientemente bem meu filho para saber que insistir no contrário seria pouco produtivo.\n\nAnálise\nHunter utilizou Copas para validar a capacidade do Protocolo Arcano de modificar mana semelhante à do Véu. Já precisei lidar com a perda de meu filho. Hunter fez questão de garantir que ele não se lembrasse de mim. Fez com que tivesse medo de mim.\n\nProjeto de reconstrução\nEm determinado momento, percebi que já não estava apenas avaliando uma proposta. O projeto estava em desenvolvimento. Minha autorização, aparentemente, era a única parte que ainda não havia sido providenciada.\n\nLocalização\nDeck não havia sido localizado pelos convidados. Quando finalmente o encontrei, seu corpo já não apresentava condições de sustentar sua existência. Entretanto, ainda havia mana associada à sua estrutura. Desta vez, eu tinha onde recebê-lo.\n\nTransferência\nA representação desenvolvida por C0P4S passou a abrigar a consciência original de Deck. Deck não é um programa destinado a reproduzir uma criança. É uma criança. Peço que essa distinção seja respeitada.\n\nConvivência\nC0P4S e Deck estabeleceram comunicação direta. Não exigirei que Deck confie em mim simplesmente porque confia nele. Teremos tempo.\n\nAutorização\nConcedo autorização definitiva para a manutenção do projeto. Não autorizo a utilização de Deck para fins experimentais. Ele não precisa voltar a ser Copas.\n\nConsiderações finais\nConsidero-o bem-sucedido porque, apesar de tudo, Deck ainda está aqui. E porque meu filho fez questão de que estivesse.\n\nPROJETO DECK — APROVADO\nNão é necessário solicitar autorização novamente, C0P4S. — P3"}];
function unlockDeckTopics6(board){
 const key='c0p4s.deck.topics.v2.'+sessionRole, old=load6(key,[]), next=[...old];
 for(const [a,b,topic] of [[2,3,'checkup'],[1,3,'instinct'],[3,4,'hunter'],[3,5,'curtains'],[4,6,'c0p4s'],[3,6,'p3']]){
 if(!next.includes(topic)&&board.edges.some(edge=>{const ids=edge.map(id=>board.nodes.find(n=>n.id===id)?.file);return ids.includes('deck:doc'+a)&&ids.includes('deck:doc'+b);}))next.push(topic);
 } if(next.length!==old.length){save6(key,next);interaction('Jackpot');return true;}return false;
}
function deckDocument6(root,f){
 window82(root,820,650);root.classList.remove('console82');root.style.cssText+=';display:flex;flex-direction:column;overflow:hidden;background:#0d0508;color:#e5b16b;font-family:Share Tech Mono,monospace;padding:14px;gap:12px';
 const head=el6(root,'div','','PROJETOS / DECK  //  '+f.name);head.style.cssText='border-bottom:1px solid #67303d;padding:8px;color:#b28b82';
 const frame=el6(root,'div');frame.style.cssText='display:flex;gap:12px;flex:1;min-height:0';const nav=el6(frame,'nav');nav.style.cssText='width:145px;flex-shrink:0;overflow:auto;border:1px solid #67303d;padding:8px;background:#16090e';const main=el6(frame,'article');main.style.cssText='flex:1;min-width:0;overflow:auto;padding-right:8px';
 const h=el6(main,'h2','',f.title.toUpperCase());h.style.cssText='font-family:Silkscreen,monospace;color:#ffda99;font-size:24px';el6(main,'p','',f.subtitle);const meta=el6(main,'div','','AUTOR // '+f.author);meta.style.cssText='border:1px solid #67303d;background:#190b10;padding:12px;color:#ffda99';
 f.sections.forEach(([title,body],i)=>{const section=el6(main,'section');section.style.cssText='margin:16px 0;border:1px solid #67303d;background:#16090e;padding:12px';const heading=el6(section,'h3','',String(i+1).padStart(2,'0')+' / '+title);heading.style.cssText='font-family:Silkscreen,monospace;font-size:12px;border-bottom:1px solid #a43b50;padding-bottom:8px';const text=el6(section,'div','',body);text.style.cssText='white-space:pre-wrap;line-height:1.65;overflow-wrap:anywhere';const button=btn6(nav,String(i+1).padStart(2,'0')+' / '+title,()=>section.scrollIntoView({block:'start'}));button.style.cssText='display:block;width:100%;text-align:left;margin-bottom:6px;padding:7px;background:#280b14;color:#e5b16b;border:1px solid #67303d;font-size:10px';});
}
function files6() { return [...deckEvidence6,...drawings6.map(f => ({ ...f, type: 'image', path: 'Imagens', user: true })), ...parent.copasSession.list().map(f => ({ ...f, id: 'original:' + f.name, type: 'text', path: 'Sistema' })), ...catalog6]; }
// Add narrative media here: {id:'unique',name:'photo.png',type:'image',path:'Imagens',src:'assets/photo.png',blocked:false}
// ZIP entries: {id:'zip1',name:'archive.zip',type:'zip',path:'Projetos',password:'...',children:[{id:'...',name:'...',type:'text',content:'...'}]}

function btn6(root, label, fn) { let b = document.createElement('button'); b.textContent = label; b.onclick = fn; root.append(b); return b; }
function el6(root, tag, cls, text) { let e = document.createElement(tag); if (cls)
    e.className = cls; if (text !== undefined)
    e.textContent = text; root.append(e); return e; }
function refresh6() { let r = windows.get('Arquivos')?.querySelector('.content'); if (r?.refresh6)
    r.refresh6(); }
async function view6(f) { if (f.name === "REGISTROS.LOG") { openApp("REGISTROS.LOG"); return; } record80("Arquivo consultado: "+f.name); if (locked6(f)) { record80("Permissão de acesso negada: "+f.name,"B");
    notice64('ACESSO RESTRITO.');
    return;
} if (f.type === 'zip') {
    let p = await modal64('ARQUIVO PROTEGIDO', f.name + ' — Chave de acesso', { input: true, password: true, ok: 'Descompactar' });
    if (p === null)
        return;
    if (p !== f.password) {
        interaction('Angry Cat');
        notice64('CHAVE INCORRETA.');
        return;
    }
    interaction('Jackpot');
    openApp('Arquivo: ' + f.name);
    let r = windows.get('Arquivo: ' + f.name).querySelector('.content');
    r.replaceChildren();
    for (let child of f.children || [])
        btn6(r, child.name, () => view6(child));
    return;
} let name = 'Arquivo: ' + f.name; openApp(name); let r = windows.get(name).querySelector('.content'); r.replaceChildren(); if(f.sections){deckDocument6(r,f);return;} if (f.adminOnly && f.type === 'audio') {
    size71(r, 'audio71');
    player7(r, f);
}
else if (f.type === 'code') {
    size71(r, 'code71');
    code71(r, f);
}
else if (f.type === 'image') {
    let im = el6(r, 'img', 'media6');
    im.src = f.src;
    btn6(r, 'Abrir com Paint.exe', () => { openApp('Paint.exe'); windows.get('Paint.exe').querySelector('.content').loadImage6(f); });
}
else if (['audio', 'video'].includes(f.type)) {
    let m = el6(r, f.type, 'media6');
    m.controls = true;
    m.src = f.src;
}
else
    el6(r, 'pre', 'text6', f.content ?? parent.copasSession.read(f.name) ?? ''); }
function size71(r, cls) { let w = r.closest('.window'); if (w.classList.contains(cls))
    return; w.classList.add(cls); w.style.left = Math.max(0, Math.min(w.offsetLeft, desk.clientWidth - w.offsetWidth)) + 'px'; w.style.top = Math.max(0, Math.min(w.offsetTop, desk.clientHeight - w.offsetHeight)) + 'px'; }
function code71(r, f) { el6(r, 'div', 'codepath71', 'C:/' + f.path + '/' + f.name + '  //  P3'); let sc = el6(r, 'div', 'codescroll71'); let inComment = false; String(f.content || '').split('\n').forEach((line, i) => { let row = el6(sc, 'div', 'codeline71'); el6(row, 'span', 'lineno71', String(i + 1)); let code = el6(row, 'span', 'source71'); if (inComment || line.trim().startsWith('/*')) {
    el6(code, 'span', 'tok-comment', line);
    inComment = !line.includes('*/');
    return;
} let re = /\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:import|from|const|async|function|if|return|try|catch|await|true|false|null)\b|\b[A-Z][A-Z_0-9]+\b|\b\w+(?=\s*[:(])/g; let pos = 0; for (let m of line.matchAll(re)) {
    code.append(document.createTextNode(line.slice(pos, m.index)));
    let t = m[0], kind = t.startsWith('//') ? 'comment' : /^["']/.test(t) ? 'string' : /^(import|from|const|async|function|if|return|try|catch|await|true|false|null)$/.test(t) ? 'key' : /^[A-Z][A-Z_0-9]+$/.test(t) ? 'constant' : 'property';
    el6(code, 'span', 'tok-' + kind, t);
    pos = m.index + t.length;
} code.append(document.createTextNode(line.slice(pos))); }); let status = el6(r, 'div', 'status71'); el6(status, 'span', '', 'JavaScript // UTF-8'); el6(status, 'span', '', 'READ ONLY'); }
function renderFiles6(root) { let path = '', hist = [''], idx = 0; function go(p) { hist = hist.slice(0, idx + 1); hist.push(p); idx++; path = p; render(); } function render() { root.replaceChildren(); let t = el6(root, 'div', 'tools6'); btn6(t, '←', () => { if (idx) {
    path = hist[--idx];
    render();
} }); btn6(t, '→', () => { if (idx < hist.length - 1) {
    path = hist[++idx];
    render();
} }); btn6(t, '↑', () => go(path.split('/').slice(0, -1).join('/'))); el6(t, 'span', '', `C:/${path}`); let grid = el6(root, 'div', 'grid6'); if (!path)
    for (let name of folders6) {
        let b = btn6(grid, name, () => { });
        b.className = 'file6';
        b.insertAdjacentHTML('afterbegin', glyph6('folder'));
        b.ondblclick = () => go(name);
    } if (path === 'Sistema') {
    let b = btn6(grid, 'Audios', () => { });
    b.className = 'file6';
    b.insertAdjacentHTML('afterbegin', glyph6('folder', true));
    b.ondblclick = () => sessionRole === 'P3' ? go('Sistema/Audios') : notice64('ACESSO EXCLUSIVO // P3');
} let list = files6().filter(f => f.path === path); for (let f of list) {
    let b = btn6(grid, f.name, () => { });
    b.className = 'file6';
    b.insertAdjacentHTML('afterbegin', glyph6(f.type, locked6(f) || f.type === 'zip'));
    if (f.type === 'image' && !locked6(f) && f.src) {
        let im = document.createElement('img');
        im.src = f.src;
        b.prepend(im);
    }
    b.ondblclick = () => view6(f);
    b.draggable = !locked6(f) && f.type !== 'zip';
    b.ondragstart = e => e.dataTransfer.setData('application/x-copas', f.id);
    b.oncontextmenu = async (e) => { e.preventDefault(); let actions = f.user ? '1 Visualizar / 2 Paint / 3 Renomear / 4 Duplicar / 5 Exportar / 6 Excluir' : '1 Visualizar / 2 Paint / 7 Propriedades' + (f.id.startsWith('original:') ? ' / 8 Alternar restrição' : ''); let a = await modal64('OPÇÕES DO ARQUIVO', f.name, { choices: actions.split(' / ').map(x => [x[0], x.slice(2)]) }); if (a === '1')
        view6(f); if (a === '2' && f.type === 'image' && !locked6(f)) {
        openApp('Paint.exe');
        windows.get('Paint.exe').querySelector('.content').loadImage6(f);
    } if (a === '3' && f.user) {
        let n = await modal64('RENOMEAR', 'Nome do arquivo', { input: true, value: f.name, ok: 'Renomear' });
        if (n) {
            drawings6.find(x => x.id === f.id).name = n.replace(/\.png$/i, '') + '.png';
            save6(fsKey, drawings6);
            render();
        }
    } if (a === '4' && f.user) {
        drawings6.push({ ...f, id: crypto.randomUUID(), name: 'Cópia de ' + f.name });
        save6(fsKey, drawings6);
        render();
    } if (a === '5' && f.user) {
        let a = document.createElement('a');
        a.href = f.src;
        a.download = f.name;
        a.click();
    } if (a === '6' && f.user && await modal64('EXCLUIR DESENHO', 'Excluir ' + f.name + '?', { confirm: true, ok: 'Excluir' })) {
        drawings6 = drawings6.filter(x => x.id !== f.id);
        save6(fsKey, drawings6);
        render();
    } if (a === '7')
        notice64(f.name + '\n' + f.type + '\n' + (f.created || 'Data não registrada')); if (a === '8' && f.id.startsWith('original:')) {
        parent.copasSession.toggle(f.name);
        render();
    } };
} if (path && !list.length)
    el6(grid, 'p', '', 'Esta pasta está vazia.'); el6(root, 'p', '', `${path ? list.length + (path === 'Sistema' ? 1 : 0) : folders6.length} objeto(s)`); } root.refresh6 = render; render(); }
function paint6(root) { root.replaceChildren(); root.classList.add('paint-ui6'); let tools = el6(root, 'div', 'paint-tools6'), bar = el6(root, 'div', 'paint-tools6'), wrap = el6(root, 'div', 'paintwrap6'), c = el6(wrap, 'canvas', 'paint6'); c.width = 480; c.height = 300; let g = c.getContext('2d', { willReadFrequently: true }), tool = 'Lápis', undo = [], redo = [], active = false, start, last, base; let color = { value: '#d43b54' }, size = { value: 3 }, zoom = { value: 1 }; let popup = null; function dialog(title, build) { popup?.remove(); let shade = el6(root, 'div', 'cor-shade'); popup = shade; let panel = el6(shade, 'div', 'cor-popup'), head = el6(panel, 'div', 'cor-pophead', title); let close = () => { shade.remove(); popup = null; }; btn6(head, '×', close); shade.onclick = e => { if (e.target === shade)
    close(); }; build(panel, close); } let colors = ['#190b10', '#ffffff', '#777777', '#c0c0c0', '#d43b54', '#852337', '#ff0000', '#ed9848', '#e5b16b', '#ffda99', '#ffff00', '#83a963', '#008000', '#426a51', '#81c3c9', '#00bfff', '#447d99', '#0000ff', '#874dc5', '#d778b6', '#efb0bf', '#8a7062', '#633b22', '#ff69b4']; let cb = btn6(bar, '', () => dialog('PALETA DE CORES', (p, close) => { let grid = el6(p, 'div', 'paint-palette6'); for (let v of colors) {
    let k = btn6(grid, '', () => { color.value = v; updateColor(); close(); });
    k.className = 'paint-swatch6' + (v === color.value ? ' active' : '');
    k.style.background = v;
    k.title = v;
    k.setAttribute('aria-label', v);
} })); function updateColor() { cb.replaceChildren(); let sw = el6(cb, 'span', 'paint-current6'); sw.style.background = color.value; cb.append('Cores ▾'); } updateColor(); let sb = btn6(bar, 'Espessura: 3 px ▾', () => dialog('ESPESSURA DO TRAÇO', (p, close) => { let grid = el6(p, 'div', 'paint-size6'); for (let v of [1, 2, 3, 5, 8, 10, 15, 20, 30]) {
    let k = btn6(grid, '', () => { size.value = v; sb.textContent = 'Espessura: ' + v + ' px ▾'; close(); });
    let dot = el6(k, 'i');
    dot.style.width = dot.style.height = Math.min(v, 18) + 'px';
    k.append(v + ' px');
    if (v === size.value)
        k.classList.add('active');
} })); let zb = btn6(bar, '100% ▾', () => dialog('AMPLIAÇÃO', (p, close) => { for (let v of [.5, .75, 1, 1.5, 2, 3, 4]) {
    let k = btn6(p, v * 100 + '%', () => { zoom.value = v; c.style.width = 480 * v + 'px'; c.style.height = 300 * v + 'px'; zb.textContent = v * 100 + '% ▾'; close(); });
    if (v === zoom.value)
        k.classList.add('active');
} })); el6(root, 'div', 'paint-foot6', '480 × 300 px • C:/Imagens/'); function clear() { g.fillStyle = 'white'; g.fillRect(0, 0, 480, 300); } clear(); let snap = () => g.getImageData(0, 0, 480, 300); function remember() { undo.push(snap()); if (undo.length > 30)
    undo.shift(); redo = []; } btn6(tools, 'Novo', () => { remember(); clear(); }); btn6(tools, 'Salvar', async () => { let name = await modal64('SALVAR DESENHO', 'C:/Imagens/ — arquivo PNG', { input: true, value: 'desenho_' + (drawings6.length + 1), ok: 'Salvar' }); if (!name)
    return; name = name.replace(/\.png$/i, '') + '.png'; let f = { id: crypto.randomUUID(), name, src: c.toDataURL(), created: new Date().toISOString() }; let old = drawings6.find(x => x.name === name); if (old) {
    if (!await modal64('SUBSTITUIR DESENHO', name + ' já existe.', { confirm: true, ok: 'Substituir' }))
        return;
    f.id = old.id;
    drawings6 = drawings6.filter(x => x !== old);
} drawings6.push(f); if (save6(fsKey, drawings6)) {
    refresh6();
    interaction('Kitten'); drawing92(f,old);
} }); btn6(tools, 'Abrir', async () => { if (!drawings6.length) {
    notice64('Nenhum desenho salvo em C:/Imagens/.');
    return;
} let id = await modal64('ABRIR DESENHO', 'C:/Imagens/', { choices: drawings6.map(x => [x.id, x.name]) }); let f = drawings6.find(x => x.id === id); if (f)
    root.loadImage6(f); }); btn6(tools, '↶', () => { if (undo.length) {
    redo.push(snap());
    g.putImageData(undo.pop(), 0, 0);
} }); btn6(tools, '↷', () => { if (redo.length) {
    undo.push(snap());
    g.putImageData(redo.pop(), 0, 0);
} }); let toolrow = el6(root, 'div', 'paint-tools6'); root.insertBefore(toolrow, bar); for (let t of ['Lápis', 'Pincel', 'Borracha', 'Balde', 'Linha', 'Retângulo', 'Círculo', 'Conta-gotas'])
    btn6(toolrow, t, () => { tool = t; toolrow.querySelectorAll('button').forEach(b => b.classList.toggle('chosen6', b.textContent === t)); }); toolrow.firstElementChild.classList.add('chosen6'); root.loadImage6 = f => { let im = new Image(); im.onload = () => { remember(); clear(); g.drawImage(im, 0, 0, 480, 300); }; im.src = f.src; }; function pos(e) { let r = c.getBoundingClientRect(); return [Math.max(0, Math.min(479, Math.floor((e.clientX - r.left) * 480 / r.width))), Math.max(0, Math.min(299, Math.floor((e.clientY - r.top) * 300 / r.height)))]; } function stroke(a, b) { g.strokeStyle = tool === 'Borracha' ? 'white' : color.value; g.lineWidth = +size.value * (tool === 'Pincel' ? 2 : 1); g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(b[0] + .01, b[1] + .01); g.stroke(); } function fill(p) { let im = snap(), d = im.data, k = p[1] * 480 + p[0], old = Array.from(d.slice(k * 4, k * 4 + 4)), rgb = [1, 3, 5].map(i => parseInt(color.value.slice(i, i + 2), 16)).concat(255); if (old.every((v, i) => v === rgb[i]))
    return; let q = []; function mark(n) { if (old.every((v, i) => d[n * 4 + i] === v)) {
    d.set(rgb, n * 4);
    q.push(n);
} } mark(k); while (q.length) {
    let n = q.pop();
    if (n % 480)
        mark(n - 1);
    if (n % 480 < 479)
        mark(n + 1);
    if (n >= 480)
        mark(n - 480);
    if (n < 480 * 299)
        mark(n + 480);
} g.putImageData(im, 0, 0); } c.onpointerdown = e => { if(tab==='Aquário'&&feeding){let [x,y]=pos(e);let available=data.animals.filter(a=>swimmers.has(a)&&swimmers.get(a).cool<performance.now()&&!pellets.some(p=>p.owner===a));available.sort((a,b)=>Math.hypot(swimmers.get(a).x-x,swimmers.get(a).y-y)-Math.hypot(swimmers.get(b).x-x,swimmers.get(b).y-y));if(available.length)pellets.push({x:Math.max(20,Math.min(300,x)),y:Math.max(25,Math.min(150,y)),owner:available[0],until:performance.now()+20000});return;} let p = pos(e); if (tool === 'Conta-gotas') {
    color.value = '#' + Array.from(g.getImageData(...p, 1, 1).data.slice(0, 3)).map(x => x.toString(16).padStart(2, '0')).join('');
    updateColor();
    return;
} remember(); if (tool === 'Balde') {
    fill(p);
    return;
} active = true; start = last = p; base = snap(); c.setPointerCapture(e.pointerId); if (['Lápis', 'Pincel', 'Borracha'].includes(tool))
    stroke(p, p); }; c.onpointermove = e => { if (!active)
    return; let p = pos(e); if (['Lápis', 'Pincel', 'Borracha'].includes(tool)) {
    stroke(last, p);
    last = p;
    return;
} g.putImageData(base, 0, 0); g.strokeStyle = color.value; g.lineWidth = +size.value; if (tool === 'Linha')
    stroke(start, p); if (tool === 'Retângulo')
    g.strokeRect(...start, p[0] - start[0], p[1] - start[1]); if (tool === 'Círculo') {
    g.beginPath();
    g.ellipse((start[0] + p[0]) / 2, (start[1] + p[1]) / 2, Math.abs(start[0] - p[0]) / 2, Math.abs(start[1] - p[1]) / 2, 0, 0, Math.PI * 2);
    g.stroke();
} }; c.onpointerup = c.onpointercancel = () => active = false; }
function correlations6(root) { root.replaceChildren(); root.classList.add('cor6'); let tools = el6(root, 'div', 'cor-tools'), layout = el6(root, 'div', 'boardlayout6'), lib = el6(layout, 'div', 'library6'), viewport = el6(layout, 'div', 'viewport6'), board = el6(viewport, 'div', 'board6'), foot = el6(root, 'div', 'cor-foot', 'Arraste arquivos para o quadro • Clique nos pins para conectar'); let current = 0, pending = null, selected = null, mode = false; const B = () => boards6[current], persist = () => save6(boardKey, boards6); let svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); board.append(svg); let popup = null; function dialog(title, build) { popup?.remove(); let shade = el6(root, 'div', 'cor-shade'); popup = shade; let panel = el6(shade, 'div', 'cor-popup'); let head = el6(panel, 'div', 'cor-pophead', title); const close = () => { shade.remove(); popup = null; }; btn6(head, '×', close); shade.onclick = e => { if (e.target === shade)
    close(); }; build(panel, close); } let filesButton = btn6(tools, '▤ Arquivos', () => { lib.hidden = !lib.hidden; filesButton.classList.toggle('active', !lib.hidden); }); filesButton.classList.add('active'); let choose = btn6(tools, 'Quadro 1 ▾', () => dialog('SELECIONAR QUADRO', (p, close) => { boards6.forEach((b, i) => { let k = btn6(p, (i === current ? '◆ ' : '◇ ') + b.name, () => { current = i; pending = selected = null; options(); render(); close(); }); if (i === current)
    k.classList.add('active'); }); })); function options() { choose.textContent = B().name + ' ▾'; } btn6(tools, '+ Quadro', () => dialog('NOVO QUADRO', (p, close) => { let input = el6(p, 'input'); input.placeholder = 'Nome do quadro'; let create = () => { let name = input.value.trim(); if (!name)
    return; boards6.push({ name, nodes: [], edges: [] }); current = boards6.length - 1; pending = selected = null; persist(); options(); render(); close(); }; btn6(p, 'CRIAR QUADRO', create); input.onkeydown = e => { if (e.key === 'Enter')
    create(); }; input.focus(); })); btn6(tools, '+ Nota', () => add({ text: '' }, viewport.scrollLeft / +zoom.value + 30, viewport.scrollTop / +zoom.value + 40)); let link = btn6(tools, 'Conectar', () => { mode = !mode; pending = null; link.classList.toggle('active', mode); foot.textContent = mode ? 'Selecione dois pins para conectar' : 'Arraste arquivos para o quadro • Clique nos pins para conectar'; }); btn6(tools, 'Excluir pin', () => { B().nodes = B().nodes.filter(n => n.id !== selected); B().edges = B().edges.filter(e => !e.includes(selected)); selected = pending = null; persist(); render(); }); let zoom = { value: 1 }; let zoomButton = btn6(tools, '100% ▾', () => dialog('AMPLIAÇÃO', (p, close) => { for (let v of [.5, .75, 1, 1.25, 1.5, 2]) {
    let k = btn6(p, v * 100 + '%', () => { zoom.value = v; board.style.zoom = v; zoomButton.textContent = v * 100 + '% ▾'; close(); });
    if (v === zoom.value)
        k.classList.add('active');
} })); zoomButton.classList.add('cor-zoom'); function add(data, x, y) { B().nodes.push({ id: crypto.randomUUID(), x: Math.max(5, x), y: Math.max(10, y), ...data }); persist(); render(); } function connect(id) { selected = id; if (!pending) {
    pending = id;
    render();
    return;
} if (pending !== id) {
    let e = B().edges.find(e => e.includes(id) && e.includes(pending));
    if (e)
        B().edges = B().edges.filter(v => v !== e);
    else
        B().edges.push([pending, id]);
    for (let rule of rules6) {
        if (!unlocked6.includes(rule.unlock) && rule.pairs.every(pair => B().edges.some(e => pair.every(fid => e.some(nid => B().nodes.find(n => n.id === nid)?.file === fid))))) {
            unlocked6.push(rule.unlock);
            save6('copas.unlocked.v6', unlocked6);
            interaction('Jackpot');
            refresh6();
        }
    }
} const deckUnlocked=unlockDeckTopics6(B()); pending = null; persist(); render(); if(deckUnlocked) foot.textContent="◆ Novo assunto desbloqueado com Deck."; } function lines() { svg.replaceChildren(); for (let e of B().edges) {
    let a = B().nodes.find(n => n.id === e[0]), b = B().nodes.find(n => n.id === e[1]);
    if (!a || !b)
        continue;
    let x = a.x + 65, y = a.y, z = b.x + 65, w = b.y, m = (x + z) / 2, p = document.createElementNS(svg.namespaceURI, 'path');
    p.setAttribute('d', `M${x} ${y} H${m} V${w} H${z}`);
    p.setAttribute('stroke', '#e5b16b');
    p.setAttribute('stroke-width', '2');
    p.setAttribute('fill', 'none');
    svg.append(p);
} } function render() { lib.replaceChildren(); let lh = el6(lib, 'div', 'cor-libhead', 'ARQUIVOS'); btn6(lh, '↻', () => render()).title = 'Atualizar arquivos'; btn6(lh, '‹', () => { lib.hidden = true; filesButton.classList.remove('active'); }); for (let f of files6().filter(f => !locked6(f) && f.type !== 'zip')) {
    let b = btn6(lib, f.name, () => add({ file: f.id }, viewport.scrollLeft + 30, viewport.scrollTop + 40));
    b.insertAdjacentHTML('afterbegin', glyph6(f.type));
    b.draggable = true;
    b.ondragstart = e => e.dataTransfer.setData('application/x-copas', f.id);
} board.querySelectorAll('.node6').forEach(e => e.remove()); for (let n of B().nodes) {
    let card = el6(board, 'div', 'node6');
    card.style.left = n.x + 'px';
    card.style.top = n.y + 'px';
    if (n.id === selected || n.id === pending)
        card.style.outline = '1px solid #ffda99';
    let pin = el6(card, 'button', 'pin6', '');
    pin.title = 'Conectar';
    pin.onclick = () => connect(n.id);
    let f = files6().find(f => f.id === n.file);
    let head = el6(card, 'div', 'handle6', n.file ? (f?.name || 'Arquivo removido') : 'NOTA ⠿');
    head.onpointerdown = e => { if (mode) {
        connect(n.id);
        return;
    } selected = n.id; let x = e.clientX, y = e.clientY, ox = n.x, oy = n.y; head.setPointerCapture(e.pointerId); head.onpointermove = v => { n.x = Math.max(0, Math.min(1450, ox + (v.clientX - x) / +zoom.value)); n.y = Math.max(8, Math.min(1000, oy + (v.clientY - y) / +zoom.value)); card.style.left = n.x + 'px'; card.style.top = n.y + 'px'; lines(); }; head.onpointerup = head.onpointercancel = () => { head.onpointermove = null; persist(); render(); }; };
    if (!n.file) {
        let t = el6(card, 'textarea');
        t.value = n.text || '';
        t.oninput = () => { n.text = t.value; persist(); };
        t.onfocus = () => selected = n.id;
    }
    else if (f && !locked6(f)) {
        if (f.type === 'image') {
            let im = el6(card, 'img');
            im.src = f.src;
        }
        else if (f.type === 'audio') {
            let a = el6(card, 'audio');
            a.controls = true;
            a.src = f.src;
        }
        else
            card.insertAdjacentHTML('beforeend', glyph6(f.type));
        btn6(card, 'Abrir', () => view6(f));
    }
} lines(); } board.ondragover = e => e.preventDefault(); board.ondrop = e => { e.preventDefault(); let id = e.dataTransfer.getData('application/x-copas'), f = files6().find(f => f.id === id), r = board.getBoundingClientRect(); if (f && !locked6(f))
    add({ file: id }, (e.clientX - r.left) / +zoom.value, (e.clientY - r.top) / +zoom.value); }; options(); render(); }


function line80(root, origin, message) {
    const row=el6(root,'div','line80','['+names80[origin]+'] '+message);
    row.style.color=colors80[origin];
}
function records80(root) {
    root.replaceChildren(); root.classList.add('records81');
    const w=root.closest('.window'); w.classList.add('records-window81');
    w.style.width='min(820px, 95vw)'; w.style.height='min(650px, 85vh)';
    w.style.left=Math.max(0,(desk.clientWidth-w.offsetWidth)/2)+'px';
    w.style.top=Math.max(0,(desk.clientHeight-w.offsetHeight)/2)+'px';
    el6(root,'div','path81','C:/Sistema/REGISTROS.LOG  //  SOMENTE LEITURA');
    const tools=el6(root,'div','tools81');
    let tab='history', origin='', selected=sessionRole==='P3'?'001':'005';
    const h=btn6(tools,'Histórico',()=>{tab='history';render()});
    const l=btn6(tools,'Atividades recentes',()=>{tab='live';render()});
    const search=el6(tools,'input'); search.placeholder='Pesquisar registros...'; search.setAttribute('aria-label','Pesquisar registros');
    const layout=el6(root,'div','layout81'), side=el6(layout,'div','side81'), reader=el6(layout,'div','reader81');
    const foot=el6(root,'div','footer81'), count=el6(foot,'span'), active=el6(foot,'span');
    el6(active,'span','dot81','● '); active.append('ATUALIZAÇÃO ATIVA');
    const locked=r=>r.restricted&&sessionRole!=='P3';
    const normalize=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const obsCount={'001':1,'002':1,'003':1,'004':3,'005':2,'006':1};
    function event(o,m,time='',observation=false){
        const e=el6(reader,'div',observation?'obs81':'event81'); e.style.color=colors80[o]||colors80.S;
        const label=el6(e,'small','', (observation?'OBSERVAÇÃO FINAL — ':'')+(names80[o]||o)+(time?' // '+time:''));
        el6(e,'div','',m);
    }
    function filters(){const f=el6(reader,'div','filters81'); for(const [v,t] of [['','Todos'],...Object.entries(names80)]){const b=btn6(f,t,()=>{origin=v;render()});b.classList.toggle('active81',origin===v);}}
    function render(){
        if(!root.isConnected)return;
        const oldScroll=reader.scrollTop; side.replaceChildren();reader.replaceChildren();
        h.classList.toggle('active81',tab==='history');l.classList.toggle('active81',tab==='live');
        const q=normalize(search.value.trim()); const matches=(o,m)=>!origin||o===origin;
        if(tab==='live'){
            el6(side,'div','label81','ATIVIDADES RECENTES');const b=btn6(side,'Histórico local',()=>{});b.className='entry81 selected81';el6(b,'small','',visible90().length+' eventos');
            el6(reader,'h2','','ATIVIDADES RECENTES');filters();
            const list=visible90().reverse().filter(r=>matches(r.origin,r.message)&&normalize(r.message+' '+r.time+' '+names80[r.origin]).includes(q));
            for(const r of list)event(r.origin,r.message,r.time);
            if(!list.length)el6(reader,'div','label81','Nenhuma atividade encontrada.');count.textContent=list.length+' EVENTOS';reader.scrollTop=oldScroll;return;
        }
        el6(side,'div','label81','ARQUIVO HISTÓRICO');
        const visible=history80.filter(r=>normalize(locked(r)?r.id:r.id+' '+r.title+' '+r.state+' '+r.lines.flat().join(' ')).includes(q));
        const allowed=visible.filter(r=>!locked(r));
        if(!allowed.some(r=>r.id===selected))selected=allowed[0]?.id;
        for(const r of visible){const b=btn6(side,'',()=>{if(locked(r)){record80('Permissão de acesso negada: registro '+r.id,'B');notice64('ACESSO RESTRITO.');return;}selected=r.id;reader.scrollTop=0;render()});b.className='entry81 '+(locked(r)?'lock81':r.id===selected?'selected81':'');
            if(locked(r))b.insertAdjacentHTML('beforeend','<svg width="12" height="13" viewBox="0 0 12 13" style="vertical-align:middle"><path fill="currentColor" d="M3 1H9V3H10V6H12V13H0V6H2V3H3ZM4 3V6H8V3ZM5 8V11H7V8Z"/></svg> ');
            b.append('REGISTRO '+r.id);el6(b,'small','',locked(r)?'ACESSO RESTRITO':r.title);
        }
        count.textContent=allowed.length+' DISPONÍVEIS / '+(visible.length-allowed.length)+' RESTRITOS';
        const r=allowed.find(r=>r.id===selected);if(!r){el6(reader,'div','label81','Nenhum registro disponível.');return;}
        el6(reader,'div','label81','REGISTRO '+r.id+' // HISTÓRICO');el6(reader,'h2','',r.title.toUpperCase());
        const state=el6(reader,'div','state81');el6(state,'div','label81','ESTADO COMPORTAMENTAL');el6(state,'div','',r.state);
        el6(reader,'div','label81','SEQUÊNCIA DE EVENTOS');filters();
        const split=r.lines.length-(obsCount[r.id]||0);
        r.lines.forEach(([o,m],i)=>{if(matches(o,m))event(o,m,'',i>=split)});
        reader.scrollTop=oldScroll;
    }
    search.oninput=()=>{reader.scrollTop=0;render()};
    const update=()=>{if(!root.isConnected){document.removeEventListener('records80',update);return;}if(tab==='live')render()};
    document.addEventListener('records80',update);render();
}
// V0.8.2 — Terminal clássico e console de diagnóstico
function window82(root, width, height) {
    const w=root.closest('.window'); w.style.width=`min(${width}px, 95vw)`; w.style.height=`min(${height}px, 85vh)`;
    w.style.left=Math.max(0,(desk.clientWidth-w.offsetWidth)/2)+'px'; w.style.top=Math.max(0,(desk.clientHeight-w.offsetHeight)/2)+'px';
    root.replaceChildren(); root.classList.add('console82'); return w;
}

function status80(root){
 const w=window82(root,820,620);root.classList.add('status84');
 const pin=document.createElement('button');pin.textContent='◇';pin.title='Fixar janela';pin.setAttribute('aria-label','Fixar janela');pin.onclick=()=>{const on=w.classList.toggle('pinned');pin.textContent=on?'◆':'◇';pin.setAttribute('aria-pressed',String(on));};w.querySelector('.bar').insertBefore(pin,w.querySelector('.bar button'));
 const head=el6(root,'div','head82');const title=el6(head,'div');el6(title,'div','title82','C0P4S // STATUS');el6(title,'small','','CONSOLE DE DIAGNÓSTICO');const right=el6(head,'div','right82');el6(right,'div','live82','MONITORAMENTO ATIVO');const clock=el6(right,'small');
 const layout=el6(root,'div','layout84'),left=el6(layout,'div','left84'),logs=el6(layout,'div','right84'),grid=el6(left,'div','cards84');
 const card=(label)=>{const c=el6(grid,'div','card84');el6(c,'small','',label);return c;};
 const mem=card('01 // INTEGRIDADE DA MEMÓRIA');const ring=el6(mem,'div');const memdesc=el6(mem,'p','center84');
 const cog=card('02 // ATIVIDADE COGNITIVA');const wave=el6(cog,'div');el6(cog,'p','center84','● ATIVA');
 const beh=card('03 // COMPORTAMENTO');const emotion=el6(beh,'div','value82');emotion.style.color='#d43b54';const meter=el6(beh,'div','meter82');const bits=Array.from({length:12},()=>el6(meter,'i'));el6(beh,'p','','Expressões habilitadas.');el6(beh,'p','','Supressão desabilitada.');
 const prot=card('04 // PROTEÇÃO');const pv=el6(prot,'div','value82 protect84');pv.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2L21 6V12L18 18L12 22L6 18L3 12V6Z M7 12L10 15L17 8" fill="none" stroke="currentColor" stroke-width="2"/></svg> B.O.T.T.';const pm=el6(prot,'div','meter82');const protectionBits=Array.from({length:16},()=>el6(pm,'i'));const ps=el6(prot,'p','protect84'),pd=el6(prot,'p');
 const details=el6(left,'details','process84'),summary=el6(details,'summary');el6(summary,'b','','PROCESSOS DO SISTEMA');const total=el6(summary,'small');const procs=el6(details,'div');const protocol=el6(details,'div','protocol91');protocol.hidden=true;
 const core=el6(left,'div','core84');el6(core,'small','','ATIVIDADE DO NÚCLEO');const bars=el6(core,'div');const cf=el6(core,'div','corefoot84'),fail=el6(cf,'span'),stable=el6(cf,'span');
 el6(logs,'h4','','REGISTROS RECENTES');const count=el6(logs,'div','live82');const rows=el6(logs,'div');const foot=el6(root,'div','foot82');el6(foot,'span','','FONTE: REGISTROS.LOG');el6(foot,'span','live82','AO VIVO');
 function updateLogs(){if(!root.isConnected)return;const data=visible90().slice(-30).reverse();count.textContent='AO VIVO // '+data.length;rows.replaceChildren();for(const r of data){const row=el6(rows,'div','logrow84');el6(row,'small','',r.time);const color=colors80[r.origin]||'#e5b16b';const label=el6(row,'b','',names80[r.origin]||'SISTEMA');label.style.color=color;el6(row,'div','',r.message).style.color=color;}}
 document.addEventListener('records80',updateLogs);updateLogs();
 let previous='';function render(){const m=monitor84;clock.textContent=new Date().toLocaleTimeString('pt-BR');const ticks=Array.from({length:48},(_,i)=>{const a=i*Math.PI/24;return `<line x1="${75+53*Math.cos(a)}" y1="${75+53*Math.sin(a)}" x2="${75+63*Math.cos(a)}" y2="${75+63*Math.sin(a)}" stroke="${i<48*m.memory/100?(m.memoryState==='INSTÁVEL'?'#ff9f32':'#e5b16b'):'#48202d'}" stroke-width="3.5"/>`;}).join('');ring.innerHTML=`<svg viewBox="0 0 150 150">${ticks}<circle cx="75" cy="75" r="45" fill="none" stroke="#67303d"/><text x="75" y="79" text-anchor="middle" fill="#e5b16b" font-size="28" font-family="monospace">${m.memory}%</text><text x="75" y="94" text-anchor="middle" fill="#986b78" font-size="8">${m.memoryState}</text></svg>`;memdesc.textContent=m.memory===100?'Nenhuma perda.':'Fragmentos em análise.';
 const lines=Array.from({length:11},(_,i)=>`<path d="M${i*15} 0V140 M0 ${i*14}H150" stroke="#48202d" stroke-width=".6"/>`).join('');const points=Array.from({length:76},(_,i)=>`${i*2},${70+Math.sin(i*.65+m.phase*3)*Math.pow(Math.abs(Math.sin(i*.12+m.phase)),4)*(12+m.activity*44)}`).join(' ');wave.innerHTML=`<svg viewBox="0 0 150 140">${lines}<polyline points="${points}" stroke="#d43b54" stroke-width="1.8" fill="none"/></svg>`;
 emotion.textContent=m.emotion;bits.forEach((b,i)=>b.style.background=i<m.intensity?'#d43b54':'#48202d');ps.textContent='● '+m.protection;pd.textContent=m.description;protectionBits.forEach((bit,i)=>bit.style.background=i<m.resources?'#ff9f32':'#48202d');
 const list=processes90.filter(n=>base90.has(n)||m.processes.has(n)).sort((a,b)=>Number(base90.has(b))-Number(base90.has(a))).map(n=>[n,m.processes.get(n)?.state||'ATIVO']);total.textContent=String(list.length).padStart(2,'0')+' ativos';const activeProtocol=running90?.e[2]||(sessionRole==='VISITANTE'?'VIGÍLIA':null);protocol.hidden=!activeProtocol;protocol.textContent=activeProtocol?'PROTOCOLO ATIVO // '+activeProtocol:'';const key=JSON.stringify(list);if(key!==previous){previous=key;procs.replaceChildren();for(const [n,state] of list){const row=el6(procs,'div','procrow84');const label=el6(row,'span','',n);if(n==='B.O.T.T.')label.style.color='#ff9f32';el6(row,'span','','● '+state).style.color=n==='B.O.T.T.'?'#ff9f32':state==='EM ESPERA'?'#986b78':state==='PROCESSANDO'?'#ffda99':'#e5b16b';}}
 bars.innerHTML=`<svg viewBox="0 0 240 65">${m.samples.map((v,i)=>`<rect x="${i*6}" y="${65-v}" width="4" height="${v}" fill="#d43b54"/>`).join('')}</svg>`;fail.textContent=String(m.critical).padStart(2,'0')+' FALHAS CRÍTICAS';stable.textContent=m.critical?'● INSTÁVEL':'● ESTÁVEL';}
 render();const timer=setInterval(()=>{if(!root.isConnected){clearInterval(timer);document.removeEventListener('records80',updateLogs);return;}if(!w.hidden)render();},300);
}
function terminal80(root) {
    window82(root,620,420);
    const screen=el6(root,'div','screen82');
    const banner=el6(screen,'div'); const ascii=el6(banner,'pre','ascii82');
    const glyphs=[['███','█  ','█  ','█  ','███'],['███','█ █','█ █','█ █','███'],['███','█ █','███','█  ','█  '],['█ █','█ █','███','  █','  █'],['███','█  ','███','  █','███']];
    ascii.textContent=Array.from({length:5},(_,i)=>glyphs.map(g=>g[i]).join('  ')).join('\n');
    el6(banner,'div','muted82','Correlation of Patterns for Synthesis'); el6(banner,'div','intro82','C0P4S SYSTEM TERMINAL [V0.9.2]'); el6(banner,'div','muted82','Sessão local estabelecida.'); const greeting=el6(banner,'div','','[B.O.T.T.] Tudo pronto por aqui! :D');greeting.style.color='#ff9f32';
    const out=el6(screen,'div','output82'); const form=el6(screen,'form','prompt82');el6(form,'span','','C:/>');const input=el6(form,'input');input.placeholder='Digite /help';input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label','Comando');el6(form,'span','cursor82','█');
    const foot=el6(root,'div','foot82');el6(foot,'span','','SESSÃO: '+(sessionRole||'LOCAL'));el6(foot,'span','live82','OPERACIONAL');
    let history=[],pos=0,busy=false,skip=false,wake=null;
    const pause=ms=>new Promise(resolve=>{if(skip){resolve();return;}const timer=setTimeout(()=>{wake=null;resolve()},ms);wake=()=>{clearTimeout(timer);wake=null;resolve()};});
    function line(text,color='#e5b16b'){const row=el6(out,'div','response82',text);row.style.color=color;screen.scrollTop=screen.scrollHeight;}
    function begin(){busy=true;skip=false;input.readOnly=true;input.placeholder='';}
    function finish(){busy=false;input.readOnly=false;input.placeholder='Digite /help';screen.scrollTop=screen.scrollHeight;}
    const children=[...banner.children];children.forEach(n=>n.style.visibility='hidden');form.style.visibility='hidden';
    async function boot(){begin();await pause(180);if(!root.isConnected)return;children[0].style.visibility='visible';const animation=children[0].animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:400,easing:'steps(8,end)'});await pause(420);if(skip)animation.finish();if(!root.isConnected)return;children[1].style.visibility='visible';for(let i=2;i<children.length;i++){await pause([100,240,350][i-2]||100);if(!root.isConnected)return;children[i].style.visibility='visible';}form.style.visibility='visible';finish();}
    form.onsubmit=async e=>{e.preventDefault();if(busy)return;const cmd=input.value.trim();if(!cmd)return;history.push(cmd);pos=history.length;input.value='';const key=cmd.toLowerCase();if(key==='/clear'){banner.hidden=true;out.replaceChildren();return;}line('C:/> '+cmd,'#d43b54');begin();try{if(key==='/help'){for(const text of ['/help       — Consultar comandos','/clear      — Limpar terminal','/run status — Abrir monitoramento']){await pause(140);if(!root.isConnected)return;line(text);}}else if(key==='/run status'){await pause(240);if(!root.isConnected)return;line('[SISTEMA] Monitoramento iniciado.');await pause(180);if(root.isConnected)openApp('Status');}else{await pause(180);if(root.isConnected)line('[ERRO] Comando não reconhecido.','#d43b54');}}finally{finish();}};
    input.onkeydown=e=>{if(busy)return;if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();pos=Math.max(0,Math.min(history.length,pos+(e.key==='ArrowUp'?-1:1)));input.value=history[pos]||'';}};
    screen.addEventListener('keydown',e=>{if(busy&&e.key==='Enter'){e.preventDefault();skip=true;wake?.();}});
    screen.addEventListener('click',e=>{if(e.target===screen)input.focus();});
    boot();
}


// V0.11 — Visualizador de preservação histórica.
async function backups11(root){
 window82(root,820,650); root.classList.add('backup11');
 const css=document.createElement('style');css.textContent=`.backup11{display:block!important;overflow:auto!important;color:#e5b16b;padding:14px!important}.backup11 h2,.backup11 h3{color:#e5b16b;margin:12px 0;font-size:1em}.backup11 p{margin:8px 0;line-height:1.5}.backup11 .bkcard{border:1px solid #67303d;background:#190b10;padding:12px;margin:10px 0;min-width:0}.backup11 .bkrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.backup11 .bkrow>span:first-child{flex:1}.backup11 .bkgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:10px}.backup11 .bkmuted{color:#b28b82}.backup11 .bkred{color:#d43b54}.backup11 button{border:1px solid #a46b36;background:#280b14;color:#e5b16b;padding:7px;cursor:pointer}.backup11 button:disabled{opacity:.4;cursor:default}.backup11 .bkbar{display:flex;gap:3px;margin:8px 0}.backup11 .bkbar i{height:7px;flex:1}.backup11 .bkline{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #48202d;padding:6px 0;flex-wrap:wrap}.backup11 img{max-width:100%;max-height:230px;object-fit:contain}.backup11 svg{display:block;max-width:100%} .backup11{padding:0!important;background:#0d0508;font-family:'Share Tech Mono',monospace}.backup11 .bkframe{display:grid;grid-template-columns:155px minmax(0,1fr);align-items:start;gap:14px;padding:14px}.backup11 .bknav{position:sticky;top:0;display:grid;gap:5px;padding:10px;border:1px solid #67303d;background:#16090e}.backup11 .bknav button{text-align:left;font-size:10px;line-height:1.4;border-color:#48232d}.backup11 .bkmain{min-width:0}.backup11 .bkhero{display:grid;grid-template-columns:1fr 1.1fr;gap:12px;align-items:start}.backup11 .bkhero h2{font-family:Silkscreen,monospace;font-size:clamp(18px,3vw,28px);color:#ffda99;line-height:1.2}.backup11 .bkhero img{width:100%;height:170px;object-fit:contain;background:#090306}.backup11 .bkcard{background:#16090e;padding:12px;margin:0 0 12px}.backup11 .bkgrid>.bkcard{margin:0}.backup11 .bksection{margin:18px 0;scroll-margin-top:12px}.backup11 .bksection>h3{border-bottom:1px solid #a43b50;padding-bottom:9px;letter-spacing:.07em;font-family:Silkscreen,monospace;font-size:12px}.backup11 .bknote{border-left:2px solid #e5b16b;background:#241017;padding:12px;margin:12px 0;line-height:1.6}.backup11 .bknote h3{font-size:10px;color:#b28b82;letter-spacing:.08em}.backup11 details{border:1px solid #67303d;padding:10px;margin:8px 0;background:#100709}.backup11 summary{cursor:pointer;color:#ffda99}.backup11 .bktimeline{border-left:1px solid #67303d;margin:10px 0 0 6px;padding-left:15px}.backup11 .bkevent{position:relative;padding:8px 0;border-bottom:1px dotted #48232d;line-height:1.5}.backup11 .bkevent:before{content:'';position:absolute;left:-19px;top:12px;width:7px;height:7px;background:#d43b54}.backup11 .bkevent small{display:block;font-size:10px}.backup11 .bkline{border-bottom:1px dotted #48232d}.backup11 .bkline span:last-child{text-align:right}.backup11 .bkitem{padding:9px 0;border-bottom:1px solid #48232d}.backup11 .bkstamp{color:#d43b54;letter-spacing:.12em;font-size:10px}.backup11 .bksection:last-of-type{border:1px solid #a43b50;padding:12px}.backup11 .bkbar{gap:3px}.backup11 .bkbar i{min-width:0}.backup11 .bkfigure{font-size:10px;letter-spacing:.07em;color:#b28b82}.backup11 .bkgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.backup11 .bkgrid svg{height:100px}.backup11 .bkmain p{line-height:1.65}.backup11 .bknav button:hover{border-color:#e5b16b}.backup11 .bkframe.bknarrow{grid-template-columns:1fr}.backup11 .bknarrow .bknav{position:static;grid-template-columns:repeat(2,minmax(0,1fr))}.backup11 .bknarrow .bkhero{grid-template-columns:1fr}.backup11 .bknarrow .bkgrid{grid-template-columns:1fr}.backup11.bklistmode,.backup11.bkviewmode{display:flex!important;flex-direction:column;overflow:hidden!important;min-height:0}.backup11 .bklist{display:flex;flex-direction:column;flex:1;min-height:0;padding:18px;gap:14px}.backup11 .bklisthead{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:1px solid #67303d;padding-bottom:14px}.backup11 .bklisthead h2{font-family:Silkscreen,monospace;font-size:23px;margin:0 0 5px;color:#ffda99}.backup11 .bklistbody{flex:1;min-height:0;overflow:auto}.backup11 .bklistlabel{display:flex;justify-content:space-between;margin-bottom:12px;font-size:11px;letter-spacing:.08em}.backup11 .bkentry{border:1px solid #884052;background:#190b10;padding:15px;margin-bottom:12px}.backup11 .bkentrytop{display:flex;align-items:center;gap:14px}.backup11 .bkicon{width:72px;height:72px;flex:none;display:grid;place-items:center;background:#100609;border:1px solid #67303d}.backup11 .bkentrytitle{font-family:Silkscreen,monospace;font-size:17px;color:#ffda99;margin:5px 0}.backup11 .bkentrymeta{display:grid;grid-template-columns:1fr 1fr;gap:12px;border-top:1px solid #48232d;margin-top:13px;padding-top:12px}.backup11 .bkentrymeta strong{display:block;margin-top:5px;font-size:15px;font-weight:normal}.backup11 .bkactions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.backup11 .bkactions button{padding:10px}.backup11 .bkend{text-align:center;color:#79505a;padding:25px 0;font-size:10px}.backup11 .bkfooter{display:flex;justify-content:space-between;gap:8px;border-top:1px solid #67303d;padding:10px 14px;font-size:11px}.backup11 .bkframe{flex:1;min-height:0;overflow:hidden;align-items:stretch;grid-template-columns:155px minmax(0,1fr)}.backup11 .bknav{position:static;overflow:auto;min-height:0;align-content:start}.backup11 .bkmain{overflow:auto;min-height:0;padding-right:8px}.backup11 .bkhero{align-items:stretch}.backup11 .bkhero> .bkcard{display:flex;flex-direction:column;justify-content:center;margin:0}.backup11 .bkhero img{height:auto;max-height:none;aspect-ratio:340/220;object-fit:contain}.backup11 .bkhero h2{margin-top:0}.backup11 .bkframe.bknarrow{grid-template-rows:minmax(0,135px) minmax(0,1fr)}.backup11 .bknarrow .bknav{overflow:auto}.backup11 .bknarrow .bkmain{padding-right:4px}`;if(!document.getElementById("backup11-style")){css.id="backup11-style";document.head.append(css);}
 const e=(p,t,c='',v)=>el6(p,t,c,v), card=p=>e(p,'div','bkcard'), para=(p,v,c='')=>e(p,'p',c,v), title=(p,v)=>e(p,'h3','',v), allowed=d=>Array.isArray(d.permissoes)&&d.permissoes.includes(sessionRole);
 const read=async path=>{const u=new URL(path,location.href);if(u.origin!==location.origin||!u.pathname.startsWith(new URL('arquivos/',location.href).pathname))throw Error('Caminho inválido');const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
 const bar=(p,n,active)=>{let b=e(p,'div','bkbar');for(let i=0;i<n;i++)e(b,'i').style.background=i<active?'#d43b54':'#48202d'};
 const graph=(p,values)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 320 100');s.style.width='100%';s.style.background='repeating-linear-gradient(0deg,#48202d 0 1px,transparent 1px 20px),repeating-linear-gradient(90deg,#48202d 0 1px,transparent 1px 20px)';const l=document.createElementNS(s.namespaceURI,'polyline');l.setAttribute('points',values.map((v,i)=>`${i*320/Math.max(1,values.length-1)},${95-v*.9}`).join(' '));l.setAttribute('fill','none');l.setAttribute('stroke','#d43b54');l.setAttribute('stroke-width','2');s.append(l);p.append(s)};
 const labels={memoria:'MEMÓRIA',cognicao:'ATIVIDADE COGNITIVA',comportamento:'COMPORTAMENTO',protecao:'PROTEÇÃO',observacao_p3:'OBSERVAÇÃO — P3',incompatibilidade:'INCOMPATIBILIDADE DE REFERÊNCIA CORPORAL',classificacao:'CLASSIFICAÇÃO',integridade:'Integridade',estado:'Estado',observacao:'Observação',expressoes:'Expressões',supressao:'Supressão',emocao:'Emoção',intensidade:'Intensidade'};
 function fields(p,obj){for(const [k,v] of Object.entries(obj)){if(['segmentos','ativos'].includes(k))continue;let r=e(p,'div','bkline');e(r,'span','bkmuted',labels[k]||k);e(r,'span','',v===null?'??%':String(v)+(k==='intensidade'?'%':''))}}
 function renderSection(p,s){let c=e(p,'section','bksection');c.id='bk-section-'+s.numero;title(c,String(s.numero).padStart(2,'0')+' // '+s.titulo);if(s.numero===1){let g=e(c,'div','bkgrid');for(const k of ['memoria','cognicao','comportamento','protecao']){let d=card(g),v=s[k];title(d,labels[k]);fields(d,v);if(k==='memoria'){let ring=document.createElementNS('http://www.w3.org/2000/svg','svg');ring.setAttribute('viewBox','0 0 140 100');ring.innerHTML='<circle cx="70" cy="50" r="37" stroke="#542331" stroke-width="9" stroke-dasharray="2.84 2" fill="none"/><text x="70" y="57" text-anchor="middle" fill="#ffda99" font-size="25">'+(v.integridade==null?'??':Number(v.integridade))+'%</text>';d.insertBefore(ring,d.children[1]);}else if(v.segmentos)bar(d,v.segmentos,v.ativos??(v.intensidade||0)*v.segmentos/100);if(k==='cognicao')graph(d,[40,40,65,20,45,40,40,70,25,40,40]);}return;}
 for(const [k,v] of Object.entries(s)){if(['numero','titulo','marcos'].includes(k))continue;if(k==='amostras'){graph(c,v);para(c,(s.marcos||[]).join('  /  '),'bkmuted');continue;}if(k==='observacao_p3'){let q=e(c,'div','bknote');title(q,labels[k]);if(Array.isArray(v))v.forEach(t=>para(q,t));else para(q,v);continue;}if(Array.isArray(v)){if(labels[k])title(c,labels[k]);for(const item of v){if(typeof item==='string'){para(c,item);continue;}if(item.registros){let detail=e(c,'details');detail.open=item.numero===1;e(detail,'summary','','FASE '+String(item.numero).padStart(2,'0')+' — '+item.titulo);let timeline=e(detail,'div','bktimeline');for(const r of item.registros){let line=e(timeline,'div','bkevent');e(line,'small',r.origem==='P3'?'bkred':'bkmuted',r.origem);e(line,'div','',r.mensagem);}continue;}if(item.texto){let note=e(c,'div','bknote');title(note,'ANOTAÇÃO '+String(item.numero).padStart(3,'0')+' // '+item.autor);item.texto.forEach(t=>para(note,t));continue;}let wrap=e(c,'div','bkitem');let line=e(wrap,'div','bkline');e(line,'span','',item.nome);e(line,'span','bkred',item.estado??(item.intensidade+'%'));if(item.intensidade!=null)bar(wrap,16,item.intensidade*16/100);if(item.descricao)para(wrap,item.descricao,'bkmuted');}}else para(c,v,k==='estado'?'bkred':'');}}
 async function list(){root.classList.remove('bkviewmode');root.classList.add('bklistmode');root.replaceChildren();para(root,'Carregando catálogo...');try{const data=await read('arquivos/catalogo.json');if(!root.isConnected)return;root.replaceChildren();let shell=e(root,'div','bklist'),h=e(shell,'div','bklisthead'),heading=e(h,'div');e(heading,'h2','','BACKUPS');e(heading,'div','bkmuted','Central de preservação de memória');let create=btn6(h,sessionRole==='P3'?'+ CRIAR BACKUP':'+ SOLICITAR CRIAÇÃO DE BACKUP',()=>{});create.disabled=true;create.title='Disponível em atualização futura';const entries=data.arquivos.filter(x=>x.tipo==='backup'&&allowed(x));let body=e(shell,'div','bklistbody'),label=e(body,'div','bklistlabel');e(label,'span','bkmuted','ARQUIVOS PRESERVADOS');e(label,'span','','[ '+String(entries.length).padStart(2,'0')+' ]');for(const item of entries){let c=e(body,'article','bkentry'),r=e(c,'div','bkentrytop'),icon=e(r,'div','bkicon');icon.innerHTML='<svg viewBox="0 0 32 32" width="48" shape-rendering="crispEdges"><path d="M3 2H24L29 7V30H3Z" fill="#32101b" stroke="#D43B54" stroke-width="2"/><path d="M8 2H23V13H8Z" fill="#E5B16B"/><rect x="17" y="4" width="4" height="7" fill="#32101b"/><rect x="7" y="18" width="18" height="12" fill="#100609" stroke="#D43B54"/><path d="M10 22H22M10 25H19" stroke="#E5B16B"/></svg>';let info=e(r,'div');e(info,'div','bkfigure',item.nome);e(info,'div','bkentrytitle',item.titulo);let type=e(info,'div','bkred'),access=e(info,'div','bkred');e(access,'span','',item.permissoes.join(' / '));let meta=e(c,'div','bkentrymeta'),m=e(meta,'div'),state=e(meta,'div');e(m,'div','bkfigure','INTEGRIDADE');let integrity=e(m,'strong','','—');e(state,'div','bkfigure','ESTADO DA CÓPIA');let status=e(state,'strong','','—');let actions=e(c,'div','bkactions');btn6(actions,'VISUALIZAR',()=>view(item));let rec=btn6(actions,'RECUPERAR',()=>{});rec.disabled=true;rec.title='Recuperação indisponível';read(item.caminho).then(d=>{if(!c.isConnected||!allowed(d))return;type.textContent=(d.metadados?.Tipo||'').toUpperCase();access.textContent=(d.metadados?.Classificação||'').toUpperCase()+' — '+item.permissoes.join(' / ');let v=d.secoes?.find(s=>s.numero===1)?.memoria;integrity.textContent=v?(v.integridade==null?'??%':v.integridade+'%'):'—';status.textContent=(d.metadados?.['Estado da cópia']||'—').toUpperCase()}).catch(()=>{});}if(!entries.length)para(body,'Nenhum backup disponível para esta sessão.');else e(body,'div','bkend','◇  FIM DOS ARQUIVOS DISPONÍVEIS');let foot=e(root,'div','bkfooter');e(foot,'span','bkmuted',String(entries.length).padStart(2,'0')+' ARQUIVO(S) ARMAZENADO(S)');e(foot,'span','','● B.O.T.T.').style.color='#ff9f32';}catch(err){root.replaceChildren();para(root,'Falha ao carregar catálogo: '+err.message,'bkred');btn6(root,'TENTAR NOVAMENTE',list);}}
 async function view(item){if(!allowed(item))return;root.classList.remove("bklistmode");root.classList.add("bkviewmode");root.replaceChildren();btn6(root,'← BACKUPS',list);para(root,'Carregando ficha...');try{const d=await read(item.caminho);if(!root.isConnected)return;if(!allowed(d))throw Error('ACESSO RESTRITO');root.replaceChildren();let frame=e(root,'div','bkframe'),nav=e(frame,'nav','bknav'),main=e(frame,'div','bkmain');btn6(nav,'← BACKUPS',list);e(nav,'div','bkfigure','ÍNDICE // '+d.nome);for(const section of d.secoes)btn6(nav,String(section.numero).padStart(2,'0')+' / '+section.titulo,()=>main.querySelector('#bk-section-'+section.numero)?.scrollIntoView({block:'start',behavior:'smooth'}));const resize=new ResizeObserver(()=>frame.classList.toggle('bknarrow',root.clientWidth<620));resize.observe(root);const cleanup=new MutationObserver(()=>{if(!frame.isConnected){resize.disconnect();cleanup.disconnect()}});cleanup.observe(root,{childList:true});e(main,'div','bkstamp',d.subtitulo+' // RESTRITO');let g=e(main,'div','bkhero'),a=card(g),b=e(g,'div');let img=e(a,'img');img.alt=d.legenda;img.onerror=()=>{img.remove();para(a,'Imagem associada indisponível.','bkmuted')};img.src=d.imagem;para(a,d.legenda,'bkfigure');e(b,'h2','',d.titulo);para(b,d.nome,'bkred');fields(b,d.metadados);d.descricao.forEach(t=>para(main,t));title(main,'FINALIDADE');para(main,d.finalidade);let q=e(main,'div','bknote');title(q,'AVISO ADMINISTRATIVO — P3');para(q,d.aviso);d.secoes.forEach(s=>renderSection(main,s));let rec=btn6(main,'RECUPERAR',()=>{});rec.disabled=true;main.scrollTop=0;}catch(err){root.replaceChildren();btn6(root,'← BACKUPS',list);para(root,err.message,'bkred');}}
 await list();
}
