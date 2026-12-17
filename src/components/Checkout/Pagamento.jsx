import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import Campo from './Campo'
import { irPara, pedidoRealizado, selecionaTotal } from '../../store/reducers/carrinho'
import { finalizarPedido } from '../../services/api'
import { formataPreco, mascaraCartao, soNumeros } from '../../utils'
import * as S from './styles'

export const pagamentoVazio = { name: '', number: '', code: '', month: '', year: '' }

const valida = (dados) => {
  const erros = {}
  const hoje = new Date()
  const mes = Number(dados.month)
  const ano = Number(dados.year)

  if (dados.name.trim().length < 3) erros.name = 'Informe o nome impresso no cartão.'
  if (dados.number.replace(/\D/g, '').length !== 16) erros.number = 'O cartão tem 16 números.'
  if (dados.code.length !== 3) erros.code = '3 números.'
  if (mes < 1 || mes > 12) erros.month = 'Mês de 1 a 12.'
  if (dados.year.length !== 4 || ano < hoje.getFullYear()) erros.year = 'Ano inválido.'
  else if (ano === hoje.getFullYear() && mes && mes < hoje.getMonth() + 1) erros.month = 'Cartão vencido.'
  return erros
}

const Pagamento = ({ dados, setDados, entrega }) => {
  const dispatch = useDispatch()
  const itens = useSelector((state) => state.carrinho.itens)
  const total = useSelector(selecionaTotal)
  const [erros, setErros] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [falha, setFalha] = useState('')

  const altera = (campo, valor) => {
    setDados({ ...dados, [campo]: valor })
    setErros({ ...erros, [campo]: undefined })
  }

  const finalizar = async (e) => {
    e.preventDefault()
    const encontrados = valida(dados)
    setErros(encontrados)
    if (Object.keys(encontrados).length) return

    // monta o corpo do POST no formato que a API espera
    const pedido = {
      products: itens.map((item) => ({ id: item.id, price: item.preco })),
      delivery: {
        receiver: entrega.receiver.trim(),
        address: {
          description: entrega.description.trim(),
          city: entrega.city.trim(),
          zipCode: entrega.zipCode,
          number: Number(entrega.number),
          complement: entrega.complement.trim()
        }
      },
      payment: {
        card: {
          name: dados.name.trim(),
          number: dados.number,
          code: Number(dados.code),
          expires: { month: Number(dados.month), year: Number(dados.year) }
        }
      }
    }

    setEnviando(true)
    setFalha('')
    try {
      const resposta = await finalizarPedido(pedido)
      dispatch(pedidoRealizado(resposta.orderId))
    } catch (erro) {
      setFalha(`Não foi possível finalizar o pedido (${erro.message}). Tente de novo.`)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <>
      <S.Titulo>Pagamento - Valor a pagar {formataPreco(total)}</S.Titulo>
      <S.Form onSubmit={finalizar} noValidate>
        <Campo rotulo="Nome no cartão" value={dados.name} erro={erros.name} onChange={(e) => altera('name', e.target.value)} autoComplete="cc-name" />
        <S.Linha $colunas="1fr 87px">
          <Campo rotulo="Número do cartão" value={dados.number} erro={erros.number} onChange={(e) => altera('number', mascaraCartao(e.target.value))} inputMode="numeric" autoComplete="cc-number" />
          <Campo rotulo="CVV" value={dados.code} erro={erros.code} onChange={(e) => altera('code', soNumeros(e.target.value, 3))} inputMode="numeric" autoComplete="cc-csc" />
        </S.Linha>
        <S.Linha>
          <Campo rotulo="Mês de vencimento" value={dados.month} erro={erros.month} onChange={(e) => altera('month', soNumeros(e.target.value, 2))} inputMode="numeric" autoComplete="cc-exp-month" />
          <Campo rotulo="Ano de vencimento" value={dados.year} erro={erros.year} onChange={(e) => altera('year', soNumeros(e.target.value, 4))} inputMode="numeric" autoComplete="cc-exp-year" />
        </S.Linha>
        {falha && <S.AvisoErro role="alert">{falha}</S.AvisoErro>}
        <S.Botoes>
          <S.Botao type="submit" disabled={enviando}>
            {enviando ? 'Finalizando...' : 'Finalizar pagamento'}
          </S.Botao>
          <S.Botao type="button" onClick={() => dispatch(irPara('entrega'))} disabled={enviando}>
            Voltar para a edição de endereço
          </S.Botao>
        </S.Botoes>
      </S.Form>
    </>
  )
}

export default Pagamento
