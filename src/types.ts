export type PizzaCategory = 'classic' | 'veggie' | 'meat' | 'specialty';

export type PizzaSize = 'small' | 'medium' | 'large';

export type CrustId = 'classic-hand' | 'thin' | 'stuffed' | 'gluten-free';

export interface Crust {
  id: CrustId;
  label: string;
  /** Added to the size price. */
  priceDelta: number;
}

export interface ExtraTopping {
  id: string;
  name: string;
  price: number;
  isVeg: boolean;
}

export interface OrderItem {
  pizza: Pizza;
  size: PizzaSize;
  crust: CrustId;
  extraToppings: string[];
  quantity: number;
  /** Unit price for one pizza with the chosen size, crust and extras. */
  unitPrice: number;
}

export interface Pizza {
  id: string;
  name: string;
  description: string;
  category: PizzaCategory;
  isVeg: boolean;
  isSpicy?: boolean;
  isBestseller?: boolean;
  /** Price per size. Small is the "from" price shown on the menu. */
  prices: Record<PizzaSize, number>;
  /** Default toppings; the customize step will let users add/remove these. */
  toppings: string[];
  /** Topping and cheese colors used to draw the card artwork (no image assets needed). */
  palette: [string, string];
}
