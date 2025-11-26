# 🎓 Gerenciador de Cursos - Eficaz

Sistema de gerenciamento de aprendizado (LMS) fullstack, desenvolvido para facilitar a criação, gestão e consumo de cursos online. O sistema permite que instrutores gerenciem conteúdos e que alunos assistam aulas, respondam atividades e emitam certificados.

## 🚀 Tecnologias Utilizadas

### Backend
- **C# .NET 8** (Web API)
- **Entity Framework Core** (ORM)
- **MySQL** (Banco de Dados)
- **iText7** (Geração de PDF/Certificados)
- **BCrypt** (Segurança/Hash de senhas)

### Frontend
- **Vue.js 3** (Composition API)
- **Vite** (Build tool)
- **Axios** (Consumo de API)
- **CSS Puro** (Estilização customizada)

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:
1.  [Node.js](https://nodejs.org/) (Versão LTS recomendada)
2.  [.NET SDK](https://dotnet.microsoft.com/download) (Versão 8.0 ou superior)
3.  [MySQL Server](https://dev.mysql.com/downloads/mysql/) e **MySQL Workbench**
4.  [Git](https://git-scm.com/)

---

## ⚙️ Configuração e Instalação

### 1. Configuração do Banco de Dados

1.  Abra o projeto do **Backend** (`Gerenciador de Curso/`).
2.  Abra o arquivo `appsettings.json`.
3.  Verifique a **Connection String**. Certifique-se de que o usuário (`root`) e a senha (`1234` ou a sua senha local) estão corretos para o seu MySQL:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Port=3306;Database=gerenciador_curso_db;User=root;Password=SUA_SENHA_AQUI;TreatTinyAsBoolean=true;CharSet=utf8mb4;"
}