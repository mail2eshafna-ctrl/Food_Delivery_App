
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import useCartStore from "../store/cartStore";
import "./Restaurant.css";

// All 38 Tamil Nadu districts
const districts = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore",
  "Cuddalore", "Dharmapuri", "Dindigul", "Erode",
  "Kallakurichi", "Kancheepuram", "Kanniyakumari", "Karur",
  "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam",
  "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai",
  "Ramanathapuram", "Ranipet", "Salem", "Sivaganga",
  "Tenkasi", "Thanjavur", "Theni", "Thoothukudi",
  "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur",
  "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Viluppuram", "Virudhunagar"
];

// Food categories
// Food categories
const foodCategories = [
  {
    name: "Biryani",
    image: "https://b.zmtcdn.com/data/pictures/chains/4/21367094/17236211005d4c97a1-ade1-4b19-ad38-1be8a6cb049a.jpeg"
  },
  {
    name: "South Indian",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700"
  },
  {
    name: "North Indian",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
  },
  {
    name: "Chinese",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700"
  },
  {
    name: "Cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
  },
  {
    name: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
  },
  {
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"
  },
  {
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
  },
  {
    name: "Shawarma",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=700"
  },
  {
    name: "Grill",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700"
  }
];
// Sample restaurant data
const restaurantData = [
  {
    id: 1,
    name: "Dindigul Venu Biryani",
    category: "Biryani",
    type: "Non-Veg",
    cuisine: "Chicken & Mutton Biryani",
    rating: 4.5,
    time: 25,
    price: 220,
    address: "Main Road",
    image: "https://b.zmtcdn.com/data/pictures/chains/4/21367094/17236211005d4c97a1-ade1-4b19-ad38-1be8a6cb049a.jpeg"

  },
  {
    id: 2,
    name: "Veg Dum Biryani House",
    category: "Biryani",
    type: "Veg",
    cuisine: "Vegetable Dum Biryani",
    rating: 4.3,
    time: 20,
    price: 150,
    address: "Town Centre",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=700"

  },
  {
    id: 3,
    name: "Royal Chicken Biryani",
    category: "Biryani",
    type: "Non-Veg",
    cuisine: "Chicken & Egg Biryani",
    rating: 4.6,
    time: 30,
    price: 250,
    address: "Market Road",
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_400/8176bef0fa809c9608c7687eeac98f93"
  },
  {
    id: 4,
    name: "Annapoorna Restaurant",
    category: "South Indian",
    type: "Veg",
    cuisine: "Dosa, Idli, Pongal",
    rating: 4.7,
    time: 20,
    price: 120,
    address: "Bus Stand Road",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700"
  },
  {
    id: 5,
    name: "Madurai Meals Corner",
    category: "South Indian",
    type: "Non-Veg",
    cuisine: "Meals, Fish Curry, Chicken Curry",
    rating: 4.4,
    time: 30,
    price: 180,
    address: "Anna Nagar",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
  },
  {
    id: 6,
    name: "Punjabi Dhaba",
    category: "North Indian",
    type: "Veg",
    cuisine: "Paneer, Naan, Dal",
    rating: 4.3,
    time: 35,
    price: 200,
    address: "College Road",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
  },
  {
    id: 7,
    name: "Spice Chicken Kitchen",
    category: "North Indian",
    type: "Non-Veg",
    cuisine: "Butter Chicken, Naan",
    rating: 4.5,
    time: 30,
    price: 260,
    address: "Main Street",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 8,
    name: "Chinese Wok",
    category: "Chinese",
    type: "Veg",
    cuisine: "Veg Noodles, Fried Rice",
    rating: 4.2,
    time: 25,
    price: 160,
    address: "Central Road",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700"
  },
  {
    id: 9,
    name: "Dragon Chicken",
    category: "Chinese",
    type: "Non-Veg",
    cuisine: "Chicken Noodles, Manchurian",
    rating: 4.4,
    time: 35,
    price: 220,
    address: "Market Street",
    image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=700"
  },
  {
    id: 10,
    name: "Cake Studio",
    category: "Cakes",
    type: "Veg",
    cuisine: "Chocolate Cake, Black Forest",
    rating: 4.6,
    time: 25,
    price: 300,
    address: "Shopping Road",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
  },
  {
    id: 11,
    name: "Burger Street",
    category: "Burgers",
    type: "Non-Veg",
    cuisine: "Chicken Burger, Fries",
    rating: 4.5,
    time: 20,
    price: 180,
    address: "City Centre",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
  },
  {
    id: 12,
    name: "Sweet Cravings",
    category: "Desserts",
    type: "Veg",
    cuisine: "Ice Cream, Brownies",
    rating: 4.5,
    time: 15,
    price: 130,
    address: "West Street",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"
  },
  {
    id: 13,
    name: "Italian Pizza Hub",
    category: "Pizza",
    type: "Veg",
    cuisine: "Cheese Pizza, Veg Pizza",
    rating: 4.3,
    time: 30,
    price: 250,
    address: "New Bus Stand Road",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
  },
  {
    id: 14,
    name: "Arabian Nights",
    category: "Shawarma",
    type: "Non-Veg",
    cuisine: "Chicken Shawarma, Rolls",
    rating: 4.6,
    time: 25,
    price: 170,
    address: "Bypass Road",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=700"
  },
  {
    id: 15,
    name: "Grill House",
    category: "Grill",
    type: "Non-Veg",
    cuisine: "Grilled Chicken, BBQ",
    rating: 4.4,
    time: 40,
    price: 350,
    address: "Highway Road",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700"
  }
];


