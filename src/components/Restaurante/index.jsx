import Tag from '../Tag'
import { cores } from '../../styles'
import { capitaliza, resume } from '../../utils'
import * as S from './styles'

const Estrela = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
    <path fill={cores.amarelo} d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" />
  </svg>
)

const Restaurante = ({ id, titulo, tipo, destacado, avaliacao, capa, descricao }) => (
  <S.Card>
    <S.Imagem src={capa} alt={titulo} loading="lazy" />
    <S.Tags>
      {destacado && <Tag>Destaque da semana</Tag>}
      <Tag>{capitaliza(tipo)}</Tag>
    </S.Tags>
    <S.Conteudo>
      <S.Topo>
        <h2>{titulo}</h2>
        <S.Nota>
          {avaliacao.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}
          <Estrela />
        </S.Nota>
      </S.Topo>
      <S.Descricao>{resume(descricao, 250)}</S.Descricao>
      <S.Botao to={`/perfil/${id}`}>Saiba mais</S.Botao>
    </S.Conteudo>
  </S.Card>
)

export default Restaurante
