export interface Product {
  id: string;
  name: string;
  category:
    | 'Pastries'
    | 'Cakes'
    | 'Tresleches'
    | 'Mousse & Pudding'
    | 'Cheesecakes'
    | 'French Toast'
    | 'Buttercake'
    | 'Cold Coffee';
  price: number;
  weight?: string;
  isVegetarian: boolean;
  isBestseller?: boolean;
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  ingredients?: string[];
  suggestedPairingId?: string;
}

export const CATEGORIES = [
  { id: 'all', label: 'All Delights' },
  { id: 'Cakes', label: 'Celebration Cakes' },
  { id: 'Pastries', label: 'Pastries' },
  { id: 'Tresleches', label: 'Tres Leches' },
  { id: 'Mousse & Pudding', label: 'Mousse & Puddings' },
  { id: 'Cheesecakes', label: 'Cheesecakes' },
  { id: 'French Toast', label: 'Brioche French Toast' },
  { id: 'Buttercake', label: 'Buttercakes' },
  { id: 'Cold Coffee', label: 'Cold Coffee & Frappes' },
];

export const PRODUCTS: Product[] = [
  // ========================================================
  // PASTRIES (6 items)
  // ========================================================
  {
    id: 'pastry-biscoff',
    name: 'Chocolate Biscoff Pastry',
    category: 'Pastries',
    price: 375,
    weight: '175g',
    isVegetarian: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 312,
    description:
      'Eggfree dark cocoa sponge layered with caramelized Lotus Biscoff ganache, silky chocolate mousse, and crisp speculoos crumble—balancing warm spiced caramel with deep Belgian cocoa.',
    image: '/assets/menu/chocolate-biscoff-pastry.jpg',
    ingredients: ['Lotus Biscoff Spread', 'Eggfree Cocoa Sponge', 'Belgian Chocolate Ganache', 'Speculoos Crumble'],
    suggestedPairingId: 'coffee-caramel',
  },
  {
    id: 'pastry-hazelnut',
    name: 'Hazelnut Chocolate Pastry',
    category: 'Pastries',
    price: 325,
    weight: '180g',
    isVegetarian: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 384,
    description:
      'Pure vegetarian dark chocolate pastry layered with roasted Piedmont hazelnut praline, salted caramel undertones, and glossy couverture ganache with a delicate feuilletine crunch.',
    image: '/assets/menu/hazelnut-chocolate-pastry.jpg',
    ingredients: ['54% Dark Couverture', 'Piedmont Hazelnut Praline', 'Feuilletine Crunch', 'Rich Chocolate Ganache'],
    suggestedPairingId: 'coffee-vietnamese',
  },
  {
    id: 'pastry-black-forest',
    name: 'Black Forest Pastry',
    category: 'Pastries',
    price: 310,
    weight: '190g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 248,
    description:
      'A classic German gâteau reimagined completely eggfree—moist chocolate layers infused with tart sour cherry compote, whipped chantilly cream, and shaved dark chocolate curls.',
    image: '/assets/menu/black-forest-pastry.jpg',
    ingredients: ['Sour Cherry Compote', 'Whipped Chantilly Cream', 'Eggfree Cocoa Sponge', 'Dark Chocolate Curls'],
    suggestedPairingId: 'coffee-mocha',
  },
  {
    id: 'pastry-blueberry',
    name: 'Chocolate Blueberry Pastry',
    category: 'Pastries',
    price: 325,
    weight: '185g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 196,
    description:
      'Velvety Belgian chocolate pastry bright with a tangy wild blueberry compote insert that cuts cleanly through rich cocoa ganache for a balanced, refreshing finish.',
    image: '/assets/menu/chocolate-blueberry-pastry.jpg',
    ingredients: ['Wild Blueberry Compote', 'Dark Chocolate Mousse', 'Eggfree Cocoa Sponge', 'Citrus Pectin Glaze'],
    suggestedPairingId: 'coffee-vanilla',
  },
  {
    id: 'pastry-coconut-pineapple',
    name: 'Coconut Pineapple Pastry',
    category: 'Pastries',
    price: 295,
    weight: '180g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 174,
    description:
      'Light pure vegetarian sponge layered with whipped coconut cream, sun-ripened pineapple confit, and delicately toasted coconut ribbons for a crisp tropical bite.',
    image: '/assets/menu/coconut-pineapple-pastry.jpg',
    ingredients: ['Fresh Coconut Cream', 'Pineapple Confit', 'Eggfree Vanilla Sponge', 'Toasted Coconut Flakes'],
    suggestedPairingId: 'coffee-coconut',
  },
  {
    id: 'pastry-tiramisu',
    name: 'Tiramisu Pastry',
    category: 'Pastries',
    price: 295,
    weight: '180g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 290,
    description:
      'Espresso-soaked eggfree sponge layered between clouds of whipped mascarpone crème and dark chocolate ganache, finished with a generous dusting of French cocoa powder.',
    image: '/assets/menu/tiramisu-pastry.jpg',
    ingredients: ['Italian Mascarpone', 'Fresh Arabica Espresso', 'Eggfree Savoiardi Sponge', 'Raw Cocoa Dust'],
    suggestedPairingId: 'coffee-vietnamese',
  },

  // ========================================================
  // CELEBRATION CAKES (8 items)
  // ========================================================
  {
    id: 'cake-hazelnut-dark',
    name: 'Hazelnut & Dark Chocolate Cake',
    category: 'Cakes',
    price: 1195,
    weight: '650g',
    isVegetarian: true,
    isBestseller: true,
    rating: 5.0,
    reviewCount: 412,
    description:
      'Our flagship 100% vegetarian celebration centerpiece uniting 54% Belgian dark chocolate ganache, roasted hazelnut praline, and crisp feuilletine layers that deliver crunch in every slice.',
    image: '/assets/menu/hazelnut-dark-chocolate-cake.jpg',
    ingredients: ['54% Belgian Dark Chocolate', 'Roasted Piedmont Hazelnuts', 'Praline Feuilletine', 'Eggfree Cocoa Sponge'],
    suggestedPairingId: 'coffee-vietnamese',
  },
  {
    id: 'cake-german-black-forest',
    name: 'German Black Forest Cake',
    category: 'Cakes',
    price: 1245,
    weight: '650g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 318,
    description:
      'Rich eggfree dark chocolate sponge layered with house-simmered tart black cherries, whipped vanilla mascarpone cream, and hand-curled Belgian chocolate bark.',
    image: '/assets/menu/german-black-forest-cake.jpg',
    ingredients: ['Tart Black Cherries', 'Vanilla Mascarpone Cream', 'Dark Chocolate Bark', 'Eggfree Cocoa Chiffon'],
    suggestedPairingId: 'coffee-mocha',
  },
  {
    id: 'cake-biscoff',
    name: 'Chocolate Biscoff Cake',
    category: 'Cakes',
    price: 1195,
    weight: '650g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 276,
    description:
      'Moist eggfree chocolate celebration gâteau enrobed in warm spiced Lotus Biscoff chocolate ganache and finished with caramelized speculoos biscuits around the crown.',
    image: '/assets/menu/chocolate-biscoff-cake.jpg',
    ingredients: ['Lotus Biscoff Spread', 'Belgian Milk & Dark Ganache', 'Speculoos Biscuits', 'Eggfree Chocolate Sponge'],
    suggestedPairingId: 'coffee-caramel',
  },
  {
    id: 'cake-blueberry',
    name: 'Chocolate Blueberry Cake',
    category: 'Cakes',
    price: 1195,
    weight: '650g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 205,
    description:
      'Deep cocoa celebration cake filled with vibrant wild blueberry compote and silky chocolate crème—an effortless harmony of sweet-tart berries and dark chocolate.',
    image: '/assets/menu/chocolate-blueberry-cake.jpg',
    ingredients: ['Wild Blueberry Compote', 'Dark Chocolate Ganache', 'Eggfree Cocoa Sponge', 'Fresh Blueberries'],
    suggestedPairingId: 'coffee-vanilla',
  },
  {
    id: 'cake-coconut-pineapple',
    name: 'Coconut Pineapple Cake',
    category: 'Cakes',
    price: 995,
    weight: '650g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 164,
    description:
      'Light, chilled celebration gâteau combining velvety coconut cream, bright pineapple confit chunks, and tender eggfree vanilla sponge—refreshing for daytime gatherings.',
    image: '/assets/menu/coconut-pineapple-cake.jpg',
    ingredients: ['Whipped Coconut Cream', 'Roasted Pineapple Confit', 'Eggfree Vanilla Sponge', 'Toasted Coconut'],
    suggestedPairingId: 'coffee-coconut',
  },
  {
    id: 'cake-tiramisu',
    name: 'Tiramisu Cake',
    category: 'Cakes',
    price: 995,
    weight: '500g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 334,
    description:
      'Handcrafted eggfree celebration tiramisu built with freshly pulled espresso soak, delicate whipped mascarpone mousse, and rich French cocoa velvet finish.',
    image: '/assets/menu/tiramisu-cake.jpg',
    ingredients: ['Whipped Mascarpone', 'Single-Origin Espresso', 'Eggfree Sponge', 'Pure French Cocoa'],
    suggestedPairingId: 'coffee-vietnamese',
  },
  {
    id: 'cake-chocolate-strawberry',
    name: 'Chocolate Strawberry Cake',
    category: 'Cakes',
    price: 1095,
    weight: '500g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 142,
    description:
      'Layers of moist eggfree dark chocolate sponge and bright diced strawberry compote crowned with piped Belgian chocolate ganache rosettes, glazed berries, and 24K gold leaf.',
    image: '/assets/menu/chocolate-strawberry-cake.jpg',
    ingredients: ['54% Belgian Dark Chocolate', 'Fresh Seasonal Strawberries', 'Strawberry Compote', 'Eggfree Cocoa Sponge'],
    suggestedPairingId: 'coffee-mocha',
  },
  {
    id: 'cake-strawberry-charlotte',
    name: 'Strawberry Charlotte Cake',
    category: 'Cakes',
    price: 1145,
    weight: '500g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 128,
    description:
      'Classic French charlotte crafted completely eggfree—velvety vanilla mascarpone mousse encircled by crisp golden savoiardi biscuits and brimming with halved strawberries and 24K gold leaf.',
    image: '/assets/menu/strawberry-charlotte-cake.jpg',
    ingredients: ['Eggfree Ladyfinger Biscuits', 'Fresh Halved Strawberries', 'Whipped Mascarpone Mousse', 'Madagascar Vanilla'],
    suggestedPairingId: 'coffee-vanilla',
  },

  // ========================================================
  // TRES LECHES (6 items)
  // ========================================================
  {
    id: 'tres-rose',
    name: 'Rose Tres Leches',
    category: 'Tresleches',
    price: 425,
    weight: '250g',
    isVegetarian: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 289,
    description:
      'Airy eggfree sponge steeped in Damask rose-infused three-milk elixir, topped with lightly whipped vanilla chantilly cream, roasted pistachios, and dried rose petals.',
    image: '/assets/menu/rose-tres-leches.jpg',
    ingredients: ['Rose-Infused Three Milk Soak', 'Chantilly Cream', 'Iranian Rose Petals', 'Pistachio Slivers'],
    suggestedPairingId: 'coffee-coconut',
  },
  {
    id: 'tres-chocolate',
    name: 'Chocolate Tres Leches',
    category: 'Tresleches',
    price: 375,
    weight: '250g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 262,
    description:
      'Tender cocoa sponge generously soaked in chilled Belgian chocolate three-milk bath and crowned with whipped chocolate cream and dark cocoa curls.',
    image: '/assets/menu/chocolate-tres-leches.jpg',
    ingredients: ['Chocolate Three-Milk Blend', 'Eggfree Cocoa Sponge', 'Whipped Cream', 'Belgian Cocoa Flakes'],
    suggestedPairingId: 'coffee-mocha',
  },
  {
    id: 'tres-coffee',
    name: 'Coffee Tres Leches',
    category: 'Tresleches',
    price: 375,
    weight: '250g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 194,
    description:
      'Infused with freshly brewed Arabica espresso inside our signature chilled three-milk bath, crowned with espresso chantilly and fine dark cocoa.',
    image: '/assets/menu/coffee-tres-leches.jpg',
    ingredients: ['Espresso Three-Milk Soak', 'Eggfree Vanilla Sponge', 'Mascarpone Chantilly', 'Cocoa Dust'],
    suggestedPairingId: 'coffee-vietnamese',
  },
  {
    id: 'tres-coconut',
    name: 'Coconut Tres Leches',
    category: 'Tresleches',
    price: 375,
    weight: '250g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 172,
    description:
      'Ultra-moist pure vegetarian sponge drenched in velvety coconut cream, condensed milk, and whole milk, finished with delicately toasted coconut shreds.',
    image: '/assets/menu/coconut-tres-leches.jpg',
    ingredients: ['Coconut Milk Cream', 'Sweetened Condensed Milk', 'Eggfree Vanilla Sponge', 'Toasted Coconut'],
    suggestedPairingId: 'coffee-coconut',
  },
  {
    id: 'tres-vanilla',
    name: 'Vanilla Tres Leches',
    category: 'Tresleches',
    price: 375,
    weight: '250g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 218,
    description:
      'The timeless classic crafted completely eggfree—light golden sponge soaked in Madagascar vanilla bean three-milk blend and finished with soft whipped cream.',
    image: '/assets/menu/vanilla-tres-leches.jpg',
    ingredients: ['Madagascar Vanilla Bean', 'Classic Three-Milk Elixir', 'Chantilly Cream', 'Ground Cinnamon'],
    suggestedPairingId: 'coffee-caramel',
  },
  {
    id: 'tres-strawberry',
    name: 'Strawberry Tres Leches',
    category: 'Tresleches',
    price: 425,
    weight: '250g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 164,
    description:
      'Soft golden eggfree sponge bathed in chilled three-milk elixir, finished with cloud-soft vanilla chantilly cream, glazed fresh strawberry, and 24K edible gold leaf.',
    image: '/assets/menu/strawberry-tres-leches.jpg',
    ingredients: ['Three-Milk Vanilla Elixir', 'Fresh Strawberries', 'Whipped Chantilly Cream', 'Eggfree Vanilla Sponge'],
    suggestedPairingId: 'coffee-vanilla',
  },

  // ========================================================
  // MOUSSE & PUDDING (5 items)
  // ========================================================
  {
    id: 'mousse-nutella-cheesecake',
    name: 'Nutella Cheesecake Mousse',
    category: 'Mousse & Pudding',
    price: 475,
    weight: '190g',
    isVegetarian: true,
    isBestseller: true,
    rating: 4.9,
    reviewCount: 356,
    description:
      'Velvety no-bake cream cheese mousse whipped with authentic Nutella hazelnut spread over a crisp dark cookie crumble and roasted Piedmont hazelnuts.',
    image: '/assets/menu/nutella-cheesecake-mousse.jpg',
    ingredients: ['Whipped Cream Cheese', 'Original Nutella Spread', 'Roasted Hazelnuts', 'Cocoa Biscuit Base'],
    suggestedPairingId: 'coffee-nutella',
  },
  {
    id: 'mousse-banoffee-pudding',
    name: 'Chocolate Banoffee Pudding',
    category: 'Mousse & Pudding',
    price: 395,
    weight: '185g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 214,
    description:
      'Slow-simmered golden caramel, ripe sliced bananas, silky Belgian chocolate mousse, and buttery biscuit crumble layered in a ready-to-spoon chilled dessert.',
    image: '/assets/menu/chocolate-banoffee-pudding.jpg',
    ingredients: ['Fresh Sliced Bananas', 'Salted Dulce Caramel', 'Belgian Chocolate Mousse', 'Butter Biscuit Crumb'],
    suggestedPairingId: 'coffee-caramel',
  },
  {
    id: 'mousse-tiramisu',
    name: 'Tiramisu Mousse',
    category: 'Mousse & Pudding',
    price: 385,
    weight: '180g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 245,
    description:
      'Aerated mascarpone mousse layered over espresso-steeped eggfree sponge cushions and finished with rich French cocoa dusting for effortless spoonable indulgence.',
    image: '/assets/menu/tiramisu-mousse.jpg',
    ingredients: ['Whipped Mascarpone', 'Arabica Espresso', 'Eggfree Sponge', 'Pure Dark Cocoa'],
    suggestedPairingId: 'coffee-vietnamese',
  },
  {
    id: 'mousse-matilda-tub',
    name: 'Matilda Tub',
    category: 'Mousse & Pudding',
    price: 445,
    weight: '200g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 192,
    description:
      'Indulgent chocolate-on-chocolate spoonable tub layering moist eggfree dark fudge sponge under warm-setting glossy Callebaut milk and dark ganache finished with 24K gold leaf.',
    image: '/assets/menu/matilda-tub.jpg',
    ingredients: ['Belgian Chocolate Ganache', 'Eggfree Dark Fudge Sponge', 'Cocoa Crumble', '24K Edible Gold Leaf'],
    suggestedPairingId: 'coffee-mocha',
  },
  {
    id: 'mousse-strawberry-matilda-tub',
    name: 'Strawberry Matilda Tub',
    category: 'Mousse & Pudding',
    price: 475,
    weight: '220g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 176,
    description:
      'Deep eggfree chocolate fudge base layered with ruby-red strawberry compote and fresh diced berries beneath silky Belgian chocolate mousse, finished with fresh strawberry and gold leaf.',
    image: '/assets/menu/strawberry-matilda-tub.jpg',
    ingredients: ['Belgian Chocolate Mousse', 'Fresh Diced Strawberries', 'Eggfree Fudge Base', 'Strawberry Compote'],
    suggestedPairingId: 'coffee-vanilla',
  },

  // ========================================================
  // CHEESECAKES (2 items)
  // ========================================================
  {
    id: 'cheesecake-salted-caramel',
    name: 'Salted Caramel Cheesecake',
    category: 'Cheesecakes',
    price: 995,
    weight: '500g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 158,
    description:
      'Velvety 100% eggfree chocolate cream-cheese cheesecake over a dark cocoa cookie crust, crowned with piped chocolate ganache, slow-simmered salted caramel pool, caramelized hazelnuts, and 24K gold leaf.',
    image: '/assets/menu/salted-caramel-cheesecake.jpg',
    ingredients: ['Whipped Cream Cheese', 'Belgian Chocolate', 'House Salted Caramel', 'Dark Cocoa Cookie Base'],
    suggestedPairingId: 'coffee-caramel',
  },
  {
    id: 'cheesecake-strawberry',
    name: 'Strawberry Cheesecake',
    category: 'Cheesecakes',
    price: 995,
    weight: '500g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 144,
    description:
      'Creamy 100% eggfree Madagascar vanilla cream-cheese cheesecake set on a buttery digestive biscuit crust, filled with glazed fresh strawberries, piped cream cheese swirls, and 24K gold leaf.',
    image: '/assets/menu/strawberry-cheesecake.jpg',
    ingredients: ['Artisanal Cream Cheese', 'Fresh Strawberries', 'Butter Biscuit Base', 'Madagascar Vanilla'],
    suggestedPairingId: 'coffee-vanilla',
  },

  // ========================================================
  // BRIOCHE FRENCH TOAST (2 items)
  // ========================================================
  {
    id: 'ft-hot-chocolate',
    name: 'Hot Chocolate French Toast',
    category: 'French Toast',
    price: 425,
    weight: '260g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 278,
    description:
      'Thick-cut house-baked eggfree brioche steeped in Madagascar vanilla custard, caramelized in cultured butter, and drenched in warm 54% Belgian dark chocolate ganache.',
    image: '/assets/menu/hot-chocolate-french-toast.jpg',
    ingredients: ['Artisanal Eggfree Brioche', 'Cultured Butter', '54% Dark Chocolate Pour', 'Cocoa Nibs'],
    suggestedPairingId: 'coffee-caramel',
  },
  {
    id: 'ft-tiramisu',
    name: 'Tiramisu French Toast',
    category: 'French Toast',
    price: 425,
    weight: '260g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 215,
    description:
      'Golden seared eggfree brioche steeped in freshly brewed espresso custard, crowned with whipped mascarpone crème and dusted with dark French cocoa.',
    image: '/assets/menu/tiramisu-french-toast.jpg',
    ingredients: ['Eggfree Brioche Loaf', 'Espresso Custard Soak', 'Mascarpone Crème', 'Raw French Cocoa'],
    suggestedPairingId: 'coffee-vietnamese',
  },

  // ========================================================
  // BUTTERCAKES (2 items)
  // ========================================================
  {
    id: 'butter-chocochip',
    name: 'Chocochip Butter Cake',
    category: 'Buttercake',
    price: 545,
    weight: '250g',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 189,
    description:
      'Tender, pure-butter eggfree tea loaf studded throughout with dark and milk chocolate chips—crafted for effortless afternoon chai pairings or gifting.',
    image: '/assets/menu/chocochip-butter-cake.jpg',
    ingredients: ['Cultured Farm Butter', 'Semi-Sweet Chocolate Chips', 'Madagascar Vanilla', 'Organic Flour'],
    suggestedPairingId: 'coffee-vanilla',
  },
  {
    id: 'butter-intense-chocolate',
    name: 'Intense Chocolate Cake',
    category: 'Buttercake',
    price: 575,
    weight: '250g',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 226,
    description:
      'Rich, fudgy single-estate Dutch cocoa and melted dark chocolate butter loaf baked completely eggfree for pure, dense chocolate satisfaction in every slice.',
    image: '/assets/menu/intense-chocolate-cake.jpg',
    ingredients: ['Dutch-Processed Cocoa', 'Melted Dark Chocolate', 'Cultured Butter', 'Unrefined Cane Sugar'],
    suggestedPairingId: 'coffee-mocha',
  },

  // ========================================================
  // COLD COFFEE & FRAPPES (6 items)
  // ========================================================
  {
    id: 'coffee-nutella',
    name: 'Nutella Frappuccino',
    category: 'Cold Coffee',
    price: 400,
    weight: '320ml',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 234,
    description:
      'Freshly pulled espresso blended with roasted hazelnut Nutella spread, chilled cream, and ice—topped with whipped cocoa cream.',
    image: '/assets/menu/nutella-frappuccino.jpg',
    ingredients: ['Arabica Espresso', 'Nutella Hazelnut Spread', 'Chilled Milk', 'Whipped Cream'],
    suggestedPairingId: 'pastry-hazelnut',
  },
  {
    id: 'coffee-vietnamese',
    name: 'Vietnamese Iced Coffee',
    category: 'Cold Coffee',
    price: 300,
    weight: '300ml',
    isVegetarian: true,
    rating: 4.9,
    reviewCount: 312,
    description:
      'Bold dark roast coffee slow-dripped over sweet condensed milk and crystal ice for a clean, deeply aromatic pick-me-up.',
    image: '/assets/menu/vietnamese-iced-coffee.jpg',
    ingredients: ['Dark Roast Espresso', 'Condensed Milk', 'Chilled Ice'],
    suggestedPairingId: 'pastry-tiramisu',
  },
  {
    id: 'coffee-caramel',
    name: 'Caramel Cold Coffee',
    category: 'Cold Coffee',
    price: 300,
    weight: '320ml',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 204,
    description:
      'Smooth cold-shaken Arabica coffee swirled with house-made salted caramel and crowned with cold velvety milk foam.',
    image: '/assets/menu/caramel-cold-coffee.jpg',
    ingredients: ['Arabica Coffee Brew', 'House Salted Caramel', 'Chilled Milk Foam'],
    suggestedPairingId: 'pastry-biscoff',
  },
  {
    id: 'coffee-coconut',
    name: 'Coconut Cold Coffee',
    category: 'Cold Coffee',
    price: 300,
    weight: '320ml',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 168,
    description:
      'Velvety coconut cream shaken with balanced cold-brew coffee over ice—subtle tropical sweetness built to pair with light pastries.',
    image: '/assets/menu/coconut-cold-coffee.jpg',
    ingredients: ['Cold Brew Coffee', 'Fresh Coconut Cream', 'Light Cane Syrup'],
    suggestedPairingId: 'tres-coconut',
  },
  {
    id: 'coffee-mocha',
    name: 'Mocha Frappuccino',
    category: 'Cold Coffee',
    price: 300,
    weight: '320ml',
    isVegetarian: true,
    rating: 4.8,
    reviewCount: 182,
    description:
      'Roasted espresso blended smoothly with Belgian dark chocolate ganache, chilled milk, and crushed ice under cocoa dust.',
    image: '/assets/menu/mocha-frappuccino.jpg',
    ingredients: ['Arabica Espresso', 'Dark Chocolate Ganache', 'Chilled Milk'],
    suggestedPairingId: 'pastry-black-forest',
  },
  {
    id: 'coffee-vanilla',
    name: 'Vanilla Frappuccino',
    category: 'Cold Coffee',
    price: 300,
    weight: '320ml',
    isVegetarian: true,
    rating: 4.7,
    reviewCount: 152,
    description:
      'Smooth blended Arabica coffee infused with fragrant Madagascar vanilla bean cream over fine ice.',
    image: '/assets/menu/vanilla-frappuccino.jpg',
    ingredients: ['Arabica Coffee', 'Madagascar Vanilla Cream', 'Chilled Milk'],
    suggestedPairingId: 'butter-chocochip',
  },
];
