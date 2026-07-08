/**
 * Test class demonstrating linear and binary search on e-commerce products.
 */
public class ProductSearchTest {

    public static void main(String[] args) {
        Product[] products = {
            new Product(105, "Wireless Mouse", "Electronics"),
            new Product(102, "Running Shoes", "Sports"),
            new Product(108, "Coffee Maker", "Home"),
            new Product(101, "Laptop", "Electronics"),
            new Product(110, "Backpack", "Accessories")
        };

        Product[] sortedById = {
            new Product(101, "Laptop", "Electronics"),
            new Product(102, "Running Shoes", "Sports"),
            new Product(105, "Wireless Mouse", "Electronics"),
            new Product(108, "Coffee Maker", "Home"),
            new Product(110, "Backpack", "Accessories")
        };

        int targetId = 108;
        String targetName = "Laptop";

        System.out.println("=== E-commerce Search Function Demo ===\n");

        int linearIndexById = ProductSearch.linearSearchById(products, targetId);
        int linearIndexByName = ProductSearch.linearSearchByName(products, targetName);
        int binaryIndexById = ProductSearch.binarySearchById(sortedById, targetId);

        System.out.println("Unsorted product list:");
        printProducts(products);

        System.out.println("\nSorted product list (by productId):");
        printProducts(sortedById);

        System.out.println("\n--- Linear Search Results ---");
        System.out.println("Search by ID " + targetId + ": "
                + (linearIndexById >= 0 ? products[linearIndexById] : "Not found"));
        System.out.println("Search by name '" + targetName + "': "
                + (linearIndexByName >= 0 ? products[linearIndexByName] : "Not found"));

        System.out.println("\n--- Binary Search Results ---");
        System.out.println("Search by ID " + targetId + " in sorted array: "
                + (binaryIndexById >= 0 ? sortedById[binaryIndexById] : "Not found"));

        System.out.println("\n--- Complexity Summary ---");
        System.out.println("Linear Search:  O(n) time, O(1) space");
        System.out.println("Binary Search:  O(log n) time, O(1) space (requires sorted data)");
    }

    private static void printProducts(Product[] products) {
        for (Product product : products) {
            System.out.println("  " + product);
        }
    }
}
