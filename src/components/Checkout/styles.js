import styled from 'styled-components'

import { cores } from '../../styles'

export const Titulo = styled.h2`
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 16px;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const Linha = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.$colunas || '1fr 1fr'};
  gap: 34px;
`

export const Grupo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
`

export const Campo = styled.input`
  width: 100%;
  min-width: 0;
  height: 32px;
  padding: 0 8px;
  border: none;
  background-color: ${cores.bege};
  color: #4b4b4b;
  font-size: 14px;
  font-weight: 700;
  box-shadow: ${(props) => (props.$erro ? 'inset 0 0 0 2px #8b1c1c' : 'none')};

  &:focus {
    outline: 2px solid ${cores.branco};
  }
`

export const Erro = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: ${cores.branco};
`

export const Botoes = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
`

export const Botao = styled.button`
  width: 100%;
  border: none;
  padding: 4px;
  background-color: ${cores.bege};
  color: ${cores.salmao};
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`

export const Texto = styled.p`
  font-size: 14px;
  line-height: 22px;

  & + & {
    margin-top: 22px;
  }
`

export const AvisoErro = styled.p`
  font-size: 14px;
  font-weight: 700;
  background-color: ${cores.bege};
  color: #8b1c1c;
  padding: 8px;
`
