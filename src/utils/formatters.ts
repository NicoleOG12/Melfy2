export const formatarPreco = (valor?: number | string) => {
  if (!valor) return "0,00";
  return parseFloat(valor as string).toFixed(2).replace(".", ",");
};
