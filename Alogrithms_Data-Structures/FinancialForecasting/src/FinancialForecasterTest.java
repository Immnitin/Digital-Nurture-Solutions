/**
 * Test class demonstrating recursive financial forecasting.
 */
public class FinancialForecasterTest {

    public static void main(String[] args) {
        double presentValue = 10000.0;
        double annualGrowthRate = 0.08;
        int years = 5;
        double[] pastGrowthRates = {0.05, 0.08, 0.06, 0.10, 0.04};

        System.out.println("=== Financial Forecasting Demo ===\n");
        System.out.printf("Present Value: $%.2f%n", presentValue);
        System.out.printf("Constant Growth Rate: %.1f%% per year%n", annualGrowthRate * 100);
        System.out.printf("Forecast Period: %d years%n%n", years);

        double recursiveResult = FinancialForecaster.predictFutureValueRecursive(
                presentValue, annualGrowthRate, years);

        double iterativeResult = FinancialForecaster.predictFutureValueIterative(
                presentValue, annualGrowthRate, years);

        double pastRatesRecursive = FinancialForecaster.predictWithPastGrowthRates(
                presentValue, pastGrowthRates, 0);

        double pastRatesIterative = FinancialForecaster.predictWithPastGrowthRatesIterative(
                presentValue, pastGrowthRates);

        System.out.println("--- Constant Growth Rate Forecast ---");
        System.out.printf("Recursive prediction:  $%.2f%n", recursiveResult);
        System.out.printf("Iterative prediction:  $%.2f%n", iterativeResult);
        System.out.printf("Results match: %s%n%n", recursiveResult == iterativeResult ? "YES" : "NO");

        System.out.println("--- Variable Past Growth Rates Forecast ---");
        System.out.print("Past growth rates: ");
        for (int i = 0; i < pastGrowthRates.length; i++) {
            System.out.printf("%.1f%%", pastGrowthRates[i] * 100);
            if (i < pastGrowthRates.length - 1) {
                System.out.print(", ");
            }
        }
        System.out.println();
        System.out.printf("Recursive prediction:  $%.2f%n", pastRatesRecursive);
        System.out.printf("Iterative prediction:  $%.2f%n", pastRatesIterative);
        System.out.printf("Results match: %s%n%n", pastRatesRecursive == pastRatesIterative ? "YES" : "NO");

        System.out.println("--- Complexity Summary ---");
        System.out.println("Recursive (constant rate):  O(n) time, O(n) stack space");
        System.out.println("Recursive (past rates):       O(n) time, O(n) stack space");
        System.out.println("Iterative (optimized):        O(n) time, O(1) space");
    }
}
