export type PizzaCategory = 'classic' | 'veggie' | 'meat' | 'specialty';

export type PizzaSize = 'small' | 'medium' | 'large';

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
