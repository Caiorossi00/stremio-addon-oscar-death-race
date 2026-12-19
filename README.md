# Oscar Death Race

Add-on do Stremio com um catálogo dos filmes do Oscar 2027, filtrável por categoria.
Não hospeda vídeos, torrents nem imagens.

## Como rodar

Requer Node.js (desenvolvido com a versão 24).

```bash
npm install
npm start
```

Use `npm run dev` para reiniciar o servidor a cada alteração no código.
Para usar outra porta: `PORT=7002 npm start`.

## Como instalar no Stremio

1. Deixe o servidor rodando.
2. No Stremio, abra **Add-ons** e escolha a opção de adicionar por URL.
3. Cole `http://127.0.0.1:7001/manifest.json` e confirme a instalação.
4. Em **Descobrir**, escolha **Filmes**, o catálogo **Oscar 2027** e a categoria.

Ao mudar o manifesto ou as categorias, remova e reinstale o add-on.

## Como adicionar filmes

Edite `data/movies.json`. Cada filme aparece uma vez, com todas as suas categorias:

```json
{
  "id": "tt0000000",
  "type": "movie",
  "name": "Nome do filme",
  "releaseInfo": "2026",
  "poster": "https://images.metahub.space/poster/medium/tt0000000/img",
  "categories": ["best-picture", "best-sound"],
  "status": "prediction"
}
```

- Os ids das categorias estão em `data/categories.json`.
- `poster` é a URL da imagem; troque-a se o Metahub não tiver o pôster.
- `status` é só uma anotação interna e não aparece no Stremio.
- Rode `npm test` para conferir o cadastro e reinicie o servidor.
