☁️ FoodExpress – AWS-Based Cloud Food Delivery Application

<p align="center">
  <strong>Demonstrating Amazon Web Services Integration Through a Full-Stack Cloud Application</strong>
</p><p align="center">
  <img src="https://img.shields.io/badge/AWS-Cloud%20Computing-orange?logo=amazonaws" alt="AWS">
  <img src="https://img.shields.io/badge/EC2-Cloud%20Hosting-orange?logo=amazonec2" alt="EC2">
  <img src="https://img.shields.io/badge/DynamoDB-NoSQL-blue?logo=amazondynamodb" alt="DynamoDB">
  <img src="https://img.shields.io/badge/IAM-Access%20Management-red?logo=amazonaws" alt="IAM">
  <img src="https://img.shields.io/badge/SNS-Notifications-purple?logo=amazonaws" alt="SNS">
  <img src="https://img.shields.io/badge/Java-21-orange?logo=openjdk" alt="Java">
  <img src="https://img.shields.io/badge/Spring%20Boot-Backend-brightgreen?logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/License-Educational-lightgrey" alt="Educational Project">
</p>---

📌 1. Project Overview

FoodExpress is an AWS-based cloud computing project developed to demonstrate the practical implementation and integration of Amazon Web Services (AWS).

The project uses a food delivery application as a real-world example to demonstrate cloud infrastructure, database services, access management and notification services.

The application combines a React and TypeScript frontend with a Java Spring Boot backend and AWS cloud infrastructure.

The backend and frontend are hosted on an Amazon EC2 instance. Amazon DynamoDB is used to store food menu and registered user information. AWS IAM provides role-based permissions for accessing AWS resources. Amazon SNS is configured to support notification functionality.

The primary objective is to understand how different AWS services work together to support a cloud-hosted application.

Project Information

Detail| Description
Project Name| FoodExpress
Project Domain| AWS Cloud Computing
Application Type| Full-Stack Web Application
Application Purpose| Food Delivery
Cloud Provider| Amazon Web Services
Frontend| React, TypeScript, Vite
Backend| Java 21, Spring Boot
Database| Amazon DynamoDB
Compute Service| Amazon EC2
Access Management| AWS IAM
Notification Service| Amazon SNS
Web Server| Nginx
Build Tool| Maven
Version Control| Git and GitHub
AWS Region| ap-southeast-2 (Sydney)

---

🎯 2. Project Objectives

The main objective is to demonstrate the practical usage of AWS cloud services through a working web application.

1. Understand AWS cloud computing concepts.
2. Deploy a full-stack application using Amazon EC2.
3. Integrate Amazon DynamoDB for NoSQL data storage.
4. Configure AWS IAM roles and permissions.
5. Configure Amazon SNS for application notifications.
6. Connect a Java Spring Boot backend with AWS services.
7. Implement REST APIs for frontend-backend communication.
8. Store registered user information in DynamoDB.
9. Demonstrate secure password hashing using BCrypt.
10. Maintain project source code using GitHub.
11. Understand cloud application deployment and service integration.

---

☁️ 3. AWS Services Used

The following AWS services form the core of the FoodExpress project.

3.1 Amazon EC2 – Elastic Compute Cloud

Purpose: Cloud Application Hosting

Amazon EC2 provides the virtual server environment used to host the FoodExpress application.

The EC2 instance runs Amazon Linux 2023 and hosts the frontend and Java Spring Boot backend.

Implementation:

- Created an Amazon EC2 instance.
- Configured Amazon Linux 2023.
- Installed Java 21.
- Installed Node.js and npm.
- Deployed the Spring Boot backend.
- Built and deployed the frontend.
- Configured Nginx as a reverse proxy.
- Connected the public application URL to the EC2 instance.

Application details:

Property| Value
Service| Amazon EC2
Operating System| Amazon Linux 2023
Backend Port| 8080
Frontend Port| 3000
Public HTTP Port| 80
Web Server| Nginx
AWS Region| ap-southeast-2

Application URL:

http://foodexpress.qd.je

Backend Health API:

http://foodexpress.qd.je/api/health

What this demonstrates:

Practical experience in launching, configuring and deploying applications on AWS virtual machines.

3.2 Amazon DynamoDB

Purpose: Cloud NoSQL Database

Amazon DynamoDB is used to store and retrieve application information.

FoodExpress uses two DynamoDB tables.

Table 1: FoodExpressMenu

Property| Value
Table Name| FoodExpressMenu
Partition Key| foodld
Key Type| String
Region| ap-southeast-2
Purpose| Food menu storage

Example database item:

