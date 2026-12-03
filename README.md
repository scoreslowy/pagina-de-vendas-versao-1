# Campaign Trailkeeper

Quero que você implemente o Meta Pixel diretamente no código da minha landing page.

Não quero apenas instruções ou exemplos. Quero a implementação real, funcional e integrada ao projeto.

1. INSTALAÇÃO DO META PIXEL

Criar a integração oficial do Meta Pixel utilizando o código base da Meta.

Criar uma variável de ambiente para armazenar o PIXEL_ID.

Inicializar o Pixel corretamente em todas as páginas necessárias.

Garantir que a inicialização aconteça apenas uma vez.

Implementar o evento PageView no carregamento da página.

2. EVENTOS
Implementar:

PageView: carregamento da landing page.

ViewContent: visualização do conteúdo principal.

CTA_Click: clique no botão principal.

VSL_Arrival: chegada efetiva à VSL.

Deixar InitiateCheckout e Purchase preparados para integração posterior com o checkout.

3. ATRIBUIÇÃO

Preservar UTMs e fbclid.

Capturar fbp e fbc quando disponíveis.

Preservar os parâmetros durante a navegação para a VSL.

Evitar perda de atribuição.

4. PERFORMANCE

Não bloquear a renderização da landing page.

Carregar o Pixel de maneira assíncrona.

Não prejudicar o Connect Rate.

Evitar scripts duplicados.

5. VALIDAÇÃO

Verificar se o Pixel está inicializando corretamente.

Verificar se os eventos estão disparando.

Corrigir erros de implementação.

Testar com Meta Pixel Helper e Gerenciador de Eventos.

6. ENTREGA
Após implementar, informe:

Arquivos modificados.

Onde inserir meu Pixel ID.
MEU PIXEL :1862617571416646

Como testar se está funcionando.

Quais eventos já estão ativos.

Não simule eventos e não declare que o Pixel está funcionando sem realizar os testes.

IMPORTANTE: faça as alterações diretamente no projeto existente, preservando o layout e a responsividade da landing page.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/12436b1f-ea23-4517-9843-f5a87e2b80a4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
