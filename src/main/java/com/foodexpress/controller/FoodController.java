package com.foodexpress.controller;

import com.foodexpress.model.Food;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.Arrays;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class FoodController {

    @GetMapping("/menu")
    public List<Food> getFoodMenu() {

        return Arrays.asList(

                new Food(
                        1,
                        "Chicken Biryani",
                        180.0,
                        "Biryani",
                        "biryani.jpg"
                ),

                new Food(
                        2,
                        "Veg Biryani",
                        140.0,
                        "Biryani",
                        "veg-biryani.jpg"
                ),

                new Food(
                        3,
                        "Pizza",
                        220.0,
                        "Fast Food",
                        "pizza.jpg"
                ),

                new Food(
                        4,
                        "Burger",
                        120.0,
                        "Fast Food",
                        "burger.jpg"
                ),

                new Food(
                        5,
                        "Paneer Butter Masala",
                        190.0,
                        "Indian",
                        "paneer.jpg"
                )
        );
    }
}