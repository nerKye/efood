# efood

Projeto do curso Full Stack Designer (EBAC), feito a partir do layout do Figma.

**Ver funcionando:** https://nerkye.github.io/efood/

O site tem duas páginas:

- **Home** (`/`): lista de restaurantes com tipo de cozinha, nota e descrição
- **Perfil** (`/perfil/:id`): banner do restaurante e o cardápio com os pratos. Em "Mais detalhes" abre uma modal com a foto, a descrição completa, a porção e o preço do prato
- **Carrinho**: abre na lateral ao adicionar um prato ou ao clicar em "produto(s) no carrinho". Lista os pratos, permite remover cada um e mostra o valor total, que é a soma dos preços

Os restaurantes e os cardápios vêm por AJAX (`fetch`) da [API da EBAC](https://api-ebac.vercel.app/api/efood/restaurantes). Enquanto os dados chegam aparece um aviso de carregamento, e se a API falhar aparece uma mensagem com o botão "Tentar de novo".

## Tecnologias

- React 18 com Vite
- React Router para a navegação entre as páginas
- Styled Components para a estilização
- Redux Toolkit e React Redux para o carrinho

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

- `src/pages`: páginas Home e Perfil
- `src/components`: Hero, Header, Banner, Footer, Logo, Tag, Restaurante, ListaRestaurantes, Prato, ListaPratos, Modal, Carrinho e Mensagem, cada um com seu `styles.js`
- `src/services/api.js`: chamadas à API
- `src/store`: store do Redux e o slice do carrinho (`adicionar`, `remover`, `abrir`, `fechar` e o seletor do total)
- `src/utils.js`: formatação de preço, resumo de textos e outros ajudantes
- `src/styles.js`: cores, estilo global e o `Container`
