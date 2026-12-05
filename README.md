## About the Project

Net Computer is a data-driven commerce platform focused on intelligent product recommendations. It uses embeddings and behavioral data analysis.

The platform is built with Next.js, Spring Boot, and PostgreSQL with pgvector.


## Architecture

The project follows an MVC-style, layered architecture organized as a modular monolith by business feature. The Next.js frontend provides the views, while the Spring Boot backend exposes REST controllers, services, domain models, and repositories.

```mermaid
flowchart LR
    Web[Next.js storefront] --> API[Spring Boot API]
    API --> DB[(PostgreSQL + pgvector)]
    API <--> Bedrock[Amazon Bedrock embeddings]
    DB --> ETL[ETL and analytics]
    Logs[Application logs] --> ETL
    ETL --> DB
```

## Starting Development

From the repository root, create a local `.env` file using `.env.example` as a template.

### Docker Compose

To build and run the frontend, backend, and database together:

```powershell
docker compose up -d --build
```

The frontend is available at `http://localhost:3000` and the backend at `http://localhost:4001/api`. Stop any local processes using these ports first. The backend connects to the database through the Compose network; `NEXT_PUBLIC_API_URL` must point to the backend address accessible from the browser and is embedded when the frontend image is built.

For access from another host, set `NEXT_PUBLIC_API_URL` to the externally accessible backend URL before building and configure the backend CORS allowed origin accordingly.

### Database
```powershell
docker compose -f docker-compose.local.yml up -d
```

Available at `localhost:5432`

### Frontend

```powershell
cd front-main
npm install
npm run dev
```

Available at `http://localhost:3000`

### Backend

Requires Java 25 and Maven. Ensure `JAVA_HOME` points to the Java 25 JDK.

```powershell
cd back-main
mvn spring-boot:run
```

Available at `http://localhost:4001/api`

## AWS Infrastructure

Configure AWS credentials with permissions to create EC2, networking, and IAM resources. From the repository root:

```powershell
cd infra
terraform init
terraform apply
```

This provisions the infrastructure in `us-east-1`; installing Docker and deploying the application are separate steps.

Connect to the instance using AWS Systems Manager Session Manager:

```powershell
aws ssm start-session --target i-0f5756ca0db0bbaf3 --region us-east-1
```

This requires the Session Manager plugin and permission to start a session. If the instance is recreated, use the new `instance_id` from `terraform output`.
