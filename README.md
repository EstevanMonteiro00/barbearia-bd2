# Sistema de Gerenciamento de Barbearia

## 1. Informações acadêmicas

- **Integrante:** Estevan Monteiro
- **Instituição:** Faculdade Senac Pelotas
- **Disciplina:** Banco de Dados II
- **Tema:** Sistema de Gerenciamento de Barbearia
- **Modalidade:** Trabalho individual

## 2. Objetivo do projeto

O projeto consiste em uma aplicação de gerenciamento de barbearia desenvolvida em JavaScript, utilizando Node.js e integrando dois bancos de dados: MySQL e MongoDB.

O sistema permite gerenciar clientes, serviços, atendimentos e avaliações por meio de um menu interativo no terminal.

O objetivo é aplicar os conhecimentos adquiridos na disciplina de Banco de Dados II, demonstrando na prática a utilização de bancos relacionais e não relacionais em uma mesma aplicação.

## 3. Tecnologias utilizadas

- JavaScript
- Node.js
- MySQL 8.0
- MongoDB 7.0
- Docker
- Visual Studio Code
- Git e GitHub

## 4. Funcionalidades

A aplicação possui as seguintes funcionalidades:

- Cadastro, consulta, alteração e exclusão de clientes.
- Cadastro, consulta, alteração e exclusão de serviços.
- Cadastro, consulta, alteração e exclusão de atendimentos.
- Cadastro, consulta, alteração e exclusão de avaliações.
- Consulta relacional utilizando JOIN.
- Relatório integrado entre MySQL e MongoDB.
- Cálculo da média das avaliações por serviço.
- Validação de documentos no MongoDB.
- Validação do formato de e-mail por expressão regular.
- Utilização de índice único para evitar avaliações duplicadas.

## 5. Banco de dados relacional — MySQL

O MySQL é responsável pelo armazenamento dos dados estruturados da barbearia.

O banco possui três tabelas relacionadas:

### Clientes

| Campo | Descrição |
|---|---|
| id | Identificador do cliente e chave primária |
| nome | Nome do cliente |

### Serviços

| Campo | Descrição |
|---|---|
| id | Identificador do serviço e chave primária |
| nome | Nome do serviço |
| preco | Valor do serviço |

### Atendimentos

| Campo | Descrição |
|---|---|
| id | Identificador do atendimento e chave primária |
| cliente_id | Chave estrangeira referente ao cliente |
| servico_id | Chave estrangeira referente ao serviço |
| data | Data do atendimento |

Um cliente pode possuir vários atendimentos, assim como um serviço pode estar presente em diferentes atendimentos.

O MySQL foi escolhido para armazenar essas informações porque elas possuem relacionamentos bem definidos e necessitam de integridade referencial por meio de chaves primárias e estrangeiras.

## 6. Modelo Entidade-Relacionamento (ER)

O modelo abaixo representa a estrutura do banco relacional e os relacionamentos entre as tabelas.

![Modelo Entidade-Relacionamento](modelo-er.svg)

Relacionamentos:

- Clientes e atendimentos: 1 para N.
- Serviços e atendimentos: 1 para N.

A tabela de atendimentos estabelece a ligação entre clientes e serviços.

## 7. Banco de dados não relacional — MongoDB

O MongoDB é utilizado para armazenar as avaliações dos atendimentos na coleção `avaliacoes`.

Cada documento possui os seguintes campos:

| Campo | Descrição |
|---|---|
| _id | Identificador gerado pelo MongoDB |
| atendimentoId | Identificador do atendimento no MySQL |
| nota | Nota atribuída ao atendimento |
| comentario | Comentário do cliente |
| email | E-mail informado na avaliação |

O MongoDB foi escolhido porque as avaliações possuem uma estrutura adequada ao armazenamento em documentos, permitindo flexibilidade para futuras informações adicionais.

Mesmo sendo um banco não relacional, foram definidas regras de validação para garantir a consistência dos documentos.

## 8. Validação com $jsonSchema

A coleção de avaliações possui regras de validação implementadas diretamente no MongoDB.

As regras estabelecidas são:

- O identificador do atendimento deve ser um número inteiro positivo.
- A nota deve ser um número inteiro entre 1 e 5.
- O comentário deve possuir pelo menos três caracteres.
- O e-mail deve possuir um formato válido conforme a expressão regular utilizada.
- Todos esses campos são obrigatórios.

A validação utiliza o modo `strict` e a ação `error`, fazendo com que documentos inválidos sejam rejeitados pelo banco.

### Expressão regular

O campo `email` utiliza a propriedade `pattern` do JSON Schema.

A expressão regular verifica se o endereço informado possui conteúdo antes do símbolo @, domínio e uma extensão após o ponto, sem espaços.

Exemplos:

| E-mail | Resultado esperado |
|---|---|
| joao@email.com | Aceito |
| maria@gmail.com | Aceito |
| emailinvalido | Rejeitado |
| joao@email | Rejeitado |

Essa validação verifica o formato básico do endereço, mas não confirma se o e-mail realmente existe.

