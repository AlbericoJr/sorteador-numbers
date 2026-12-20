# Numbers - Sorteador de Números

Aplicação web para gerar números aleatórios a partir de um intervalo personalizado. O projeto oferece uma interface responsiva, resultados animados e validação clara de entradas, utilizando HTML, CSS e JavaScript puros.

<div align="center">
  <img src="./assets/img/print.png" alt="Prévia da interface do sorteador Numbers" width="100%">
</div>

## Visão geral

O **Numbers** permite definir:

- Quantidade de números desejada
- Valor mínimo e máximo do intervalo
- Sorteios com números únicos ou com repetições

Após o sorteio, os resultados são apresentados em uma tela dedicada, com opção de repetir a ação ou alterar as configurações.

## Funcionalidades

- Sorteio aleatório com `Crypto.getRandomValues`
- Opção para impedir números repetidos
- Validação de quantidade, intervalo e capacidade disponível
- Suporte a até 100 números por sorteio
- Exibição animada dos resultados
- Respeito à preferência de movimento reduzido
- Interface responsiva e acessível
- Feedback em tela por meio de mensagens de validação e região live
- Nenhuma dependência externa ou etapa de build

## Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=323330)

- **HTML5** para estrutura semântica
- **CSS3** para design responsivo, componentes e animações
- **JavaScript** para validação, sorteio e interações
- **Web Crypto API** para geração aleatória segura
- **Web Animations API** para a revelação dos números

## Como executar

Não é necessário instalar pacotes ou executar um processo de build.

1. Faça o download ou clone este repositório.
2. Abra o arquivo `index.html` diretamente no navegador.

Para uma execução local mais próxima de produção, utilize uma extensão de servidor estático ou execute o comando abaixo a partir da raiz do projeto:

```bash
npx serve .
```

Depois, acesse a URL exibida no terminal.

## Estrutura do projeto

```text
sorteador-numbers/
├── assets/
│   ├── img/
│   │   └── print.png
│   └── favicon.svg
├── css/
│   ├── styles.css
│   └── tokens.css
├── js/
│   ├── draw.js
│   ├── main.js
│   └── motion.js
├── index.html
└── README.md
```

## Organização da aplicação

- `index.html` contém a estrutura da página e os componentes visuais.
- `css/tokens.css` concentra variáveis de cores, tipografia, espaçamento e animação.
- `css/styles.css` define o layout, os componentes e o comportamento responsivo.
- `js/draw.js` implementa a geração dos números e as regras do sorteio.
- `js/main.js` gerencia o formulário, validações e troca de telas.
- `js/motion.js` controla as animações dos resultados e a preferência por movimento reduzido.

## Destaques técnicos

- Geração uniforme dentro do intervalo informado, com rejeição de valores fora da faixa válida.
- Estratégia de embaralhamento parcial para intervalos pequenos.
- Uso de `Set` para evitar repetições quando o usuário ativa essa opção.
- Validação de limites antes da execução do sorteio.
- Separação entre lógica de sorteio, interface e animações.

## Melhorias futuras

- Disponibilizar uma versão publicada
- Implementar testes automatizados para os cenários de sorteio
- Permitir copiar ou compartilhar os resultados
- Adicionar histórico dos sorteios realizados
- Salvar as configurações no navegador

## Autor

Desenvolvido por **Albérico Jr**.
