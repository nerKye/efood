import styled from 'styled-components'

import { cores } from '../../styles'

export const Footer = styled.footer`
  background-color: ${cores.bege};
  padding: 40px 0;
  text-align: center;

  > div {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`

export const Redes = styled.ul`
  display: flex;
  gap: 8px;
  margin-top: 32px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: ${cores.salmao};
    color: ${cores.bege};
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.8;
    }
  }
`

export const Aviso = styled.p`
  font-size: 10px;
  line-height: 12px;
  max-width: 480px;
  margin-top: 80px;
`
