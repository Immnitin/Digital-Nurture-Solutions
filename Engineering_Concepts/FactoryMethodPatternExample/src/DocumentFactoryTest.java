/**
 * Test class to demonstrate the Factory Method pattern.
 */
public class DocumentFactoryTest {

    public static void main(String[] args) {
        DocumentFactory wordFactory = new WordDocumentFactory();
        DocumentFactory pdfFactory = new PdfDocumentFactory();
        DocumentFactory excelFactory = new ExcelDocumentFactory();

        System.out.println("=== Factory Method Pattern Demo ===\n");

        wordFactory.processDocument();
        System.out.println();

        pdfFactory.processDocument();
        System.out.println();

        excelFactory.processDocument();
        System.out.println();

        Document wordDoc = wordFactory.createDocument();
        Document pdfDoc = pdfFactory.createDocument();
        Document excelDoc = excelFactory.createDocument();

        System.out.println("Created document types:");
        System.out.println("- " + wordDoc.getType());
        System.out.println("- " + pdfDoc.getType());
        System.out.println("- " + excelDoc.getType());
    }
}
