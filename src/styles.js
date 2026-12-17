import styled, { createGlobalStyle } from 'styled-components'

export const cores = {
  salmao: '#E66767',
  bege: '#FFEBD9',
  fundo: '#FFF8F2',
  branco: '#FFFFFF',
  amarelo: '#FFB930'
}

export const breakpoints = {
  desktop: '1024px',
  tablet: '768px'
}

// Padrão de talheres usado no fundo do cabeçalho
const talheres = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56">
    <g fill="none" stroke="${cores.salmao}" stroke-width="1.6" stroke-linecap="round" opacity="0.14">
      <path d="M16 10v9M13 10v6a3 3 0 0 0 6 0v-6M16 19v14"/>
      <path d="M40 23c-3 0-4-4-4-8s2-6 4-6v24"/>
    </g>
  </svg>`
)

export const padraoTalheres = `url("data:image/svg+xml,${talheres}")`

export const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Roboto, sans-serif;
    list-style: none;
  }

  body {
    background-color: ${cores.fundo};
    color: ${cores.salmao};
  }

  a {
    color: inherit;
  }

  img {
    display: block;
  }
`

export const Container = styled.div`
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: ${breakpoints.desktop}) {
    max-width: 90%;
  }
`
