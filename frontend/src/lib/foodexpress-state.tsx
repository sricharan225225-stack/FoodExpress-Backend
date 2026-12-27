import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

export type FoodRole = "customer" | "restaurant" | "delivery";

export type OrderStatus =
  | "new"
  | "confirmed"
  | "preparing"
  | "ready"
  | "picked-up"
  | "delivered"
  | "rejected";

export type OrderAction =
  | "accept"
  | "reject"
  | "start-preparing"
  | "mark-ready"
  | "pickup"
  | "deliver";

export type FoodItem = {
  id: string;
  name: string;
  description: string;
  restaurant: string;
  category: string;
  rating: number;
  price: number;
  image: string;
  available: boolean;
};

export type CartLine = FoodItem & { quantity: number };

export type OrderLine = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type DemoOrder = {
  id: string;
  customerName: string;
  restaurantName: string;
  items: OrderLine[];
  total: number;
  status: OrderStatus;
  eta: string;
  createdAt: string;
};

export const initialFoodItems: FoodItem[] = [
  {
    id: "crispy-",
    name: "Crispy burger",
    description: "Buttermilk · house pickles",
    restaurant: "Firestone Grill",
    category: "Burgers",
    rating: 4.9,
    price: 16.5,
    image: "/food/crispy--burger.jpg",
    available: true,
  },
  {
    id: "salmon-poke",
    name: "Salmon poke bowl",
    description: "Avocado · edamame · sesame rice",
    restaurant: "Bluebird Poke",
    category: "Bowls",
    rating: 4.8,
    price: 18.25,
    image: "/food/salmon-poke-bowl.jpg",
    available: true,
  },
  {
    id: "mushroom-tagliatelle",
    name: "Mushroom tagliatelle",
    description: "Wild mushrooms · parmesan · thyme",
    restaurant: "Sage & Stone",
    category: "Pasta",
    rating: 4.9,
    price: 19.5,
    image: "/food/mushroom-tagliatelle.jpg",
    available: true,
  },
  {
    id: "margherita-pizza",
    name: "Margherita pizza",
    description: "Stone-baked · basil · mozzarella",
    restaurant: "Olive & Oak Pizzeria",
    category: "Pizza",
    rating: 4.7,
    price: 17,
    image: "/food/margherita-pizza.jpg",
    available: true,
  },
];

const demoOrders: DemoOrder[] = [
  {
    id: "FE-3084",
    customerName: "Alex Morgan",
    restaurantName: "Firestone Grill",
    items: [
      {
        id: "crispy-",
        name: "Crispy burger",
        price: 16.5,
        quantity: 1,
        image: "/food/crispy--burger.jpg",
      },
    ],
    total: 16.5,
    status: "preparing",
    eta: "18 min",
    createdAt: "Today · 12:15 PM",
  },
  {
    id: "FE-3083",
    customerName: "Jordan Lee",
    restaurantName: "Sage & Stone",
    items: [
      {
        id: "mushroom-tagliatelle",
        name: "Mushroom tagliatelle",
        price: 19.5,
        quantity: 1,
        image: "/food/mushroom-tagliatelle.jpg",
      },
    ],
    total: 19.5,
    status: "ready",
    eta: "Ready for pickup",
    createdAt: "Today · 12:22 PM",
  },
  {
    id: "FE-3082",
    customerName: "Avery Brooks",
    restaurantName: "Bluebird Poke",
    items: [
      {
        id: "salmon-poke",
        name: "Salmon poke bowl",
        price: 18.25,
        quantity: 1,
        image: "/food/salmon-poke-bowl.jpg",
      },
    ],
    total: 18.25,
    status: "picked-up",
    eta: "8 min",
    createdAt: "Today · 12:06 PM",
  },
  {
    id: "FE-3079",
    customerName: "Alex Morgan",
    restaurantName: "Olive & Oak Pizzeria",
    items: [
      {
        id: "margherita-pizza",
        name: "Margherita pizza",
        price: 17,
        quantity: 1,
        image: "/food/margherita-pizza.jpg",
      },
    ],
    total: 17,
    status: "delivered",
    eta: "Delivered",
    createdAt: "Yesterday · 7:34 PM",
  },
];

export function buildOrdersFromCart(
  cart: CartLine[],
  customerName: string,
  now: number
): DemoOrder[] {
  const grouped = new Map<string, CartLine[]>();

  for (const line of cart) {
    const group = grouped.get(line.restaurant) ?? [];
    group.push(line);
    grouped.set(line.restaurant, group);
  }

  return Array.from(grouped.entries()).map(
    ([restaurantName, lines], index) => {
      const items = lines.map((line) => ({
        id: line.id,
        name: line.name,
        price: line.price,
        quantity: line.quantity,
        image: line.image,
      }));

      const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      return {
        id: `FE-${String(now).slice(-5)}${index + 1}`,
        customerName,
        restaurantName,
        items,
        total,
        status: "new" as const,
        eta: "25–35 min",
        createdAt: "Just now",
      };
    }
  );
}

export function transitionOrderStatus(
  status: OrderStatus,
  action: OrderAction
): OrderStatus | null {
  switch (`${status}:${action}`) {
    case "new:accept":
      return "confirmed";
    case "new:reject":
      return "rejected";
    case "confirmed:start-preparing":
      return "preparing";
    case "preparing:mark-ready":
      return "ready";
    case "ready:pickup":
      return "picked-up";
    case "picked-up:deliver":
      return "delivered";
    default:
      return null;
  }
}

