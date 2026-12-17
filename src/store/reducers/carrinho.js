import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  itens: [],
  aberto: false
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
    },
    fechar: (state) => {
      state.aberto = false
    }
  }
})

export const { adicionar, remover, abrir, fechar } = carrinhoSlice.actions

// valor da compra: soma do preço de todos os produtos
export const selecionaTotal = (state) =>
  state.carrinho.itens.reduce((total, item) => total + item.preco, 0)

export default carrinhoSlice.reducer
