import { CreateProductInput, Product } from "../types/product.types"

const products: Product[] = [
  {
    id: 1,
    code: "PRD-001",
    name: "CRM Core",
    description: "Customer relationship management core module",
    version: "1.0.0",
    value: "1299.90",
  },
  {
    id: 2,
    code: "PRD-002",
    name: "CRM Insights",
    description: "Analytics and insights add-on",
    version: "1.2.1",
    value: "749.50",
  },
  {
    id: 3,
    code: "PRD-003",
    name: "Support Desk",
    description: "Omnichannel customer support workspace",
    version: "2.0.0",
    value: "899.00",
  },
  {
    id: 4,
    code: "PRD-004",
    name: "Campaign Studio",
    description: "Marketing campaigns and automations",
    version: "3.4.2",
    value: "599.99",
  },
  {
    id: 5,
    code: "PRD-005",
    name: "Sales Booster",
    description: "Pipeline acceleration toolkit",
    version: "2.3.0",
    value: "459.75",
  },
  {
    id: 6,
    code: "PRD-006",
    name: "Data Hub",
    description: "Centralized customer data ingestion",
    version: "1.8.0",
    value: "1099.40",
  },
  {
    id: 7,
    code: "PRD-007",
    name: "Billing Pro",
    description: "Recurring billing and invoicing tools",
    version: "4.1.0",
    value: "799.10",
  },
  {
    id: 8,
    code: "PRD-008",
    name: "Docs Portal",
    description: "Self-service documentation portal",
    version: "1.5.4",
    value: "349.00",
  },
  {
    id: 9,
    code: "PRD-009",
    name: "Admin Shield",
    description: "Security and permission management",
    version: "2.9.3",
    value: "669.80",
  },
  {
    id: 10,
    code: "PRD-010",
    name: "Workflow Engine",
    description: "Low-code workflow orchestration",
    version: "5.0.0",
    value: "999.99",
  },
  {
    id: 11,
    code: "PRD-011",
    name: "Mobile Sync",
    description: "Mobile synchronization companion",
    version: "1.1.6",
    value: "279.35",
  },
]

function getNextId() {
  if (products.length === 0) {
    return 1
  }

  return Math.max(...products.map((product) => product.id)) + 1
}

export function findAllProducts() {
  return products
}

export function findProductById(id: number) {
  return products.find((product) => product.id === id)
}

export function createProduct(data: CreateProductInput) {
  const newProduct: Product = {
    id: getNextId(),
    ...data,
  }

  products.push(newProduct)

  return newProduct
}

export function updateProduct(id: number, data: CreateProductInput) {
  const productIndex = products.findIndex((product) => product.id === id)

  if (productIndex === -1) {
    return null
  }

  const updatedProduct: Product = {
    id,
    ...data,
  }

  products[productIndex] = updatedProduct

  return updatedProduct
}

export function removeProduct(id: number) {
  const productIndex = products.findIndex((product) => product.id === id)

  if (productIndex === -1) {
    return false
  }

  products.splice(productIndex, 1)

  return true
}
