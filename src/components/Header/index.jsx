import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import Logo from '../Logo'
import { abrir } from '../../store/reducers/carrinho'
import { Container } from '../../styles'
import * as S from './styles'

const Header = () => {
  const dispatch = useDispatch()
  const quantidade = useSelector((state) => state.carrinho.itens.length)

  return (
    <S.Header>
      <Container>
        <S.Texto>
          <Link to="/">Restaurantes</Link>
        </S.Texto>
        <Link to="/" title="Página inicial do efood">
          <Logo />
        </Link>
        <S.Texto>
          <S.BotaoCarrinho type="button" onClick={() => dispatch(abrir())}>
            {quantidade} produto(s) no carrinho
          </S.BotaoCarrinho>
        </S.Texto>
      </Container>
    </S.Header>
  )
}

export default Header
