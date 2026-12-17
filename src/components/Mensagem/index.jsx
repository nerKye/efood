import { Container } from '../../styles'
import * as S from './styles'

// Aviso centralizado usado para "carregando" e para erros
const Mensagem = ({ children, acao }) => (
  <Container>
    <S.Mensagem role="status">
      <p>{children}</p>
      {acao}
    </S.Mensagem>
  </Container>
)

export const BotaoMensagem = S.Botao

export default Mensagem
