# 🚀 TaskFlow – Full Stack Task Manager

TaskFlow es una aplicación **full-stack** para gestionar tareas, construida con **React, Node.js y MongoDB**, con autenticación mediante **JWT**.  
Diseñada como proyecto de práctica realista y lista para portafolio.

> ❌ Sin MySQL  
> ✅ Código limpio  
> ✅ Arquitectura clara (MVC + Services)

---

## 🧠 Funcionalidades

- Registro de usuarios
- Inicio de sesión con JWT
- Crear, listar, completar y eliminar tareas
- Cada usuario solo puede ver sus propias tareas
- Persistencia de datos en MongoDB

---

## 🛠️ Stack Tecnológico

### Frontend
- React (Vite)
- React Router DOM
- Axios

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- JWT (JSON Web Tokens)
- bcryptjs

---

## 📁 Estructura del Proyecto

taskflow/
│
├── backend/
│ ├── src/
│ │ ├── config/
│ │ ├── models/
│ │ ├── controllers/
│ │ ├── routes/
│ │ ├── middleware/
│ │ └── index.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ ├── services/
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── package.json
│
└── README.md


---

## ⚙️ Instalación y uso

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/taskflow.git
cd taskflow
cd backend
npm install
MONGO_URI=mongodb+srv://usuario:password@cluster.mongodb.net/taskflow
JWT_SECRET=supersecreto
PORT=4000
npm run dev
http://localhost:4000
http://localhost:5173
👨‍💻 Autor

Desarrollado por Santiago
Proyecto de práctica full-stack sin MySQL 😎


---

## 😏 Opinión honesta
Con este README:
- tu repo **no parece de principiante**
- el reclutador entiende todo en 30 segundos
- se nota que sabes estructurar proyectos

Si quieres, el siguiente paso puede ser:
- ✨ README más “corporativo”
- 📸 agregar screenshots
- 🚀 texto para LinkedIn
- 🌍 guía de deploy paso a paso

Tú manda, *arquitecto del TaskFlow* 🧠💻

