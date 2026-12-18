🍔 FoodExpress – Cloud-Based Food Delivery Application

<p align="center">
  <strong>A Full-Stack Food Delivery Application Powered by Java Spring Boot and Amazon Web Services</strong>
</p><p align="center">
  <img src="https://img.shields.io/badge/Java-21-orange?logo=openjdk" alt="Java 21">
  <img src="https://img.shields.io/badge/Spring%20Boot-Backend-brightgreen?logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/AWS-Cloud%20Deployment-orange?logo=amazonaws" alt="AWS">
  <img src="https://img.shields.io/badge/DynamoDB-Database-blue?logo=amazondynamodb" alt="DynamoDB">
  <img src="https://img.shields.io/badge/License-Educational-lightgrey" alt="Educational project">
</p>---

📌 1. Project Overview

FoodExpress is a cloud-based food delivery application designed to provide users with a convenient way to explore food items through a modern web interface.

The application combines frontend development, Java Spring Boot backend development, REST API integration, and Amazon Web Services (AWS) cloud infrastructure.

The project demonstrates how a web application can communicate with a cloud-hosted backend, retrieve menu information from a NoSQL database, and use cloud notification services.

The backend is developed using Java and Spring Boot and deployed on an Amazon EC2 instance. Amazon DynamoDB is used for food menu storage, AWS IAM provides application permissions, and Amazon SNS is configured for email notifications.

Project Information

Detail| Description
Project Name| FoodExpress
Project Type| Full-Stack Web Application
Domain| Food Delivery
Backend Language| Java
Backend Framework| Spring Boot
Frontend Platform| Lovable
Cloud Provider| Amazon Web Services
Database| Amazon DynamoDB
Server Hosting| Amazon EC2
Access Management| AWS IAM
Notifications| Amazon SNS
Source Code Management| GitHub

---

🎯 2. Project Objectives

The main objectives of FoodExpress are:

1. To develop a user-friendly food delivery web application.
2. To provide a modern interface for exploring food items.
3. To develop REST APIs using Java Spring Boot.
4. To deploy the backend application on Amazon EC2.
5. To store food menu information using Amazon DynamoDB.
6. To configure secure AWS access using IAM roles.
7. To configure Amazon SNS for email notifications.
8. To maintain the backend source code using GitHub.
9. To demonstrate the integration of frontend, backend, database and cloud services.

---

🌟 3. Application Features

Frontend Features

- Modern FoodExpress homepage.
- Food menu presentation.
- Food images and item categories.
- User registration interface.
- User login interface.
- Responsive web interface.
- Food delivery application layout.

Backend Features

- Java Spring Boot application.
- REST API development.
- Health-check endpoint.
- Food menu endpoint.
- DynamoDB integration.
- SNS notification endpoint in the backend source code.
- JSON-based API responses.
- Cross-origin request configuration.

Cloud Features

- Backend deployment on Amazon EC2.
- Food menu storage in Amazon DynamoDB.
- AWS IAM role-based access.
- Amazon SNS topic configuration.
- Email subscription confirmation.
- Cloud-hosted application infrastructure.

---

🏗️ 4. System Architecture

FoodExpress follows a frontend-backend-cloud architecture.

              USER
                |
                |
        FOOD EXPRESS FRONTEND
          Lovable Web App
                |
                |
             REST API
                |
                |
       JAVA SPRING BOOT BACKEND
             Amazon EC2
                |
        +-------+-------+
        |       |       |
        |       |       |
     DynamoDB  IAM     SNS
        |               |
    Food Menu       Email Alerts
     Storage       (Configured)

Architecture Explanation

Frontend Layer

The frontend provides the user interface through which users can explore the FoodExpress application.

Backend Layer

The Java Spring Boot backend processes API requests and communicates with AWS services.

Database Layer

Amazon DynamoDB stores food menu information.

Cloud Infrastructure Layer

Amazon EC2 hosts the backend application, while IAM provides permissions for AWS service access.

Notification Layer

Amazon SNS provides a topic-based notification mechanism with a confirmed email subscription.

---

💻 5. Technologies Used

Technology| Purpose
HTML, CSS and JavaScript| Frontend technologies
Lovable| Frontend development and publishing
Java 21| Backend programming
Spring Boot| Backend framework
Maven| Dependency management and build
REST API| Frontend-backend communication
JSON| Data exchange format
Amazon EC2| Backend hosting
Amazon DynamoDB| NoSQL database
AWS IAM| Access management
Amazon SNS| Notification service
Git| Version control
GitHub| Source code repository

