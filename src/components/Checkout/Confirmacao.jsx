import { useSelector } from 'react-redux'

import * as S from './styles'

const Confirmacao = ({ aoConcluir }) => {
  const pedido = useSelector((state) => state.carrinho.pedido)

  return (
    <>
      <S.Titulo>Pedido realizado - {pedido}</S.Titulo>
      <S.Texto>
        Estamos felizes em informar que seu pedido já está em processo de preparação e, em breve, será entregue no
        endereço fornecido.
      </S.Texto>
      <S.Texto>
        Gostaríamos de ressaltar que nossos entregadores não estão autorizados a realizar cobranças extras.
      </S.Texto>
      <S.Texto>
        Lembre-se da importância de higienizar as mãos após o recebimento do pedido, garantindo assim sua segurança e
        bem-estar durante a refeição.
      </S.Texto>
      <S.Texto>Esperamos que desfrute de uma deliciosa e agradável experiência gastronômica. Bom apetite!</S.Texto>
      <S.Botoes>
        <S.Botao type="button" onClick={aoConcluir}>
          Concluir
        </S.Botao>
      </S.Botoes>
    </>
  )
}

export default Confirmacao
