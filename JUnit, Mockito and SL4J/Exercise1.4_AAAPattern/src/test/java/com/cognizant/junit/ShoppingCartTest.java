package com.cognizant.junit;

import org.junit.After;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;

import java.util.List;

public class ShoppingCartTest {
    private ShoppingCart cart;

    @Before
    public void setUp() {
        // Setup: Initialize the fixture before each test run
        cart = new ShoppingCart();
        System.out.println("Setup: Created a new ShoppingCart instance.");
    }

    @After
    public void tearDown() {
        // Teardown: Clean up resources and reset variables after each test run
        if (cart != null) {
            cart.clear();
            cart = null;
        }
        System.out.println("Teardown: Cleared and released ShoppingCart instance.");
    }

    @Test
    public void testAddItem_ShouldIncreaseCount() {
        // Arrange
        String item = "Apple";

        // Act
        cart.addItem(item);

        // Assert
        Assert.assertEquals(1, cart.getItemCount());
        Assert.assertTrue(cart.getItems().contains(item));
    }

    @Test
    public void testRemoveItem_ShouldDecreaseCount() {
        // Arrange
        String item = "Banana";
        cart.addItem(item);

        // Act
        cart.removeItem(item);

        // Assert
        Assert.assertEquals(0, cart.getItemCount());
        Assert.assertFalse(cart.getItems().contains(item));
    }

    @Test(expected = IllegalArgumentException.class)
    public void testAddItem_NullOrEmpty_ShouldThrowException() {
        // Arrange
        String invalidItem = "";

        // Act
        cart.addItem(invalidItem);

        // Assert - Expecting IllegalArgumentException (declared in @Test)
    }
}
