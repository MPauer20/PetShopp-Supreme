const express = require('express')

const app = express() 

app.use(express.json())

app.listen(3000)

const pets = []


app.post("/Cadastro", (req, res) => {
    const nome = req.body.nome
    const especie = req.body.especie
    const idade = req.body.idade

    

    pets.push(
        {
           nome,
           especie,
           idade
        }
    )

    res.json({
       pets
    })
})

