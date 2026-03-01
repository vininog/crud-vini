import { Request, Response, Router } from "express"
import { HttpError } from "../errors/http-error"
import {
  getCustomerCartDetailsService,
  listCustomersWithCartService,
} from "../services/carts.service"
import { getCartsStrings, resolveCartsLanguage } from "../services/carts/constants"

const router = Router()

function getIdParam(idParam: string | string[]) {
  return Array.isArray(idParam) ? idParam[0] : idParam
}

function handleError(error: unknown, res: Response, languageHeader: unknown) {
  const language = resolveCartsLanguage(languageHeader)
  const strings = getCartsStrings(language)

  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({ message: error.message })
  }

  return res.status(500).json({ message: strings.internalServerError })
}

router.get("/customers", (req: Request, res: Response) => {
  const language = resolveCartsLanguage(req.headers["x-lang"])

  try {
    const customers = listCustomersWithCartService(language)
    return res.json(customers)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.get("/customers/:id", (req: Request, res: Response) => {
  const language = resolveCartsLanguage(req.headers["x-lang"])

  try {
    const details = getCustomerCartDetailsService(getIdParam(req.params.id), language)
    return res.json(details)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

export default router
