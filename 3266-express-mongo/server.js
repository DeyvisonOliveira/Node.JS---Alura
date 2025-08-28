import "dotenv/config";
import app from './src/app.js';
// import http from "http";
const PORT = process.env.PORT || 3000;

const rotas = {
    "/": "Curso de Node.js",
    "/livros": "Entrei na rotas Livros",
    "/autores": "Entrei na rota Autores"

};

// const server = http.createServer((req, res) => {
//     res.writeHead(200, { "Content-Type": "text/plain" });
//     res.end(rotas[req.url]);
// });
// server.listen(PORT, () => {
//     console.log(`O servidor está escutando na porta ${PORT}`);
app.listen(PORT, () => {
    console.log("Servidor escutando! Bom sinal!");
});
