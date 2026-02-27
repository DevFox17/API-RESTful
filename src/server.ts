import express from "express"
import { myMiddleware } from "./middlewares/my-middleware"
import { measureMemory } from "vm"

const PORT = 3333

// Inicializando o express e colocando dentro do app todos os recursoso que vamos ter disponiveis do express
const app = express()
app.use(express.json()) // Dizendo pra api que vamos utilizar o json

// Middleware Global (aplica para todas as rotas abaixo dele)
// app.use(myMiddleware)

// Criando a rota GET
// Tudo o que passa na rota/url ele vai ser refletido na resposta
app.get("/products", (request, response) => {
  const { page, limit} = request.query

  response.send(`Página  ${page} de ${limit}`)
})

// Middleware local em uma rota especifica. 
app.post("/products", myMiddleware, (request, response) => {
  const { name, price} = request.body

  // response.send(`Produto ${name} custa $ ${price}`)
  response.status(201).json({name, price, user_id: request.user_id})
})

app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))