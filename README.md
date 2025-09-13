# 🛒 E-Commerce Demo - Full Stack Shopping Experience.

**Try a complete e-commerce website in under 5 minutes!** This demo showcases a modern full-stack application with user authentication, product catalog, shopping cart, and payment processing.

## 🎮 **How to Use the Demo**

### **Step 1: Quick Setup (2 minutes)**

**Windows Users:**
```bash
# Just double-click this file or run in terminal
demo.bat
```

**macOS/Linux Users:**
```bash
# Make it executable and run
chmod +x demo.sh
./demo.sh
```

### **Step 2: Start the Application**

After setup completes, open two terminals:

```bash
# Terminal 1 - Start Backend Server
cd backend
npm run dev

# Terminal 2 - Start Frontend
cd frontend
npm start
```

### **Step 3: Experience the Demo**

1. **Open** http://localhost:3000 in your browser
2. **Login** with demo credentials:
   - Email: `demo@example.com`
   - Password: `demo123`
3. **Shop!** Browse products, add to cart, checkout
4. **Pay** - works without real payment methods!

## 🎯 **What You Can Do**

### ✅ **Complete Shopping Experience**
- **Browse Products** - 8+ sample items with real photos
- **Search & Filter** - Find products by category or name
- **Add to Cart** - Persistent shopping cart
- **User Accounts** - Register new accounts or use demo login
- **Secure Checkout** - Complete payment flow (simulated)
- **Order Confirmation** - Success page after purchase

### 🛒 **Sample Products Available**
- Wireless Bluetooth Headphones ($199.99)
- Smart Watch Series X ($399.99)
- Ergonomic Office Chair ($299.99)
- Coffee Maker Deluxe ($89.99)
- Yoga Mat Premium ($49.99)
- LED Desk Lamp ($69.99)
- Leather Wallet ($79.99)
- Wireless Charging Pad ($29.99)

## 🔧 **Demo Mode Features**

**No Setup Required!** The demo automatically:
- ✅ Works without Stripe API keys
- ✅ Simulates payment processing
- ✅ Provides sample data
- ✅ Creates demo user account
- ✅ Runs on any operating system

## 📱 **Test the Mobile Experience**

The app is fully responsive! Try it on:
- Desktop computers
- Tablets
- Mobile phones

## 🛠️ **Manual Setup (If Auto-Setup Fails)**

1. **Install Dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Seed Demo Data**
   ```bash
   cd backend && npm run seed
   ```

3. **Start Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev

   # Terminal 2 - Frontend
   cd frontend && npm start
   ```

## 🎉 **Access URLs**

- **🛒 Store Front:** http://localhost:3000
- **🔧 API Server:** http://localhost:5000

## 📋 **Demo Login Credentials**

- **👤 Email:** `demo@example.com`
- **🔑 Password:** `demo123`

*💡 Tip: Or create your own account using the Register link!*

---

## 🔧 **Technical Details**

**Frontend:** React, React Router, Axios, Stripe Elements, CSS
**Backend:** Node.js, Express, MongoDB, JWT Authentication
**Payments:** Stripe (demo mode - no real charges)
**Database:** MongoDB with pre-loaded sample data

**Features Implemented:**
- ✅ User authentication & registration
- ✅ Product catalog with search/filtering
- ✅ Persistent shopping cart
- ✅ Secure checkout process
- ✅ Order management system
- ✅ Responsive design
- ✅ Error handling & validation

**Demo Mode:** Automatically works without Stripe API keys or complex setup!

## 🎯 Demo Features

### ✅ **Working Features**
- **User Registration/Login** - Create accounts and authenticate
- **Product Catalog** - Browse 8+ sample products with images
- **Shopping Cart** - Add/remove items, persistent storage
- **Checkout Process** - Complete order flow with payment
- **Demo Payment** - Works without real Stripe keys
- **Responsive Design** - Mobile and desktop friendly

### 👤 **Demo User Accounts**
- **Email:** demo@example.com
- **Password:** demo123

Or create your own account through the registration form.

### 🛒 **Sample Products**
- Wireless Bluetooth Headphones ($199.99)
- Smart Watch Series X ($399.99)
- Ergonomic Office Chair ($299.99)
- Coffee Maker Deluxe ($89.99)
- Yoga Mat Premium ($49.99)
- And more...

## 🔧 Demo Mode

The application automatically detects demo mode when:
- No Stripe keys are configured
- Using test/placeholder Stripe keys
- Payment processing is simulated

**Demo Payment Flow:**
1. Add items to cart
2. Proceed to checkout
3. Fill shipping information
4. Click "Pay" - payment is simulated
5. Order confirmation page appears

## 📁 Project Structure

```
e-commerce/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── seed.js          # Demo data seeder
│   └── server.js        # Express server
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   └── services/    # API services
│   └── public/          # Static assets
└── README.md
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Stripe** - Payment processing

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Stripe Elements** - Payment UI
- **CSS** - Styling

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS protection
- Secure payment processing

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🚀 Production Deployment

For production deployment:

1. Set up production MongoDB instance
2. Configure real Stripe keys
3. Set secure JWT secrets
4. Enable HTTPS
5. Configure environment variables
6. Build frontend: `npm run build`

## 🤝 Contributing

This is a demo application. For production use, consider:
- Adding comprehensive testing
- Implementing admin panel
- Adding product image upload
- Email notifications
- Order status updates
- Inventory management

## 📄 License

This project is for demonstration purposes.