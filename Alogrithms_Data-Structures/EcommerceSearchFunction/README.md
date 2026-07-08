# EcommerceSearchFunction

E-commerce platform search implementation comparing **linear search** and **binary search** algorithms.

## Project Structure

```
EcommerceSearchFunction/
├── src/
│   ├── Product.java           # Product model (productId, productName, category)
│   ├── ProductSearch.java       # Linear and binary search implementations
│   └── ProductSearchTest.java   # Demo and verification
├── ANALYSIS.md                  # Big O notation and complexity analysis
└── README.md
```

## How to Run

```bash
cd EcommerceSearchFunction
javac src/*.java -d out
java -cp out ProductSearchTest
```

## Key Concepts

- **Linear Search** — O(n) time, works on unsorted data
- **Binary Search** — O(log n) time, requires sorted data by search key
- See `ANALYSIS.md` for detailed Big O explanation and platform recommendations
