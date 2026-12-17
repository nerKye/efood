import { useState } from 'react'
import { useDispatch } from 'react-redux'

import Campo from './Campo'
import { irPara } from '../../store/reducers/carrinho'
import { mascaraCep, soNumeros } from '../../utils'
import * as S from './styles'

export const entregaVazia = { receiver: '', description: '', city: '', zipCode: '', number: '', complement: '' }

const valida = (dados) => {
  const erros = {}
  if (dados.receiver.trim().length < 3) erros.receiver = 'Informe o nome de quem vai receber.'
  if (dados.description.trim().length < 3) erros.description = 'Informe o endereço.'
  if (dados.city.trim().length < 2) erros.city = 'Informe a cidade.'
  if (dados.zipCode.replace(/\D/g, '').length !== 8) erros.zipCode = 'CEP com 8 números.'
  if (!dados.number) erros.number = 'Informe o número.'
  return erros
}

const Entrega = ({ dados, setDados }) => {
  const dispatch = useDispatch()
  const [erros, setErros] = useState({})

  const altera = (campo, valor) => {
    setDados({ ...dados, [campo]: valor })
    setErros({ ...erros, [campo]: undefined })
  }

  const continuar = (e) => {
    e.preventDefault()
    const encontrados = valida(dados)
    setErros(encontrados)
    if (Object.keys(encontrados).length === 0) dispatch(irPara('pagamento'))
  }

  return (
    <>
      <S.Titulo>Entrega</S.Titulo>
      <S.Form onSubmit={continuar} noValidate>
        <Campo rotulo="Quem irá receber" value={dados.receiver} erro={erros.receiver} onChange={(e) => altera('receiver', e.target.value)} autoComplete="name" />
        <Campo rotulo="Endereço" value={dados.description} erro={erros.description} onChange={(e) => altera('description', e.target.value)} autoComplete="street-address" />
        <Campo rotulo="Cidade" value={dados.city} erro={erros.city} onChange={(e) => altera('city', e.target.value)} autoComplete="address-level2" />
        <S.Linha>
          <Campo rotulo="CEP" value={dados.zipCode} erro={erros.zipCode} onChange={(e) => altera('zipCode', mascaraCep(e.target.value))} inputMode="numeric" autoComplete="postal-code" />
          <Campo rotulo="Número" value={dados.number} erro={erros.number} onChange={(e) => altera('number', soNumeros(e.target.value, 6))} inputMode="numeric" />
        </S.Linha>
        <Campo rotulo="Complemento (opcional)" value={dados.complement} onChange={(e) => altera('complement', e.target.value)} />
        <S.Botoes>
          <S.Botao type="submit">Continuar com o pagamento</S.Botao>
          <S.Botao type="button" onClick={() => dispatch(irPara('carrinho'))}>
            Voltar para o carrinho
          </S.Botao>
        </S.Botoes>
      </S.Form>
    </>
  )
}

export default Entrega
