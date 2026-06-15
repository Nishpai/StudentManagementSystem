# Student Management System

This is a full-stack Student Management System designed for a DevOps laboratory environment. The project includes a frontend built with HTML, CSS, and JavaScript, a backend powered by Python Flask, and a complete DevOps pipeline using Git, Jenkins, SonarQube, and Docker.

## Technology Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Python Flask
- **Data Storage**: In-memory Python list
- **DevOps**: Git, Jenkins, SonarQube, Docker

## Features

- **Student Registration**: Add new students with their name, USN, department, semester, and CGPA.
- **View Students**: Display a list of all registered students.
- **Update Student**: Modify the details of an existing student.
- **Delete Student**: Remove a student's record.
- **Search Student**: Find a student by their USN.
- **Responsive UI**: A modern and user-friendly interface that works on all devices.

## Project Structure

```
StudentManagementSystem/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── app.py
│   └── requirements.txt
│
├── Dockerfile
├── Jenkinsfile
├── sonar-project.properties
├── .dockerignore
├── README.md
└── .gitignore
```

## Installation and Running Locally

### Prerequisites

- Python 3.11 or higher
- pip (Python package installer)
- Docker

### Steps

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/YOUR_USERNAME/StudentManagementSystem.git
    cd StudentManagementSystem
    ```

2.  **Install backend dependencies:**

    ```bash
    pip install -r backend/requirements.txt
    ```

3.  **Run the Flask backend server:**

    ```bash
    python backend/app.py
    ```

    The backend will be running at `http://127.0.0.1:5000`.

4.  **Open the frontend:**

    Open the `frontend/index.html` file in your web browser. The application should now be fully functional.

## Docker Commands

You can build and run this application using Docker.

1.  **Build the Docker image:**

    ```bash
    docker build -t student-management-system .
    ```

2.  **Run the Docker container:**

    ```bash
    docker run -p 5000:5000 student-management-system
    ```

    The application will be accessible at `http://127.0.0.1:5000`. You still need to open `frontend/index.html` in your browser to interact with the UI.

## Jenkins Pipeline Explanation

The `Jenkinsfile` defines a CI/CD pipeline with the following stages:

1.  **Checkout Source Code**: Clones the source code from the Git repository.
2.  **Install Dependencies**: Installs the required Python packages for the backend.
3.  **SonarQube Analysis**: Performs static code analysis using SonarQube to check for code quality and security vulnerabilities.
4.  **Docker Build**: Builds a Docker image of the application.
5.  **Success Message**: A simple message to indicate that the pipeline has completed successfully.

To use this pipeline, you need to have Jenkins, Docker, and SonarQube installed and configured. You will also need to configure the SonarQube scanner tool in Jenkins.

## SonarQube Integration

The `sonar-project.properties` file is configured to scan both the frontend and backend source code.

-   `sonar.projectKey`: A unique key for the project in SonarQube.
-   `sonar.projectName`: The display name of the project in SonarQube.
-   `sonar.sources`: Specifies the directories to be scanned.
-   `sonar.exclusions`: Specifies files and directories to be excluded from the scan.
-   `sonar.language`: Defines the programming languages to be analyzed.

To run a scan, you need a running SonarQube server. The Jenkins pipeline is pre-configured to execute the scan.
