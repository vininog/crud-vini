import { ProductsBackendStrings } from "./types"

export const productsPtStrings: ProductsBackendStrings = {
  internalServerError: "Erro interno do servidor",
  invalidProductId: "Id de produto inválido",
  productNotFound: "Produto não encontrado",
  codeRequired: "Código é obrigatório",
  codeLength: "Código deve ter entre 2 e 30 caracteres",
  nameRequired: "Nome é obrigatório",
  nameLength: "Nome deve ter entre 3 e 120 caracteres",
  descriptionRequired: "Descrição é obrigatória",
  descriptionLength: "Descrição deve ter entre 3 e 255 caracteres",
  versionRequired: "Versão é obrigatória",
  versionLength: "Versão deve ter entre 1 e 30 caracteres",
  valueRequired: "Valor é obrigatório",
  valueInvalid: "Valor deve ser um decimal positivo",
  valueScale: "Valor deve ter no máximo 2 casas decimais",
}