---

☁️ 6. AWS Services Integration

6.1 Amazon EC2

Amazon Elastic Compute Cloud (EC2) is used to host the FoodExpress Java Spring Boot backend.

The backend application runs on an Amazon Linux EC2 instance.

Responsibilities:

- Hosting the Spring Boot application.
- Running the Java application.
- Providing a public endpoint for API access.
- Communicating with other AWS services.

Backend public address:

http://foodexpress.qd.je

Backend health endpoint:

http://foodexpress.qd.je/api/health

6.2 Amazon DynamoDB

Amazon DynamoDB is used as the NoSQL database for storing food menu information.

Table name:

"FoodExpressMenu"

AWS Region:

"ap-southeast-2"

Partition key:

"foodld" (String)

Example database item:

{
  "foodld": "FOOD001",
  "name": "Chicken Biryani",
  "price": 180,
  "category": "Biryani"
}

The Spring Boot application retrieves menu information from DynamoDB through the AWS SDK for Java.

6.3 AWS IAM

AWS Identity and Access Management (IAM) is used to manage permissions for the EC2 application.

The EC2 instance uses an attached IAM role to access AWS services without storing AWS access keys inside the Java source code.

The configured role provides access to the required DynamoDB and SNS services.

Benefits:

- Role-based AWS access.
- No hard-coded AWS credentials.
- Centralized permission management.
- Better security management.

6.4 Amazon SNS

Amazon Simple Notification Service (SNS) is configured to support FoodExpress email notifications.

Topic name:

"FoodExpressOrders"

AWS Region:

"ap-southeast-2"

The SNS topic has an email subscription that was confirmed.

Topic ARN:

arn:aws:sns:ap-southeast-2:474476202548:FoodExpressOrders

The backend source code includes an SNS notification endpoint that publishes messages to this topic.

---

🔌 7. REST API Documentation

The FoodExpress backend exposes REST API endpoints.

7.1 Health Check API

Endpoint:

GET /api/health

Purpose:

Checks whether the backend application is running.

Example:

curl http://localhost/api/health

Expected response:

FoodExpress Backend Running Successfully!

7.2 Food Menu API

Endpoint:

GET /api/menu

Purpose:

Retrieves food menu information from Amazon DynamoDB.

Example:

curl http://localhost/api/menu

Example response:

[
  {
    "id": 1,
    "name": "Chicken Biryani",
    "price": 180.0,
    "category": "Biryani",
    "imageUrl": ""
  }
]

The actual response depends on the items stored in DynamoDB.

7.3 SNS Notification API

Endpoint:

POST /api/notify

Purpose:

Publishes a notification message to the configured Amazon SNS topic.

Request body:

{
  "message": "FoodExpress test order received!"
}

Example command:

curl -X POST http://localhost/api/notify \
-H "Content-Type: application/json" \
-d '{"message":"FoodExpress test order received!"}'

Expected response:

FoodExpress notification sent successfully!

The notification endpoint is implemented in the backend source code. The corrected JAR still needs to be deployed and verified on EC2 before this endpoint can be considered live.

---

📂 8. Backend Project Structure

foodexpress/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── foodexpress/
│   │   │           │
│   │   │           ├── FoodexpressApplication.java
│   │   │           │
│   │   │           ├── controller/
│   │   │           │   ├── FoodController.java
│   │   │           │   ├── HealthController.java
│   │   │           │   └── NotificationController.java
│   │   │           │
│   │   │           └── model/
│   │   │               └── Food.java
│   │   │
│   │   └── resources/
│   │
│   └── test/
│
├── target/
│
├── .mvn/
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md

Important Java Files

FoodexpressApplication.java

Main Spring Boot application entry point.

FoodController.java

Handles food menu requests and retrieves data from DynamoDB.

HealthController.java

Provides the backend health-check endpoint.

NotificationController.java

Handles SNS notification requests.

Food.java

Represents food menu information using Java fields and methods.

pom.xml

Manages the Spring Boot and AWS SDK dependencies.

---

⚙️ 9. Installation and Setup

Prerequisites

Install the following tools:

- Java Development Kit 21.
- Android Studio or IntelliJ IDEA.
- Maven or Maven Wrapper.
- Git.
- AWS account.
- GitHub account.

