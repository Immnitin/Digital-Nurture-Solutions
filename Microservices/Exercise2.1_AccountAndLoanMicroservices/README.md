# Exercise 2.1: Creating Microservices for Account and Loan

A banking system split into two independent microservices: Account Service (running on port `8080`) and Loan Service (running on port `8081`).

## Project Structure

```text
Exercise2.1_AccountAndLoanMicroservices/
├── account/                                         # Account Microservice (Port 8080)
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/cognizant/account/
│       │   ├── controller/AccountController.java    # Exposes /accounts/{number}
│       │   ├── model/Account.java                   # Account POJO model
│       │   └── AccountApplication.java              # Main class
│       └── resources/application.properties         # Configurations
├── loan/                                            # Loan Microservice (Port 8081)
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/cognizant/loan/
│       │   ├── controller/LoanController.java       # Exposes /loans/{number}
│       │   ├── model/Loan.java                      # Loan POJO model
│       │   └── LoanApplication.java                 # Main class
│       └── resources/application.properties         # Configurations (Port 8081)
└── README.md
```

---

## Testing the Microservices

### 1. Run the Account Microservice
Navigate to the `account` directory and start the service (default port: `8080`):
```bash
cd account
mvn spring-boot:run
```
Test URL:
`http://localhost:8080/accounts/00987987973432`

---

### 2. Run the Loan Microservice
Navigate to the `loan` directory and start the service (port: `8081`):
```bash
cd loan
mvn spring-boot:run
```
Test URL:
`http://localhost:8081/loans/H00987987972342`
