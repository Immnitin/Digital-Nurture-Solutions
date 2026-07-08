# Financial Forecasting — Analysis

## 1. Understanding Recursive Algorithms

**Recursion** is a technique where a method calls itself to solve a problem by breaking it into smaller, similar subproblems.

### How Recursion Simplifies Problems

Instead of writing a loop with explicit state management, recursion expresses the solution as:

1. **Base case** — the simplest input where the answer is known (e.g., 0 years remaining → return current value)
2. **Recursive case** — reduce the problem by one step and delegate to the same method

For financial forecasting:

```
Future Value after n years = apply growth to (Future Value after n-1 years)
```

This mirrors the real-world compounding process: each year's value depends on the previous year's value.

### Example (constant 8% growth, $10,000 over 3 years)

```
predict(10000, 0.08, 3)
  → predict(10800, 0.08, 2)
    → predict(11664, 0.08, 1)
      → predict(12597.12, 0.08, 0)
        → return 12597.12
```

---

## 2. Recursive Implementation

### Constant Growth Rate

```
predictFutureValue(presentValue, growthRate, yearsRemaining):
    if yearsRemaining == 0:
        return presentValue
    return predictFutureValue(presentValue × (1 + growthRate), growthRate, yearsRemaining - 1)
```

### Variable Past Growth Rates

```
predictWithPastGrowthRates(currentValue, growthRates, yearIndex):
    if yearIndex >= length(growthRates):
        return currentValue
    return predictWithPastGrowthRates(currentValue × (1 + growthRates[yearIndex]), growthRates, yearIndex + 1)
```

---

## 3. Time Complexity Analysis

| Approach                              | Time Complexity | Space Complexity | Notes                          |
|---------------------------------------|-----------------|------------------|--------------------------------|
| Recursive (constant rate, n years)    | **O(n)**        | **O(n)**         | n recursive calls on the stack |
| Recursive (past rates, n rates)       | **O(n)**        | **O(n)**         | one call per growth rate       |
| Iterative (optimized)                 | **O(n)**        | **O(1)**         | single loop, no stack growth   |

Where **n** = number of years (or number of growth rates).

### Why O(n)?

- Each recursive call performs **O(1)** work (one multiplication)
- The recursion depth is **n** (one call per year)
- Total: n × O(1) = **O(n)**

This is **linear recursion**, not exponential. There are no overlapping subproblems (unlike Fibonacci naive recursion), so each year's calculation is unique.

---

## 4. Optimizing the Recursive Solution

### Problem: Stack Space Overhead

For large forecast periods (e.g., 10,000 years), deep recursion can cause:
- **Stack overflow** (`StackOverflowError`)
- Unnecessary function call overhead

### Optimization Strategies

#### 1. Convert to Iteration (Recommended)

Replace recursion with a simple loop:

```java
double value = presentValue;
for (int i = 0; i < years; i++) {
    value *= (1 + growthRate);
}
```

- Same O(n) time complexity
- **O(1) space** instead of O(n) stack frames
- No risk of stack overflow

#### 2. Tail Recursion

The recursive calls are **tail-recursive** (the recursive call is the last operation). Some languages (not Java) optimize tail recursion to reuse stack frames. In Java, rewrite as iteration for the same benefit.

#### 3. Memoization (for repeated queries)

If the same sub-forecasts are computed many times (e.g., caching `(value, yearIndex)` pairs), store results in a hash map:

- First call: O(n)
- Repeated calls for same inputs: O(1) lookup

Useful when forecasting multiple scenarios that share partial year ranges.

#### 4. Closed-Form Formula (constant rate only)

For a fixed growth rate, compound interest has a direct formula:

```
FV = PV × (1 + r)^n
```

- **O(1)** time using `Math.pow()`
- Best when growth rate is constant across all years

---

## 5. Recommendation

| Scenario                         | Best Approach                    |
|----------------------------------|----------------------------------|
| Learning / demonstrating recursion | Recursive implementation       |
| Production with constant rate    | `Math.pow()` — O(1)              |
| Production with variable rates   | Iterative loop — O(n), O(1) space|
| Very large n (1000+ years)       | Iterative or closed-form         |
| Repeated identical forecasts     | Memoization                      |

For this financial forecasting tool, the **iterative approach** is the practical optimization: identical accuracy, better space efficiency, and no stack overflow risk.
