import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'

import { abrir, adicionar } from '../../store/reducers/carrinho'
import { formataPreco, textoPorcao } from '../../utils'
import * as S from './styles'

const Modal = ({ prato, aoFechar }) => {
  const dispatch = useDispatch()
  const botaoFechar = useRef(null)

  useEffect(() => {
    // fecha com Esc, trava a rolagem da página e leva o foco para o botão de fechar
    const teclaEsc = (e) => {
      if (e.key === 'Escape') aoFechar()
    }
    document.addEventListener('keydown', teclaEsc)
    document.body.style.overflow = 'hidden'
    botaoFechar.current?.focus()

    return () => {
      document.removeEventListener('keydown', teclaEsc)
      document.body.style.overflow = ''
    }
  }, [aoFechar])

  // coloca o prato no carrinho, fecha a modal e mostra o carrinho
  const adicionarAoCarrinho = () => {
    dispatch(adicionar(prato))
    aoFechar()
    dispatch(abrir())
  }

  return (
    <S.Overlay onClick={aoFechar}>
      <S.Conteudo
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <S.Fechar type="button" ref={botaoFechar} onClick={aoFechar} aria-label="Fechar">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </S.Fechar>
        <S.Imagem src={prato.foto} alt={prato.nome} />
        <S.Info>
          <S.Titulo id="modal-titulo">{prato.nome}</S.Titulo>
          <S.Texto>{prato.descricao}</S.Texto>
          <S.Texto>{textoPorcao(prato.porcao)}</S.Texto>
          <S.Botao type="button" onClick={adicionarAoCarrinho}>
            Adicionar ao carrinho - {formataPreco(prato.preco)}
          </S.Botao>
        </S.Info>
      </S.Conteudo>
    </S.Overlay>
  )
}

export default Modal