{
  "foodld": "FOOD001",
  "name": "Chicken Biryani",
  "price": 180,
  "category": "Biryani"
}

Table 2: FoodExpressUsers

Property| Value
Table Name| FoodExpressUsers
Partition Key| email
Key Type| String
Region| ap-southeast-2
Purpose| User account storage

The user table stores registration details, including:

- User name.
- Email address.
- BCrypt-hashed password.
- Account creation information.

Integration with Spring Boot:

The Java backend uses the AWS SDK for Java to communicate with DynamoDB.

Registration information is saved in the FoodExpressUsers table, and login requests verify credentials against the stored password hash.

What this demonstrates:

- NoSQL database creation.
- DynamoDB table configuration.
- Partition key configuration.
- Cloud data storage.
- Reading and writing database records.
- Backend integration with DynamoDB.

3.3 AWS IAM – Identity and Access Management

Purpose: Cloud Security and Access Control

AWS IAM is used to control access to AWS services.

FoodExpress uses an IAM role attached to its EC2 instance to allow the backend application to access the required AWS resources.

Implementation:

- Configured an IAM role for EC2.
- Attached the role to the EC2 instance.
- Provided permissions for DynamoDB operations.
- Configured SNS permissions for notification integration.
- Used role-based access instead of hard-coded AWS credentials.

Benefits:

- Centralized access management.
- Role-based AWS permissions.
- Reduced exposure of access keys.
- Controlled access to AWS services.
- Improved cloud security.

What this demonstrates:

Practical understanding of IAM roles, policies and permissions for AWS applications.

3.4 Amazon SNS – Simple Notification Service

Purpose: Cloud Messaging and Notifications

Amazon SNS is configured to support FoodExpress notification functionality.

SNS allows applications to publish messages to a topic, which can distribute notifications to subscribed endpoints.

Configuration details:

Property| Value
Service| Amazon SNS
Topic Name| FoodExpressOrders
Region| ap-southeast-2
Subscription Type| Email
Subscription Status| Confirmed

Implementation:

1. Created the FoodExpressOrders SNS topic.
2. Configured an email subscription.
3. Confirmed the email subscription.
4. Added SNS integration dependencies to the backend.
5. Implemented notification publishing functionality in the backend source code.

What this demonstrates:

- SNS topic creation.
- Email subscription configuration.
- Cloud messaging concepts.
- Backend integration with SNS.

Verification note: The topic and email subscription are configured, and the backend notification endpoint is implemented. Live message delivery through the deployed endpoint still needs final verification.

---

🏗️ 4. AWS System Architecture

FoodExpress follows a cloud-based architecture in which application components communicate with AWS services.

                 USERS
                   |
                   |
            FOOD EXPRESS
               FRONTEND
            React + TypeScript
                   |
                   |
                 NGINX
               EC2 : 80
                   |
                   |
          JAVA SPRING BOOT
              BACKEND
               EC2 : 8080
                   |
          +--------+--------+
          |        |        |
          |        |        |
       DYNAMODB   IAM      SNS
          |                 |
     +----+----+        Notifications
     |         |
   MENU      USERS
   DATA      DATA

Architecture Explanation

1. User Layer

Users access the FoodExpress web application through a browser.

2. Frontend Layer

React and TypeScript provide the user interface.

3. EC2 Infrastructure Layer

Amazon EC2 hosts the frontend and backend services.

4. Nginx Layer

Nginx receives incoming HTTP requests and forwards them to the frontend or backend.

5. Backend Layer

Java Spring Boot processes requests and communicates with AWS services.

6. Database Layer

Amazon DynamoDB stores food menu information and user registration details.

7. Security Layer

AWS IAM manages permissions for the EC2 application.

8. Notification Layer

Amazon SNS provides the configured topic-based notification mechanism.

---

🔄 5. Application Workflow

The application demonstrates how a cloud-hosted web application communicates with AWS services.

User Registration Workflow

1. A user opens the FoodExpress website.
2. The user enters registration details.
3. The frontend sends a request to the Spring Boot backend.
4. The backend validates the details.
5. The password is hashed using BCrypt.
6. The backend stores the user record in Amazon DynamoDB.
7. The registration response is returned to the frontend.

User Login Workflow

1. A registered user enters their email and password.
2. The frontend sends a login request.
3. Spring Boot retrieves the user record from DynamoDB.
4. BCrypt verifies the submitted password.
5. The backend returns the login result.

Food Menu Workflow

1. A user opens the food menu.
2. The frontend requests menu information.
3. Spring Boot processes the API request.
4. The backend communicates with DynamoDB.
5. Menu information is returned as JSON.
6. The frontend displays the available food items.

