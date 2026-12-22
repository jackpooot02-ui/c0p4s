// C0P4S — V0.10 | B.O.T.T., registros vivos e monitoramento.
function record80(message, origin='S', restricted=false) {
    if (!sessionRole) return;
    live80.push({time:new Date().toLocaleString('pt-BR'),message,origin,restricted});
    live80=live80.slice(-2000);
    try { localStorage.setItem(logKey80,JSON.stringify(live80)); } catch(e) {}
    document.dispatchEvent(new Event('records80'));
    observe84(message,origin);
}
// V0.8.4 — Estado narrativo compartilhado, independente da janela STATUS.
// V0.9 — Sistema Vivo: simulação narrativa local, independente da interface.
const processes90='core memory behavior expressoes recovery backup diagnostic recognition rest learning adaptation comfort security communication'.split(' ').map(n=>n+'.sys').concat('B.O.T.T.');
const base90=new Set(['core.sys','memory.sys','behavior.sys','expressoes.sys','B.O.T.T.']);
const monitor84={memory:100,memoryState:'PRESERVADA',critical:0,emotion:'Curiosidade',intensity:7,until:0,activity:0,processes:new Map(),samples:Array(40).fill(12),phase:0,protection:'OPERACIONAL',resources:16,description:'Nenhuma ameaça detectada.',protectionUntil:0};
function visible90(){return live80.map(r=>r.restricted&&sessionRole!=='P3'?{...r,origin:'P',message:'CONTEÚDO RESTRITO. Permissão administrativa necessária.'}:r);}
const aliases91={integrity:'diagnostic',checksum:'diagnostic',watchdog:'diagnostic',residual:'recognition',attachment:'recognition',dream:'rest',permissions:'security',quarantine:'security',connection:'security',motor:'adaptation',sensory:'adaptation',creativity:'learning',autonomy:'comfort',archive:'memory'};
function pulse84(name,duration=1800,state='PROCESSANDO'){const alias=aliases91[name.replace(/\.sys$/,'')];if(alias)name=alias+'.sys';if(!processes90.includes(name))return;const old=monitor84.processes.get(name);monitor84.processes.set(name,{until:Math.max(old?.until||0,Date.now()+duration),state});monitor84.activity=Math.min(1,monitor84.activity+.45);}
const protection90={OPERACIONAL:[12,'Nenhuma ameaça detectada.'],VIGILÂNCIA:[12,'Monitoramento preventivo.'],ANALISANDO:[10,'Verificando inconsistências.'],INSPEÇÃO:[10,'Analisando arquivos.'],AUTENTICAÇÃO:[11,'Verificando autorização.'],ACOMPANHAMENTO:[9,'Auxiliando C0P4S.'],RECUPERAÇÃO:[7,'Restaurando dados.'],INTERVENÇÃO:[8,'Executando protocolo.'],'INTERVENÇÃO ADMINISTRATIVA':[6,'Aguardando instruções de P3.'],ALERTA:[5,'Anomalia identificada.'],CONTENÇÃO:[4,'Isolando ameaça.'],INDISPONÍVEL:[0,'Comunicação interrompida.']};
function protect90(state,ms=5000){const m=monitor84;m.protection=state;[m.resources,m.description]=protection90[state];m.resources=Math.round(m.resources*16/12);m.protectionUntil=Date.now()+ms;}
// V0.9.2 — continuidade emocional e reconhecimento de identidade.
let sideQueue92=[];
function dialogue92(lines){let at=Math.max(Date.now(),(sideQueue92.at(-1)?.at||0)+3000);for(const [o,msg] of lines){sideQueue92.push({at,o,msg});at+=delay91(3000,6000);}}
// Cada sequência tem início, desenvolvimento e encerramento; nenhuma perda permanente aleatória.
const events90=[
[['integrity','checksum'],'VIGILÂNCIA','PRESERVAÇÃO',0,[['S','Verificação de integridade iniciada.'],['S','Nenhuma incompatibilidade detectada.'],['B','Tudo funcionando direitinho por aqui! ^^']]],
[['backup','archive'],'VIGILÂNCIA','PRESERVAÇÃO',0,[['S','Backup incremental iniciado.'],['S','Backup incremental concluído.']]],
[['diagnostic','watchdog','connection'],'INSPEÇÃO','',0,[['S','Diagnóstico preventivo iniciado.'],['B','Ronda de segurança concluída! o7'],['S','Processos internos sincronizados.']]],
[['rest','dream'],'ACOMPANHAMENTO','VIGÍLIA',0,[['B','Pequeno, já pensou em descansar um pouquinho?'],['S','Solicitação de descanso recusada.'],['B','Só cinco minutinhos! ^^'],['B','Ah, não vale usar o miadinho contra mim! >:(']],['Manha',7,'manha']],
[['learning','autonomy'],'ACOMPANHAMENTO','AUTONOMIA',0,[['S','Novo conhecimento adquirido.'],['B','Aprendeu mais uma coisa? :D'],['B','Vou avisar o Senhor P3LUCHE!'],['S','Conhecimento armazenado.']],['Animação',9,'animacao']],
[['comfort','behavior'],'ACOMPANHAMENTO','ACOLHIMENTO',0,[['S','Expressão espontânea identificada.'],['B','Aww... ^^'],['B','Registro pessoal: ele parece feliz hoje.']],['Ronronar',5,'ronronar']],
[['creativity','archive'],'ACOMPANHAMENTO','AUTONOMIA',0,[['S','Novo desenho armazenado.'],['B','Ficou muito bonito, pequeno! :D'],['B','Uma cópia para o Senhor P3LUCHE? Pode deixar! o7']]],
[['attachment','communication'],'ACOMPANHAMENTO','ACOLHIMENTO',0,[['S','Consulta ao canal administrativo.'],['B','Está procurando pelo Senhor P3LUCHE?'],['B','Posso ficar aqui com você. ^^']]],
[['integrity','recovery'],'RECUPERAÇÃO','PRESERVAÇÃO',3,[['S','Fragmento temporariamente inacessível.'],['B','Estou cuidando disso, pequeno! ^^'],['S','Fragmento recuperado com sucesso.']]],
[['checksum','recovery'],'RECUPERAÇÃO','PRESERVAÇÃO',1,[['S','Fragmento duplicado identificado.'],['S','Índice reconstruído.']]],
[['memory','recovery'],'RECUPERAÇÃO','PRESERVAÇÃO',6,[['S','Memórias dessincronizadas.'],['B','Vou verificar a sincronização!'],['S','Sincronização concluída.']]],
[['quarantine','permissions'],'CONTENÇÃO','CONTENÇÃO',0,[['S','Arquivo encaminhado para quarentena.'],['B','Ameaça isolada! o7'],['S','Inspeção concluída.']]],
[['communication','behavior'],'ACOMPANHAMENTO','',0,[['B','Senhor P3LUCHE! Ele está reproduzindo a mesma música pela décima segunda vez!'],['P','Ele gostou da música.'],['B','Ah! :D'],['S','Anomalia descartada.']]],
[['communication','expressoes'],'ACOMPANHAMENTO','',0,[['B','Por que o processo de ronronar não possui nenhuma função operacional?'],['P','Nem tudo precisa ter uma função.'],['B','Entendido! ^^']]],
[['residual','recognition','motor','adaptation'],'INTERVENÇÃO ADMINISTRATIVA','RECONHECIMENTO',3,[['S','Fragmento anterior à inicialização identificado.'],['B','Pequeno...? Você está bem?'],['P','Preserve o fragmento. Não tente corrigi-lo.'],['S','Análise interrompida por ordem administrativa.']],['Confusão',8,'confusao']],
[['attachment','communication','sensory'],'ACOMPANHAMENTO','SILÊNCIO',0,[['S','Nova observação comportamental registrada.'],['B','Encaminhando observação ao Senhor P3LUCHE.'],['B','Senhor, o pequeno perguntou se ainda é o mesmo de antes.',true],['P','O que você respondeu?',true],['B','Que eu o reconheceria independentemente do corpo que estivesse utilizando.',true],['P','Obrigado, B.O.T.T.',true],['S','Observação preservada.']]],
[['diagnostic','recovery'],'INTERVENÇÃO','INTERVENÇÃO',4,[['S','Falha de indexação identificada.'],['B','Solicitando auxílio do Senhor P3LUCHE.'],['P','Reconstrua o índice. Preserve os dados.'],['S','Índice restaurado.']]]
];
const delay91=(min,max)=>min+Math.random()*(max-min);
let next90=Infinity,running90=null,recent91=[];
function start90(){const r=Math.random()*100;let pool=r<60?[0,1,2]:r<88?[3,4,5,7]:r<96?[8,9,10,11,16]:r<99?[12,13]:[14,15];if(sessionRole==='P3')pool=pool.filter(i=>i!==7);const fresh=pool.filter(i=>!recent91.includes(i));if(fresh.length)pool=fresh;else {const oldest=pool.slice().sort((a,b)=>recent91.indexOf(a)-recent91.indexOf(b))[0];pool=[oldest];}const id=pool[Math.floor(Math.random()*pool.length)];recent91.push(id);if(recent91.length>5)recent91.shift();const e=events90[id],duration=(e[4].length+2)*6000;running90={e,index:0,at:Date.now(),started:Date.now(),duration};for(const n of e[0])pulse84(n+'.sys',duration);protect90(e[1],duration);if(e[2])record80('PROTOCOLO '+e[2]+' ATIVADO.');if(e[3]){monitor84.memory=100-e[3];monitor84.memoryState='INSTÁVEL';}if(e[5])emotion84(...e[5],true);}
setInterval(()=>{const m=monitor84,now=Date.now();for(const [n,t] of m.processes)if(t.until<=now)m.processes.delete(n);if(m.protectionUntil&&now>=m.protectionUntil){m.protectionUntil=0;if(sessionRole==='VISITANTE')protect90('VIGILÂNCIA',Infinity);else{m.protection='OPERACIONAL';[m.resources,m.description]=protection90.OPERACIONAL;m.resources=16;}}if(sessionRole){tickEmotion92(now);if(sideQueue92.length&&sideQueue92[0].at<=now){const q=sideQueue92.shift();record80(q.msg,q.o);}}m.activity*=.86;m.phase+=.35;m.samples.push(10+Math.abs(Math.sin(m.phase*2.1))*8+m.activity*36);m.samples.shift();if(!sessionRole)return;if(running90&&now>=running90.at){const x=running90;if(x.index<x.e[4].length){const [o,msg,restricted]=x.e[4][x.index++];if(x.e[3]&&x.index===2)m.memoryState='EM RECUPERAÇÃO';record80(msg,o,!!restricted);m.activity=Math.min(1,m.activity+.3);x.at=now+delay91(3000,6000);}else{m.memory=100;m.memoryState='PRESERVADA';if(x.e[2])record80('PROTOCOLO '+x.e[2]+' ENCERRADO.');for(const n of x.e[0]){const name=(aliases91[n]||n)+'.sys';const p=m.processes.get(name);if(p&&p.until<=x.started+x.duration)m.processes.delete(name);}if(m.protectionUntil<=x.started+x.duration){m.protectionUntil=0;if(sessionRole==='VISITANTE')protect90('VIGILÂNCIA',Infinity);else{m.protection='OPERACIONAL';[m.resources,m.description]=protection90.OPERACIONAL;m.resources=16;}}running90=null;next90=now+delay91(180000,420000);}}else if(!running90&&now>=next90)start90();},300);
