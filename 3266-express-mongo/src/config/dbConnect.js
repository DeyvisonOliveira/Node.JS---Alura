import mongoose, {mongo} from "mongoose";   
// Conexão com o banco de dados MongoDB usando Mongoose
// Importa o Mongoose para manipulação do MongoDB

async function conectaNaDatabase(){
mongoose.connect(process.env.DB_CONNECTION_STRING);
return mongoose.connection;
}

export default conectaNaDatabase;


