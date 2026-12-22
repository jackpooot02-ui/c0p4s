// C0P4S — V0.10 | Armazenamento local.
const defaults = { bright: 100, font: "M", crtLevel: "Médio", bootAnimation: true, systemMotion: true, crt: true, grain: true, glitch: true, volume: 60, bootSound: true, interaction: true, notifications: true };
let prefs = { ...defaults };
try {
    Object.assign(prefs, JSON.parse(localStorage.getItem('c0p4s.settings') || '{}'));
}
catch (e) { }

const readLocal = (k, d) => { try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
}
catch {
    return d;
} };
const saveLocal = (k, v) => { try {
    localStorage.setItem(k, JSON.stringify(v));
}
catch { } };
let chips = readLocal('c0p4s.chips', 777);
const records = readLocal('c0p4s.records', {});

const fsKey = 'copas.drawings.v6', boardKey = 'copas.boards.v6';
const load6 = (k, d) => { try {
    return JSON.parse(localStorage.getItem(k)) || d;
}
catch {
    return d;
} };

function save6(k, v) { try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
}
catch {
    notice64('Armazenamento cheio. Alteração não salva.');
    return false;
} }
let drawings6 = load6(fsKey, []), boards6 = load6(boardKey, [{ name: 'Quadro 1', nodes: [], edges: [] }]);

let unlocked6 = load6('copas.unlocked.v6', []);


const logKey80 = 'c0p4s.records.v8';
let live80 = load6(logKey80, []);
