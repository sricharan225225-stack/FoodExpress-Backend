package com.foodexpress.model;

public class Food {

    private int id;
    private String name;
    private double price;
    private String category;
    private String imageUrl;

    public Food() {
    }

    public Food(int id, String name, double price,
                String category, String imageUrl) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.imageUrl = imageUrl;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public String getCategory() {
        return category;
    }

    public String getImageUrl() {
        return imageUrl;
    }
}