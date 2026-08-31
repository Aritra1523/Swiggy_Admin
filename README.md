# 🛠️ Swiggy Admin Panel

A modern **Admin Dashboard** for a full-stack food delivery application, built with **Next.js, TypeScript, Tailwind CSS, Zustand, Axios, and Yup**.

## 🚀 Features

* 🔐 Admin authentication
* 📊 Admin dashboard
* 🏪 View pending restaurant applications
* ✅ Approve/reject restaurant applications
* 🍽️ Manage approved restaurants
* 📦 Manage restaurant-related data
* 🔔 User-friendly notifications
* 📱 Responsive admin interface

## 🛠️ Tech Stack

* **Next.js 16**
* **React 19**
* **TypeScript**
* **Tailwind CSS**
* **Zustand** — State management
* **Axios** — API requests
* **Yup + React Hook Form** — Form validation
* **SweetAlert2** — Notifications
* **Lucide React / React Icons** — Icons

## 🏗️ Architecture

```text
Admin Panel
     ↓
Next.js + React
     ↓
Zustand
     ↓
Axios
     ↓
Node.js + Express Backend
     ↓
MongoDB
```

## ⚙️ Installation

```bash
git clone https://github.com/Aritra1523/Swiggy_Admin.git

cd Swiggy_Admin

npm install

npm run dev
```

Admin Panel runs at:

```text
http://localhost:3000
```

## 🔐 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

For production, replace it with your deployed backend URL.

## 🔗 Related Projects

### 👤 User & Restaurant Frontend

https://github.com/Aritra1523/Swiggy_Frontend

### ⚙️ Backend

https://github.com/NILL-DATTA/Swiggy_Node_Js

## 👨‍💻 Author

**Aritra Das**

GitHub: https://github.com/Aritra1523

> This project is created for learning and portfolio purposes and is not affiliated with Swiggy.
