import fs from 'fs';
import path from 'path';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular: boolean;
  isCustom?: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'Pending' | 'Preparing' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface DatabaseSchema {
  products: Product[];
  orders: Order[];
  messages: ContactMessage[];
}

const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

// Default initial products
const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-signature-pie',
    name: 'Uka Signature Pineapple Cherry Cream Pie',
    description: 'A decadent graham cracker crust filled with cloud-like pineapple-infused cream filling, topped with piped fresh whipped cream and sweet maraschino cherries. Our absolute crowd-favorite specialty dessert.',
    price: 34.00,
    category: 'Pies & Tarts',
    image: '/src/assets/images/uka_signature_pie_1783588762482.jpg',
    popular: true
  },
  {
    id: 'prod-ny-cheesecake',
    name: 'Classic New York Strawberry Cheesecake',
    description: 'Ultra-rich and velvety baked cheesecake on a buttery crust, served with a luscious house-made strawberry coulis and fresh organic berries.',
    price: 38.00,
    category: 'Cheesecakes',
    image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'prod-choc-truffle',
    name: 'Belgian Chocolate Truffle Cake',
    description: 'Triple-layered dark chocolate sponge filled and frosted with a rich, smooth Belgian chocolate ganache, decorated with dark chocolate curls.',
    price: 42.00,
    category: 'Cakes',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'prod-lemon-tart',
    name: 'Citrus Bliss Lemon Meringue Tart',
    description: 'Tangy, smooth lemon curd cooked to perfection in a crisp sweet pastry shell, crowned with high peaks of toasted French meringue.',
    price: 24.00,
    category: 'Pies & Tarts',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600',
    popular: false
  },
  {
    id: 'prod-pistachio-macarons',
    name: 'Sicilian Pistachio Macarons (Box of 12)',
    description: 'A dozen elegant, airy French almond meringue shells sandwiched together with a luxurious Sicilian pistachio and white chocolate ganache.',
    price: 28.00,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&q=80&w=600',
    popular: true
  },
  {
    id: 'prod-red-velvet',
    name: 'Red Velvet Vanilla Bean Cupcake Set',
    description: 'Six moist, cocoa-scented deep red cupcakes topped with a rich vanilla bean whipped cream cheese frosting and fine red velvet crumbs.',
    price: 18.00,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&q=80&w=600',
    popular: false
  }
];

class LocalDatabase {
  private cache: DatabaseSchema = { products: [], orders: [], messages: [] };

  constructor() {
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DB_DIR)) {
        fs.mkdirSync(DB_DIR, { recursive: true });
      }

      if (!fs.existsSync(DB_FILE)) {
        this.cache = {
          products: DEFAULT_PRODUCTS,
          orders: [],
          messages: []
        };
        this.saveToDisk();
      } else {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        this.cache = JSON.parse(fileContent);
        // Ensure products are populated if empty
        if (!this.cache.products || this.cache.products.length === 0) {
          this.cache.products = DEFAULT_PRODUCTS;
          this.saveToDisk();
        }
      }
    } catch (error) {
      console.error('Error initializing database:', error);
      this.cache = { products: DEFAULT_PRODUCTS, orders: [], messages: [] };
    }
  }

  private saveToDisk() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.cache, null, 2), 'utf-8');
    } catch (error) {
      console.error('Error saving database to disk:', error);
    }
  }

  // PRODUCTS
  getProducts(): Product[] {
    return this.cache.products;
  }

  addProduct(product: Omit<Product, 'id'>): Product {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`
    };
    this.cache.products.push(newProduct);
    this.saveToDisk();
    return newProduct;
  }

  deleteProduct(id: string): boolean {
    const index = this.cache.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.cache.products.splice(index, 1);
      this.saveToDisk();
      return true;
    }
    return false;
  }

  // ORDERS
  getOrders(): Order[] {
    return this.cache.orders;
  }

  addOrder(order: Omit<Order, 'id' | 'status' | 'createdAt'>): Order {
    const newOrder: Order = {
      ...order,
      id: `ord-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    this.cache.orders.unshift(newOrder); // Add to top/front
    this.saveToDisk();
    return newOrder;
  }

  updateOrderStatus(id: string, status: Order['status']): Order | null {
    const order = this.cache.orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      this.saveToDisk();
      return order;
    }
    return null;
  }

  // MESSAGES
  getMessages(): ContactMessage[] {
    return this.cache.messages;
  }

  addMessage(message: Omit<ContactMessage, 'id' | 'createdAt'>): ContactMessage {
    const newMessage: ContactMessage = {
      ...message,
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      createdAt: new Date().toISOString()
    };
    this.cache.messages.unshift(newMessage);
    this.saveToDisk();
    return newMessage;
  }
}

export const db = new LocalDatabase();
