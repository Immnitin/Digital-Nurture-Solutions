/**
 * Abstract factory for creating documents.
 */
public abstract class DocumentFactory {

    public abstract Document createDocument();

    public void processDocument() {
        Document document = createDocument();
        System.out.println("Processing " + document.getType() + " document:");
        document.open();
        document.save();
    }
}
