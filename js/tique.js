// Relógio da sala: segue batendo com a aba escondida. É um arquivo próprio porque a regra de segurança da página não aceita código montado na hora.
onmessage = e => setInterval(() => postMessage(0), e.data);
