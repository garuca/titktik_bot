// import { WebcastPushConnection } from 'tiktok-live-connector';

// const tiktokUsername = 'adrianoazevedo773';
// const tiktokLive = new WebcastPushConnection(tiktokUsername, { enableExtendedGiftInfo: true });

// // Conectar e debugar
// tiktokLive.connect().then(state => {
//     console.log(`✅ Conectado à live de ${tiktokUsername}`);
// }).catch(err => {
//     console.error('❌ Erro ao conectar:', err);
// });

// // Evento: qualquer dado recebido
// tiktokLive.on('event', (data) => {
//     console.log('📡 Evento recebido:', data);
// });

// // Evento: Novo comentário
// tiktokLive.on('chat', (data) => {
//     console.log(`${data.nickname} (@${data.uniqueId}) perguntou: ${data.comment}`);
// });

// // Eventos de erro/debug
// tiktokLive.on('disconnected', () => console.log('⚠️ Desconectado.'));
// tiktokLive.on('streamEnd', () => console.log('⚠️ A live acabou.'));
// tiktokLive.on('error', (err) => console.error('❌ Erro no bot:', err));
// import { WebcastPushConnection } from 'tiktok-live-connector';
// import fs from 'fs';

// const tiktokUsername = 'adrianoazevedo773';
// const tiktokLive = new WebcastPushConnection(tiktokUsername, { enableExtendedGiftInfo: true });
// const logFile = 'comentarios.txt';

// // Função para salvar comentários no arquivo
// function salvarComentario(texto) {
//     fs.appendFile(logFile, texto + '\n', (err) => {
//         if (err) console.error('❌ Erro ao salvar comentário:', err);
//     });
// }

// // Conectar à live
// tiktokLive.connect().then(state => {
//     console.log(`✅ Conectado à live de ${tiktokUsername}`);
// }).catch(err => {
//     console.error('❌ Erro ao conectar:', err);
// });

// // Evento: Novo comentário
// tiktokLive.on('chat', (data) => {
//     const usuario = data.uniqueId;
//     const nickname = data.nickname;
//     const pergunta = data.comment;

//     const texto = `${nickname} (@${usuario}) comentou: ${pergunta}`;
//     console.log(texto);

//     // Salvar no arquivo
//     salvarComentario(texto);
// });

// // Outros eventos para debug
// tiktokLive.on('disconnected', () => console.log('⚠️ Desconectado.'));
// tiktokLive.on('streamEnd', () => console.log('⚠️ A live acabou.'));
// tiktokLive.on('error', (err) => console.error('❌ Erro no bot:', err));

// // (Opcional) Logar qualquer evento para debug
// tiktokLive.on('event', (data) => {
//     console.log('📡 Evento recebido:', data);
// });
import { WebcastPushConnection } from 'tiktok-live-connector';
import fs from 'fs';

const sessionId = 'c758ba29f64748dd2887ca6f76097c3f';
const tiktokUsername = 'prjardelcavalcante';
const ttTargetIdc = 'h4URyD3899ERZP6IFaGIeI3qF_IfzEmDUD67Koa5F5qAt2HMkwo4vZIr1r_n9-3YCr7Yx4PRfHEwlJYpVmCerk0RhQ1_Ak35oilLTGqDLN6ZO8P8BS2Qaj7EF3aNoFHs9oAYbKWDxu3vsqyjXvG_zMh4KdFhn0qaDIbfsnDL1gnDGVoD1vryWk-clvSae3O3uVCyn_KRFzvID8bhUQF0d0SGFHDKZw_sWCcC-CBGCs8sFAzVY2TzfvE_OmG-n42GjXHW9OrULgUQF6ejs51H-8z0XW7lUn_VwsjEu4L6iGzKY4VUSUlYbBwVhoyRmSOxfrW8l8VWDEyY0wlfwGOUIMX3hABLOF5oAIlbFKLNs1N17SRnM9iYoRfE0ZUjd5wH0UN21DrEM4flO4Gyp9w7LVqQZufUwGBRrNBH8jvaemLxa3L_1GAaAUDvTwoPHuzBJHLwi2T5BkVD7lWGNNf6lBDoKiwkBq_vOJgikq-vGhMA9EeEVtpTktLdzl1GRbOA'; // <-- adicionado

const tiktokLive = new WebcastPushConnection(tiktokUsername, { 
    enableExtendedGiftInfo: true,
    sessionId,
    ttTargetIdc // <-- necessário para não dar erro
});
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
tiktokLive.on(WebcastEvent.GIFT, data => {
    console.log(`${data.user.uniqueId} (userId:${data.user.userId}) sends ${data.giftId}`);
});
// Evento: Novo comentário
tiktokLive.on('chat', (data) => {
    const usuario = data.uniqueId;
    const nickname = data.nickname;
    const pergunta = data.comment;
    const dataHora = new Date().toISOString(); // Formato ISO (YYYY-MM-DD HH:mm:ss)
    const profilePictureUrl = data.profilePictureUrl;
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
