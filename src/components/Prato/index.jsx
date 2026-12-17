import { resume } from '../../utils'
import * as S from './styles'

const Prato = ({ nome, descricao, foto, aoAbrir }) => (
  <S.Card>
    <S.Imagem src={foto} alt={nome} loading="lazy" />
    <S.Titulo>{nome}</S.Titulo>
    <S.Descricao>{resume(descricao, 160)}</S.Descricao>
    <S.Botao type="button" onClick={aoAbrir}>
      Mais detalhes
    </S.Botao>
  </S.Card>
)

export default Prato
