import express from "express"
import cors from "cors"
import usersRoutes from "./routes/users.routes"
import productsRoutes from "./routes/products.routes"
import cartsRoutes from "./routes/carts.routes"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/users", usersRoutes)
app.use("/products", productsRoutes)
app.use("/carts", cartsRoutes)

app.listen(3333, () => {
  console.log("🔥 Backend running at http://localhost:3333")
})