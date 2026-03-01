import { ProductsBackendStrings } from "./types"

export const productsEnStrings: ProductsBackendStrings = {
  internalServerError: "Internal server error",
  invalidProductId: "Invalid product id",
  productNotFound: "Product not found",
  codeRequired: "Code is required",
  codeLength: "Code must have between 2 and 30 characters",
  nameRequired: "Name is required",
  nameLength: "Name must have between 3 and 120 characters",
  descriptionRequired: "Description is required",
  descriptionLength: "Description must have between 3 and 255 characters",
  versionRequired: "Version is required",
  versionLength: "Version must have between 1 and 30 characters",
  valueRequired: "Value is required",
  valueInvalid: "Value must be a positive decimal number",
  valueScale: "Value must have at most 2 decimal places",
}
