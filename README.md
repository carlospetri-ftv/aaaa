# 📝 Lista de Tarefas (To-Do List)

Projeto completo de lista de tarefas com **Spring Boot (Backend)** e **Angular (Frontend)**.  
O objetivo é demonstrar uma arquitetura cliente-servidor, onde a API central gerencia as tarefas e o cliente web consome esses dados.

---

## ⚙️ Tecnologias Utilizadas

- **Backend (API REST)**
  - Java 17+
  - Spring Boot 3.x
  - Spring Web, Spring Data JPA
  - Banco H2 (em memória)
  - Lombok

- **Frontend (Cliente Web)**
  - Angular 17+
  - Node.js + npm
  - HttpClient

---

## 📂 Estrutura do Projeto

```
listadetarefas-projeto/
│
├── listadetarefas-api/       # Backend em Spring Boot
│   ├── src/
│   │   ├── main/java/br/com/curso/listadetarefas/api/
│   │   │   ├── tarefa/       # Camada de domínio da aplicação
│   │   │   │   ├── Tarefa.java
│   │   │   │   ├── TarefaController.java
│   │   │   │   ├── TarefaRepository.java
│   │   │   │   └── TarefaService.java
│   │   │   └── ListadetarefasApiApplication.java
│   │   └── main/resources/application.properties
│   └── pom.xml
│
└── listadetarefas-web/       # Frontend em Angular
    └── src/app/
        ├── models/tarefa.ts
        ├── services/tarefa.service.ts
        └── components/task-list/
            ├── task-list.component.ts
            ├── task-list.component.html
            └── task-list.component.css
```

---

## 🚀 Como Rodar o Projeto

### 🔹 Backend (API Spring Boot)

1. Vá até a pasta `listadetarefas-api`
2. Rode o projeto:
   ```bash
   ./mvnw spring-boot:run
   ```
   ou pela sua IDE (IntelliJ, Eclipse).
3. A API estará disponível em:  
   👉 `http://localhost:8080/api/tarefas`

- Console do H2:  
  👉 `http://localhost:8080/h2-console`  
  - JDBC URL: `jdbc:h2:mem:testdb`  
  - Usuário: `sa`  
  - Senha: (em branco)

---

### 🔹 Frontend (Angular)

1. Vá até a pasta `listadetarefas-web`
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode o servidor Angular:
   ```bash
   ng serve --open
   ```
4. O app abrirá no navegador em:  
   👉 `http://localhost:4200`

---

## ✅ Funcionalidades

- Listar todas as tarefas
- Adicionar uma nova tarefa
- Editar a descrição e status (concluída/não concluída)
- Deletar tarefas

---

## 📌 Observações

- O backend **precisa estar rodando** antes do frontend.
- O banco é **em memória (H2)**, então os dados são apagados quando reiniciar a aplicação.
- O projeto está pronto para ser adaptado a outros bancos (ex: MySQL, PostgreSQL).

---

## 👨‍💻 Autor
Carlos Petri

Feito para estudos de arquitetura cliente-servidor com **Spring Boot + Angular**.
