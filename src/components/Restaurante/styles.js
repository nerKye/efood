import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { cores } from '../../styles'

export const Card = styled.li`
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: ${cores.branco};
  border: 1px solid ${cores.salmao};
`

export const Imagem = styled.img`
  width: 100%;
  height: 217px;
  object-fit: cover;
`

export const Tags = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
`

export const Conteudo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 8px 8px 12px;
`

export const Topo = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;

  h2 {
    font-size: inherit;
  }
`

export const Nota = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
`

export const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin: 16px 0;
`

export const Botao = styled(Link)`
  margin-top: auto;
  background-color: ${cores.salmao};
  color: ${cores.bege};
  font-size: 14px;
  font-weight: 700;
  padding: 4px 6px;
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`
