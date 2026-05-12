# Projeto: Integração React + Spring Boot

Aplicação de cadastro de endereços com front-end em React e back-end em Spring Boot.

---

## Estrutura do projeto

```
projeto-integracao-react-spring/
├── back-end/
│   ├── Address.java
│   └── AddressController.java
└── front-end/
    ├── package.json
    └── src/
        ├── App.js
        └── App.css
```

---

## Como executar

### 1. Back-end (Spring Boot)

Pré-requisitos: **Java 17+** e **Maven** instalados.

1. Abra a pasta `back-end` no IntelliJ IDEA (ou utilize o projeto gerado pelo Spring Initializr na atividade anterior).
2. Copie os arquivos `Address.java` e `AddressController.java` para dentro de `src/main/java/com/example/demo/`.
3. Execute a classe `DemoApplication` clicando no botão **Play** no IntelliJ.
4. O servidor ficará disponível em: `http://localhost:8080`

---

### 2. Front-end (React)

Pré-requisitos: **Node.js 16+** instalado.

1. Acesse a pasta `front-end`:
   ```bash
   cd front-end
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie a aplicação:
   ```bash
   npm start
   ```
4. Acesse no navegador: `http://localhost:3000`

> O `proxy` já está configurado no `package.json` para redirecionar chamadas à API para `http://localhost:8080`, evitando erros de CORS durante o desenvolvimento.

---

## Endpoints disponíveis na API

| Método | Endpoint                    | Descrição                              |
|--------|-----------------------------|----------------------------------------|
| GET    | `/address`                  | Lista todos os endereços               |
| GET    | `/address/{cep}`            | Busca endereço pelo CEP                |
| POST   | `/address`                  | Cadastra novo endereço                 |
| DELETE | `/address/{cep}`            | Remove endereço pelo CEP               |
| PUT    | `/address/{cep}`            | Atualiza endereço existente pelo CEP   |
| GET    | `/address/cidade/{cidade}`  | Lista endereços de uma cidade          |
| GET    | `/address/count`            | Retorna total de endereços cadastrados |

---

## Funcionalidades do front-end

- **Buscar por CEP (GET):** preenche automaticamente o formulário com os dados retornados pela API.
- **Criar novo (POST):** envia os dados do formulário como JSON para cadastrar um novo endereço.
- **Atualizar (PUT):** atualiza rua, bairro e cidade de um endereço existente pelo CEP informado.
- **Apagar pelo CEP (DELETE):** remove o endereço correspondente ao CEP digitado.
- **Listar todos (GET):** exibe todos os endereços cadastrados em uma tabela.
- **Buscar por cidade (GET):** filtra e lista endereços de uma cidade específica.
- **Contador:** exibe em tempo real o total de endereços cadastrados.
- **Carregar linha:** clicar em qualquer linha da tabela carrega aquele endereço no formulário.