## 9. Índice no MongoDB

Foi criado um índice único no campo `atendimentoId`.

Esse índice possui duas finalidades:

- Facilitar as consultas de avaliações pelo identificador do atendimento.
- Impedir que um mesmo atendimento possua mais de uma avaliação.

Dessa forma, é possível evitar avaliações duplicadas e melhorar a eficiência das consultas utilizadas na integração dos bancos.

## 10. Integração entre MySQL e MongoDB

A integração acontece por meio do campo `atendimentoId`, armazenado no MongoDB, que corresponde ao campo `id` da tabela de atendimentos do MySQL.

Antes de cadastrar uma avaliação, a aplicação verifica se o atendimento existe no MySQL.

Além disso, a aplicação impede a exclusão de um atendimento enquanto houver uma avaliação relacionada a ele.

Essas verificações são realizadas pela aplicação e não representam uma chave estrangeira entre os bancos ou uma transação distribuída.

A opção 6 do menu realiza uma consulta integrada, reunindo:

- Nome do cliente.
- Nome do serviço.
- Preço do serviço.
- Data do atendimento.
- Nota da avaliação.
- Comentário do cliente.
- Média das notas por serviço.

Essa funcionalidade demonstra a utilização efetiva dos dois bancos em uma mesma operação.

## 11. Estrutura do projeto

| Arquivo | Finalidade |
|---|---|
| app.js | Código principal da aplicação |
| banco.sql | Script de criação do banco MySQL |
| mongo.js | Criação da coleção, validação e índice |
| modelo-er.svg | Modelo entidade-relacionamento |
| package.json | Configurações e dependências do projeto |
| package-lock.json | Controle das versões das dependências |
| .env.example | Modelo das variáveis de ambiente |
| .gitignore | Arquivos ignorados pelo Git |
| README.md | Documentação do projeto |

O arquivo `.env` e a pasta `node_modules` não são enviados ao GitHub.

## 12. Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- Docker Desktop instalado e em execução.
- Git instalado, caso seja utilizada a clonagem do repositório.

Os comandos abaixo foram preparados para execução no terminal PowerShell do Windows.

### Etapa 1 — Clonar o repositório

```bash
git clone https://github.com/EstevanMonteiro00/barbearia-bd2.git
cd barbearia-bd2
```

### Etapa 2 — Criar o container MySQL

```bash
docker run -d --name barbearia-mysql -e MYSQL_ROOT_PASSWORD=barbearia123 -p 127.0.0.1:3306:3306 -v barbearia_mysql_data:/var/lib/mysql mysql:8.0
```

### Etapa 3 — Criar o container MongoDB

```bash
docker run -d --name barbearia-mongo -p 127.0.0.1:27017:27017 -v barbearia_mongo_data:/data/db mongo:7.0
```

Aguardar a inicialização dos bancos e verificar os containers:

```bash
docker ps
```

### Etapa 4 — Configurar o banco MySQL

```bash
docker cp banco.sql barbearia-mysql:/tmp/banco.sql
```

```bash
docker exec barbearia-mysql sh -c "mysql -uroot -pbarbearia123 < /tmp/banco.sql"
```

### Etapa 5 — Configurar o MongoDB

```bash
docker cp mongo.js barbearia-mongo:/tmp/mongo.js
```

```bash
docker exec barbearia-mongo mongosh --file /tmp/mongo.js
```

### Etapa 6 — Instalar as dependências

```bash
npm.cmd install
```

### Etapa 7 — Configurar as variáveis de ambiente

Criar o arquivo `.env` a partir do modelo disponível:

```powershell
Copy-Item .env.example .env
```

Preencher o arquivo `.env`:

```env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=barbearia123
MYSQL_DATABASE=barbearia
MONGO_URL=mongodb://localhost:27017
```

As credenciais apresentadas são destinadas exclusivamente ao ambiente acadêmico local. A recuperação da chave pública do MySQL sem TLS também foi habilitada para facilitar a execução nesse ambiente, não sendo indicada para produção.

### Etapa 8 — Executar a aplicação

```bash
node app.js
```

Se os bancos estiverem configurados corretamente, será apresentada a mensagem:

```text
MySQL e MongoDB conectados!
```

Caso os containers já tenham sido criados anteriormente e estejam parados, basta iniciá-los novamente:

```bash
docker start barbearia-mysql barbearia-mongo
```

Não é necessário criar novos containers a cada execução.

## 13. Menu da aplicação

| Opção | Funcionalidade |
|---|---|
| 1 | Gerenciar clientes |
| 2 | Gerenciar serviços |
| 3 | Gerenciar atendimentos |
| 4 | Gerenciar avaliações |
| 5 | Consulta utilizando JOIN |
| 6 | Relatório integrado |
| 7 | Teste de documento inválido |
| 0 | Encerrar aplicação |

As opções de gerenciamento possuem um submenu com as operações CRUD:

| Opção | Operação |
|---|---|
| 1 | Incluir |
| 2 | Consultar |
| 3 | Alterar |
| 4 | Excluir |

