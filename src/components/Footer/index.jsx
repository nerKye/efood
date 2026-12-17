import { Link } from 'react-router-dom'

import Logo from '../Logo'
import { Container } from '../../styles'
import * as S from './styles'

// Ícones simples desenhados com SVG (traços no estilo Feather Icons)
const icones = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" />
    </>
  ),
  Facebook: <path d="M17 3h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  Twitter: (
    <path d="M22 4a10 10 0 0 1-2.9 1.4 4.1 4.1 0 0 0-7.2 2.8v.9A9.8 9.8 0 0 1 3.6 5s-3.6 8.2 4.6 11.8A10.7 10.7 0 0 1 1.8 18.6c8.2 4.6 18.2 0 18.2-10.5a4 4 0 0 0-.1-.8A7.1 7.1 0 0 0 22 4z" />
  )
}

const redes = [
  { nome: 'Instagram', link: 'https://www.instagram.com/' },
  { nome: 'Facebook', link: 'https://www.facebook.com/' },
  { nome: 'Twitter', link: 'https://twitter.com/' }
]

const Footer = () => (
  <S.Footer>
    <Container>
      <Link to="/" title="Página inicial do efood">
        <Logo />
      </Link>
      <S.Redes>
        {redes.map(({ nome, link }) => (
          <li key={nome}>
            <a href={link} target="_blank" rel="noreferrer" title={`efood no ${nome}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icones[nome]}
              </svg>
            </a>
          </li>
        ))}
      </S.Redes>
      <S.Aviso>
        A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela entrega, qualidade
        dos produtos é toda do estabelecimento contratado.
      </S.Aviso>
    </Container>
  </S.Footer>
)

export default Footer
