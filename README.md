# NovaAPI

API REST para la gestión de usuarios, desarrollada con FastAPI, SQLAlchemy, SQLite y Pydantic.

## Características

- CRUD completo de usuarios
- Validaciones con Pydantic
- Base de datos SQLite
- Documentación automática con Swagger
- Interfaz web para registrar, editar y eliminar usuarios

## Vista del proyecto

![Panel de NovaAPI](screenshots/novaapi-dashboard.png)

## Ejecutar el proyecto

```bash
python -m venv venv
source venv/Scripts/activate
pip install -r requirements.txt
uvicorn app.main:app --reload