Notification Workflow

1. The backend receives a notification request.
2. The backend is designed to publish a message to Amazon SNS.
3. SNS distributes the message to configured subscriptions.
4. Subscribers can receive notifications.

The live notification workflow must be tested on the deployed EC2 application before claiming successful end-to-end delivery.

---

💻 6. Technologies Used

Technology| Purpose
React| Frontend development
TypeScript| Frontend programming
Vite| Frontend build tool
HTML and CSS| User interface
Java 21| Backend programming
Spring Boot| Backend framework
AWS SDK for Java| AWS service integration
Spring Security Crypto| Password hashing support
BCrypt| Password hashing
Maven| Dependency management
REST API| Application communication
JSON| Data exchange
Amazon EC2| Cloud hosting
Amazon DynamoDB| NoSQL database
AWS IAM| Access management
Amazon SNS| Notifications
Nginx| Reverse proxy
Git| Version control
GitHub| Source code repository

---

🔌 7. Backend REST API Documentation

The Spring Boot backend exposes REST APIs for application operations.

7.1 Health Check API

Method: GET

Endpoint:

/api/health

Purpose: Checks whether the backend application is running.

Example:

curl http://localhost:8080/api/health

Expected response:

FoodExpress Backend Running Successfully!

7.2 Food Menu API

Method: GET

Endpoint:

/api/menu

Purpose: Retrieves food menu information.

Example:

curl http://localhost:8080/api/menu

The API returns menu information in JSON format.

7.3 User Registration API

Method: POST

Endpoint:

/api/auth/register

Example request:

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "Example@2026"
}

Purpose:

- Validates registration details.
- Hashes passwords using BCrypt.
- Stores user information in DynamoDB.
- Prevents duplicate email registration.

7.4 User Login API

Method: POST

Endpoint:

/api/auth/login

Example request:

{
  "name": "",
  "email": "test@example.com",
  "password": "Example@2026"
}

Purpose:

- Retrieves user information from DynamoDB.
- Verifies the submitted password.
- Returns the login result.

Note: The current implementation verifies credentials but does not yet issue JWT tokens or establish server-side sessions.

7.5 SNS Notification API

Method: POST

Endpoint:

/api/notify

Example request:

{
  "message": "FoodExpress test order received!"
}

Purpose: Publishes notification messages to the configured SNS topic.

Note: The endpoint is implemented in the backend source code. Successful live notification delivery remains to be verified.

---

📂 8. Project Structure

FoodExpress-Backend/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── foodexpress/
│       │           ├── FoodexpressApplication.java
│       │           │
│       │           ├── controller/
│       │           │   ├── FoodController.java
│       │           │   ├── HealthController.java
│       │           │   ├── NotificationController.java
│       │           │   └── AuthController.java
│       │           │
│       │           └── model/
│       │               └── Food.java
│       │
│       └── resources/
│
├── frontend/
│   ├── src/
│   │   └── routes/
│   │       └── login.tsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md

Important Backend Files

File| Purpose
FoodexpressApplication.java| Spring Boot application entry point
FoodController.java| Food menu API
HealthController.java| Backend health API
AuthController.java| User registration and login
NotificationController.java| SNS notification functionality
Food.java| Food data model
pom.xml| Backend dependencies

---

⚙️ 9. Installation and Setup

Prerequisites

- Java Development Kit 21.
- Node.js and npm.
- Maven or Maven Wrapper.
- Git.
- AWS account.

Step 1: Clone the Repository

git clone https://github.com/sricharan225225-stack/FoodExpress-Backend.git

Step 2: Open the Project

Open the cloned project directory using IntelliJ IDEA or another suitable IDE.

Step 3: Build the Backend

Linux:

./mvnw clean package -DskipTests

Windows:

.\mvnw.cmd clean package -DskipTests

Step 4: Run the Backend

java -jar target/foodexpress-4.2.0.jar

The backend starts on port 8080 by default.

Step 5: Build the Frontend

cd frontend
npm install
npm run build

The frontend production build is generated using Vite.

---

🚀 10. AWS Deployment Process

The FoodExpress application is deployed using Amazon EC2.

Deployment Steps

1. Create an Amazon EC2 instance.
2. Select Amazon Linux 2023.
3. Configure the EC2 security group.
4. Connect to the instance.
5. Install Java 21.
6. Install Node.js and npm.
7. Configure the EC2 IAM role.
8. Build the Java Spring Boot application.
9. Build the React frontend.
10. Deploy the backend on port 8080.
11. Deploy the frontend on port 3000.
12. Configure Nginx as a reverse proxy.
13. Test the public application URL.
14. Verify AWS database connectivity.

