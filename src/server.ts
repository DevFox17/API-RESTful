import express from "express"
import { request } from "http"

const PORT = 3333

// Inicializando o express e colocando dentro do app todos os recursoso que vamos ter disponiveis do express
const app = express()

// Criando a rota GET
// Tudo o que passa na rota/url ele vai ser refletido na resposta
app.get("/products/:id/:user", (request, response) => {
  const { id, user } = request.params
  response.send(`Produto ${id} do usuário ${user}`)
})

app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))