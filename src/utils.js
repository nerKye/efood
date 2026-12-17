// "italiana" -> "Italiana"
export const capitaliza = (texto = '') => texto.charAt(0).toUpperCase() + texto.slice(1)

// Corta o texto no limite, sem quebrar palavra, e coloca reticências
export const resume = (texto = '', limite) => {
  if (texto.length <= limite) return texto
  const corte = texto.slice(0, limite)
  return `${corte.slice(0, corte.lastIndexOf(' ')).replace(/[,.;:!?]$/, '')}...`
}

export const formataPreco = (valor) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor)

// "1 a 2 pessoas" -> "Serve: de 1 a 2 pessoas" | "1 pessoa" -> "Serve: 1 pessoa"
export const textoPorcao = (porcao = '') => (porcao.includes(' a ') ? `Serve: de ${porcao}` : `Serve: ${porcao}`)
