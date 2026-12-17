import styled from 'styled-components'

import { breakpoints, cores } from '../../styles'

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: rgba(0, 0, 0, 0.73);
`

export const Conteudo = styled.div`
  position: relative;
  width: 100%;
  max-width: 1024px;
  max-height: 100%;
  overflow-y: auto;
  display: flex;
  gap: 24px;
  padding: 32px;
  background-color: ${cores.salmao};
  color: ${cores.branco};

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    padding: 40px 16px 24px;
  }
`

export const Imagem = styled.img`
  flex-shrink: 0;
  width: 280px;
  height: 280px;
  object-fit: cover;

  @media (max-width: ${breakpoints.tablet}) {
    width: 100%;
    height: 220px;
  }
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`

export const Titulo = styled.h2`
  font-size: 18px;
  font-weight: 900;
`

export const Texto = styled.p`
  font-size: 14px;
  line-height: 22px;
`

export const Botao = styled.button`
  border: none;
  background-color: ${cores.bege};
  color: ${cores.salmao};
  font-size: 14px;
  font-weight: 700;
  padding: 4px 7px;
  cursor: pointer;
`

export const Fechar = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border: none;
  background: none;
  color: ${cores.branco};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`
