const express = require("express");

const router = express.Router();
const controller = require("../controllers/produtoController");
router.get("/",controller.listar);
router.post("/",controller.cadastrar);
router.put("/:id",controller.atualizar);
router.delete("/:id",controller.excluir);
module.exports = router;