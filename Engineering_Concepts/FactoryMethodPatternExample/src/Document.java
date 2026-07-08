/**
 * Abstract document type for the document management system.
 */
public abstract class Document {

    public abstract void open();

    public abstract void save();

    public abstract String getType();
}
