package com.foodexpress.controller;

import org.springframework.web.bind.annotation.*;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.sns.SnsClient;
import software.amazon.awssdk.services.sns.model.PublishRequest;

import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class NotificationController {

    private final SnsClient snsClient;

    private static final String TOPIC_ARN =
            "arn:aws:sns:ap-southeast-2:474476202548:FoodExpressOrders";

    public NotificationController() {
        this.snsClient = SnsClient.builder()
                .region(Region.AP_SOUTHEAST_2)
                .build();
    }

    @PostMapping("/notify")
    public String sendNotification(
            @RequestBody Map<String, String> request) {

        String message = request.getOrDefault(
                "message", "New FoodExpress order received!"
        );

        PublishRequest publishRequest = PublishRequest.builder()
                .topicArn(TOPIC_ARN)
                .subject("FoodExpress Order Notification")
                .message(message)
                .build();

        snsClient.publish(publishRequest);

        return "FoodExpress notification sent successfully!";
    }
}