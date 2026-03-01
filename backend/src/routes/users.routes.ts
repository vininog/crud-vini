import { Router, Request, Response } from "express"
import { HttpError } from "../errors/http-error"
import {
  createUserService,
  deleteUserService,
  getUserByIdService,
  listUsersService,
  updateUserService,
} from "../services/users.service"
import { getUsersStrings, resolveUsersLanguage } from "../services/users/constants"

const router = Router()

function handleError(error: unknown, res: Response, languageHeader: unknown) {
  const language = resolveUsersLanguage(languageHeader)
  const strings = getUsersStrings(language)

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
    const users = listUsersService()
    return res.json(users)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.get("/:id", (req: Request, res: Response) => {
  const language = resolveUsersLanguage(req.headers["x-lang"])

  try {
    const user = getUserByIdService(getIdParam(req.params.id), language)
    return res.json(user)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.post("/", (req: Request, res: Response) => {
  const language = resolveUsersLanguage(req.headers["x-lang"])

  try {
    const createdUser = createUserService(req.body, language)
    return res.status(201).json(createdUser)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.put("/:id", (req: Request, res: Response) => {
  const language = resolveUsersLanguage(req.headers["x-lang"])

  try {
    const updatedUser = updateUserService(getIdParam(req.params.id), req.body, language)
    return res.json(updatedUser)
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

router.delete("/:id", (req: Request, res: Response) => {
  const language = resolveUsersLanguage(req.headers["x-lang"])

  try {
    deleteUserService(getIdParam(req.params.id), language)
    return res.status(204).send()
  } catch (error) {
    return handleError(error, res, req.headers["x-lang"])
  }
})

export default router