package com.foodexpress.controller;

import com.foodexpress.model.Food;

import org.springframework.web.bind.annotation.*;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.dynamodb.DynamoDbClient;
import software.amazon.awssdk.services.dynamodb.model.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class FoodController {

    private final DynamoDbClient dynamoDbClient;

    public FoodController() {
        this.dynamoDbClient = DynamoDbClient.builder()
                .region(Region.AP_SOUTHEAST_2)
                .build();
    }

    @GetMapping("/menu")
    public List<Food> getFoodMenu() {

        List<Food> foodList = new ArrayList<>();

        ScanRequest request = ScanRequest.builder()
                .tableName("FoodExpressMenu")
                .build();

        ScanResponse response = dynamoDbClient.scan(request);

        for (Map<String, AttributeValue> item : response.items()) {

            String foodId = item.get("foodld").s();

            int id = Integer.parseInt(
                    foodId.replaceAll("[^0-9]", "")
            );

            String name = item.containsKey("name")
                    ? item.get("name").s() : "";

            double price = item.containsKey("price")
                    ? Double.parseDouble(item.get("price").n()) : 0.0;

            String category = item.containsKey("category")
                    ? item.get("category").s() : "";

            String imageUrl = item.containsKey("imageUrl")
                    ? item.get("imageUrl").s() : "";

            foodList.add(new Food(
                    id,
                    name,
                    price,
                    category,
                    imageUrl
            ));
        }

        return foodList;
    }
}