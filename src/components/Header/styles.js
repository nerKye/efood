import styled from 'styled-components'

import { breakpoints, cores, padraoTalheres } from '../../styles'

export const Header = styled.header`
  background-color: ${cores.bege};
  background-image: ${padraoTalheres};
  padding: 52px 0;

  > div {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  }

  @media (max-width: ${breakpoints.tablet}) {
    padding: 24px 0;

    > div {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 16px;
    }
  }
`

export const Texto = styled.span`
  font-size: 18px;
  font-weight: 900;

  a {
    text-decoration: none;
  }

  &:last-child {
    text-align: right;
  }

  @media (max-width: ${breakpoints.tablet}) {
    &:first-child {
      order: 2;
    }

    &:last-child {
      order: 3;
      text-align: center;
    }
  }
`

export const BotaoCarrinho = styled.button`
  border: none;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
`
