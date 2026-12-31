# 🤖 AI Tools Directory

A React-based directory for discovering and exploring useful AI tools across different categories. This project is also containerized using Docker and includes an automated CI/CD pipeline built with GitHub Actions.

## ✨ Application Features

- 🔍 Search AI tools
- 🗂️ Browse tools by category
- 🔥 View trending/featured tools
- 📄 View detailed information about each tool
- 🔖 Bookmark favorite tools using LocalStorage
- 🌙 Light/Dark mode
- 📱 Responsive design

## 🛠️ Technology Stack

**Frontend**
- React.js
- JavaScript
- Tailwind CSS
- React Router
- LocalStorage
- Font Awesome

**DevOps & Tools**
- Git & GitHub
- GitHub Actions
- Docker
- Docker Hub
- Node.js 22 Alpine
- Nginx Alpine

## 📸 Screenshots

### Home Page
<img width="1920" height="1080" alt="Home Page" src="https://github.com/user-attachments/assets/d525b582-45ab-4933-beaf-269ba7b9439e" />

### Categories
<img width="1920" height="1080" alt="Categories" src="https://github.com/user-attachments/assets/d7aa7c03-abf1-4911-9f1a-f345a3fa3752" />

### Tool Details
<img width="400" height="894" alt="Tool Details" src="https://github.com/user-attachments/assets/158eba34-ee46-4e0c-b88e-d2fc4e201b0f" />

### Bookmarks
<img width="1920" height="1080" alt="Bookmarks" src="https://github.com/user-attachments/assets/f9d15526-4557-4e73-92aa-44158e2ad4b0" />

## ⚙️ CI/CD Pipeline

This project uses **GitHub Actions** to automate application validation and Docker image publishing.

### Pipeline Workflow

Whenever code is pushed to the `main` branch, GitHub Actions automatically:

1. Checks out the repository.
2. Sets up the Node.js environment.
3. Installs dependencies using `npm ci`.
4. Runs ESLint to check code quality.
5. Builds the React application using `npm run build`.
6. Builds a Docker image.
7. Authenticates with Docker Hub using GitHub Secrets.
8. Pushes the Docker image to Docker Hub.

If dependency installation, linting, or the production build fails, the workflow stops before publishing the image.

### Pipeline Architecture

```text
Developer
    |
    | git push
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    +--> Checkout Source Code
    |
    +--> Setup Node.js
    |
    +--> npm ci
    |
    +--> npm run lint
    |
    +--> npm run build
    |
    +--> Build Docker Image
    |
    +--> Login to Docker Hub
    |
    v
Docker Hub
    |
    v
Published Docker Image
```

## 🐳 Docker Containerization

The application uses a **multi-stage Docker build** to create an optimized production image.

### Docker Architecture

**Stage 1 – Build Stage**
- Uses Node.js 22 Alpine.
- Installs project dependencies.
- Generates optimized production files using Vite.

**Stage 2 – Production Stage**
- Uses Nginx Alpine.
- Copies the generated production files from the build stage.
- Serves the React application through Nginx on port 80.

### Build Docker Image

```bash
docker build -t arshath082/ai-tools-directory:0.0.1 .
```

### Run Container

```bash
docker run -d -p 8080:80 --name ai-tools-directory arshath082/ai-tools-directory:0.0.1
```

Access the application:

`http://localhost:8080`

### Pull Image from Docker Hub

```bash
docker pull arshath082/ai-tools-directory:0.0.1
```

### Run the Published Image

```bash
docker run -d -p 8080:80 --name ai-tools-directory arshath082/ai-tools-directory:0.0.1
```

**Docker Hub Repository:**  
https://hub.docker.com/r/arshath082/ai-tools-directory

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

.github/
└── workflows/
    └── docker-build-push.yml

Dockerfile
.dockerignore
package.json
package-lock.json
```

## 🚀 Run Locally

Clone the repository:

```bash
git clone https://github.com/MDarshath007/AI-Tools-Directory.git
cd AI-Tools-Directory
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run linting:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## 👨‍💻 Author

**Mohammed Arshath A**

B.Tech Computer Science and Business Systems Student

- GitHub: https://github.com/MDarshath007
- Portfolio: https://mdarshath007.github.io/Portfolio/

⭐ If you like this project, consider giving it a star!