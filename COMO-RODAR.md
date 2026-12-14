# loja-frontend — como rodar

## 1. Deixe o backend rodando (terminal 1)
```
git clone https://github.com/brunoggomes/loja-backend-i4m26.git
cd loja-backend-i4m26
npm install
node loja.ts
```
Deve aparecer `back-end ok!`. Deixe esse terminal aberto.

## 2. Rode o frontend (terminal 2)
Descompacte o zip, entre na pasta e instale as dependências:
```
cd loja-frontend
npm install
ng serve
```
(Se o comando `ng` não existir, use `npx ng serve` ou `npm start`.)

Abra http://localhost:4200 no navegador.

## O que tem em src/app
- `produto.model.ts` — o formato de um produto (id, nome, marca, descricao, preco, foto, quantidade).
- `produto.service.ts` — classe de serviço que conversa com o backend usando HttpClient:
  `listarTodos()` faz GET /produtos e `buscarPorId(id)` faz GET /produtos/:id.
- `lista-produtos/` — componente que mostra todos os produtos. Cada card é um link para os detalhes.
- `detalhe-produto/` — componente que lê o `:id` da URL e busca aquele produto no backend.
- `app.routes.ts` — as rotas: `/produtos` mostra a lista e `/produtos/:id` mostra os detalhes.
- `app.html` — tem o `<router-outlet />`, onde o Angular insere o componente da rota.
- `app.config.ts` — liga as rotas, o HttpClient e o formato de moeda brasileiro.
