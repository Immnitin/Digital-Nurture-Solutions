/**
 * Concrete document implementation for Excel files.
 */
public class ExcelDocument extends Document {

    @Override
    public void open() {
        System.out.println("Opening Excel document...");
    }

    @Override
    public void save() {
        System.out.println("Saving Excel document...");
    }

    @Override
    public String getType() {
        return "Excel";
    }
}
