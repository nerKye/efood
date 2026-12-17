import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { fechar, remover, selecionaTotal } from '../../store/reducers/carrinho'
import { formataPreco } from '../../utils'
import * as S from './styles'

const Carrinho = () => {
  const dispatch = useDispatch()
  const { itens, aberto } = useSelector((state) => state.carrinho)
  const total = useSelector(selecionaTotal)

  useEffect(() => {
    if (!aberto) return
    // fecha com Esc e trava a rolagem da página enquanto o carrinho está aberto
    const teclaEsc = (e) => {
      if (e.key === 'Escape') dispatch(fechar())
    }
    document.addEventListener('keydown', teclaEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', teclaEsc)
      document.body.style.overflow = ''
    }
  }, [aberto, dispatch])

  if (!aberto) return null

  return (
    <S.Overlay onClick={() => dispatch(fechar())}>
      <S.Lateral aria-label="Carrinho" onClick={(e) => e.stopPropagation()}>
        <S.Fechar type="button" onClick={() => dispatch(fechar())} aria-label="Fechar carrinho">
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </S.Fechar>

        {itens.length === 0 ? (
          <S.Vazio>O carrinho está vazio. Escolha um prato e clique em "Adicionar ao carrinho".</S.Vazio>
        ) : (
          <>
            <S.Lista>
              {itens.map((item) => (
                <S.Item key={item.chave}>
                  <img src={item.foto} alt={item.nome} />
                  <div>
                    <h3>{item.nome}</h3>
                    <span>{formataPreco(item.preco)}</span>
                  </div>
                  <S.Lixeira
                    type="button"
                    onClick={() => dispatch(remover(item.chave))}
                    aria-label={`Remover ${item.nome} do carrinho`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
                    </svg>
                  </S.Lixeira>
                </S.Item>
              ))}
            </S.Lista>
            <S.Total>
              <span>Valor total</span>
              <span>{formataPreco(total)}</span>
            </S.Total>
          </>
        )}
        <S.Botao type="button" disabled={itens.length === 0}>
          Continuar com a entrega
        </S.Botao>
      </S.Lateral>
    </S.Overlay>
  )
}

export default Carrinho
