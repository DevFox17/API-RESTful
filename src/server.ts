import express from "express"

const PORT = 3333

// Inicializando o express e colocando dentro do app todos os recursoso que vamos ter disponiveis do express
const app = express()
app.use(express.json()) // Dizendo pra api que vamos utilizar o json

// Criando a rota GET
// Tudo o que passa na rota/url ele vai ser refletido na resposta
app.get("/products", (request, response) => {
  const { page, limit} = request.query

  response.send(`Página  ${page} de ${limit}`)
})

app.post("/products", (request, response) => {
  const { name, price} = request.body

  // response.send(`Produto ${name} custa $ ${price}`)
  response.status(201).json({name, price})
})

app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))