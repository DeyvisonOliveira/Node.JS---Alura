import express from "express";
import conectaNaDatabase from "./config/dbConnect.js";
import routes from "./routes/index.js"; 


const conexao = await conectaNaDatabase();

conexao.on("error", (erro) => {
    console.error("Erro na conexão", erro);
});

// Evento de sucesso na conexão
conexao.once("open", () => {
    console.log("Conexão com o banco de dados estabelecida com sucesso!");
});

const app = express();
routes(app);

// Deletar
app.delete("/livros/:id", (req, res) => {
    const { id } = req.params;
    const index = buscaLivro(id);
    livros.splice(index, 1);
    res.status(200).send("Livro removido com sucesso!");
});
export default app;




//app.use(express.json()); Middleware para analisar corpos JSON

/*
 Simulação de banco de dados com array
 Em um cenário real, você usaria o Mongoose para interagir com o MongoDB 

const livros = [
    {
        id: 1,
        titulo: "O Senhor dos Anéis",
    },
    {
        id: 2,
        titulo: "Harry Potter e a Pedra Filosofal",
    }
]

Função para buscar um livro pelo ID
Esta função simula a busca de um livro em um banco de dados

function buscaLivro(id) {
    return livros.findIndex(livro =>{
        return livro.id === Number(id);
    });
}

//CRUD - Create, Read, Update, Delete
// Configuração do servidor


//Ler registros
 app.get("/", (req, res) => {
     res.status(200).send("Curso de Node.js");
 });

 app.get("/livros", async (req, res) => {
     const listaLivros = await Livro.find({});
     res.status(200).json(listaLivros);
 });

 app.get("/livros/:id", (req, res) => {
     const index = buscaLivro(req.params.id);
     res.status(200).json(livros[index]);
 })

 //Criar
 app.post("/livros", (req, res) => {
     livros.push(req.body);
     res.status(201).send("Livro adicionado com sucesso!");
 });

// Atualizar
 app.put("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
     livros[index].titulo = req.body.titulo;
    res.status(200).json(livros);
 });
 */

