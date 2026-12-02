
# Sistema de Gerenciamento de Barbearia

## Informações acadêmicas

- Integrante: Estevan Monteiro
- Instituição: Faculdade Senac Pelotas
- Disciplina: Banco de Dados II
- Trabalho individual

## Objetivo

Desenvolver uma aplicação de gerenciamento de barbearia que integra dois bancos de dados, permitindo o cadastro de clientes, serviços, atendimentos e avaliações.

## Tecnologias utilizadas

- JavaScript
- Node.js
- MySQL 8.0
- MongoDB 7.0
- Docker
- Visual Studio Code

## Funcionalidades

- Cadastro, consulta, alteração e exclusão de clientes.
- Cadastro, consulta, alteração e exclusão de serviços.
- Cadastro, consulta, alteração e exclusão de atendimentos.
- Cadastro, consulta, alteração e exclusão de avaliações.
- Consulta utilizando JOIN.
- Relatório integrado dos dois bancos.
- Teste de validação de documento inválido.

## Banco de dados relacional - MySQL

O MySQL armazena clientes, serviços e atendimentos.

Esses dados foram armazenados no banco relacional porque possuem relacionamentos definidos e necessitam de integridade referencial por meio de chaves primárias e estrangeiras.

## Banco de dados não relacional - MongoDB

O MongoDB armazena as avaliações dos atendimentos, contendo:

- ID do atendimento;
- Nota;
- Comentário;
- E-mail.

A coleção utiliza validação com $jsonSchema, campos obrigatórios, validação de tipos, nota entre 1 e 5, comentário com no mínimo três caracteres e expressão regular para validar o formato básico do e-mail.

Foi criado um índice único no campo atendimentoId para facilitar as consultas e impedir avaliações duplicadas para o mesmo atendimento.

## Integração dos bancos

O campo atendimentoId do MongoDB referencia o ID do atendimento armazenado no MySQL.

A aplicação consulta os dois bancos e apresenta um relatório contendo cliente, serviço, preço, data, nota, comentário e média das avaliações por serviço.

A aplicação verifica a existência do atendimento antes de cadastrar uma avaliação e impede sua exclusão enquanto houver uma avaliação relacionada. Essa verificação não constitui uma transação distribuída.

## Modelo Entidade-Relacionamento

![Modelo ER](modelo-er.svg)

## Como executar o projeto

### Pré-requisitos

- Node.js
- Docker Desktop

### 1. Criar o container MySQL

```powershell
docker run -d --name barbearia-mysql -e MYSQL_ROOT_PASSWORD=barbearia123 -p 127.0.0.1:3306:3306 -v barbearia_mysql_data:/var/lib/mysql mysql:8.0
```

### 2. Criar o container MongoDB

```powershell
docker run -d --name barbearia-mongo -p 127.0.0.1:27017:27017 -v barbearia_mongo_data:/data/db mongo:7.0
```

Aguarde a inicialização dos bancos antes de executar os scripts.

### 3. Configurar o MySQL

```powershell
docker cp banco.sql barbearia-mysql:/tmp/banco.sql
docker exec barbearia-mysql sh -c "mysql -uroot -pbarbearia123 < /tmp/banco.sql"
```

### 4. Configurar o MongoDB

```powershell
docker cp mongo.js barbearia-mongo:/tmp/mongo.js
docker exec barbearia-mongo mongosh --file /tmp/mongo.js
```

### 5. Instalar as dependências

```powershell
npm.cmd install
```

### 6. Configurar as variáveis de ambiente

```powershell
Copy-Item .env.example .env
```

Configure o arquivo .env:

```env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=barbearia123
MYSQL_DATABASE=barbearia
MONGO_URL=mongodb://localhost:27017
```

As credenciais são destinadas exclusivamente ao ambiente acadêmico local. A recuperação da chave pública do MySQL sem TLS também está habilitada apenas para esse ambiente.

### 7. Executar a aplicação

```powershell
node app.js
```

Caso os containers já tenham sido criados e estejam parados, utilize:

```powershell
docker start barbearia-mysql barbearia-mongo
```

## Menu da aplicação

| Opção | Funcionalidade |
| --- | --- |
| 1 | Clientes |
| 2 | Serviços |
| 3 | Atendimentos |
| 4 | Avaliações |
| 5 | Consulta JOIN |
| 6 | Relatório integrado |
| 7 | Teste de documento inválido |
| 0 | Sair |

## Verificação do MongoDB

Consultar os índices:

```powershell
docker exec barbearia-mongo mongosh barbearia --eval "db.avaliacoes.getIndexes()"
```

Consultar as regras de validação:

```powershell
docker exec barbearia-mongo mongosh barbearia --eval "db.getCollectionInfos({name:'avaliacoes'})"
```

A opção 7 da aplicação demonstra a rejeição de um documento inválido pelo MongoDB, retornando o código de validação 121.

## Conclusão

O projeto demonstra a utilização integrada de bancos de dados relacionais e não relacionais, aplicando operações CRUD, relacionamentos, consultas JOIN, validação de documentos, expressões regulares e índices.
