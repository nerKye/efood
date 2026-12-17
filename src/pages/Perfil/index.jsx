import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import Banner from '../../components/Banner'
import Header from '../../components/Header'
import ListaPratos from '../../components/ListaPratos'
import Mensagem, { BotaoMensagem } from '../../components/Mensagem'
import { buscarRestaurante } from '../../services/api'

const Perfil = () => {
  const { id } = useParams()
  const [restaurante, setRestaurante] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(null)

    buscarRestaurante(id)
      .then((dados) => ativo && setRestaurante(dados))
      .catch((e) => ativo && setErro(e.status === 404 ? 'naoEncontrado' : 'falha'))
      .finally(() => ativo && setCarregando(false))

    return () => {
      ativo = false
    }
  }, [id, tentativa])

  useEffect(() => {
    document.title = restaurante ? `${restaurante.titulo} | efood` : 'efood'
    return () => {
      document.title = 'efood'
    }
  }, [restaurante])

  let conteudo
  if (carregando) {
    conteudo = <Mensagem>Carregando cardápio...</Mensagem>
  } else if (erro === 'naoEncontrado') {
    conteudo = (
      <Mensagem acao={<BotaoMensagem as={Link} to="/">Ver todos os restaurantes</BotaoMensagem>}>
        Restaurante não encontrado.
      </Mensagem>
    )
  } else if (erro) {
    conteudo = (
      <Mensagem
        acao={
          <BotaoMensagem type="button" onClick={() => setTentativa((n) => n + 1)}>
            Tentar de novo
          </BotaoMensagem>
        }
      >
        Não foi possível carregar o cardápio.
      </Mensagem>
    )
  } else {
    conteudo = (
      <>
        <Banner titulo={restaurante.titulo} tipo={restaurante.tipo} capa={restaurante.capa} />
        <ListaPratos pratos={restaurante.cardapio} />
      </>
    )
  }

  return (
    <>
      <Header />
      {conteudo}
    </>
  )
}

export default Perfil
