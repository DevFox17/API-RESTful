import express, {Request, Response, NextFunction} from "express"
import { ZodError } from "zod"

import { routes } from "./routes" 

import { AppError } from "./utils/AppError"

const PORT = 3333

// Inicializando o express e colocando dentro do app todos os recursoso que vamos ter disponiveis do express
const app = express()
app.use(express.json()) // Dizendo pra api que vamos utilizar o json

app.use(routes)

/**
 * 400 (Bad request): Erro do cliente.
 * 500 (Internal Server Error): Erro interno do servidor
 * 
 */

app.use((error: any, request:Request, response: Response, _: NextFunction) => {
  // verifica se é um erro gerado pela class AppError
  if(error instanceof AppError) {
    return response.status(error.statusCode).json({Message: error.message})
  }

  if( error instanceof ZodError) {
    return response
    .status(400)
    .json({ message: "Validation error!", issues: error.format() })
  }

  response.status(500).json({ message: error.message})
})


app.listen(PORT, () => console.log(`Server is running at port ${PORT}`))