
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set) => ({
      cartItems: [],

      addToCart: (item) =>
        set((state) => {
          const existingItem = state.cartItems.find(
            (food) => food.id === item.id
          );

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((food) =>
                food.id === item.id
                  ? { ...food, quantity: food.quantity + 1 }
                  : food
              ),
            };
          }

          return {
            cartItems: [
              ...state.cartItems,
              { ...item, quantity: 1 },
            ],
          };
        }),

      increaseQuantity: (id) =>
        set((state) => ({
          cartItems: state.cartItems.map((food) =>
            food.id === id
              ? { ...food, quantity: food.quantity + 1 }
              : food
          ),
        })),

      decreaseQuantity: (id) =>
        set((state) => ({
          cartItems: state.cartItems
            .map((food) =>
              food.id === id
                ? { ...food, quantity: food.quantity - 1 }
                : food
            )
            .filter((food) => food.quantity > 0),
        })),

      removeFromCart: (id) =>
        set((state) => ({
          cartItems: state.cartItems.filter(
            (food) => food.id !== id
          ),
        })),

      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: "foodie-cart",
    }
  )
);

export default useCartStore;