## 14. Demonstração prática

Durante o desenvolvimento foram realizados testes para verificar o funcionamento da aplicação e das operações nos dois bancos de dados.

### Cadastro de cliente

- Nome: João Silva.
- Resultado: cliente cadastrado com sucesso.

### Cadastro de serviço

- Nome: Corte degradê.
- Preço: R$ 40,00.
- Resultado: serviço cadastrado com sucesso.

### Cadastro de atendimento

- Cliente: João Silva.
- Serviço: Corte degradê.
- Data: 02/12/2026.
- Resultado: atendimento cadastrado no MySQL.

### Cadastro de avaliação

- ID do atendimento: 1.
- Nota: 5.
- Comentário: Excelente atendimento.
- E-mail: joao@email.com.
- Resultado: documento armazenado no MongoDB.

Os identificadores podem variar conforme os registros existentes no banco de dados.

### Consulta JOIN — Opção 5

A consulta JOIN combina as informações das tabelas de clientes, serviços e atendimentos.

Exemplo de resultado obtido:

| ID | Cliente | Serviço | Preço | Data |
|---|---|---|---|---|
| 1 | João Silva | Corte degradê | R$ 40,00 | 02/12/2026 |

Essa consulta permite visualizar informações relacionadas sem precisar consultar cada tabela individualmente.

### Relatório integrado — Opção 6

O relatório reúne os dados relacionais do MySQL com as avaliações do MongoDB.

Exemplo de resultado obtido:

| Informação | Resultado |
|---|---|
| Cliente | João Silva |
| Serviço | Corte degradê |
| Preço | R$ 40,00 |
| Nota | 5 |
| Comentário | Excelente atendimento |
| Média do serviço | 5,00 |

A média é calculada a partir das avaliações encontradas para cada serviço.

### Teste de documento inválido — Opção 7

A aplicação tenta inserir diretamente no MongoDB um documento contendo uma nota fora do intervalo permitido e um e-mail inválido.

O MongoDB rejeita o documento e apresenta a seguinte mensagem:

```text
Documento inválido rejeitado pelo $jsonSchema (código 121).
```

Esse resultado comprova que a validação está sendo realizada pelo próprio banco de dados.

## 15. Testes das operações CRUD

Todas as operações de inclusão, consulta, alteração e exclusão foram testadas.

| Entidade | Inclusão | Consulta | Alteração | Exclusão |
|---|---|---|---|---|
| Clientes | OK | OK | OK | OK |
| Serviços | OK | OK | OK | OK |
| Atendimentos | OK | OK | OK | OK |
| Avaliações | OK | OK | OK | OK |

Nos testes, foram utilizados registros adicionais para realizar alterações e exclusões, preservando os dados principais utilizados no relatório integrado.

## 16. Verificação dos bancos de dados

### Consultar as tabelas do MySQL

```bash
docker exec barbearia-mysql mysql -uroot -pbarbearia123 -D barbearia -e "SHOW TABLES;"
```

Tabelas esperadas:

```text
atendimentos
clientes
servicos
```

### Consultar os índices do MongoDB

```bash
docker exec barbearia-mongo mongosh barbearia --eval "db.avaliacoes.getIndexes()"
```

O resultado deve apresentar o índice padrão `_id_` e o índice único `atendimentoId_1`.

### Consultar as regras de validação

```bash
docker exec barbearia-mongo mongosh barbearia --eval "db.getCollectionInfos({name:'avaliacoes'})"
```

Esse comando permite verificar o JSON Schema, os campos obrigatórios, os tipos de dados, a expressão regular e as regras de validação da coleção.

## 17. Checklist dos requisitos

- [x] Conexão com MySQL.
- [x] Conexão com MongoDB.
- [x] Três tabelas relacionadas no banco relacional.
- [x] Operações de inclusão, consulta, alteração e exclusão.
- [x] Consulta utilizando JOIN.
- [x] Validação utilizando $jsonSchema.
- [x] Validação utilizando expressão regular.
- [x] Índice no MongoDB.
- [x] Funcionalidade integrada entre os bancos.
- [x] Modelo entidade-relacionamento.
- [x] Scripts SQL e MongoDB.
- [x] Documentação para execução do projeto.
- [x] Testes de funcionamento.

## 18. Conclusão

O desenvolvimento deste projeto permitiu aplicar os principais conteúdos estudados na disciplina de Banco de Dados II.

A utilização do MySQL possibilitou o armazenamento de informações estruturadas e relacionadas, enquanto o MongoDB foi utilizado para armazenar documentos de avaliações com regras de validação e controle de duplicidade.

A integração entre os bancos demonstrou como diferentes modelos de armazenamento podem trabalhar em conjunto dentro de uma mesma aplicação.

Os testes realizados confirmaram o funcionamento das operações CRUD, das consultas relacionais, da validação dos documentos e do relatório integrado.

O projeto foi desenvolvido para fins acadêmicos, atendendo aos requisitos técnicos propostos na atividade.