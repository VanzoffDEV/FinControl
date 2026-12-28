
# 💰 FinControl

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow)
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

## 📖 Sobre o projeto

O FinControl é uma plataforma de gestão financeira pessoal
desenvolvida com o objetivo de facilitar o acompanhamento
de receitas, despesas, metas e indicadores financeiros.

O projeto está sendo desenvolvido como uma aplicação Full Stack,
com foco em boas práticas de desenvolvimento, arquitetura
organizada, componentização, responsividade e experiência
do usuário.

Seu desenvolvimento segue a proposta Build in Public,
compartilhando publicamente os avanços, desafios e aprendizados
ao longo de cada etapa.


## 🖥️ Preview da aplicação

> Interface em desenvolvimento — Etapa de arquitetura front-end,
> componentização, navegação e responsividade.

### Versão Desktop

![FinControl Desktop](docs/images/desktop.webp)

### Versão Mobile

<p align="center">
  <img src="docs/images/mobile-closed.webp" width="280" alt="Menu mobile fechado" />
  <img src="docs/images/mobile-open.webp" width="280" alt="Menu mobile aberto" />
</p>

### Arquitetura Front-end

<p align="center">
  <img src="docs/images/architecture.webp" width="300" alt="Estrutura do projeto FinControl" />
</p>

### Build in Public — DevLog #02

![FinControl DevLog 02](docs/images/Capa gerada do DevLog #02)

**Da estrutura à interface.**

Construindo a base de uma aplicação Full Stack com foco
em organização, componentização e responsividade.


## 🎯 Objetivos

- Facilitar o gerenciamento das finanças pessoais.
- Centralizar informações financeiras em uma única plataforma.
- Apresentar indicadores financeiros de forma intuitiva.
- Aplicar boas práticas de desenvolvimento Full Stack.
- Desenvolver uma aplicação responsiva e escalável.

## 🚧 Status do projeto

**Em desenvolvimento — Arquitetura Front-end**

Atualmente, o projeto possui sua estrutura inicial de front-end,
layout responsivo, componentes de navegação e configuração
das rotas da aplicação.

O back-end, banco de dados e funcionalidades financeiras
serão implementados nas próximas etapas.

## 🛠️ Tecnologias

### Front-end — Em utilização

- React
- TypeScript
- Vite
- Tailwind CSS v4
- React Router DOM
- Lucide React

### Back-end — Planejado

- Node.js
- Express.js
- TypeScript

### Banco de dados — Planejado

- MongoDB Atlas
- Mongoose

### Ferramentas de desenvolvimento

- Git
- GitHub
- Visual Studio Code
- ESLint
- Postman (planejado para testes da API)

## ✨ Funcionalidades

### Implementadas

- [x] Estrutura inicial do front-end.
- [x] Identidade visual em Dark Mode.
- [x] Sidebar de navegação.
- [x] Header.
- [x] Menu mobile responsivo.
- [x] Layout compartilhado.
- [x] Sistema de rotas.
- [x] Navegação entre páginas.
- [x] Componentes reutilizáveis.

### Planejadas

- [ ] Dashboard financeiro com indicadores.
- [ ] Gráficos de receitas e despesas.
- [ ] Cadastro de transações.
- [ ] Gerenciamento de receitas e despesas.
- [ ] Categorias personalizadas.
- [ ] Metas financeiras.
- [ ] Relatórios mensais.
- [ ] Autenticação de usuários.
- [ ] API REST.
- [ ] Integração com MongoDB Atlas.
- [ ] Integração Full Stack.
- [ ] Deploy da aplicação.

## 🏗️ Estrutura do projeto

```text
FinControl/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── Header.tsx
│   │   │       └── Sidebar.tsx
│   │   ├── layouts/
│   │   │   └── DashboardLayout.tsx
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Transactions.tsx
│   │   │   ├── Categories.tsx
│   │   │   ├── Goals.tsx
│   │   │   ├── Reports.tsx
│   │   │   └── Settings.tsx
│   │   ├── routes/
│   │   │   └── AppRoutes.tsx
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

A estrutura será expandida com a implementação do back-end.

## 🧭 Navegação da aplicação

| Página | Rota |
|---|---|
| Dashboard | `/dashboard` |
| Transações | `/transactions` |
| Categorias | `/categories` |
| Metas | `/goals` |
| Relatórios | `/reports` |
| Configurações | `/settings` |

As páginas ainda estão em desenvolvimento e receberão
suas funcionalidades nas próximas etapas.

## 🚀 Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/VanzoffDEV/FinControl.git
```

### 2. Acesse a pasta do front-end

```bash
cd FinControl/frontend
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm run dev
```

### 5. Acesse a aplicação

Abra no navegador o endereço informado pelo Vite no terminal.

Normalmente:

http://localhost:5173

## 🗺️ Roadmap de desenvolvimento

- [x] Planejamento do projeto.
- [x] Configuração do ambiente.
- [x] Estrutura inicial do front-end.
- [x] Componentes de layout.
- [x] Rotas e navegação.
- [ ] Dashboard financeiro.
- [ ] Desenvolvimento da API REST.
- [ ] Integração com banco de dados.
- [ ] Autenticação e segurança.
- [ ] Gerenciamento de transações.
- [ ] Integração Full Stack.
- [ ] Testes e otimizações.
- [ ] Publicação da versão Alpha.
- [ ] Publicação da versão Beta.
- [ ] Lançamento da versão 1.0.0.

## 📓 Build in Public — DevLogs

| DevLog | Descrição | Status |
|---|---|---|
| #01 | Apresentação e início do projeto | Publicado |
| #02 | Arquitetura front-end e navegação | Em preparação |
| #03 | Desenvolvimento do dashboard financeiro | Planejado |
| #04 | Desenvolvimento do back-end e API REST | Planejado |
| #05 | Integração com MongoDB Atlas | Planejado |

## 👨‍💻 Autor

**Abelardo Vanzoff**

Desenvolvedor Front-end & Full Stack Júnior |
Estudante de Análise e Desenvolvimento de Sistemas.

- [LinkedIn](https://www.linkedin.com/in/abelardo-vanzoff-9042b3196/)
- [GitHub](https://github.com/VanzoffDEV)
- [Portfólio](https://vanzoffdev.vercel.app/)

---

⭐ Se você gostou do projeto, considere deixar uma estrela
no repositório.

💬 Feedbacks e sugestões são sempre bem-vindos!

Desenvolvido por Abelardo Vanzoff.
