import express from "express";
import livros from "./livrosRoutes.js"; // Importa as rotas de livros
import autores from "./autoresRoutes.js";


const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send("Curso de Node.js"));

    app.use(express.json(),livros, autores);
}
export default routes;