type NewFoodItem = Omit<FoodItem, "id"> & { id?: string };

type FoodExpressContextValue = {
  menuItems: FoodItem[];
  orders: DemoOrder[];
  cart: CartLine[];
  profileName: string;
  setProfileName: (name: string) => void;
  profiles: Record<FoodRole, string>;
  setRoleProfile: (role: FoodRole, name: string) => void;
  addToCart: (item: FoodItem) => void;
  adjustCartQuantity: (itemId: string, change: number) => void;
  placeOrders: () => DemoOrder[];
  updateOrder: (id: string, action: OrderAction) => void;
  saveMenuItem: (item: NewFoodItem) => void;
  toggleMenuAvailability: (id: string) => void;
  removeMenuItem: (id: string) => void;
};

const FoodExpressContext =
  createContext<FoodExpressContextValue | null>(null);

export function FoodExpressProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [menuItems, setMenuItems] = useState<FoodItem[]>([]);
  const [orders, setOrders] = useState(demoOrders);
  const [cart, setCart] = useState<CartLine[]>([]);

  const [profileName, setProfileName] = useState("Alex Morgan");

  const [profiles, setProfiles] = useState<Record<FoodRole, string>>({
    customer: "Alex Morgan",
    restaurant: "Firestone Grill",
    delivery: "Taylor Rivera",
  });

  // Load food menu from AWS DynamoDB through Spring Boot API
  useEffect(() => {
    const loadMenu = async () => {
      try {
        const response = await fetch(
          "http://foodexpress.qd.je/api/menu"
        );

        if (!response.ok) {
          throw new Error("Unable to load AWS food menu");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid menu response");
        }

        const foods: FoodItem[] = data.map((food: any) => ({
          id: String(food.id),
          name: food.name,
          description: "",
          restaurant: "FoodExpress",
          category: food.category || "Food",
          rating: 0,
          price: Number(food.price),
          image: food.imageUrl || "",
          available: true,
        }));

        setMenuItems(foods);
        console.log("AWS FoodExpress menu loaded:", foods);
      } catch (error) {
        console.error("FoodExpress menu error:", error);
      }
    };

    loadMenu();
  }, []);

  const setRoleProfile = (role: FoodRole, name: string) => {
    setProfiles((current) => ({ ...current, [role]: name }));

    if (role === "customer") {
      setProfileName(name);
    }
  };

  const addToCart = (item: FoodItem) => {
    if (!item.available) return;

    setCart((current) => {
      const existing = current.find((line) => line.id === item.id);

      if (existing) {
        return current.map((line) =>
          line.id === item.id
            ? { ...line, quantity: line.quantity + 1 }
            : line
        );
      }

      return [...current, { ...item, quantity: 1 }];
    });
  };

  const adjustCartQuantity = (
    itemId: string,
    change: number
  ) => {
    setCart((current) =>
      current
        .map((line) =>
          line.id === itemId
            ? { ...line, quantity: line.quantity + change }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  };

  const placeOrders = () => {
    const created = buildOrdersFromCart(
      cart,
      profileName,
      Date.now()
    );

    if (created.length > 0) {
      setOrders((current) => [...created, ...current]);
      setCart([]);
    }

    return created;
  };

  const updateOrder = (
    id: string,
    action: OrderAction
  ) => {
    setOrders((current) =>
      current.map((order) => {
        if (order.id !== id) return order;

        const nextStatus = transitionOrderStatus(
          order.status,
          action
        );

        return nextStatus
          ? {
              ...order,
              status: nextStatus,
              eta:
                nextStatus === "ready"
                  ? "Ready for pickup"
                  : order.eta,
            }
          : order;
      })
    );
  };

  const saveMenuItem = (draft: NewFoodItem) => {
    if (draft.id) {
      setMenuItems((current) =>
        current.map((item) =>
          item.id === draft.id
            ? { ...draft, id: draft.id! }
            : item
        )
      );

      return;
    }

    const item: FoodItem = {
      ...draft,
      id: `menu-${Date.now()}`,
    };

    setMenuItems((current) => [item, ...current]);
  };

  const toggleMenuAvailability = (id: string) => {
    setMenuItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, available: !item.available }
          : item
      )
    );
  };

  const removeMenuItem = (id: string) => {
    setMenuItems((current) =>
      current.filter((item) => item.id !== id)
    );

    setCart((current) =>
      current.filter((line) => line.id !== id)
    );
  };

  return (
    <FoodExpressContext.Provider
      value={{
        menuItems,
        orders,
        cart,
        profileName,
        setProfileName,
        profiles,
        setRoleProfile,
        addToCart,
        adjustCartQuantity,
        placeOrders,
        updateOrder,
        saveMenuItem,
        toggleMenuAvailability,
        removeMenuItem,
      }}
    >
      {children}
    </FoodExpressContext.Provider>
  );
}

export function useFoodExpress() {
  const context = useContext(FoodExpressContext);

  if (!context) {
    throw new Error(
      "useFoodExpress must be used inside FoodExpressProvider"
    );
  }

  return context;
}