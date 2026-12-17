import { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import Confirmacao from '../Checkout/Confirmacao'
import Entrega, { entregaVazia } from '../Checkout/Entrega'
import Pagamento, { pagamentoVazio } from '../Checkout/Pagamento'
import { concluir, fechar, irPara, remover, selecionaTotal } from '../../store/reducers/carrinho'
import { formataPreco } from '../../utils'
import * as S from './styles'

const Carrinho = () => {
  const dispatch = useDispatch()
  const { itens, aberto, etapa } = useSelector((state) => state.carrinho)
  const total = useSelector(selecionaTotal)

  // os dados digitados ficam aqui para não se perderem ao voltar de uma etapa
  const [entrega, setEntrega] = useState(entregaVazia)
  const [pagamento, setPagamento] = useState(pagamentoVazio)

  const terminar = useCallback(() => {
    dispatch(concluir())
    setEntrega(entregaVazia)
    setPagamento(pagamentoVazio)
  }, [dispatch])

  // depois do pedido feito, fechar a lateral também conclui
  const fecharLateral = useCallback(() => {
    if (etapa === 'confirmacao') terminar()
    else dispatch(fechar())
  }, [etapa, terminar, dispatch])

  useEffect(() => {
    if (!aberto) return
    // fecha com Esc e trava a rolagem da página enquanto a lateral está aberta
    const teclaEsc = (e) => {
      if (e.key === 'Escape') fecharLateral()
    }
    document.addEventListener('keydown', teclaEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', teclaEsc)
      document.body.style.overflow = ''
    }
  }, [aberto, fecharLateral])

  if (!aberto) return null

  let conteudo
  if (etapa === 'entrega') {
    conteudo = <Entrega dados={entrega} setDados={setEntrega} />
  } else if (etapa === 'pagamento') {
    conteudo = <Pagamento dados={pagamento} setDados={setPagamento} entrega={entrega} />
  } else if (etapa === 'confirmacao') {
    conteudo = <Confirmacao aoConcluir={terminar} />
  } else {
    conteudo = (
      <>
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
        <S.Botao type="button" disabled={itens.length === 0} onClick={() => dispatch(irPara('entrega'))}>
          Continuar com a entrega
        </S.Botao>
      </>
    )
  }

  return (
    <S.Overlay onClick={fecharLateral}>
      <S.Lateral aria-label="Carrinho" onClick={(e) => e.stopPropagation()}>
        <S.Fechar type="button" onClick={fecharLateral} aria-label="Fechar carrinho">
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </S.Fechar>
        {conteudo}
      </S.Lateral>
    </S.Overlay>
  )
}

export default Carrinho
