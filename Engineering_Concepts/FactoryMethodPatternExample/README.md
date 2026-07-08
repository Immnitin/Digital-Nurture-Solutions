# FactoryMethodPatternExample

Demonstrates the **Factory Method design pattern** for a document management system that creates Word, PDF, and Excel documents.

## Project Structure

```
FactoryMethodPatternExample/
├── src/
│   ├── Document.java              # Abstract document class
│   ├── WordDocument.java          # Concrete Word document
│   ├── PdfDocument.java           # Concrete PDF document
│   ├── ExcelDocument.java         # Concrete Excel document
│   ├── DocumentFactory.java       # Abstract factory
│   ├── WordDocumentFactory.java   # Concrete Word factory
│   ├── PdfDocumentFactory.java    # Concrete PDF factory
│   ├── ExcelDocumentFactory.java  # Concrete Excel factory
│   └── DocumentFactoryTest.java   # Test class
└── README.md
```

## How to Run

```bash
cd FactoryMethodPatternExample
javac src/*.java -d out
java -cp out DocumentFactoryTest
```
