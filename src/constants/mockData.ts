export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface Restaurant {
  id: string;
  name: string;
  deliveryTime: string;
  price: number; // Avg cost for two
  rating: number;
  tags: string[];
  image: string;
  description: string;
  menu: MenuItem[];
}

export const RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Burger King',
    deliveryTime: '20 min',
    price: 299,
    rating: 4.3,
    tags: ['Burgers', 'Fast Food', 'American'],
    image: '🍔',
    description: 'Crispy flames, fresh burgers, and hot golden fries delivered straight to your door.',
    menu: [
      { id: '101', name: 'Whopper Meal', price: 199, description: 'Classic flame-grilled Whopper burger with fries and soda.' },
      { id: '102', name: 'Double Bacon King', price: 249, description: 'Two savory beef patties, thick bacon, and melted American cheese.' },
      { id: '103', name: 'Chiken Fries (9pc)', price: 129, description: 'Tender chicken in a crispy breading shaped like fries.' }
    ]
  },
  {
    id: '2',
    name: 'Pizza Hut',
    deliveryTime: '25 min',
    price: 499,
    rating: 4.5,
    tags: ['Pizza', 'Italian', 'Pasta'],
    image: '🍕',
    description: 'Hot pan pizzas loaded with cheese, pepperoni, and fresh delicious toppings.',
    menu: [
      { id: '201', name: 'Pepperoni Supreme Pizza', price: 349, description: 'Signature pan crust pizza topped with spicy pepperoni and double cheese.' },
      { id: '202', name: 'Garlic Breadsticks', price: 99, description: 'Baked golden brown breadsticks seasoned with garlic and Italian herbs.' },
      { id: '203', name: 'Tuscani Chicken Alfredo', price: 219, description: 'Rotini pasta tossed in creamy alfredo sauce and grilled white meat chicken.' }
    ]
  },
  {
    id: '3',
    name: 'Subway',
    deliveryTime: '15 min',
    price: 349,
    rating: 4.1,
    tags: ['Sandwiches', 'Healthy', 'Salads'],
    image: '🥖',
    description: 'Fresh baked breads, customizable sandwiches, and healthy greens.',
    menu: [
      { id: '301', name: 'Subway Club Footlong', price: 299, description: 'Turkey breast, roast beef, and black forest ham on toasted bread.' },
      { id: '302', name: 'Tuna Salad Sub (6-inch)', price: 159, description: 'Flaked wild-caught tuna blended with creamy mayo and fresh veggies.' },
      { id: '303', name: 'Chocolate Chip Cookie', price: 49, description: 'Freshly baked soft-baked cookie with rich chocolate chips.' }
    ]
  },
  {
    id: '4',
    name: 'Sushi House',
    deliveryTime: '30 min',
    price: 799,
    rating: 4.7,
    tags: ['Sushi', 'Japanese', 'Seafood'],
    image: '🍣',
    description: 'Premium sushi rolls, fresh sashimi, and hot Japanese appetizers.',
    menu: [
      { id: '401', name: 'Signature Dragon Roll', price: 399, description: 'Eel and cucumber inside, sliced avocado and unagi sauce on top.' },
      { id: '402', name: 'Salmon Sashimi (5pc)', price: 289, description: 'Fresh slices of raw Atlantic salmon served with wasabi and ginger.' },
      { id: '403', name: 'Pork Gyoza (6pc)', price: 149, description: 'Pan-fried Japanese dumplings stuffed with seasoned pork.' }
    ]
  }
];

export interface Order {
  id: string;
  restaurantName: string;
  date: string;
  total: number;
  itemsCount: number;
  status: 'Delivered' | 'In Progress' | 'Cancelled';
}

export const PAST_ORDERS: Order[] = [
  {
    id: 'ORD-9872',
    restaurantName: 'Burger King',
    date: 'June 01, 2026',
    total: 328,
    itemsCount: 2,
    status: 'Delivered',
  },
  {
    id: 'ORD-8451',
    restaurantName: 'Pizza Hut',
    date: 'May 28, 2026',
    total: 598,
    itemsCount: 3,
    status: 'Delivered',
  },
  {
    id: 'ORD-1234',
    restaurantName: 'Sushi House',
    date: 'May 15, 2026',
    total: 1048,
    itemsCount: 4,
    status: 'Cancelled',
  }
];

export const CURRENT_ORDERS: Order[] = [
  {
    id: 'ORD-5541',
    restaurantName: 'Subway',
    date: 'Just Now',
    total: 398,
    itemsCount: 2,
    status: 'In Progress',
  }
];
