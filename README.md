# Farmácia Saúde+ - Interface React

Interface web de um catálogo de medicamentos, feita com React e Vite para a disciplina **Programação para Internet II** (ADS.24), do curso de Análise e Desenvolvimento de Sistemas do **IFPI - Campus Corrente**.

## Integrantes

- Igor Castro De Carvalho Silva
- Karine Rodrigues Fialho

**Professor:** Misael Costa Júnior

## Descrição

A aplicação exibe um catálogo de medicamentos em cartões. Cada cartão mostra nome, fabricante, preço e estoque. Os dados são fictícios e a página funciona sem API e sem banco de dados.

O projeto é a base do frontend do projeto integrador **api-farmacia** (Spring Boot + PostgreSQL), que será integrado nas próximas aulas.

## Componentes

| Componente | Função |
|---|---|
| `Cabecalho` | Nome e descrição da farmácia |
| `MedicamentoCard` | Cartão reutilizável de um medicamento (recebe 4 props: `nome`, `fabricante`, `preco`, `quantidade`) |
| `Rodape` | Identificação da loja e dos integrantes |
| `App` | Organiza os componentes e exibe 5 medicamentos |

## Tecnologias

- React
- Vite
- JavaScript (JSX)
- CSS
- Node.js e npm
- Git e GitHub

## Pré-requisitos

- [Node.js](https://nodejs.org) instalado
- npm (já vem com o Node.js)
- Git

Para conferir, execute:

```bash
node -v
npm -v
git --version
```

## Como executar

1. Clone o repositório:

```bash
git clone https://github.com/TheGraveRaiser/farmacia-react.git
```

2. Entre na pasta do projeto:

```bash
cd farmacia-react
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra no navegador o endereço da linha **Local** que aparece no terminal (geralmente `http://localhost:5173/`).

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

## Outros comandos

```bash
npm run build     # gera a versão de produção na pasta dist
npm run preview   # visualiza a versão de produção
```

## Estrutura do projeto

```
farmacia-react/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── Cabecalho.jsx
│   ├── MedicamentoCard.jsx
│   ├── Rodape.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Requisitos atendidos

- RF01: projeto criado com React e Vite
- RF02: nome e descrição no componente `Cabecalho`
- RF03: integrantes no componente `Rodape`
- RF04: componente reutilizável `MedicamentoCard`
- RF05: quatro informações enviadas por props
- RF06: cinco medicamentos exibidos
- RF07: interface personalizada com CSS (tema azul)
- RF08: código e README publicados no GitHub