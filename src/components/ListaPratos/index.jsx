import { useCallback, useState } from 'react'

import Modal from '../Modal'
import Prato from '../Prato'
import { Container } from '../../styles'
import * as S from './styles'

const ListaPratos = ({ pratos }) => {
  const [pratoAberto, setPratoAberto] = useState(null)
  const fechar = useCallback(() => setPratoAberto(null), [])

  return (
    <S.Secao>
      <Container>
        <S.Lista>
          {pratos.map((prato) => (
            <Prato key={prato.id} {...prato} aoAbrir={() => setPratoAberto(prato)} />
          ))}
        </S.Lista>
      </Container>
      {pratoAberto && <Modal prato={pratoAberto} aoFechar={fechar} />}
    </S.Secao>
  )
}

export default ListaPratos
