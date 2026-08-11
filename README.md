# NovaAPI 🚀

NovaAPI is a REST API developed with **FastAPI** and **Python**, designed to manage users and products through CRUD operations.

The project includes automatic API documentation with Swagger and ReDoc, data validation using Pydantic, database integration with SQLAlchemy, and a clean modular structure.

---

## 🇺🇸 English

### 📌 About the Project

NovaAPI is a backend REST API created to practice and demonstrate modern API development using Python and FastAPI.

The application allows users to perform CRUD operations for different entities such as users and products.

### ✨ Features

* REST API with FastAPI
* User management
* Product management
* Create, Read, Update and Delete operations
* Data validation with Pydantic
* Database integration with SQLAlchemy
* Modular project structure
* Automatic Swagger documentation
* ReDoc documentation
* HTML templates support with Jinja2
* CORS configuration
* Error handling

### 🛠️ Technologies

* Python
* FastAPI
* SQLAlchemy
* Pydantic
* Uvicorn
* Jinja2
* HTML
* CSS

### 📁 Project Structure

```text
NovaAPI/
│
├── app/
│   ├── main.py
│   ├── database.py
│   ├── models/
│   ├── schemas/
│   ├── routers/
│   └── services/
│
├── templates/
│
├── static/
│   └── styles/
│
├── requirements.txt
└── README.md
```

### 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/estebanshuffle-hub/NovaAPI.git
```

Enter the project directory:

```bash
cd NovaAPI
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

### ▶️ Run the Project

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

The API will be available at:

```text
http://127.0.0.1:8000
```

### 📚 API Documentation

FastAPI automatically generates interactive API documentation.

Swagger UI:

```text
http://127.0.0.1:8000/docs
```

ReDoc:

```text
http://127.0.0.1:8000/redoc
```

### 🔄 CRUD Operations

The API supports operations such as:

```text
GET     → Get records
POST    → Create records
PUT     → Update records
DELETE  → Delete records
```

### 🎯 Project Purpose

The purpose of NovaAPI is to demonstrate knowledge in:

* REST API development
* Backend architecture
* CRUD operations
* Data validation
* Database management
* API documentation
* Python backend development

---

# 🇨🇷 Español

## 📌 Sobre el Proyecto

NovaAPI es una API REST desarrollada con **Python y FastAPI**, creada para practicar y demostrar el desarrollo moderno de aplicaciones backend.

La aplicación permite administrar diferentes entidades, como usuarios y productos, mediante operaciones CRUD.

## ✨ Características

* API REST desarrollada con FastAPI
* Gestión de usuarios
* Gestión de productos
* Operaciones Crear, Leer, Actualizar y Eliminar
* Validación de datos con Pydantic
* Integración con base de datos mediante SQLAlchemy
* Estructura modular
* Documentación automática con Swagger
* Documentación con ReDoc
* Soporte para plantillas HTML con Jinja2
* Configuración de CORS
* Manejo de errores

## 🛠️ Tecnologías

* Python
* FastAPI
* SQLAlchemy
* Pydantic
* Uvicorn
* Jinja2
* HTML
* CSS

## 📁 Estructura del Proyecto

```text
NovaAPI/
│
├── app/
│   ├── main.py
│   ├── database.py
│   ├── models/
│   ├── schemas/
│   ├── routers/
│   └── services/
│
├── templates/
│
├── static/
│   └── styles/
│
├── requirements.txt
└── README.md
```

## 🚀 Instalación

Clona el repositorio:

```bash
git clone https://github.com/estebanshuffle-hub/NovaAPI.git
```

Entra en la carpeta del proyecto:

```bash
cd NovaAPI
```

Crea un entorno virtual:

```bash
python -m venv venv
```

Activa el entorno virtual en Windows:

```bash
venv\Scripts\activate
```

Instala las dependencias:

```bash
pip install -r requirements.txt
```

## ▶️ Ejecutar el Proyecto

Inicia el servidor de FastAPI:

```bash
uvicorn app.main:app --reload
```

La API estará disponible en:

```text
http://127.0.0.1:8000
```

## 📚 Documentación de la API

FastAPI genera automáticamente documentación interactiva.

Swagger UI:

```text
http://127.0.0.1:8000/docs
```

ReDoc:

```text
http://127.0.0.1:8000/redoc
```

## 🔄 Operaciones CRUD

La API permite realizar operaciones como:

```text
GET     → Obtener registros
POST    → Crear registros
PUT     → Actualizar registros
DELETE  → Eliminar registros
```

## 🎯 Objetivo del Proyecto

NovaAPI fue desarrollado para demostrar conocimientos en:

* Desarrollo de APIs REST
* Arquitectura backend
* Operaciones CRUD
* Validación de datos
* Gestión de bases de datos
* Documentación de APIs
* Desarrollo backend con Python

---

## 👨‍💻 Author

**Jorge Cubillo**

Software Developer | QA Tester | Game Tester

GitHub: [estebanshuffle-hub](https://github.com/estebanshuffle-hub)

---

⭐ If you like this project, consider giving it a star.

⭐ Si te gusta este proyecto, puedes dejar una estrella en el repositorio.
