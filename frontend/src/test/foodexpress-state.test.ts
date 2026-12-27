import { describe, expect, it } from "vitest";

import {
  buildOrdersFromCart,
  transitionOrderStatus,
  type CartLine,
} from "@/lib/foodexpress-state";

const sampleCart: CartLine[] = [
  {
    id: "burger",
    name: "Crispy  burger",
    description: "Buttermilk ",
    restaurant: "Firestone Grill",
    category: "Burgers",
    rating: 4.9,
    price: 16.5,
    image: "/food/crispy--burger.jpg",
    available: true,
    quantity: 2,
  },
  {
    id: "fries",
    name: "Golden fries",
    description: "Sea salt",
    restaurant: "Firestone Grill",
    category: "Sides",
    rating: 4.8,
    price: 5,
    image: "/food/crispy--burger.jpg",
    available: true,
    quantity: 1,
  },
  {
    id: "poke",
    name: "Salmon poke bowl",
    description: "Avocado and rice",
    restaurant: "Bluebird Poke",
    category: "Bowls",
    rating: 4.8,
    price: 18.25,
    image: "/food/salmon-poke-bowl.jpg",
    available: true,
    quantity: 1,
  },
];

describe("FoodExpress sample ordering", () => {
  it("creates a separate order for each restaurant and totals quantities", () => {
    const orders = buildOrdersFromCart(sampleCart, "Alex Morgan", 1700000000000);

    expect(orders).toHaveLength(2);
    const firestoneOrder = orders.find((order) => order.restaurantName === "Firestone Grill");
    const bluebirdOrder = orders.find((order) => order.restaurantName === "Bluebird Poke");
    expect(firestoneOrder?.total).toBe(38);
    expect(firestoneOrder?.items).toHaveLength(2);
    expect(bluebirdOrder?.total).toBe(18.25);
  });
});

describe("FoodExpress order handoff", () => {
  it("allows the intended restaurant and delivery status steps", () => {
    expect(transitionOrderStatus("new", "accept")).toBe("confirmed");
    expect(transitionOrderStatus("confirmed", "start-preparing")).toBe("preparing");
    expect(transitionOrderStatus("preparing", "mark-ready")).toBe("ready");
    expect(transitionOrderStatus("ready", "pickup")).toBe("picked-up");
    expect(transitionOrderStatus("picked-up", "deliver")).toBe("delivered");
  });

  it("refuses a delivery pickup before a restaurant marks the order ready", () => {
    expect(transitionOrderStatus("preparing", "pickup")).toBeNull();
    expect(transitionOrderStatus("delivered", "deliver")).toBeNull();
  });
});