const categoryOffers = {
  Biryani: [
    {
      title: "Free Raita Offer",
      description: "Order Chicken Biryani and get free onion raita.",
      discount: "FREE RAITA",
      icon: "🥣"
    },
    {
      title: "Buy 2 Get 1 Free",
      description: "Buy 2 Chicken Biryanis and get 1 Chicken Biryani free.",
      discount: "BUY 2 GET 1",
      icon: "🍗"
    },
    {
      title: "Family Bucket Combo",
      description: "Bucket Biryani with chicken 65 and raita at a special price.",
      discount: "FAMILY COMBO",
      icon: "🍱"
    }
  ],

  "South Indian": [
    {
      title: "Free Vada",
      description: "Order 2 Masala Dosas and get 1 Vada free.",
      discount: "FREE VADA",
      icon: "🥞"
    },
    {
      title: "Breakfast Combo",
      description: "Idli, dosa, pongal and coffee combo offer.",
      discount: "COMBO OFFER",
      icon: "☕"
    },
    {
      title: "Family Meals",
      description: "Order 3 meals and get a free dessert.",
      discount: "FREE DESSERT",
      icon: "🍛"
    }
  ],

  "North Indian": [
    {
      title: "Free Butter Naan",
      description: "Order Paneer Butter Masala and get 1 Butter Naan free.",
      discount: "FREE NAAN",
      icon: "🫓"
    },
    {
      title: "Family Combo",
      description: "Get a special price on a family curry and naan combo.",
      discount: "FAMILY OFFER",
      icon: "🍱"
    }
  ],

  Chinese: [
    {
      title: "Free Spring Rolls",
      description: "Order Veg Fried Rice and get free spring rolls.",
      discount: "FREE STARTER",
      icon: "🥢"
    },
    {
      title: "Noodles Combo",
      description: "Order 2 Noodles and get a discount on Manchurian.",
      discount: "COMBO OFFER",
      icon: "🍜"
    }
  ],

  Cakes: [
    {
      title: "Buy 1 Get 1",
      description: "Buy one selected pastry and get another free.",
      discount: "BUY 1 GET 1",
      icon: "🎂"
    },
    {
      title: "Birthday Special",
      description: "Get a free candle set with selected birthday cakes.",
      discount: "FREE GIFT",
      icon: "🎁"
    }
  ],

  Burgers: [
    {
      title: "Burger Combo",
      description: "Burger, fries and soft drink at a combo price.",
      discount: "COMBO OFFER",
      icon: "🍔"
    },
    {
      title: "Buy 2 Burgers",
      description: "Get free fries with selected burger orders.",
      discount: "FREE FRIES",
      icon: "🍟"
    }
  ],

  Desserts: [
    {
      title: "Free Ice Cream",
      description: "Order selected brownies and get one scoop free.",
      discount: "FREE ICE CREAM",
      icon: "🍨"
    },
    {
      title: "Dessert Box",
      description: "Get a special price on a box of 4 desserts.",
      discount: "DESSERT COMBO",
      icon: "🍰"
    }
  ],

  Pizza: [
    {
      title: "Buy 1 Get 1 Pizza",
      description: "Buy one selected medium pizza and get another free.",
      discount: "BUY 1 GET 1",
      icon: "🍕"
    },
    {
      title: "Pizza Party Combo",
      description: "Pizza, garlic bread and a drink at a combo price.",
      discount: "PARTY COMBO",
      icon: "🥤"
    }
  ],

  Shawarma: [
    {
      title: "Free Dip",
      description: "Get a free garlic dip with selected shawarma rolls.",
      discount: "FREE DIP",
      icon: "🌯"
    },
    {
      title: "Shawarma Combo",
      description: "Order 2 shawarma rolls and get a special combo price.",
      discount: "COMBO OFFER",
      icon: "🥙"
    }
  ],

  Grill: [
    {
      title: "Family Grill Bucket",
      description: "Get grilled chicken with kuboos and dips.",
      discount: "FAMILY COMBO",
      icon: "🍗"
    },
    {
      title: "Free Side Dish",
      description: "Get a free side dish with selected grill orders.",
      discount: "FREE SIDE",
      icon: "🍟"
    }
  ]
};



