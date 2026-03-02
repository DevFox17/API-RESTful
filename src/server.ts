import express, {Request, Response, NextFunction} from "express"
import { routes } from "./routes" 

const PORT = 3333

// Inicializando o express e colocando dentro do app todos os recursoso que vamos ter disponiveis do express
const app = express()
app.use(express.json()) // Dizendo pra api que vamos utilizar o json

app.use(routes)

app.use((error: any, request:Request, response: Response, _: NextFunction) => {
  response.status(500).json({ message: error.message})
})


app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))