# 🤖 AI Tools Directory

A React-based directory for discovering and exploring useful AI tools across different categories.

## ✨ Features

* 🔍 Search AI tools
* 🗂️ Browse tools by category
* 🔥 View trending/featured tools
* 📄 View detailed information about each tool
* 🔖 Bookmark favorite tools using LocalStorage
* 🌙 Light/Dark mode
* 📱 Responsive design

## 🛠️ Tech Stack

* React.js
* JavaScript
* Tailwind CSS
* React Router
* LocalStorage
* Font Awesome

## 📸 Screenshots

> - Home Page

<img width="1920" height="1080" alt="Screenshot (135)" src="https://github.com/user-attachments/assets/d525b582-45ab-4933-beaf-269ba7b9439e" />

> - Categories

<img width="1920" height="1080" alt="Screenshot (136)" src="https://github.com/user-attachments/assets/d7aa7c03-abf1-4911-9f1a-f345a3fa3752" />

> - Tool Details

<img width="400" height="894" alt="Screenshot 2026-08-07 225849" src="https://github.com/user-attachments/assets/158eba34-ee46-4e0c-b88e-d2fc4e201b0f" />

> - Bookmarks

<img width="1920" height="1080" alt="Screenshot (137)" src="https://github.com/user-attachments/assets/f9d15526-4557-4e73-92aa-44158e2ad4b0" />

## 📂 Project Structure

```text
src/
├── assets/
├── components/
├── data/
│   └── tools.js
├── pages/
├── App.jsx
├── main.jsx 
└── index.css 
```

## 🚀 Getting Started

```bash
git clone https://github.com/MDarshath007/AI-Tools-Directory.git
cd ai-tools-directory
npm install
npm run dev
```
## Docker Deployment

This project is containerized using Docker with a multi-stage build approach.

### Technologies Used
- Docker
- Node.js 22 Alpine
- Nginx Alpine
- React + Vite

### Docker Architecture

The application uses a multi-stage Docker build:

1. **Build Stage:** Uses Node.js to install dependencies and generate optimized production files using `npm run build`.
2. **Production Stage:** Uses Nginx to serve the generated static files.

### Build Docker Image

```bash
docker build -t your-dockerhub-username/react-frontend .
```

### Run Container

```bash
docker run -d -p 8080:80 --name react-frontend your-dockerhub-username/react-frontend
```

Access the application:

`http://localhost:8080`

### Pull from Docker Hub

```bash
docker pull your-dockerhub-username/react-frontend
```

### Run from Docker Hub

```bash
docker run -d -p 8080:80 --name react-frontend your-dockerhub-username/react-frontend
```

## 👨‍💻 Author

**Mohammed Arshath A**

B.Tech Computer Science and Business Systems Student

⭐ If you like the project, consider giving it a star!
