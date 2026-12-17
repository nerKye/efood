import { Link } from 'react-router-dom'

import Logo from '../Logo'
import { Container } from '../../styles'
import * as S from './styles'

const Hero = () => (
  <S.Hero>
    <Container>
      <Link to="/" title="Página inicial do efood">
        <Logo />
      </Link>
      <S.Titulo>Viva experiências gastronômicas no conforto da sua casa</S.Titulo>
    </Container>
  </S.Hero>
)

export default Hero
