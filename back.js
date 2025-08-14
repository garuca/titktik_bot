import { WebcastPushConnection,WebcastEvent } from 'tiktok-live-connector';
import { WebSocketServer } from "ws";
import express from "express";
import { createServer } from "http";

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

const sessionId = 'c758ba29f64748dd2887ca6f76097c3f';
const tiktokUsername = 'bibliabiblebiblossefer';
const ttTargetIdc = 'useast1a'; // <-- adicionado

const tiktokLive = new WebcastPushConnection(tiktokUsername, { 
    enableExtendedGiftInfo: true,
    sessionId,
    ttTargetIdc // <-- necessário para não dar erro
});

// Conectar à live
tiktokLive.connect().then(state => {
    console.log(`✅ Conectado à live de ${tiktokUsername}`);
}).catch(err => {
    console.error('❌ Erro ao conectar:', err);
});

app.get("/", (req, res) => res.send("Servidor HTTP + WS"));
server.listen(3000, () => {
    console.log("HTTP em http://localhost:3000 e WS no mesmo servidor");
});
tiktokLive.on(WebcastEvent.GIFT, (data) => {
    if (data.gift || data.gift?.giftImage) return;
    console.log("Recebeu gift:", data.gift.giftImage.urlList);
});
// Evento: Novo comentário
tiktokLive.on(WebcastEvent.CHAT, (data) => {
    if (data.gift || data.gift?.giftImage) return;

    const uniqueId = data.uniqueId;
    const nickname = data.nickname;
    const comment = data.comment;
    const dateTime = new Date().toISOString();
    const profilePictureUrl = data.profilePictureUrl 
    console.log(`${dateTime} - ${nickname} (@${uniqueId}) comentou: ${comment}`);

    // Enviar para todos os clientes WebSocket conectados
    const mensagem = {
        type: "comentario",
        uniqueId,
        nickname,
        comment,
        profilePictureUrl,
        dateTime
    };

    wss.clients.forEach((client) => {
        if (client.readyState === 1) { // 1 = WebSocket.OPEN
            client.send(JSON.stringify(mensagem));
        }
    });
});

// Eventos de erro/debug
tiktokLive.on('disconnected', () => console.log('⚠️ Desconectado.'));
tiktokLive.on('streamEnd', () => console.log('⚠️ A live acabou.'));
tiktokLive.on('error', (err) => console.error('❌ Erro no bot:', err));

// Logar qualquer evento para debug
tiktokLive.on('event', (data) => {
    console.log('📡 Evento recebido:', data);
});
