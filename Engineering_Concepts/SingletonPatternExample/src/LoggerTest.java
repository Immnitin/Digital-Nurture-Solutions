/**
 * Test class to verify the Singleton implementation of Logger.
 */
public class LoggerTest {

    public static void main(String[] args) {
        Logger logger1 = Logger.getInstance();
        Logger logger2 = Logger.getInstance();

        if (logger1 == logger2) {
            System.out.println("Singleton test PASSED: Both references point to the same instance.");
        } else {
            System.out.println("Singleton test FAILED: Multiple instances were created.");
        }

        logger1.log("Message from logger1");
        logger2.log("Message from logger2");
    }
}
