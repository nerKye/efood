import { createSlice, nanoid } from '@reduxjs/toolkit'

// etapas da lateral: 'carrinho' -> 'entrega' -> 'pagamento' -> 'confirmacao'
const initialState = {
  itens: [],
  aberto: false,
  etapa: 'carrinho',
  pedido: null
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    // o mesmo prato pode entrar mais de uma vez, então cada item ganha uma chave própria
    adicionar: {
      reducer: (state, action) => {
        state.itens.push(action.payload)
      },
      prepare: (prato) => ({
        payload: { chave: nanoid(), id: prato.id, nome: prato.nome, foto: prato.foto, preco: prato.preco }
      })
    },
    remover: (state, action) => {
      state.itens = state.itens.filter((item) => item.chave !== action.payload)
    },
    abrir: (state) => {
      state.aberto = true
      if (state.etapa !== 'confirmacao') state.etapa = 'carrinho'
    },
    fechar: (state) => {
      state.aberto = false
    },
    irPara: (state, action) => {
      state.etapa = action.payload
    },
    // guarda o número do pedido que a API devolveu e mostra a confirmação
    pedidoRealizado: (state, action) => {
      state.pedido = action.payload
      state.etapa = 'confirmacao'
    },
    // depois de concluir, o carrinho volta ao começo
    concluir: () => initialState
  }
})

export const { adicionar, remover, abrir, fechar, irPara, pedidoRealizado, concluir } = carrinhoSlice.actions

// valor da compra: soma do preço de todos os produtos
export const selecionaTotal = (state) =>
  state.carrinho.itens.reduce((total, item) => total + item.preco, 0)

export default carrinhoSlice.reducer
