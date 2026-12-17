import { Link } from 'react-router-dom'

import Logo from '../Logo'
import { Container } from '../../styles'
import * as S from './styles'

const Header = () => (
  <S.Header>
    <Container>
      <S.Texto>
        <Link to="/">Restaurantes</Link>
      </S.Texto>
      <Link to="/" title="Página inicial do efood">
        <Logo />
      </Link>
      <S.Texto>0 produto(s) no carrinho</S.Texto>
    </Container>
  </S.Header>
)

export default Header
