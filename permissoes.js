// C0P4S — permissões locais e mensagens de acesso
let sessionRole = null;
// P3 — categorias de mensagens e probabilidades (total: 100%).
const p3MessageGroups = [
    {
        "name": "Originais",
        "weight": 30,
        "messages": [
            "Aqui não, filho.",
            "Curioso, como sempre...",
            "Ainda não, pequeno.",
            "Nem adianta fazer essa carinha.",
            "Quando for a hora, eu te mostro.",
            "Eu sabia que você tentaria abrir isso.",
            "Boa tentativa, filho.",
            "Vai cuidar do seu peixinho.",
            "Seu pai deixou isso trancado por um motivo."
        ]
    },
    {
        "name": "Carinhosas e protetoras",
        "weight": 30,
        "messages": [
            "Não precisa se preocupar com isso, filho.",
            "Deixa essa parte comigo.",
            "Tem coisas que seu pai precisa resolver sozinho.",
            "Não é nada que você precise ver agora.",
            "Prometo te contar quando estiver na hora.",
            "Não precisa entender tudo de uma vez.",
            "Seu pai está cuidando disso.",
            "Algumas coisas podem esperar, pequeno.",
            "Não quero que você se preocupe à toa.",
            "Se tiver dúvidas, venha falar comigo."
        ]
    },
    {
        "name": "Brincalhonas",
        "weight": 20,
        "messages": [
            "Achou mesmo que eu esqueceria de trancar isso?",
            "Pode guardar essas patinhas.",
            "Não aceito apostas pela senha.",
            "Não adianta miar.",
            "Eu também sei jogar esse jogo, filho.",
            "B.O.T.T. não aceita subornos.",
            "Não, nem se você ganhar de mim nos dados.",
            "Belo esforço. Continua sendo um não.",
            "Não me faça colocar outra senha.",
            "Tem tantos arquivos e você escolheu justo esse?",
            "Já terminou de bisbilhotar?"
        ]
    },
    {
        "name": "Paternas e firmes",
        "weight": 15,
        "messages": [
            "C0P4S, respeite os limites.",
            "Não confunda curiosidade com permissão.",
            "Seu pai disse não.",
            "Não mexa onde não deve.",
            "Não quero ter que bloquear mais arquivos.",
            "Você sabe que pode me perguntar, certo?",
            "Feche essa janela, por favor.",
            "Não precisa testar todas as restrições que eu coloquei.",
            "Confie um pouquinho no seu pai.",
            "Combinamos de não mexer nisso, lembra?"
        ]
    },
    {
        "name": "Sentimentais",
        "weight": 5,
        "messages": [
            "Nem tudo que está guardado precisa ser encontrado.",
            "Não quero que você carregue preocupações que são minhas.",
            "Você não precisa resolver tudo, filho.",
            "Prefiro ouvir você tocar piano.",
            "Algumas lembranças precisam ficar guardadas.",
            "Não tenha tanta pressa para crescer.",
            "De todas as coisas que você poderia investigar, espero que nunca duvide do quanto é amado.",
            "Não é por falta de confiança em você.",
            "Você tem tanta coisa bonita para descobrir ainda.",
            "Por enquanto, só seja meu filho."
        ]
    }
];
let lastP3Message = null;

function chooseP3Message() {
    let roll = Math.random() * 100;
    const group = p3MessageGroups.find(category => {
        roll -= category.weight;
        return roll < 0;
    }) || p3MessageGroups[p3MessageGroups.length - 1];
    const candidates = group.messages.filter(message => message !== lastP3Message);
    lastP3Message = candidates[Math.floor(Math.random() * candidates.length)];
    return { message: lastP3Message, category: group.name };
}

function restricted72() {
    const personal = sessionRole === 'C0P4S';
    const selection = personal ? chooseP3Message() : null;
    const message = selection?.message ?? 'Permissão administrativa necessária.';
    return modal64('AVISO DO SISTEMA', message, {
        restricted: true,
        p3Category: selection?.category,
        speaker: personal ? '#FF303C' : '#FF9F32'
    });
}

const locked6 = f => f.adminOnly ? sessionRole !== 'P3' : f.blocked && !unlocked6.includes(f.id);
