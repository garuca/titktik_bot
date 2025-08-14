

// // Conectar à live
// tiktokLive.connect()
//     .then(state => console.log(`✅ Conectado à live de ${tiktokUsername}`))
//     .catch(err => console.log('Erro ao conectar:', err));
// import { WebcastPushConnection } from 'tiktok-live-connector';
// import { chromium } from 'playwright';

// const tiktokUsername = 'garuca.dev'; // sem @
// const liveUrl = `https://www.tiktok.com/@${tiktokUsername}/live`;

// let page; // Página controlada pelo Playwright

// // Inicializa Playwright usando o Chrome instalado no macOS
// async function iniciarPlaywright() {
//     const browser = await chromium.launch({
//         headless: false,
//         executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' // Caminho do Chrome no macOS
//     });

//     page = await browser.newPage();

//     console.log("🔗 Acesse sua conta no TikTok manualmente (se necessário)...");
//     await page.goto(liveUrl);

//     // Aguarda o campo de chat
//     await page.waitForSelector('textarea', { timeout: 0 });
//     console.log("✅ Chat detectado e pronto para enviar mensagens!");
// }

// // Envia mensagem no chat pelo Playwright
// async function enviarMensagem(mensagem) {
//     if (!page) return console.log("⚠️ Playwright não inicializado!");
//     await page.fill('textarea', mensagem);
//     await page.keyboard.press('Enter');
//     console.log(`💬 Resposta enviada: ${mensagem}`);
// }

// // Captura o chat com tiktok-live-connector
// async function iniciarBot() {
//     const tiktokLive = new WebcastPushConnection(tiktokUsername);

//     tiktokLive.on('chat', async (data) => {
//         const usuario = data.nickname;
//         const pergunta = data.comment;

//         // Só responde perguntas que tenham "?"
//         if (pergunta.includes('?')) {
//             console.log(`\n💬 ${usuario} perguntou: ${pergunta}`);

//             // Resposta simples marcando o usuário
//             const resposta = `@${usuario}, ótima pergunta! Já vou te explicar!`;

//             // Envia a resposta automaticamente no chat
//             await enviarMensagem(resposta);
//         }
//     });

//     await tiktokLive.connect();
//     console.log(`✅ Bot conectado à live de ${tiktokUsername}`);
// }

// // Inicia Playwright e depois o bot
// (async () => {
//     await iniciarPlaywright();
//     await iniciarBot();
// })();


// import { WebcastPushConnection } from 'tiktok-live-connector';
// import fs from 'fs';

// const tiktokUsername = 'adrianoazevedo773'; // sem o @
// const tiktokLive = new WebcastPushConnection(tiktokUsername);

// // Caminho do arquivo TXT onde serão salvos os comentários
// const arquivoComentarios = 'comentarios.txt';

// // Evento: Novo comentário
// tiktokLive.on('chat', (data) => {
//     const usuario = data.uniqueId; // username (sem @)
//     const nickname = data.nickname; // nome exibido
//     const pergunta = data.comment;

//     // Log no console
//     console.log(`${nickname} (@${usuario}) perguntou: ${pergunta}`);

//     // Montar a linha para salvar no TXT
//     const linha = `${nickname} (@${usuario}): ${pergunta}\n`;

//     // Salvar no arquivo (modo append)
//     fs.appendFileSync(arquivoComentarios, linha, 'utf8');

// });
import { WebcastPushConnection } from 'tiktok-live-connector';
import fs from 'fs';

const tiktokUsername = 'garuca.dev';
const tiktokLive = new WebcastPushConnection(tiktokUsername, { enableExtendedGiftInfo: true });
const logFile = 'comentarios.csv';

// Criar o cabeçalho do CSV se não existir
if (!fs.existsSync(logFile)) {
    fs.writeFileSync(logFile, 'DataHora,Nickname,Usuario,Comentario\n', 'utf8');
}

// Função para salvar comentários no arquivo CSV
function salvarComentarioCSV(dataHora, nickname, usuario, comentario) {
    const linha = `"${dataHora}","${nickname}","${usuario}","${comentario.replace(/"/g, '""')}"\n`;
    fs.appendFile(logFile, linha, (err) => {
        if (err) console.error('❌ Erro ao salvar comentário no CSV:', err);
    });
}

// Conectar à live
tiktokLive.connect().then(state => {
    console.log(`✅ Conectado à live de ${tiktokUsername}`);
}).catch(err => {
    console.error('❌ Erro ao conectar:', err);
});

// Evento: Novo comentário
tiktokLive.on('chat', (data) => {
    const usuario = data.uniqueId;
    const nickname = data.nickname;
    const pergunta = data.comment;
    const dataHora = new Date().toISOString(); // Formato ISO (YYYY-MM-DD HH:mm:ss)

    console.log(`${dataHora} - ${nickname} (@${usuario}) comentou: ${pergunta}`);

    // Salvar no CSV
    salvarComentarioCSV(dataHora, nickname, usuario, pergunta);
});

// Eventos de erro/debug
tiktokLive.on('disconnected', () => console.log('⚠️ Desconectado.'));
tiktokLive.on('streamEnd', () => console.log('⚠️ A live acabou.'));
tiktokLive.on('error', (err) => console.error('❌ Erro no bot:', err));

// (Opcional) Logar qualquer evento para debug
tiktokLive.on('event', (data) => {
    console.log('📡 Evento recebido:', data);
});
