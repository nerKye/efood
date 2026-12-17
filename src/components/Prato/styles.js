import styled from 'styled-components'

import { cores } from '../../styles'

export const Card = styled.li`
  display: flex;
  flex-direction: column;
  background-color: ${cores.salmao};
  color: ${cores.bege};
  padding: 8px;
`

export const Imagem = styled.img`
  width: 100%;
  height: 167px;
  object-fit: cover;
`

export const Titulo = styled.h3`
  font-size: 16px;
  font-weight: 900;
  margin: 8px 0;
`

export const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 8px;
`

export const Botao = styled.button`
  margin-top: auto;
  width: 100%;
  border: none;
  background-color: ${cores.bege};
  color: ${cores.salmao};
  font-size: 14px;
  font-weight: 700;
  padding: 4px;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`
