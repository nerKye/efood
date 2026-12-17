import styled from 'styled-components'

import { breakpoints } from '../../styles'

export const Secao = styled.section`
  padding: 56px 0 120px;
`

export const Lista = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`
