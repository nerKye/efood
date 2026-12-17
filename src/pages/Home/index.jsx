import { useEffect, useState } from 'react'

import Hero from '../../components/Hero'
import ListaRestaurantes from '../../components/ListaRestaurantes'
import Mensagem, { BotaoMensagem } from '../../components/Mensagem'
import { buscarRestaurantes } from '../../services/api'

const Home = () => {
  const [restaurantes, setRestaurantes] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(false)

    buscarRestaurantes()
      .then((dados) => ativo && setRestaurantes(dados))
      .catch(() => ativo && setErro(true))
      .finally(() => ativo && setCarregando(false))

    // evita atualizar o estado se a página for trocada antes da resposta
    return () => {
      ativo = false
    }
  }, [tentativa])

  return (
    <>
      <Hero />
      {carregando && <Mensagem>Carregando restaurantes...</Mensagem>}
      {erro && (
        <Mensagem
          acao={
            <BotaoMensagem type="button" onClick={() => setTentativa((n) => n + 1)}>
              Tentar de novo
            </BotaoMensagem>
          }
        >
          Não foi possível carregar os restaurantes.
        </Mensagem>
      )}
      {!carregando && !erro && <ListaRestaurantes restaurantes={restaurantes} />}
    </>
  )
}

export default Home
