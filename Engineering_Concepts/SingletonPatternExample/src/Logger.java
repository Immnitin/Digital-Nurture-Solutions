/**
 * Singleton Logger utility class.
 * Ensures only one instance exists throughout the application lifecycle.
 */
public class Logger {

    private static final Logger instance = new Logger();

    private Logger() {
        // Private constructor prevents instantiation from outside the class
    }

    public static Logger getInstance() {
        return instance;
    }

    public void log(String message) {
        System.out.println("[LOG] " + message);
    }
}
