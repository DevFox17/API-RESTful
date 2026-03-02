import { stat } from "fs"

class AppError {
  message: String
  statusCode: number


  // cahamado sempre quanod a class é instanciada
  constructor(message: string, statusCode: number = 400) {
    this.message = message
    this.statusCode = statusCode
  }
}

export { AppError }