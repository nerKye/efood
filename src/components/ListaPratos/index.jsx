import Prato from '../Prato'
import { Container } from '../../styles'
import * as S from './styles'

const ListaPratos = ({ pratos }) => (
  <S.Secao>
    <Container>
      <S.Lista>
        {pratos.map((prato) => (
          <Prato key={prato.id} {...prato} />
        ))}
      </S.Lista>
    </Container>
  </S.Secao>
)

export default ListaPratos
