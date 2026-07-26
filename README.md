# Scorpion

Sistema de teleoperação de um robô diferencial no simulador Webots por meio de uma interface web, permitindo controle manual, gerenciamento de rotas e acesso remoto pela Internet.

---

# Descrição

O **Scorpion** é um projeto desenvolvido com finalidade acadêmica para demonstrar a integração entre aplicações web, comunicação cliente-servidor e simulação robótica utilizando o simulador **Webots**.

O sistema permite controlar um robô diferencial por meio de qualquer navegador moderno, utilizando uma interface intuitiva baseada em joystick virtual.

A arquitetura foi desenvolvida priorizando simplicidade, organização e facilidade de expansão, tornando o projeto adequado para estudos de robótica móvel, programação web, comunicação entre processos e desenvolvimento de sistemas de teleoperação.

---

# Principais Funcionalidades

## Controle Manual

* Controle por joystick virtual;
* Movimento proporcional;
* Controle independente de velocidade;
* Compatível com mouse;
* Compatível com dispositivos touch;
* Cursor limitado ao interior do joystick;
* Parada imediata do robô.

## Gerenciamento de Rotas

* Gravação de rotas;
* Armazenamento em arquivos JSON;
* Listagem de rotas;
* Visualização das informações de cada rota;
* Execução automática;
* Execução em *thread* independente;
* Interrupção da execução;
* Renomeação de rotas;
* Exclusão de rotas.

## Comunicação

* Interface Web;
* Servidor Flask;
* Comunicação com o controlador através de arquivo;
* Atualização contínua dos comandos.

## Acesso Remoto

O sistema pode ser utilizado tanto em rede local quanto pela Internet utilizando **Cloudflare Tunnel**, sem necessidade de:

* abertura de portas no roteador;
* IP público;
* IP fixo.

---

# Arquitetura

```text
                   Navegador
              (PC ou Smartphone)
                      │
                 HTTP / HTTPS
                      │
        Cloudflare Tunnel (opcional)
                      │
             +------------------+
             |   Servidor Flask |
             |    server.py     |
             +--------+---------+
                      │
                command.txt
                      │
             +--------+---------+
             | car_controller   |
             |      Webots      |
             +--------+---------+
                      │
                Robô Diferencial
```

---

# Estrutura do Projeto

```text
Scorpion/
│
├── controllers/
│   └── car_controller/
│       └── car_controller.cpp
│
├── web/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── server.py
│
├── data/
│   ├── command.txt
│   └── rotas/
│       ├── rota_001.json
│       ├── rota_002.json
│       └── ...
│
├── worlds/
│   └── scorpion.wbt
│
└── README.md
```

---

# Tecnologias Utilizadas

| Tecnologia        | Finalidade                  |
| ----------------- | --------------------------- |
| C++               | Controlador do robô         |
| Python            | Servidor da aplicação       |
| Flask             | API HTTP                    |
| HTML5             | Interface Web               |
| CSS3              | Estilização                 |
| JavaScript        | Controle da interface       |
| JSON              | Armazenamento das rotas     |
| Webots            | Simulação robótica          |
| Cloudflare Tunnel | Acesso remoto pela Internet |
| Git               | Controle de versão          |

---

# Funcionamento

O fluxo de funcionamento do sistema é o seguinte:

1. O usuário acessa a interface web.
2. O joystick gera comandos de direção e velocidade.
3. O JavaScript envia os comandos ao servidor Flask.
4. O servidor grava os dados em `command.txt`.
5. O controlador `car_controller.cpp` realiza a leitura contínua desse arquivo.
6. O Webots atualiza as velocidades dos motores.
7. O robô executa o movimento solicitado.

Quando uma rota está em execução, o servidor envia automaticamente cada comando gravado respeitando os tempos originais da gravação.

---

# Formato das Rotas

Cada rota é armazenada em um arquivo JSON.

Exemplo:

```json
{
    "nome": "rota_001",
    "data_criacao": "...",
    "duracao": 5.48,
    "quantidade_comandos": 92,
    "comandos": [
        {
            "tempo": 0.00,
            "x": 0.00,
            "y": 1.00,
            "velocidade": 50
        }
    ]
}
```

---

# Requisitos

* Webots;
* Python 3.10 ou superior;
* Flask;
* Compilador C++ compatível com Webots;
* Git.

Para acesso remoto:

* Cloudflared.

---

# Instalação

## Clonar o projeto

```bash
git clone https://github.com/atila-lopes/projeto-scorpion.git
```

## Entrar na pasta

```bash
cd Scorpion
```

## Instalar as dependências

```bash
pip install flask
```

---

# Execução

## Iniciar o servidor

```bash
cd web
python server.py
```

## Abrir a interface

Rede local:

```text
http://localhost:5000
```

ou

```text
http://IP_DO_COMPUTADOR:5000
```

---

## Executar o Webots

1. Abrir o mundo `scorpion.wbt`;
2. Iniciar a simulação;
3. Controlar o robô pela interface web.

---

# Acesso pela Internet

O Scorpion pode ser acessado remotamente utilizando o Cloudflare Tunnel.

Após iniciar o servidor Flask, execute:

```bash
cloudflared tunnel --url http://localhost:5000
```

Será gerado um endereço semelhante a:

```text
https://xxxxxxxx.trycloudflare.com
```

Esse endereço poderá ser acessado de qualquer lugar pela Internet, permitindo controlar o robô sem alterar o código do projeto.

---

# Organização dos Componentes

## Interface Web

Responsável pela interação com o usuário.

Funções:

* joystick virtual;
* controle de velocidade;
* gerenciamento de rotas;
* envio das requisições HTTP.

---

## Servidor Flask

Responsável por:

* receber comandos;
* gravar `command.txt`;
* gravar rotas;
* executar rotas;
* interromper execuções;
* gerenciar arquivos JSON.

---

## Controlador C++

Executado continuamente pelo Webots.

Responsável por:

* ler `command.txt`;
* interpretar os comandos;
* calcular as velocidades das rodas;
* movimentar o robô.

---

# Objetivos Acadêmicos

O projeto demonstra conceitos de:

* Robótica móvel;
* Teleoperação;
* Comunicação cliente-servidor;
* APIs HTTP;
* Programação Web;
* Programação em C++;
* Programação em Python;
* Integração entre linguagens;
* Simulação robótica;
* Controle de versão com Git.

---

# Possíveis Evoluções

O projeto foi desenvolvido para permitir futuras expansões, como:

* autenticação de usuários;
* transmissão de vídeo em tempo real;
* telemetria do robô;
* monitoramento de sensores;
* integração com Raspberry Pi;
* controle de robô físico;
* suporte a múltiplos robôs;
* integração com ROS 2.

---

# Licença

Este projeto foi desenvolvido para fins acadêmicos e educacionais.

Sua utilização é permitida para estudos, pesquisas e desenvolvimento de trabalhos derivados, desde que sejam mantidos os devidos créditos aos autores.
