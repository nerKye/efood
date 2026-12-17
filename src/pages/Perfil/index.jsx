import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'

import Banner from '../../components/Banner'
import Header from '../../components/Header'
import ListaPratos from '../../components/ListaPratos'
import restaurantes from '../../data/restaurantes'

const Perfil = () => {
  const { id } = useParams()
  const restaurante = restaurantes.find((item) => item.id === Number(id))

  useEffect(() => {
    document.title = restaurante ? `${restaurante.nome} | efood` : 'efood'
    return () => {
      document.title = 'efood'
    }
  }, [restaurante])

  // endereço de um restaurante que não existe volta para a home
  if (!restaurante) return <Navigate to="/" replace />

  return (
    <>
      <Header />
      <Banner nome={restaurante.nome} tipo={restaurante.tipo} capa={restaurante.capa} />
      <ListaPratos pratos={restaurante.cardapio} />
    </>
  )
}

export default Perfil
