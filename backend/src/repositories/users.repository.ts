import { CreateUserInput, User } from "../types/user.types"

const users: User[] = [
  {
    id: 1,
    name: "Alice Johnson",
    age: 28,
    cpf: "01234567890",
    email: "alice.johnson@example.com",
  },
  {
    id: 2,
    name: "Bruno Martins",
    age: 34,
    cpf: "12345678901",
    email: "bruno.martins@example.com",
  },
  {
    id: 3,
    name: "Carla Souza",
    age: 22,
    cpf: "98765432100",
    email: "carla.souza@example.com",
  },
  {
    id: 4,
    name: "Daniel Ferreira",
    age: 41,
    cpf: "45612378945",
    email: "daniel.ferreira@example.com",
  },
  {
    id: 5,
    name: "Elisa Nogueira",
    age: 30,
    cpf: "74185296310",
    email: "elisa.nogueira@example.com",
  },
]

function getNextId() {
  if (users.length === 0) {
    return 1
  }

  return Math.max(...users.map((user) => user.id)) + 1
}

export function findAllUsers() {
  return users
}

export function findUserById(id: number) {
  return users.find((user) => user.id === id)
}

export function createUser(data: CreateUserInput) {
  const newUser: User = {
    id: getNextId(),
    ...data,
  }

  users.push(newUser)

  return newUser
}

export function updateUser(id: number, data: CreateUserInput) {
  const userIndex = users.findIndex((user) => user.id === id)

  if (userIndex === -1) {
    return null
  }

  const updatedUser: User = {
    id,
    ...data,
  }

  users[userIndex] = updatedUser

  return updatedUser
}

export function removeUser(id: number) {
  const userIndex = users.findIndex((user) => user.id === id)

  if (userIndex === -1) {
    return false
  }

  users.splice(userIndex, 1)

  return true
}
