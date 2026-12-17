import styled from 'styled-components'

import { cores } from '../../styles'

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  justify-content: flex-end;
  background-color: rgba(0, 0, 0, 0.73);
`

export const Lateral = styled.aside`
  position: relative;
  width: 100%;
  max-width: 360px;
  height: 100%;
  overflow-y: auto;
  padding: 32px 8px;
  background-color: ${cores.salmao};
  color: ${cores.bege};
`

export const Fechar = styled.button`
  position: absolute;
  top: 6px;
  right: 8px;
  width: 24px;
  height: 24px;
  border: none;
  background: none;
  color: ${cores.bege};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const Lista = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Item = styled.li`
  position: relative;
  display: flex;
  gap: 8px;
  padding: 8px 8px 12px;
  background-color: ${cores.bege};
  color: ${cores.salmao};

  img {
    flex-shrink: 0;
    width: 80px;
    height: 80px;
    object-fit: cover;
  }

  h3 {
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
    padding-right: 16px;
  }

  span {
    font-size: 14px;
  }
`

export const Lixeira = styled.button`
  position: absolute;
  right: 8px;
  bottom: 8px;
  width: 16px;
  height: 16px;
  border: none;
  background: none;
  color: ${cores.salmao};
  cursor: pointer;
`

export const Total = styled.p`
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 700;
  margin: 40px 0 16px;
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
    cursor: not-allowed;
  }
`

export const Vazio = styled.p`
  font-size: 14px;
  line-height: 22px;
  text-align: center;
  padding: 0 16px;
`
