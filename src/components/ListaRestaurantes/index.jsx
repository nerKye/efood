import Restaurante from '../Restaurante'
import { Container } from '../../styles'
import * as S from './styles'

const ListaRestaurantes = ({ restaurantes }) => (
  <S.Secao>
    <Container>
      <S.Lista>
        {restaurantes.map((restaurante) => (
          <Restaurante key={restaurante.id} {...restaurante} />
        ))}
      </S.Lista>
    </Container>
  </S.Secao>
)

export default ListaRestaurantes
