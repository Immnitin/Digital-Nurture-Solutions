/**
 * Concrete document implementation for PDF files.
 */
public class PdfDocument extends Document {

    @Override
    public void open() {
        System.out.println("Opening PDF document...");
    }

    @Override
    public void save() {
        System.out.println("Saving PDF document...");
    }

    @Override
    public String getType() {
        return "PDF";
    }
}
