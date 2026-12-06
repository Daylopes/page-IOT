<div align="center">

# 🌍 Page-IOT

### Sistema de Monitoramento de Dióxido de Carbono (CO₂) e Ruído (dB) via IoT

*Trabalho de Conclusão de Curso — Engenharia da Computação com ênfase em Sistemas Eletrônicos Embarcados*
**Universidade Federal do Pará (UFPA)**

[![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge)](https://github.com/Daylopes/page-IOT)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](./LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/Daylopes/page-IOT?style=for-the-badge)](https://github.com/Daylopes/page-IOT/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/Daylopes/page-IOT?style=for-the-badge)](https://github.com/Daylopes/page-IOT)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![IoT](https://img.shields.io/badge/IoT-Internet%20of%20Things-00979D?style=flat-square&logo=arduino&logoColor=white)](#-visão-geral)
[![Embedded Systems](https://img.shields.io/badge/Sistemas-Embarcados-informational?style=flat-square)](#-visão-geral)

[![Coverage](https://img.shields.io/codecov/c/github/Daylopes/page-IOT?style=flat-square&logo=codecov&label=coverage)](https://codecov.io/gh/Daylopes/page-IOT)
[![CI](https://img.shields.io/github/actions/workflow/status/Daylopes/page-IOT/ci.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/Daylopes/page-IOT/actions)
[![Issues](https://img.shields.io/github/issues/Daylopes/page-IOT?style=flat-square)](https://github.com/Daylopes/page-IOT/issues)
[![Stars](https://img.shields.io/github/stars/Daylopes/page-IOT?style=flat-square)](https://github.com/Daylopes/page-IOT/stargazers)
[![Forks](https://img.shields.io/github/forks/Daylopes/page-IOT?style=flat-square)](https://github.com/Daylopes/page-IOT/network/members)

</div>

---

## 📑 Sumário

- [Visão Geral](#-visão-geral)
- [Objetivos](#-objetivos)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura do Sistema](#-arquitetura-do-sistema)
- [Tecnologias](#-tecnologias)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Como Executar](#-como-executar)
- [Testes e Code Coverage](#-testes-e-code-coverage)
- [Roadmap](#-roadmap)
- [Contribuindo](#-contribuindo)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 🔎 Visão Geral

Este repositório contém a **página web** do Trabalho de Conclusão de Curso (TCC) de Engenharia da Computação, com ênfase em Sistemas Eletrônicos Embarcados, da **Universidade Federal do Pará (UFPA)**.

O projeto consiste em um **sistema de monitoramento de dióxido de carbono (CO₂) e nível de ruído (decibéis)**, que utiliza **IoT, sensores e uma aplicação web** para disponibilizar à população dados sobre a qualidade do ar e o som ambiente da sua cidade.

## 🎯 Objetivos

- Oferecer uma **solução economicamente acessível** para o monitoramento ambiental.
- Facilitar o acesso da população a **dados sobre o ar que respira** (concentração de CO₂).
- Disponibilizar informações sobre o **ruído ambiente** (dB) das cidades.
- Integrar **sensores, sistemas embarcados e web** em uma única plataforma via IoT.

## ✨ Funcionalidades

- 📊 Visualização de dados de **CO₂ (ppm)** e **ruído (dB)**
- 🌐 Interface web responsiva e acessível
- 📡 Comunicação entre dispositivo embarcado e web via IoT
- 📄 Página institucional sobre o projeto (**Sobre**)
- 💸 Foco em baixo custo e acessibilidade

## 🏗️ Arquitetura do Sistema

```text
┌──────────────┐     ┌────────────────┐     ┌────────────────┐     ┌──────────────┐
│   Sensores   │ ──▶ │  Microcontro-  │ ──▶ │  Nuvem / API   │ ──▶ │  Site Web    │
│ CO₂  |  dB   │     │  lador (IoT)   │     │  (Wi-Fi/HTTP)  │     │ (page-IOT)   │
└──────────────┘     └────────────────┘     └────────────────┘     └──────────────┘
```

> Este repositório corresponde à camada **Site Web**.

## 🛠️ Tecnologias

| Camada          | Tecnologias                          |
| --------------- | ------------------------------------ |
| Frontend        | HTML5, CSS3, JavaScript              |
| Embarcado / IoT | Microcontrolador, sensores de CO₂ e som |
| Comunicação     | Wi-Fi / HTTP                         |
| Testes          | Jest, Codecov                        |
| CI/CD           | GitHub Actions                       |

## 📂 Estrutura do Projeto

```text
page-IOT/
├── imagem/          # Imagens e recursos visuais
├── index.html       # Página principal
├── index.js         # Lógica da página principal
├── homett.js        # Scripts da página home
├── style.css        # Estilos globais
├── homett.css       # Estilos da home
├── cont2.css        # Estilos de conteúdo
├── sobre.css        # Estilos da página "Sobre"
├── footer.css       # Estilos do rodapé
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

- Navegador moderno (Chrome, Firefox, Edge, Safari)
- [Git](https://git-scm.com/)
- (Opcional) [Node.js](https://nodejs.org/) 18+ para rodar os testes

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Daylopes/page-IOT.git

# Acesse a pasta
cd page-IOT
```

### Execução

Abra o arquivo `index.html` diretamente no navegador ou utilize um servidor local:

```bash
# Com Python
python -m http.server 8000

# Ou com Node.js
npx serve .
```

Acesse: **http://localhost:8000**

## 🧪 Testes e Code Coverage

```bash
# Instalar dependências
npm install

# Executar testes
npm test

# Gerar relatório de cobertura
npm run test:coverage
```

O relatório de cobertura é enviado automaticamente ao [Codecov](https://codecov.io/gh/Daylopes/page-IOT) a cada push, via GitHub Actions.

<details>
<summary>📄 Exemplo de workflow (<code>.github/workflows/ci.yml</code>)</summary>

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run test:coverage
      - uses: codecov/codecov-action@v4
        with:
          token: ${{ secrets.CODECOV_TOKEN }}
          files: ./coverage/lcov.info
```

</details>

## 🗺️ Roadmap

- [x] Estrutura inicial da página web
- [x] Página "Sobre" do projeto
- [ ] Integração com API de dados dos sensores
- [ ] Gráficos em tempo real de CO₂ e dB
- [ ] Mapa com pontos de monitoramento
- [ ] Histórico e exportação de dados
- [ ] Testes automatizados e cobertura de código

## 🤝 Contribuindo

Contribuições são bem-vindas!

1. Faça um fork do projeto
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Commit suas alterações: `git commit -m "feat: minha feature"`
4. Push para a branch: `git push origin feature/minha-feature`
5. Abra um Pull Request

## 👤 Autor

**Daylopes**

[![GitHub](https://img.shields.io/badge/GitHub-Daylopes-181717?style=flat-square&logo=github)](https://github.com/Daylopes)

## 📜 Licença

Este projeto está sob a licença **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

<div align="center">

Desenvolvido como Trabalho de Conclusão de Curso — **UFPA** 🎓

</div>