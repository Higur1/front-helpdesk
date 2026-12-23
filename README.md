# Helpdesk

[![CI](https://github.com/Higur1/front-helpdesk/actions/workflows/ci.yml/badge.svg)](https://github.com/Higur1/front-helpdesk/actions/workflows/ci.yml)

Frontend em Angular do sistema de helpdesk, para abertura, atendimento e acompanhamento de chamados técnicos. A aplicação consome a API do repositório [backend-helpdesk](https://github.com/Higur1/backend-helpdesk), com login por JWT e telas de clientes, técnicos e chamados.

## O que tem no projeto

- Login com JWT, guard de rota para as telas internas e interceptor que coloca o token nas requisições
- Cadastro, edição, listagem e exclusão de clientes e técnicos
- Abertura, edição, listagem e leitura de chamados, com prioridade e status
- Formulários com máscara de CPF e telefone e mensagens de retorno com toast
- Interface com Angular Material

## Tecnologias

| Área | Tecnologia |
|---|---|
| Framework | Angular 12 |
| Linguagem | TypeScript 4.2 |
| Interface | Angular Material e CDK |
| Autenticação | JWT com @auth0/angular-jwt |
| Formulários | ngx-mask |
| Mensagens | ngx-toastr |
| Reatividade | RxJS |

## Como rodar

Pré-requisitos: Node.js 16 e o backend rodando, por padrão em `http://localhost:8080`.

```bash
git clone https://github.com/Higur1/front-helpdesk.git
cd front-helpdesk
npm install
npm start
```

A aplicação abre em `http://localhost:4200`.

A URL da API fica em `src/environments/environment.ts`, no campo `apiUrl`. Para apontar para outro endereço, é só trocar ali, e no build de produção vale o `environment.prod.ts`.

Para gerar o build:

```bash
npm run build
```

## Estrutura de pastas

```
src/app
├── auth/           Guard de rota
├── components/     Telas de cliente, técnico, chamado, home, login e navegação
├── config/         Configuração da URL da API
├── interceptors/   Interceptor que envia o token JWT
├── models/         Interfaces de cliente, técnico, chamado e credenciais
└── services/       Chamadas para a API
```

## Telas

### Home

![Home](src/assets/img/home-page.png)

### Lista de clientes

![Lista de clientes](src/assets/img/customer-list.png)

### Novo chamado

![Novo chamado](src/assets/img/new-ticket.png)

### Lista de chamados

![Lista de chamados](src/assets/img/ticket-list.png)

### Lista de técnicos

![Lista de técnicos](src/assets/img/technician-list.png)

### Novo técnico

![Novo técnico](src/assets/img/new-technician.png)

## Autor

**Higor Amaral Hungria**, desenvolvedor backend Java e Spring Boot.

- GitHub: [github.com/Higur1](https://github.com/Higur1)
- LinkedIn: [linkedin.com/in/higorhungria](https://www.linkedin.com/in/higorhungria)