Backend Start Command

nohup java -jar /home/ec2-user/foodexpress-4.2.0.jar \
> /home/ec2-user/foodexpress-backend.log 2>&1 &

Check Backend Process

ps -ef | grep '[j]ava'

Check Backend Logs

tail -f /home/ec2-user/foodexpress-backend.log

Check DynamoDB Tables

aws dynamodb list-tables --region ap-southeast-2

---

🔐 11. Security Implementation

FoodExpress demonstrates cloud access management and application security concepts.

Implemented Practices

- EC2 IAM role-based AWS access.
- Avoidance of hard-coded AWS access keys.
- BCrypt password hashing.
- Registration input validation.
- Duplicate email prevention.
- Backend API request validation.

Recommended Improvements

- Configure least-privilege IAM policies.
- Implement JWT or session-based authentication.
- Protect sensitive backend endpoints.
- Configure HTTPS.
- Restrict CORS to trusted frontend origins.
- Protect application configuration and secrets.
- Apply appropriate EC2 security group rules.
- Configure monitoring and backups.

FoodExpress is an educational cloud computing project and requires additional security hardening before production use.

---

🧪 12. AWS Testing and Verification

The following table records the implementation status based on development testing.

AWS Component / Test| Status
Amazon EC2 instance| Working
Frontend deployment on EC2| Working
Spring Boot backend on EC2| Working
Public health API| Working
Amazon DynamoDB menu table| Created
DynamoDB menu retrieval| Previously tested
DynamoDB user table| Created
User registration storage| Verified
User login verification| Tested
BCrypt password hashing| Implemented and tested
EC2 IAM role| Configured
IAM DynamoDB access| Verified
Amazon SNS topic| Created
SNS email subscription| Confirmed
SNS live notification delivery| Pending verification
GitHub latest commit| Local commit created; push pending

---

📊 13. Key AWS Learning Outcomes

Through this project, the following AWS concepts are demonstrated:

1. Cloud Computing

Understanding how cloud infrastructure supports application hosting.

2. EC2 Deployment

Launching and managing a virtual server to host a web application.

3. NoSQL Database

Using DynamoDB to store and retrieve application data.

4. Identity and Access Management

Configuring IAM roles and permissions for secure AWS access.

5. Cloud Messaging

Configuring SNS topics and email subscriptions.

6. AWS Service Integration

Connecting a Java backend with multiple AWS services.

7. Cloud Application Architecture

Understanding communication between frontend, backend, database and cloud services.

---

🔮 14. Future Enhancements

1. Complete JWT/session-based authentication.
2. Implement customer and restaurant roles.
3. Add food cart management.
4. Implement order placement.
5. Store order details in a dedicated DynamoDB table.
6. Complete and verify SNS order notifications.
7. Add order tracking.
8. Configure HTTPS.
9. Implement automated application deployment.
10. Add monitoring, logging and backup mechanisms.

---

📌 15. Project Links

Frontend Application

http://foodexpress.qd.je

Backend Health API

http://foodexpress.qd.je/api/health

Backend Menu API

http://foodexpress.qd.je/api/menu

GitHub Repository

https://github.com/sricharan225225-stack/FoodExpress-Backend

Frontend Development URL

https://foodexpress3.lovable.app

---

🎓 16. Educational Value

FoodExpress provides practical experience in AWS cloud computing and full-stack application development.

The project demonstrates:

- Amazon EC2 instance configuration and deployment.
- Amazon DynamoDB database integration.
- AWS IAM role-based access management.
- Amazon SNS topic and email subscription configuration.
- Java Spring Boot backend development.
- REST API integration.
- Cloud-hosted frontend and backend communication.
- Git and GitHub version control.

The project emphasizes the practical use of AWS services rather than only application interface development.

---

🏁 17. Conclusion

FoodExpress is an AWS-based cloud computing project that demonstrates how Amazon Web Services can be integrated into a real-world web application.

Amazon EC2 provides the application hosting infrastructure, Amazon DynamoDB manages application data, AWS IAM controls service permissions, and Amazon SNS provides the configured notification mechanism.

By combining these AWS services with a Java Spring Boot backend and React frontend, the project demonstrates practical cloud deployment, database integration, access management and cloud messaging concepts.

FoodExpress serves as an educational demonstration of designing, deploying and integrating cloud-based applications using Amazon Web Services.

---

<p align="center">
  <strong>☁️ FOODEXPRESS – Powered by Amazon Web Services 🍔</strong>
</p><p align="center">
  Developed as an Engineering College AWS Cloud Computing Project.
</p>
