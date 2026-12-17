import { foto } from '../../data/restaurantes'
import { Container } from '../../styles'
import * as S from './styles'

const Banner = ({ nome, tipo, capa }) => (
  <S.Banner $imagem={foto(capa, 1600, 560)}>
    <Container>
      <S.Tipo>{tipo}</S.Tipo>
      <S.Nome>{nome}</S.Nome>
    </Container>
  </S.Banner>
)

export default Banner
