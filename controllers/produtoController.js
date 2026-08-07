const db = require("../database/db");
exports.listar = (req,res)=>{
    db.query("SELECT * FROM produtos",(erro,resultado)=>{
        if(erro) return res.status(500).json(erro);

        res.json(resultado);
    });
};

exports.cadastrar = (req,res)=>{

    const {nome,categoria,preco,quantidade,status} = req.body;

    if(!nome || !categoria || !preco || quantidade == null){
        return res.status(400).json({
            mensagem:"Todos os campos são obrigatórios."
        });
    }

    db.query(
        "SELECT * FROM produtos WHERE nome=?",
        [nome],
        (erro,resultado)=>{

            if(resultado.length>0){
                return res.status(400).json({
                    mensagem:"Produto já cadastrado."
                });
            }

            db.query(
                "INSERT INTO produtos(nome,categoria,preco,quantidade,status) VALUES(?,?,?,?,?)",
                [nome,categoria,preco,quantidade,status],
                (erro)=>{
                    if(erro) return res.status(500).json(erro);

                    res.json({
                        mensagem:"Produto cadastrado."
                    });
                }
            );

        }
    );

};

exports.atualizar=(req,res)=>{

    const {id}=req.params;

    const {nome,categoria,preco,quantidade,status}=req.body;

    db.query(
        "UPDATE produtos SET nome=?,categoria=?,preco=?,quantidade=?,status=? WHERE id=?",
        [nome,categoria,preco,quantidade,status,id],
        (erro)=>{

            if(erro) return res.status(500).json(erro);

            res.json({
                mensagem:"Produto atualizado."
            });

        }
    );

};

exports.excluir=(req,res)=>{

    const {id}=req.params;

    db.query(
        "DELETE FROM produtos WHERE id=?",
        [id],
        (erro)=>{

            if(erro) return res.status(500).json(erro);

            res.json({
                mensagem:"Produto removido."
            });

        }
    );

};