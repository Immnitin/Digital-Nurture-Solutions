/**
 * Search utility implementing linear and binary search for products.
 */
public class ProductSearch {

    /**
     * Linear search by product ID.
     * Works on unsorted arrays.
     *
     * @return index of the product, or -1 if not found
     */
    public static int linearSearchById(Product[] products, int targetId) {
        for (int i = 0; i < products.length; i++) {
            if (products[i].getProductId() == targetId) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Linear search by product name (case-insensitive).
     * Works on unsorted arrays.
     *
     * @return index of the product, or -1 if not found
     */
    public static int linearSearchByName(Product[] products, String targetName) {
        for (int i = 0; i < products.length; i++) {
            if (products[i].getProductName().equalsIgnoreCase(targetName)) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Binary search by product ID.
     * Requires products sorted by productId in ascending order.
     *
     * @return index of the product, or -1 if not found
     */
    public static int binarySearchById(Product[] sortedProducts, int targetId) {
        int left = 0;
        int right = sortedProducts.length - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;
            int midId = sortedProducts[mid].getProductId();

            if (midId == targetId) {
                return mid;
            } else if (midId < targetId) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return -1;
    }
}
