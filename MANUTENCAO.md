# Publicação e manutenção

## GitHub Pages

1. Envie o conteúdo do ZIP para a raiz do branch padrão de `VandalsEmpire/GEVP-Web`, incluindo `.github` e `.nojekyll`.
2. Confira se **Issues** está habilitado em **Settings → General → Features**. Os dois formulários ficam em `.github/ISSUE_TEMPLATE/` no branch padrão.
3. Em **Settings → Pages**, selecione **Deploy from a branch**. Escolha o branch padrão e **/(root)**.
4. Quando a publicação terminar, abra o endereço mostrado em **Settings → Pages**. Confira o link do rodapé e os dois formulários na página **Sobre**.

Se o repositório mudar de endereço, atualize o identificador `github-repository` em `index.html` e os links do README.

## Catálogo

Abra `index.html` no navegador para testar localmente. O site funciona sem instalação nem compilação.

O arquivo `catalogo-guia.js` reúne as 791 referências extraídas das 40 seções da revisão recebida em novembro de 2026, em ordem de leitura. O catálogo também mantém 20 fichas exclusivas da edição anterior, com o status “Exclusivo da edição anterior”. Cada ficha registra a seção e a página do PDF correspondente. Os endereços foram transcritos da fonte e sua disponibilidade não foi auditada.

Edite `catalogo-local.js` para acrescentar fichas da Biblioteca ou dos Apêndices. Use `biblioteca` ou `apendices` no campo `colecao` e confira cada ficha na coleção e na busca. O índice de autores é gerado a partir do campo `autor`.

O arquivo `catalogo-dazibao.js` mantém a lista do Grande Dazibao em uma ala própria. Cada ficha usa o título e o endereço da publicação original; o campo `download` só aparece quando há um PDF correspondente na coleção do Internet Archive. A lista atual foi montada a partir do índice local e conferida com os arquivos da coleção em 14 de dezembro de 2026.

O PDF fornecido está em `guia-de-estudos.pdf` e pode ser baixado pelo site.

## Grupos de apêndices

Para inserir uma ficha nova em um grupo, use `colecao: "apendices"` em `catalogo-local.js` e inclua um dos campos abaixo:

- `grupo: "revisionismo-cubano"` para **Revisionismo cubano**.
- `grupo: "textos-de-dimitrov"` para **Textos de Dimitrov**.

As fichas sem grupo aparecem em **Outros apêndices**. Cadastre nos Apêndices somente obras ou edições que ainda não constam do Guia de estudos.


## Identificação da edição do Guia

Atualize `guia-de-estudos.pdf` e `catalogo-guia.js` juntos. Nas fichas do Guia, use `edicao` para identificar o PDF usado e indique a página dessa mesma edição. Use `edicaoStatus` para marcar inclusões com “Adicionado posteriormente” ou mudanças de referência com “Referência atualizada na revisão”. A versão exibida na abertura do Guia e o histórico ficam em `app.js`.

A edição anterior continua disponível em `guia-de-estudos-edicao-anterior.pdf`. Preserve esse arquivo junto das fichas que remetem às suas páginas.
