import { ProductsBackendStrings } from "./types"

export const productsEsStrings: ProductsBackendStrings = {
  internalServerError: "Error interno del servidor",
  invalidProductId: "Id de producto inválido",
  productNotFound: "Producto no encontrado",
  codeRequired: "El código es obligatorio",
  codeLength: "El código debe tener entre 2 y 30 caracteres",
  nameRequired: "El nombre es obligatorio",
  nameLength: "El nombre debe tener entre 3 y 120 caracteres",
  descriptionRequired: "La descripción es obligatoria",
  descriptionLength: "La descripción debe tener entre 3 y 255 caracteres",
  versionRequired: "La versión es obligatoria",
  versionLength: "La versión debe tener entre 1 y 30 caracteres",
  valueRequired: "El valor es obligatorio",
  valueInvalid: "El valor debe ser un decimal positivo",
  valueScale: "El valor debe tener como máximo 2 decimales",
}
