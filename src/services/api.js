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
