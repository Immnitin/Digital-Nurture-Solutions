/**
 * Financial forecasting tool using recursive algorithms to predict future values.
 */
public class FinancialForecaster {

    /**
     * Recursively predicts future value using a constant annual growth rate.
     *
     * Formula per year: newValue = currentValue * (1 + growthRate)
     *
     * @param presentValue   current value of the investment/asset
     * @param growthRate     annual growth rate (e.g., 0.08 for 8%)
     * @param yearsRemaining number of years to forecast
     * @return predicted future value
     */
    public static double predictFutureValueRecursive(double presentValue, double growthRate, int yearsRemaining) {
        if (yearsRemaining <= 0) {
            return presentValue;
        }
        double nextValue = presentValue * (1 + growthRate);
        return predictFutureValueRecursive(nextValue, growthRate, yearsRemaining - 1);
    }

    /**
     * Recursively predicts future value using past growth rates for each year.
     *
     * @param currentValue current value at the start of the forecast period
     * @param growthRates  array of historical/estimated annual growth rates
     * @param yearIndex    current index in the growthRates array
     * @return predicted future value after applying all growth rates
     */
    public static double predictWithPastGrowthRates(double currentValue, double[] growthRates, int yearIndex) {
        if (yearIndex >= growthRates.length) {
            return currentValue;
        }
        double nextValue = currentValue * (1 + growthRates[yearIndex]);
        return predictWithPastGrowthRates(nextValue, growthRates, yearIndex + 1);
    }

    /**
     * Optimized iterative version — same result, O(1) extra space (no call stack).
     */
    public static double predictFutureValueIterative(double presentValue, double growthRate, int years) {
        double value = presentValue;
        for (int i = 0; i < years; i++) {
            value *= (1 + growthRate);
        }
        return value;
    }

    /**
     * Optimized iterative version using variable past growth rates.
     */
    public static double predictWithPastGrowthRatesIterative(double currentValue, double[] growthRates) {
        double value = currentValue;
        for (double rate : growthRates) {
            value *= (1 + rate);
        }
        return value;
    }
}
