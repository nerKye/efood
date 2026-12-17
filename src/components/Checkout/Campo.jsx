import { useId } from 'react'

import * as S from './styles'

// Label + input + mensagem de erro, usado em todos os campos do checkout
const Campo = ({ rotulo, erro, ...props }) => {
  const id = useId()

  return (
    <S.Grupo>
      <label htmlFor={id}>{rotulo}</label>
      <S.Campo
        id={id}
        $erro={erro}
        aria-invalid={Boolean(erro)}
        aria-describedby={erro ? `${id}-erro` : undefined}
        {...props}
      />
      {erro && <S.Erro id={`${id}-erro`}>{erro}</S.Erro>}
    </S.Grupo>
  )
}

export default Campo
