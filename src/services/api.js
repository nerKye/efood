// Dados dos restaurantes vindos da API da EBAC
const URL_API = 'https://api-ebac.vercel.app/api/efood/restaurantes'

async function buscar(url) {
  const resposta = await fetch(url)
  if (!resposta.ok) {
    const erro = new Error(`Erro ${resposta.status} ao buscar ${url}`)
    erro.status = resposta.status
    throw erro
  }
  return resposta.json()
}

export const buscarRestaurantes = () => buscar(URL_API)

export const buscarRestaurante = (id) => buscar(`${URL_API}/${id}`)

// Envia o pedido. A API responde { orderId } quando dá certo
export async function finalizarPedido(pedido) {
  const resposta = await fetch('https://api-ebac.vercel.app/api/efood/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pedido)
  })
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(dados.message || `Erro ${resposta.status}`)
  return dados
}
