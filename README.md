# Louro OS — Frontend

Interface web desenvolvida com **React** para o sistema Louro OS, uma aplicação desktop destinada ao gerenciamento e acompanhamento de ordens de serviço e informações técnicas de motores.

O frontend é responsável pela apresentação dos dados e pela interação com o usuário, comunicando-se com o backend desenvolvido em Python e Flask por meio de uma API REST.

A aplicação é executada em ambiente desktop utilizando **PyWebView**, que integra a interface React à aplicação Python.

## Tecnologias

![React](https://img.shields.io/badge/React-2023?style=for-the-badge&logo=react&logoColor=61DAFB&color=20232a)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B?style=for-the-badge&logo=javascript&logoColor=black&color=F7DF1E)
![HTML5](https://img.shields.io/badge/HTML5-Markup?style=for-the-badge&logo=html5&logoColor=white&color=E34F26)
![CSS3](https://img.shields.io/badge/CSS3-Stylesheet?style=for-the-badge&logo=css3&logoColor=white&color=1572B6)

---

## Sobre o projeto

O frontend do Louro OS foi desenvolvido para oferecer uma interface centralizada de gerenciamento das ordens de serviço da empresa.

Por meio da interface, o usuário pode trabalhar com informações relacionadas aos motores recebidos, acompanhar o andamento dos serviços e consultar os dados registrados no sistema.

Entre as informações contempladas pela aplicação estão:

- Identificação e numeração das ordens de serviço;
- Dados relacionados aos motores;
- Status de acompanhamento dos serviços;
- Características técnicas dos equipamentos;
- Informações de entrada e saída.

## Arquitetura e integração

O frontend funciona integrado ao backend Python/Flask, responsável pelo processamento das operações e pela comunicação com o banco de dados SQLite.

O fluxo de comunicação da aplicação é organizado da seguinte maneira:

```mermaid
flowchart TB
    USER["Usuário"]
    RE["React<br/>Interface e componentes"]
    API["API REST<br/>Flask"]
    LOG["Lógica da aplicação<br/>Python"]
    DB[("SQLite<br/>Banco de dados")]

    USER <-->|"Interação"| RE
    RE <-->|"HTTP / JSON"| API
    API --> LOG
    LOG <-->|"Consultas SQL"| DB
```

O React concentra a camada de apresentação, enquanto o backend mantém as responsabilidades relacionadas às regras de negócio e à persistência dos dados.

## Execução e desenvolvimento

O frontend é integrado à aplicação desktop Louro OS. Para executar o sistema completo, consulte as instruções de instalação e execução no repositório do backend.

## Repositórios relacionados

- **Louro OS — Backend/Desktop:** [SolonM12/Louro_OS_Desktop](https://github.com/SolonM12/Louro_OS_Desktop)

## Licença

Este projeto está licenciado sob a [PolyForm Strict License 1.0.0](https://polyformproject.org/licenses/strict/1.0.0).