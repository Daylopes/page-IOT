<div align="center">

🌐 **Idioma / Language:** [🇧🇷 Português (PT-BR)](#-português-pt-br) · [🇺🇸 English (EN-US)](#-english-en-us)

</div>

---

# 🇧🇷 Português (PT-BR)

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
├── src/img/                 # Imagens e recursos visuais
├── index.html               # Página principal
├── src/js/index.js          # Lógica da página principal
├── src/js/homett.js         # Scripts da página home
├── src/js/i18n.js           # Scripts adicionais da página home
├── src/css/style.css        # Estilos globais
├── src/css/homett.css       # Estilos da home
├── src/css/cont2.css        # Estilos de conteúdo
├── src/css/sobre.css        # Estilos da página "Sobre"
├── src/css/footer.css       # Estilos do rodapé
├── src/css/responsive.css   # Estilos responsivos da home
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

<br>

---
---

# 🇺🇸 English (EN-US)

<div align="center">

# 🌍 Page-IOT

### Carbon Dioxide (CO₂) and Noise (dB) Monitoring System via IoT

*Undergraduate Thesis — Computer Engineering with emphasis on Embedded Electronic Systems*
**Federal University of Pará (UFPA)**

[![Status](https://img.shields.io/badge/status-in%20development-yellow?style=for-the-badge)](https://github.com/Daylopes/page-IOT)
[![License: MIT](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](./LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/Daylopes/page-IOT?style=for-the-badge)](https://github.com/Daylopes/page-IOT/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/Daylopes/page-IOT?style=for-the-badge)](https://github.com/Daylopes/page-IOT)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![IoT](https://img.shields.io/badge/IoT-Internet%20of%20Things-00979D?style=flat-square&logo=arduino&logoColor=white)](#-overview)
[![Embedded Systems](https://img.shields.io/badge/Embedded-Systems-informational?style=flat-square)](#-overview)

[![Coverage](https://img.shields.io/codecov/c/github/Daylopes/page-IOT?style=flat-square&logo=codecov&label=coverage)](https://codecov.io/gh/Daylopes/page-IOT)
[![CI](https://img.shields.io/github/actions/workflow/status/Daylopes/page-IOT/ci.yml?branch=main&style=flat-square&logo=githubactions&logoColor=white&label=CI)](https://github.com/Daylopes/page-IOT/actions)
[![Issues](https://img.shields.io/github/issues/Daylopes/page-IOT?style=flat-square)](https://github.com/Daylopes/page-IOT/issues)
[![Stars](https://img.shields.io/github/stars/Daylopes/page-IOT?style=flat-square)](https://github.com/Daylopes/page-IOT/stargazers)
[![Forks](https://img.shields.io/github/forks/Daylopes/page-IOT?style=flat-square)](https://github.com/Daylopes/page-IOT/network/members)

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Goals](#-goals)
- [Features](#-features)
- [System Architecture](#-system-architecture)
- [Technologies](#-technologies)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Tests and Code Coverage](#-tests-and-code-coverage)
- [Project Roadmap](#-project-roadmap)
- [Contributing](#-contributing)
- [Author](#-author)
- [License](#-license)

---

## 🔎 Overview

This repository contains the **web page** of the Undergraduate Thesis (TCC) in Computer Engineering, with emphasis on Embedded Electronic Systems, at the **Federal University of Pará (UFPA)**.

The project is a **carbon dioxide (CO₂) and noise level (decibel) monitoring system** that uses **IoT, sensors, and a web application** to give the public access to data about the air quality and ambient sound of their city.

## 🎯 Goals

- Provide an **economically accessible solution** for environmental monitoring.
- Make it easier for the public to access **data about the air they breathe** (CO₂ concentration).
- Provide information about the **ambient noise** (dB) of cities.
- Integrate **sensors, embedded systems, and the web** into a single IoT platform.

## ✨ Features

- 📊 Visualization of **CO₂ (ppm)** and **noise (dB)** data
- 🌐 Responsive and accessible web interface
- 📡 Communication between the embedded device and the web via IoT
- 📄 Institutional page about the project (**About**)
- 💸 Focus on low cost and accessibility

## 🏗️ System Architecture

```text
┌──────────────┐     ┌────────────────┐     ┌────────────────┐     ┌──────────────┐
│   Sensors    │ ──▶ │  Microcontro-  │ ──▶ │  Cloud / API   │ ──▶ │  Website     │
│ CO₂  |  dB   │     │  ller (IoT)    │     │  (Wi-Fi/HTTP)  │     │ (page-IOT)   │
└──────────────┘     └────────────────┘     └────────────────┘     └──────────────┘
```

> This repository corresponds to the **Website** layer.

## 🛠️ Technologies

| Layer           | Technologies                              |
| --------------- | ----------------------------------------- |
| Frontend        | HTML5, CSS3, JavaScript                   |
| Embedded / IoT  | Microcontroller, CO₂ and sound sensors    |
| Communication   | Wi-Fi / HTTP                              |
| Testing         | Jest, Codecov                             |
| CI/CD           | GitHub Actions                            |

## 📂 Project Structure

```text
page-IOT/
├── src/img/                 # Images and visual assets
├── index.html               # Main page
├── src/js/index.js          # Main page logic
├── src/js/homett.js         # Home page scripts
├── src/js/i18n.js           # Additional home page scripts
├── src/css/style.css        # Global styles
├── src/css/homett.css       # Home page styles
├── src/css/cont2.css        # Content styles
├── src/css/sobre.css        # "About" page styles
├── src/css/footer.css       # Footer styles
├── src/css/responsive.css   # Home page responsive styles
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- A modern browser (Chrome, Firefox, Edge, Safari)
- [Git](https://git-scm.com/)
- (Optional) [Node.js](https://nodejs.org/) 18+ to run the tests

### Installation

```bash
# Clone the repository
git clone https://github.com/Daylopes/page-IOT.git

# Enter the folder
cd page-IOT
```

### Running

Open the `index.html` file directly in your browser or use a local server:

```bash
# With Python
python -m http.server 8000

# Or with Node.js
npx serve .
```

Visit: **http://localhost:8000**

## 🧪 Tests and Code Coverage

```bash
# Install dependencies
npm install

# Run tests
npm test

# Generate coverage report
npm run test:coverage
```

The coverage report is automatically uploaded to [Codecov](https://codecov.io/gh/Daylopes/page-IOT) on every push via GitHub Actions.

<details>
<summary>📄 Workflow example (<code>.github/workflows/ci.yml</code>)</summary>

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

## 🗺️ Project Roadmap

- [x] Initial web page structure
- [x] Project "About" page
- [ ] Integration with the sensor data API
- [ ] Real-time CO₂ and dB charts
- [ ] Map with monitoring points
- [ ] Data history and export
- [ ] Automated tests and code coverage

## 🤝 Contributing

Contributions are welcome!

1. Fork the project
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "feat: my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

## 👤 Author

**Daylopes**

[![GitHub](https://img.shields.io/badge/GitHub-Daylopes-181717?style=flat-square&logo=github)](https://github.com/Daylopes)

## 📜 License

This project is licensed under the **MIT** license. See the [LICENSE](./LICENSE) file for more details.

---

<div align="center">

Developed as an Undergraduate Thesis — **UFPA** 🎓

</div>