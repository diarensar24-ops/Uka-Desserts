import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON body parser
  app.use(express.json());

  // API Routes
  
  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Get all products
  app.get('/api/products', (req, res) => {
    try {
      const products = db.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve products' });
    }
  });

  // Add new product (Admin)
  app.post('/api/products', (req, res) => {
    try {
      const { name, description, price, category, image, popular } = req.body;
      if (!name || !description || price === undefined || !category || !image) {
        return res.status(400).json({ error: 'Missing required product fields' });
      }
      const product = db.addProduct({
        name,
        description,
        price: Number(price),
        category,
        image,
        popular: !!popular
      });
      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: 'Failed to add product' });
    }
  });

  // Delete product (Admin)
  app.delete('/api/products/:id', (req, res) => {
    try {
      const { id } = req.params;
      const success = db.deleteProduct(id);
      if (success) {
        res.json({ success: true, message: 'Product deleted successfully' });
      } else {
        res.status(404).json({ error: 'Product not found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete product' });
    }
  });

  // Get all orders (Admin)
  app.get('/api/orders', (req, res) => {
    try {
      const orders = db.getOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve orders' });
    }
  });

  // Submit order (Customer Storefront)
  app.post('/api/orders', (req, res) => {
    try {
      const { customerName, customerEmail, customerPhone, customerAddress, items, totalAmount } = req.body;
      if (!customerName || !customerEmail || !customerPhone || !customerAddress || !items || !items.length || totalAmount === undefined) {
        return res.status(400).json({ error: 'Missing customer or order details' });
      }
      const order = db.addOrder({
        customerName,
        customerEmail,
        customerPhone,
        customerAddress,
        items,
        totalAmount: Number(totalAmount)
      });
      res.status(201).json(order);
    } catch (error) {
      res.status(500).json({ error: 'Failed to place order' });
    }
  });

  // Update order status (Admin)
  app.patch('/api/orders/:id', (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: 'Status is required' });
      }
      const order = db.updateOrderStatus(id, status);
      if (order) {
        res.json(order);
      } else {
        res.status(404).json({ error: 'Order not found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to update order' });
    }
  });

  // Get all contact messages (Admin)
  app.get('/api/messages', (req, res) => {
    try {
      const messages = db.getMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve messages' });
    }
  });

  // Submit contact message (Customer Contact Form)
  app.post('/api/contact', (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: 'Missing contact form fields' });
      }
      const newMessage = db.addMessage({
        name,
        email,
        subject,
        message
      });
      res.status(201).json(newMessage);
    } catch (error) {
      res.status(500).json({ error: 'Failed to submit contact message' });
    }
  });

  // Integrate Vite for frontend handling
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Serve HTML for SPA in prod
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Uka Desserts] Full-stack server active at http://localhost:${PORT}`);
  });
}

startServer();
