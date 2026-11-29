import type { BagItem } from "#lib/data/bags.js";
import type { ColorSwatch } from "#lib/data/colors.js";

export interface CartItem {
  id: string;
  bag: BagItem;
  colors: ColorSwatch[];
  quantity: number;
}

export type DeliveryMethodId = "inpost" | "courier";

export interface DeliveryOption {
  id: DeliveryMethodId;
  label: string;
  description: string;
  price: number;
}

export const deliveryOptions: DeliveryOption[] = [
  {
    id: "inpost",
    label: "InPost Paczkomat",
    description: "Dostawa do wybranego Paczkomatu (1–2 dni robocze)",
    price: 17,
  },
  {
    id: "courier",
    label: "Kurier",
    description: "Dostawa kurierem pod wskazany adres (1–2 dni robocze)",
    price: 20,
  },
];

function createCart() {
  let items = $state<CartItem[]>([]);

  return {
    get items() {
      return items;
    },
    get totalItems() {
      return items.reduce((sum, item) => sum + item.quantity, 0);
    },
    get subtotal() {
      return items.reduce((sum, item) => sum + item.bag.price * item.quantity, 0);
    },
    addItem(bag: BagItem, colors: ColorSwatch[]) {
      const colorKey = colors
        .map((c) => c.id)
        .sort()
        .join("+");
      const id = `${bag.id}::${colorKey}`;
      const existing = items.find((item) => item.id === id);

      if (existing) {
        existing.quantity += 1;
      } else {
        items.push({
          id,
          bag,
          colors: [...colors],
          quantity: 1,
        });
      }
    },
    updateQuantity(id: string, delta: number) {
      const item = items.find((entry) => entry.id === id);
      if (!item) return;

      const next = item.quantity + delta;
      if (next <= 0) {
        items = items.filter((entry) => entry.id !== id);
      } else {
        item.quantity = next;
      }
    },
    removeItem(id: string) {
      items = items.filter((entry) => entry.id !== id);
    },
    clear() {
      items = [];
    },
  };
}

export const cart = createCart();
