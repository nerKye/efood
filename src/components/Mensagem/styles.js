import styled from 'styled-components'

import { cores } from '../../styles'

export const Mensagem = styled.div`
  padding: 80px 0 120px;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  color: ${cores.salmao};

  p + * {
    margin-top: 16px;
  }
`

export const Botao = styled.button`
  border: none;
  background-color: ${cores.salmao};
  color: ${cores.bege};
  font-size: 14px;
  font-weight: 700;
  padding: 6px 12px;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
`
