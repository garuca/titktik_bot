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
