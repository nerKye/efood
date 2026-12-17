# efood

Projeto do curso Full Stack Designer (EBAC), feito a partir do layout do Figma.

**Ver funcionando:** https://nerkye.github.io/efood/

O site tem duas páginas:

- **Home** (`/`): lista de restaurantes com tipo de cozinha, nota e descrição
- **Perfil** (`/perfil/:id`): banner do restaurante e o cardápio com os pratos

## Tecnologias

- React 18 com Vite
- React Router para a navegação entre as páginas
- Styled Components para a estilização

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

- `src/pages`: páginas Home e Perfil
- `src/components`: Hero, Header, Banner, Footer, Logo, Tag, Restaurante, ListaRestaurantes, Prato e ListaPratos, cada um com seu `styles.js`
- `src/data/restaurantes.js`: dados dos restaurantes e dos cardápios
- `src/styles.js`: cores, estilo global e o `Container`

As fotos são do [Unsplash](https://unsplash.com).
