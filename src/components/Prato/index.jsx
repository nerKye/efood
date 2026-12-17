import { foto } from '../../data/restaurantes'
import * as S from './styles'

const Prato = ({ nome, descricao, foto: imagem }) => (
  <S.Card>
    <S.Imagem src={foto(imagem, 608, 334)} alt={nome} loading="lazy" />
    <S.Titulo>{nome}</S.Titulo>
    <S.Descricao>{descricao}</S.Descricao>
    <S.Botao type="button">Adicionar ao carrinho</S.Botao>
  </S.Card>
)

export default Prato
