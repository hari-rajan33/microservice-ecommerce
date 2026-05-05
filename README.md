# E-Commerce Microservices (Spring Boot)

This is a microservices-based e-commerce backend built using **Java + Spring Boot**.

## Tech Stack
- Java
- Spring Boot
- Spring Cloud (Eureka, API Gateway)
- Maven
- REST APIs

## Microservices

- **api-gateway** → Entry point for all client requests  
- **eureka-server** → Service discovery  
- **product-service** → Manages product data  
- **order-service** → Handles orders  
- **payment-service** → Processes payments  
- **inventory-service** → Tracks stock  
- **user-service** → Manages users  

## How to Run

1. Start **Eureka Server**
2. Start all services:
   - product
   - order
   - payment
   - inventory
   - user
3. Start **API Gateway**

## Features

- Microservices architecture  
- Service discovery using Eureka  
- API Gateway routing  
- RESTful APIs  

## Author
Hari Rajan
