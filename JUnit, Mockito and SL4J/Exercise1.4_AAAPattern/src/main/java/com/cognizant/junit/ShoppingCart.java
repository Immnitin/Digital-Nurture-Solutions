package com.cognizant.junit;

import java.util.ArrayList;
import java.util.List;

public class ShoppingCart {
    private final List<String> items;

    public ShoppingCart() {
        this.items = new ArrayList<>();
    }

    public void addItem(String item) {
        if (item == null || item.trim().isEmpty()) {
            throw new IllegalArgumentException("Item name cannot be empty");
        }
        this.items.add(item);
    }

    public void removeItem(String item) {
        this.items.remove(item);
    }

    public int getItemCount() {
        return this.items.size();
    }

    public void clear() {
        this.items.clear();
    }

    public List<String> getItems() {
        return new ArrayList<>(this.items);
    }
}
