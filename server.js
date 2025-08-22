//importar os pacotes que estamos utilizando
import express from "express";
import bruxos from "./src/data/bruxos.js"

// criar a aplicação/server com express e falar que aceita JSON
const app = express();
app.use(express.json());

//criar a const da porta
const serverPort = 3000;

// Rota Raiz/principal para ver se esta tudo ok com o server
app.get("/", (req, res) => {
    res.send("servidor funcionando...");

})
app.get("/bruxos", (req ,res) => {
    res.json(bruxos);
})

//criar a rota do GETbyId
app.get("/bruxos/:id", (req, res) => {
    //capturar o id pela URL/LINK da solisitação
    const id = parseInt(req.params.id);

    const bruxo = bruxos.find(b => b.id === id);

    if(bruxo) {
        res.status(200).json(bruxo);
    } else {
        res.status(404).json({
            mensagem: "bruxo(a) nao encontrado!"
        })
    }
})
//criar a rota do getById
app.get("/bruxos/nome/:nome", (req, res) => {
    let nome = req.params.nome;
    nome = nome.toLowerCase();

    const nomesFiltrados = bruxos.filter(b => b.nome.toLowerCase().includes(nome));

    if(nomesFiltrados) {
        res.status(200).json(nomesFiltrados);
    } else {
        res.status(404).json({
            mensagem: "Bruxos não encontrado!"
        })
    }
})

//iniciar o servidor
app.listen(serverPort, () => {
    console.log("Servidor esta rodando...");
    
})
