# brXInvest - Carteira de Investimentos

## Sobre o Projeto

O brXInvest é um sistema web Full Stack desenvolvido para o gerenciamento e monitoramento de ativos financeiros. A aplicação permite que os usuários registrem e acompanhem suas carteiras de investimentos (ações, criptomoedas, fundos, entre outros), oferecendo cálculos de rentabilidade em tempo real com base na variação dos preços de mercado.

Este projeto foi desenvolvido como requisito para a disciplina CSI607 - Sistemas WEB II, da Universidade Federal de Ouro Preto (UFOP).

## Funcionalidades Principais

* **Gerenciamento de Ativos:** Operações completas de criação, leitura, atualização e exclusão (CRUD) para diversos tipos de investimentos.
* **Cálculo de Rentabilidade:** Sistema de cálculo de lucro e prejuízo atualizado em tempo real.
* **Exportação de Dados:** Geração de relatórios consolidados da carteira em formato PDF.
* **Integridade de Dados:** Validações de regras de negócio aplicadas no backend, incluindo o bloqueio de registros com datas futuras.
* **Interface Moderna:** Interface de usuário responsiva e limpa, construída com foco na experiência do usuário.

## Tecnologias Utilizadas

### Backend
* Java
* Spring Boot
* Arquitetura baseada em DTOs (Data Transfer Objects)
* API RESTful

### Frontend
* React.js
* Lucide React (Biblioteca de ícones)
* Integração via requisições HTTP (Axios/Fetch)

### Banco de Dados e Infraestrutura
* PostgreSQL
* Docker e Docker Compose (Configurado para rodar na porta 7633)

## Pré-requisitos

Antes de iniciar, certifique-se de ter as seguintes ferramentas instaladas em sua máquina:
* Java JDK 11 ou superior
* Node.js e npm
* Docker e Docker Compose
* Git

## Como Executar a Aplicação

### 1. Configuração do Banco de Dados
Acesse a pasta raiz do projeto onde o arquivo `docker-compose.yml` está localizado e inicie o contêiner do PostgreSQL:

```bash
docker-compose up -d
```
O banco de dados será inicializado e estará acessível na porta 7633.

### 2. Executando o Backend (API)
Acesse o diretório correspondente ao backend do projeto. É necessário compilar e executar a aplicação Spring Boot. Pelo terminal, utilize os comandos abaixo:

```bash
cd backend
./mvnw spring-boot:run
```
A API estará em execução e pronta para receber requisições no endereço `http://localhost:8080`.

### 3. Executando o Frontend (Interface)
Em uma nova janela do terminal, acesse o diretório do frontend. Instale as dependências necessárias e inicie o servidor de desenvolvimento do React:

```bash
cd frontend
npm install
npm run dev
```
A interface gráfica da aplicação abrirá automaticamente no seu navegador padrão, acessível no endereço `http://localhost:3000`.

## Estrutura do Repositório

O repositório é organizado de forma a separar claramente as responsabilidades da aplicação:
* `/backend`: Contém a API RESTful desenvolvida em Java com Spring Boot, incluindo a lógica de negócios, validações, controladores e a configuração de conexão com o banco de dados.
* `/frontend`: Contém a interface do usuário desenvolvida em React.js, incluindo as páginas, componentes, integração com a API e configurações visuais.

## Autor

Projeto desenvolvido por Gabriel Cândido.