Step 1: Clone the GitHub Repository

git clone https://github.com/sricharan225225-stack/FoodExpress-Backend.git

Step 2: Open the Project

Open the cloned project folder in Android Studio or IntelliJ IDEA.

Step 3: Build the Project

On Windows:

.\mvnw.cmd clean package -DskipTests

On Linux:

./mvnw clean package -DskipTests

Step 4: Run the Backend

java -jar target/foodexpress-4.2.0.jar

The application starts on port 8080 by default.

Step 5: Test the API

Open:

http://localhost:8080/api/health

And:

http://localhost:8080/api/menu

---

🚀 10. AWS Deployment Process

The backend application is deployed using Amazon EC2.

Deployment Steps

1. Create an Amazon EC2 instance.
2. Select an Amazon Linux AMI.
3. Configure the instance and security group.
4. Connect to the EC2 instance using SSH.
5. Install and configure Java.
6. Build the Spring Boot application.
7. Upload the JAR file to EC2.
8. Configure the EC2 IAM role.
9. Start the Java backend application.
10. Configure Nginx as a reverse proxy.
11. Test the public backend API.

Example Application Start Command

nohup java -jar foodexpress-4.2.0.jar \
> foodexpress.log 2>&1 &

Check Application Process

ps -ef | grep '[j]ava'

Check Application Logs

tail -f foodexpress.log

---

🔐 11. Security Considerations

FoodExpress demonstrates cloud-based application access management.

Security practices to apply:

- Use IAM roles instead of hard-coded AWS access keys.
- Restrict EC2 security group access to required ports.
- Use HTTPS for production frontend-backend communication.
- Validate incoming API requests.
- Store passwords using secure password hashing when authentication is implemented.
- Restrict CORS to trusted frontend origins in production.
- Avoid publishing private keys, credentials or sensitive configuration in GitHub.
- Apply least-privilege IAM policies.

Note: The current application is an educational project and requires additional security hardening before production use.

---

🧪 12. Testing and Verification

The following components have been tested during development.

Test| Result
Spring Boot application startup| Successful
EC2 backend hosting| Successful
Health API| Successful
DynamoDB menu retrieval| Successful
IAM role access to DynamoDB| Verified
SNS topic creation| Successful
SNS email subscription| Confirmed
SNS notification endpoint| Implemented; deployment verification pending
GitHub source code upload| Successful
Frontend registration and login| Screens available; authentication persistence not verified

---

🔮 13. Future Enhancements

The following features can be added in future versions:

1. Complete user registration and login authentication.
2. Secure user account storage.
3. Food cart management.
4. Online payment gateway integration.
5. Order placement and tracking.
6. Restaurant management dashboard.
7. Order history.
8. Real-time order status notifications.
9. Customer reviews and ratings.
10. Admin dashboard.
11. HTTPS configuration and production security improvements.
12. Automated testing and continuous deployment.

---

🎓 14. Educational Value

This project demonstrates practical knowledge of:

- Java programming.
- Spring Boot application development.
- REST API development.
- Frontend and backend integration.
- NoSQL database management.
- AWS cloud computing.
- EC2 server deployment.
- IAM role-based access.
- SNS notification configuration.
- Git and GitHub version control.

It provides practical exposure to developing and deploying a cloud-connected web application.

---

📌 15. Project Links

Frontend Application

https://foodexpress3.lovable.app

Backend Health API

http://foodexpress.qd.je/api/health

Backend Menu API

http://foodexpress.qd.je/api/menu

GitHub Repository

https://github.com/sricharan225225-stack/FoodExpress-Backend

---

👨‍💻 16. Conclusion

FoodExpress is a cloud-based food delivery application developed using modern web technologies, Java Spring Boot, and Amazon Web Services.

The project demonstrates the integration of frontend development, backend REST APIs, cloud hosting, NoSQL database storage, IAM access management, and notification services.

By deploying the backend on Amazon EC2 and integrating Amazon DynamoDB and Amazon SNS, the project provides practical experience in cloud application development.

FoodExpress serves as an educational demonstration of how a full-stack application can use cloud infrastructure to support scalable application services.

---

<p align="center">
  <strong>FOODEXPRESS – Bringing Food and Technology Together 🍔</strong>
</p><p align="center">
  Developed as an Engineering College Project.
</p>
