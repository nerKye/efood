import styled from 'styled-components'

import { breakpoints, cores, padraoTalheres } from '../../styles'

export const Hero = styled.header`
  background-color: ${cores.bege};
  background-image: ${padraoTalheres};
  padding: 40px 0;
  text-align: center;

  > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 138px;
  }

  @media (max-width: ${breakpoints.tablet}) {
    > div {
      gap: 64px;
    }
  }
`

export const Titulo = styled.h1`
  font-size: 36px;
  font-weight: 900;
  line-height: 42px;
  max-width: 540px;

  @media (max-width: ${breakpoints.tablet}) {
    font-size: 28px;
    line-height: 34px;
  }
`
