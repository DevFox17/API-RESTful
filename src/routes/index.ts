// Juntar todas as rotas que nós temos
import { Router } from "express";


import { productsRoutes } from "./products-routes";

const routes = Router()

// pra chegar nessas rotas é através de /products
routes.use("/products", productsRoutes)

export {routes}