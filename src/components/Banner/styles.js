import styled from 'styled-components'

import { cores } from '../../styles'

export const Banner = styled.div`
  position: relative;
  height: 280px;
  background-image: url(${(props) => props.$imagem});
  background-size: cover;
  background-position: center;
  color: ${cores.branco};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
  }

  > div {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 24px 0 32px;
  }
`

export const Tipo = styled.p`
  font-size: 32px;
  font-weight: 100;
`

export const Nome = styled.h1`
  font-size: 32px;
  font-weight: 900;
`
