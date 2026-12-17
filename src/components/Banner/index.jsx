import { Container } from '../../styles'
import { capitaliza } from '../../utils'
import * as S from './styles'

const Banner = ({ titulo, tipo, capa }) => (
  <S.Banner $imagem={capa}>
    <Container>
      <S.Tipo>{capitaliza(tipo)}</S.Tipo>
      <S.Nome>{titulo}</S.Nome>
    </Container>
  </S.Banner>
)

export default Banner
