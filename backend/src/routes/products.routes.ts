import { Router, Request, Response } from "express"
import { HttpError } from "../errors/http-error"
import {
  createProductService,
  deleteProductService,
  getProductByIdService,
  listProductsService,
  updateProductService,
} from "../services/products.service"
import { getProductsStrings, resolveProductsLanguage } from "../services/products/constants"

const router = Router()

function handleError(error: unknown, res: Response, languageHeader: unknown) {
  const language = resolveProductsLanguage(languageHeader)
  const strings = getProductsStrings(language)

  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({ message: error.message })
  }

  return res.status(500).json({ message: strings.internalServerError })
}

function getIdParam(idParam: string | string[]) {
  return Array.isArray(idParam) ? idParam[0] : idParam
}

router.get("/", (req: Request, res: Response) => {
  try {
    const products = listProductsService()
    return res.json(products)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.get("/:id", (req: Request, res: Response) => {
  const language = resolveProductsLanguage(req.headers["x-lang"])

  try {
    const product = getProductByIdService(getIdParam(req.params.id), language)
    return res.json(product)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.post("/", (req: Request, res: Response) => {
  const language = resolveProductsLanguage(req.headers["x-lang"])

  try {
    const createdProduct = createProductService(req.body, language)
    return res.status(201).json(createdProduct)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.put("/:id", (req: Request, res: Response) => {
  const language = resolveProductsLanguage(req.headers["x-lang"])

  try {
    const updatedProduct = updateProductService(getIdParam(req.params.id), req.body, language)
    return res.json(updatedProduct)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.delete("/:id", (req: Request, res: Response) => {
  const language = resolveProductsLanguage(req.headers["x-lang"])

  try {
    deleteProductService(getIdParam(req.params.id), language)
    return res.status(204).send()
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

export default router