const menuItemsByCategory = {
  Biryani: [
    { id: 101, name: "Chicken Biryani", description: "Aromatic basmati rice with spicy chicken masala.", price: 250, type: "Non-Veg", image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500" },
    { id: 102, name: "Veg Dum Biryani", description: "Traditional dum biryani with fresh vegetables.", price: 180, type: "Veg", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500" },
    { id: 103, name: "Mutton Biryani", description: "Rich and flavourful biryani with tender mutton.", price: 320, type: "Non-Veg", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500" },
    { id: 104, name: "Egg Biryani", description: "Spiced rice served with boiled eggs.", price: 210, type: "Non-Veg", image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500" }
  ],
  "South Indian": [
    { id: 201, name: "Masala Dosa", description: "Crispy dosa with potato masala and chutneys.", price: 100, type: "Veg", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 202, name: "Idli & Sambar", description: "Soft idlis served with hot sambar.", price: 70, type: "Veg", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 203, name: "South Indian Meals", description: "Traditional rice meals with sides.", price: 160, type: "Veg", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500" }
  ],
  "North Indian": [
    { id: 301, name: "Paneer Butter Masala", description: "Creamy paneer curry with rich spices.", price: 220, type: "Veg", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500" },
    { id: 302, name: "Butter Naan", description: "Soft naan brushed with butter.", price: 50, type: "Veg", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 303, name: "Butter Chicken", description: "Chicken cooked in a creamy tomato gravy.", price: 280, type: "Non-Veg", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" }
  ],
  Chinese: [
    { id: 401, name: "Veg Fried Rice", description: "Wok-tossed rice with fresh vegetables.", price: 150, type: "Veg", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
    { id: 402, name: "Chicken Noodles", description: "Stir-fried noodles with chicken and vegetables.", price: 190, type: "Non-Veg", image: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=500" },
    { id: 403, name: "Gobi Manchurian", description: "Crispy cauliflower tossed in a spicy sauce.", price: 140, type: "Veg", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" }
  ],
  Cakes: [
    { id: 501, name: "Chocolate Cake", description: "Rich chocolate cake with creamy frosting.", price: 350, type: "Veg", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 502, name: "Black Forest Cake", description: "Chocolate sponge with cream and cherries.", price: 400, type: "Veg", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" }
  ],
  Burgers: [
    { id: 601, name: "Chicken Burger", description: "Juicy chicken patty with fresh vegetables.", price: 180, type: "Non-Veg", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 602, name: "Veg Cheese Burger", description: "Crispy veg patty with melted cheese.", price: 140, type: "Veg", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" }
  ],
  Desserts: [
    { id: 701, name: "Chocolate Brownie", description: "Soft chocolate brownie with a rich centre.", price: 120, type: "Veg", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 702, name: "Ice Cream Sundae", description: "Creamy ice cream with delicious toppings.", price: 150, type: "Veg", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" }
  ],
  Pizza: [
    { id: 801, name: "Margherita Pizza", description: "Classic pizza with cheese and tomato.", price: 250, type: "Veg", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" },
    { id: 802, name: "Chicken Pizza", description: "Pizza topped with chicken and cheese.", price: 320, type: "Non-Veg", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" }
  ],
  Shawarma: [
    { id: 901, name: "Chicken Shawarma Roll", description: "Juicy chicken with garlic sauce in a roll.", price: 160, type: "Non-Veg", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" },
    { id: 902, name: "Paneer Shawarma", description: "Spiced paneer with fresh vegetables.", price: 140, type: "Veg", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" }
  ],
  Grill: [
    { id: 1001, name: "Grilled Chicken", description: "Juicy grilled chicken with aromatic spices.", price: 350, type: "Non-Veg", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500" },
    { id: 1002, name: "Paneer Tikka", description: "Marinated paneer grilled to perfection.", price: 220, type: "Veg", image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500" }
  ]
};

const comboOffersByCategory = {
  Biryani: [
    { id: "bc1", name: "Solo Biryani Combo", description: "Chicken biryani + raita + soft drink", price: 299, tag: "POPULAR" },
    { id: "bc2", name: "Family Feast", description: "2 chicken biryanis + 2 sides + 2 drinks", price: 599, tag: "FAMILY DEAL" }
  ],
  "South Indian": [
    { id: "sc1", name: "Breakfast Combo", description: "2 idlis + 1 dosa + coffee", price: 149, tag: "VALUE COMBO" },
    { id: "sc2", name: "South Indian Feast", description: "2 meals + 2 desserts", price: 349, tag: "POPULAR" }
  ],
  "North Indian": [
    { id: "nc1", name: "Paneer Combo", description: "Paneer curry + 2 naan + rice", price: 299, tag: "POPULAR" },
    { id: "nc2", name: "North Indian Family Meal", description: "2 curries + 4 naan + rice", price: 549, tag: "FAMILY DEAL" }
  ],
  Chinese: [
    { id: "cc1", name: "Noodles Combo", description: "Veg noodles + Manchurian", price: 249, tag: "VALUE COMBO" },
    { id: "cc2", name: "Chinese Feast", description: "Fried rice + noodles + 2 starters", price: 499, tag: "POPULAR" }
  ],
  Cakes: [
    { id: "kc1", name: "Celebration Box", description: "Cake slices + 2 pastries", price: 399, tag: "SPECIAL" }
  ],
  Burgers: [
    { id: "bg1", name: "Burger Meal", description: "Burger + fries + soft drink", price: 249, tag: "POPULAR" },
    { id: "bg2", name: "Double Burger Combo", description: "2 burgers + large fries", price: 399, tag: "VALUE COMBO" }
  ],
  Desserts: [
    { id: "dc1", name: "Dessert Box", description: "2 brownies + 2 ice creams", price: 299, tag: "POPULAR" }
  ],
  Pizza: [
    { id: "pc1", name: "Pizza Party Combo", description: "Medium pizza + garlic bread + drink", price: 449, tag: "PARTY DEAL" }
  ],
  Shawarma: [
    { id: "sh1", name: "Shawarma Combo", description: "2 shawarma rolls + 2 dips", price: 299, tag: "POPULAR" }
  ],
  Grill: [
    { id: "gr1", name: "Grill Family Bucket", description: "Grilled chicken + kuboos + dips", price: 699, tag: "FAMILY DEAL" }
  ]
};

const couponList = {
  WELCOME50: { type: "flat", value: 50, minimum: 299 },
  FOOD20: { type: "percent", value: 20, maximum: 100, minimum: 199 },
  FAMILY100: { type: "flat", value: 100, minimum: 499 }
};



function Restaurant() {
  const navigate = useNavigate();

  // Zustand cart store
  const cartItems = useCartStore((state) => state.cartItems);
  const addToCart = useCartStore((state) => state.addToCart);
  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );

  // State
  const [district, setDistrict] = useState("Madurai");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Biryani");
  const [foodType, setFoodType] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");

  // Search districts
  const filteredDistricts = districts.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  // Filter and sort restaurants
  const filteredRestaurants = useMemo(() => {
    const result = restaurantData.filter((restaurant) => {
      const categoryMatch =
        restaurant.category === selectedCategory;

      const typeMatch =
        foodType === "All" || restaurant.type === foodType;

      return categoryMatch && typeMatch;
    });

    if (sortBy === "delivery") {
      result.sort((a, b) => a.time - b.time);
    } else if (sortBy === "lowPrice") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, foodType, sortBy]);

  // Selected restaurant menu
  const menuItems = selectedRestaurant
    ? menuItemsByCategory[selectedRestaurant.category] || []
    : [];

  const comboOffers = selectedRestaurant
    ? comboOffersByCategory[selectedRestaurant.category] || []
    : [];

  // Selected restaurant cart items
  const restaurantCartItems = selectedRestaurant
    ? cartItems.filter((item) =>
        String(item.id).startsWith(`${selectedRestaurant.id}-`)
      )
    : [];

  // Calculate subtotal
  const subtotal = restaurantCartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate coupon discount
  const discount = appliedCoupon
    ? appliedCoupon.type === "flat"
      ? Math.min(appliedCoupon.value, subtotal)
      : Math.min(
          (subtotal * appliedCoupon.value) / 100,
          appliedCoupon.maximum
        )
    : 0;

  const totalPayable = Math.max(0, subtotal - discount);

  // Create unique cart ID
  const getCartItemId = (item) =>
    `${selectedRestaurant.id}-${item.id}`;

  // Add menu item or combo to cart
  const addMenuItem = (item) => {
    if (!selectedRestaurant) return;

    addToCart({
      id: getCartItemId(item),
      name: item.name,
      price: item.price,
      image: item.image || selectedRestaurant.image,
      type: item.type || "Veg",
      restaurantName: selectedRestaurant.name,
    });
  };

  // Decrease item quantity
  const decreaseMenuItem = (item) => {
    if (!selectedRestaurant) return;
    decreaseQuantity(getCartItemId(item));
  };

  // Get item quantity
  const getItemQuantity = (item) => {
    const cartId = getCartItemId(item);

    return (
      cartItems.find((food) => food.id === cartId)?.quantity || 0
    );
  };

  // Apply coupon
  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    const coupon = couponList[code];

    if (!code) {
      setCouponMessage("Please enter a coupon code.");
      setAppliedCoupon(null);
      return;
    }

    if (!coupon) {
      setCouponMessage("Invalid coupon code. Please try another.");
      setAppliedCoupon(null);
      return;
    }

    if (subtotal < coupon.minimum) {
      setCouponMessage(
        `Add items worth ₹${coupon.minimum} to use this coupon.`
      );
      setAppliedCoupon(null);
      return;
    }

    setAppliedCoupon({ ...coupon, code });
    setCouponMessage(`${code} applied successfully!`);
  };

  // Open restaurant menu
  const openRestaurantMenu = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setCouponInput("");
    setAppliedCoupon(null);
    setCouponMessage("");
  };

  return (
    <div className="restaurant-page">

      {/* WELCOME SECTION */}
      <div className="restaurant-welcome">
        <h1>Welcome to Foodie</h1>

        <button
          type="button"
          onClick={() =>
            document.getElementById("restaurant-list")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            })
          }
        >
          Order Now
        </button>
      </div>

      {/* HERO SECTION */}
      <section className="restaurant-hero">
        <div>
          <span className="restaurant-tag">
            DISCOVER YOUR NEXT MEAL
          </span>

          <h1>Find the Best Restaurants Near You!</h1>

          <p>
            Explore delicious food, discover local favourites
            and get your favourite meals delivered to your door.
          </p>
        </div>

        <div className="hero-food">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
            alt="Delicious food"
          />
        </div>
      </section>

      {/* DISTRICT SEARCH */}
      <section className="district-toolbar">
        <div className="district-search">
          <label>Search District</label>

          <div className="search-input">
            <span>🔍</span>

            <input
              type="text"
              placeholder="Search Tamil Nadu district..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {search && (
            <div className="district-suggestions">
              {filteredDistricts.length > 0 ? (
                filteredDistricts.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setDistrict(item);
                      setSearch("");
                    }}
                  >
                    📍 {item}
                  </button>
                ))
              ) : (
                <p>No district found</p>
              )}
            </div>
          )}
        </div>

        <div className="district-select">
          <label>Select Your District</label>

          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          >
            {districts.map((item) => (
              <option key={item} value={item}>
                {item} District
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      <section className="famous-food-section">
        <div className="restaurant-heading">
          <div>
            <span className="section-label">
              EXPLORE YOUR FAVOURITES
            </span>

            <h2>What's on your mind?</h2>

            <p>
              Choose your favourite food and discover restaurants.
            </p>
          </div>
        </div>

        <div className="food-grid">
          {foodCategories.map((food) => (
            <button
              type="button"
              className={`food-card ${
                selectedCategory === food.name ? "active" : ""
              }`}
              key={food.name}
              onClick={() => {
                setSelectedCategory(food.name);
                setFoodType("All");
              }}
            >
              <div className="food-card-image">
                <img src={food.image} alt={food.name} />
              </div>

              <div className="food-card-info">
                <h3>{food.name}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* RESTAURANT LIST */}
      <section
        id="restaurant-list"
        className="restaurant-list-section"
      >
        <div className="restaurant-heading">
          <div>
            <span className="section-label">
              EXPLORE LOCAL FLAVOURS
            </span>

            <h2>{selectedCategory} Restaurants</h2>

            <p>
              Discover {selectedCategory} restaurants in {district}.
            </p>
          </div>

          <div className="restaurant-sort">
            <label>Sort by</label>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="delivery">Fastest Delivery</option>
              <option value="lowPrice">Lowest Price</option>
              <option value="rating">Highest Rating</option>
            </select>
          </div>
        </div>

        {/* VEG / NON-VEG FILTER */}
        <div className="food-filter">
          {["All", "Veg", "Non-Veg"].map((type) => (
            <button
              key={type}
              type="button"
              className={foodType === type ? "active" : ""}
              onClick={() => setFoodType(type)}
            >
              {type === "Veg"
                ? "🟢 Veg"
                : type === "Non-Veg"
                ? "🔴 Non-Veg"
                : "All"}
            </button>
          ))}
        </div>

        {/* RESTAURANT COUNT */}
        <div className="restaurant-count">
          <span>🍽️ {filteredRestaurants.length} Restaurants</span>
          <span>📍 {district}, Tamil Nadu</span>
        </div>

        {/* RESTAURANT CARDS */}
        {filteredRestaurants.length > 0 ? (
          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant, index) => (
              <article
                className="restaurant-card"
                key={restaurant.id}
              >
                <div className="restaurant-image">
                  <img
                    src={restaurant.image}
                    alt={`${restaurant.name} food`}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=700";
                    }}
                  />

                  <span className="restaurant-number">
                    #{index + 1}
                  </span>

                  <span className="delivery-time">
                    🕒 {restaurant.time} min
                  </span>
                </div>

                <div className="restaurant-info">
                  <div className="restaurant-title-row">
                    <h3>{restaurant.name}</h3>

                    <span className="rating">
                      ★ {restaurant.rating}
                    </span>
                  </div>

                  <p className="cuisine">
                    {restaurant.cuisine}
                  </p>

                  <div className="restaurant-food-type">
                    {restaurant.type === "Veg" ? (
                      <span className="veg-label">
                        🟢 Pure Veg
                      </span>
                    ) : (
                      <span className="nonveg-label">
                        🔴 Non-Veg
                      </span>
                    )}
                  </div>

                  <p className="restaurant-location">
                    📍 {restaurant.address}, {district}
                  </p>

                  <div className="restaurant-bottom">
                    <strong>
                      ₹{restaurant.price} for two
                    </strong>

                    <button
                      type="button"
                      onClick={() => openRestaurantMenu(restaurant)}
                    >
                      Explore Menu →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-restaurants">
            <h3>No Restaurants Found!</h3>

            <p>
              No {foodType === "All" ? "" : foodType + " "}
              restaurants are available in the {selectedCategory} category.
            </p>

            <button
              type="button"
              onClick={() => setFoodType("All")}
            >
              Show All Restaurants
            </button>
          </div>
        )}
      </section>

      {/* RESTAURANT MENU POPUP */}
      {selectedRestaurant && (
        <div
          className="offer-modal-overlay"
          onClick={() => setSelectedRestaurant(null)}
        >
          <div
            className="smart-menu-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="smart-menu-header">
              <button
                className="offer-close"
                type="button"
                onClick={() => setSelectedRestaurant(null)}
              >
                ✕
              </button>

              <span className="menu-eyebrow">
                RESTAURANT MENU
              </span>

              <h2>{selectedRestaurant.name}</h2>
              <p>{selectedRestaurant.cuisine}</p>

              <div className="smart-menu-meta">
                <span>★ {selectedRestaurant.rating} Rating</span>
                <span>◷ {selectedRestaurant.time} mins</span>
                <span>₹{selectedRestaurant.price} for two</span>
              </div>
            </div>

            <div className="smart-menu-body">

              {/* SPECIAL OFFERS */}
              <section className="menu-section">
                <div className="menu-section-heading">
                  <div>
                    <span className="menu-eyebrow">
                      EXCLUSIVE DEALS
                    </span>

                    <h3>🎉 Special Offers</h3>
                  </div>
                </div>

                <div className="special-offer-list">
                  {(categoryOffers[selectedRestaurant.category] || []).map(
                    (offer, index) => (
                      <div
                        className="special-offer-card"
                        key={index}
                      >
                        <span className="special-offer-icon">
                          {offer.icon}
                        </span>

                        <div>
                          <span className="offer-discount">
                            {offer.discount}
                          </span>

                          <h4>{offer.title}</h4>
                          <p>{offer.description}</p>
                        </div>
                      </div>
                    )
                  )}
                </div>

                <p className="demo-note">
                  Sample offers for demonstration. Actual availability may vary.
                </p>
              </section>

              {/* MENU ITEMS */}
              <section className="menu-section">
                <div className="menu-section-heading">
                  <div>
                    <span className="menu-eyebrow">
                      FRESHLY PREPARED
                    </span>

                    <h3>🍴 Explore Our Menu</h3>

                    <p>
                      Choose your favourites and add them to your order.
                    </p>
                  </div>

                  <span className="menu-item-count">
                    {menuItems.length} Items
                  </span>
                </div>

                <div className="smart-menu-items">
                  {menuItems.map((item) => (
                    <article
                      className="smart-menu-item"
                      key={item.id}
                    >
                      <div className="smart-menu-item-info">
                        <span
                          className={`menu-food-type ${
                            item.type === "Veg" ? "veg" : "nonveg"
                          }`}
                        >
                          {item.type === "Veg"
                            ? "🟢 VEG"
                            : "🔴 NON-VEG"}
                        </span>

                        <h4>{item.name}</h4>
                        <p>{item.description}</p>
                        <strong>₹{item.price}</strong>

                        {getItemQuantity(item) > 0 ? (
                          <div className="quantity-control">
                            <button
                              type="button"
                              onClick={() => decreaseMenuItem(item)}
                            >
                              −
                            </button>

                            <span>{getItemQuantity(item)}</span>

                            <button
                              type="button"
                              onClick={() => addMenuItem(item)}
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            className="menu-add-button"
                            type="button"
                            onClick={() => addMenuItem(item)}
                          >
                            ADD +
                          </button>
                        )}
                      </div>

                      <div className="smart-menu-item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* COMBO OFFERS */}
              <section className="menu-section">
                <div className="menu-section-heading">
                  <div>
                    <span className="menu-eyebrow">
                      MORE VALUE, MORE HAPPINESS
                    </span>

                    <h3>🍱 Special Combo Offers</h3>

                    <p>
                      Enjoy more food together with our combo deals.
                    </p>
                  </div>
                </div>

                <div className="combo-offer-grid">
                  {comboOffers.map((combo) => (
                    <article
                      className="combo-offer-card"
                      key={combo.id}
                    >
                      <span className="combo-tag">
                        {combo.tag}
                      </span>

                      <div className="combo-emoji">🍽️</div>

                      <h4>{combo.name}</h4>
                      <p>{combo.description}</p>

                      <div className="combo-bottom">
                        <strong>₹{combo.price}</strong>

                        <button
                          type="button"
                          onClick={() => addMenuItem(combo)}
                        >
                          {getItemQuantity(combo) > 0
                            ? "ADD MORE +"
                            : "ADD COMBO +"}
                        </button>
                      </div>

                      {getItemQuantity(combo) > 0 && (
                        <span className="combo-added">
                          Added: {getItemQuantity(combo)}
                        </span>
                      )}
                    </article>
                  ))}
                </div>
              </section>

              {/* COUPON SECTION */}
              <section className="coupon-section">
                <div>
                  <span className="menu-eyebrow">
                    SAVE MORE ON YOUR ORDER
                  </span>

                  <h3>🎟️ Apply Coupon</h3>

                  <p>
                    Choose a coupon and enjoy extra savings.
                  </p>
                </div>

                <div className="coupon-input-row">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponInput}
                    onChange={(e) =>
                      setCouponInput(e.target.value.toUpperCase())
                    }
                  />

                  <button type="button" onClick={applyCoupon}>
                    APPLY
                  </button>
                </div>

                <div className="available-coupons">
                  <button
                    type="button"
                    onClick={() => setCouponInput("WELCOME50")}
                  >
                    <strong>WELCOME50</strong>
                    <span>₹50 OFF on orders above ₹299</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCouponInput("FOOD20")}
                  >
                    <strong>FOOD20</strong>
                    <span>20% OFF up to ₹100</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCouponInput("FAMILY100")}
                  >
                    <strong>FAMILY100</strong>
                    <span>₹100 OFF on orders above ₹499</span>
                  </button>
                </div>

                {couponMessage && (
                  <p
                    className={`coupon-message ${
                      appliedCoupon ? "success" : "error"
                    }`}
                  >
                    {couponMessage}
                  </p>
                )}

                {appliedCoupon && (
                  <button
                    className="remove-coupon"
                    type="button"
                    onClick={() => {
                      setAppliedCoupon(null);
                      setCouponMessage("Coupon removed.");
                    }}
                  >
                    Remove coupon
                  </button>
                )}
              </section>

              {/* ORDER SUMMARY */}
              <section className="order-summary">
                <h3>🛒 Your Order Summary</h3>

                {restaurantCartItems.length === 0 ? (
                  <p className="empty-cart-message">
                    Your order is empty. Add menu items or combos to continue.
                  </p>
                ) : (
                  <>
                    {restaurantCartItems.map((item) => (
                      <div className="summary-item" key={item.id}>
                        <span>
                          {item.name} × {item.quantity}
                        </span>

                        <strong>
                          ₹{item.price * item.quantity}
                        </strong>
                      </div>
                    ))}

                    <div className="summary-divider" />

                    <div className="summary-item">
                      <span>Item Total</span>
                      <strong>₹{subtotal.toFixed(2)}</strong>
                    </div>

                    {appliedCoupon && (
                      <div className="summary-item discount-row">
                        <span>
                          Coupon ({appliedCoupon.code})
                        </span>

                        <strong>
                          - ₹{discount.toFixed(2)}
                        </strong>
                      </div>
                    )}

                    <div className="summary-total">
                      <span>To Pay</span>
                      <strong>₹{totalPayable.toFixed(2)}</strong>
                    </div>
                  </>
                )}

                <button
                  className="continue-order-button"
                  type="button"
                  disabled={restaurantCartItems.length === 0}
                  onClick={() => navigate("/cart")}
                >
                  Continue to Order →
                </button>

                <p className="summary-disclaimer">
                  Continue to your cart to review your order.
                </p>
              </section>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Restaurant;
