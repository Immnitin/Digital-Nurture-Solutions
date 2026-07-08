# FinancialForecasting

Recursive financial forecasting tool that predicts future values based on past growth rates.

## Project Structure

```
FinancialForecasting/
├── src/
│   ├── FinancialForecaster.java      # Recursive & optimized forecasting methods
│   └── FinancialForecasterTest.java  # Demo and verification
├── ANALYSIS.md                       # Recursion concepts, complexity & optimization
└── README.md
```

## How to Run

```bash
cd FinancialForecasting
javac src/*.java -d out
java -cp out FinancialForecasterTest
```

## Methods

| Method | Description |
|--------|-------------|
| `predictFutureValueRecursive()` | Recursively applies constant annual growth rate |
| `predictWithPastGrowthRates()` | Recursively applies variable past growth rates |
| `predictFutureValueIterative()` | Optimized O(1) space version (constant rate) |
| `predictWithPastGrowthRatesIterative()` | Optimized O(1) space version (variable rates) |

See `ANALYSIS.md` for recursion explanation, time complexity, and optimization strategies.
