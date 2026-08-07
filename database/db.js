const mysql = require("mysql2")

const conexao = mysql.createConnection({
host: "localhost",
user: "root",
password: "1234",
database: "gerenciamento_produtos"
});

conexao.connect((erro)=>{
    if(erro){
        console.log("Erro ao conectar");
        return;
    }

    console.log("Banco conectado");
});
module.exports = conexao;