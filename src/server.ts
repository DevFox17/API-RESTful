import express from "express"
import { routes } from "./routes" 

const PORT = 3333

// Inicializando o express e colocando dentro do app todos os recursoso que vamos ter disponiveis do express
const app = express()
app.use(express.json()) // Dizendo pra api que vamos utilizar o json

app.use(routes)


app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))