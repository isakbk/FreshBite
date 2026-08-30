# 🍴 FreshBite – Online Food Ordering

A modern, responsive **online food ordering website** built using **React.js, JavaScript, HTML5 and CSS3**.

FreshBite is a frontend-only e-commerce food ordering project developed as part of the **Web Development Internship – Task ID: WD-EC-001**. The project simulates a real-world food delivery platform where users can browse restaurants, explore food items, add products to a cart, place simulated orders and manage their account.

---

## 📌 Project Overview

**FreshBite** provides a simple and attractive platform for discovering restaurants and ordering food online.

The application is completely **frontend-based**, so no backend server or database is required.

Food items, restaurants, cart data, wishlist data and order history are managed using **JavaScript and browser localStorage**.

---

## 🎯 Objectives

The main objectives of this project are:

* Build a modern online food ordering interface.
* Learn and implement **React.js**.
* Create reusable React components.
* Implement food and restaurant filtering.
* Create a functional shopping cart.
* Implement a simulated checkout process.
* Implement simulated Login/Register functionality.
* Store cart, wishlist and orders using `localStorage`.
* Create a fully responsive website for desktop, tablet and mobile devices.
* Practice real-world frontend e-commerce development.

---

## 🚀 Features

### 🏠 Home Page

* Attractive hero section
* Food images
* Popular restaurants
* Featured dishes
* Food categories
* Special offers
* Call-to-action buttons

### 🍽️ Restaurant Listing

Users can browse available restaurants.

Features include:

* Restaurant cards
* Cuisine information
* Restaurant rating
* Price category
* Cuisine filtering
* Rating filtering
* Price filtering

### 🍕 Food Menu

The menu contains multiple food items with:

* Food images
* Food name
* Description
* Price
* Rating
* Dietary type
* Search functionality
* Category filtering
* Veg / Non-Veg / Vegan filtering

### 🔎 Product Details

Each food item has a dedicated detail page containing:

* Food image
* Description
* Price
* Rating
* Ingredients
* Nutrition information
* Dietary tag
* Add to Cart button

### 🛒 Shopping Cart

Users can:

* Add food items
* Increase quantity
* Decrease quantity
* Remove items
* View subtotal
* Calculate tax
* Calculate delivery charge
* View final order total

### 💳 Checkout

The checkout page includes:

* Customer name
* Phone number
* Delivery address
* City
* Delivery time
* Payment method
* Coupon code
* Order summary
* Total amount
* Place Order functionality

> Payment is simulated because this is a frontend-only project.

### 👤 User Account

Users can simulate:

* Registration
* Login
* Logout
* Profile information
* Order history
* Total orders

### ❤️ Wishlist

Users can:

* Add food to wishlist
* Remove food from wishlist
* View favorite food items

### 🎟️ Coupon

A sample promotional coupon is included:

```text
FRESH20
```

This provides a simulated **20% discount** during checkout.

### 📦 Order History

After placing an order, the order is stored in `localStorage`.

The account page displays:

* Order ID
* Order date
* Order status
* Order amount

### 📱 Responsive Design

The website is designed to work on:

* Desktop
* Laptop
* Tablet
* Mobile

CSS media queries are used to adjust the layout for different screen sizes.

---

## 🛠️ Technologies Used

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| React.js     | Frontend UI development             |
| JavaScript   | Application logic and interactivity |
| HTML5        | Website structure                   |
| CSS3         | Styling and responsive design       |
| React Router | Page navigation                     |
| localStorage | Client-side data storage            |
| Vite         | React development environment       |

---

## 📂 Project Structure

```text
FreshBite/
│
├── public/
│   └── images/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── FoodCard.jsx
│   │   └── RestaurantCard.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── data/
│   │   └── foodData.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Restaurants.jsx
│   │   ├── Menu.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Account.jsx
│   │   ├── Wishlist.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/freshbite.git
```

### 2. Open the Project

```bash
cd freshbite
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:5173
```

---

## 📦 Required Dependencies

The main dependency used for routing is:

```bash
npm install react-router-dom
```

---

## 💾 Data Storage

FreshBite does **not use a backend or database**.

The application uses browser **localStorage** for simulated persistence.

The following information can be stored:

```text
freshbite-cart
freshbite-wishlist
freshbite-user
freshbite-orders
```

This allows the project to simulate important e-commerce functionality while remaining a frontend-only application.

---

## 🔐 Authentication

Authentication is simulated using `localStorage`.

Users can:

1. Register
2. Login
3. View account
4. Logout

No real authentication server or database is connected.

---

## 💳 Payment

The project contains a simulated payment selection:

* Cash on Delivery
* UPI
* Credit / Debit Card

No real payment transaction is performed.

---

## 🎟️ Coupon

Use the following coupon during checkout:

```text
FRESH20
```

The coupon provides:

```text
20% OFF
```

This is implemented only for demonstration purposes.

---

## 📱 Responsive Design

FreshBite uses CSS:

* Flexbox
* CSS Grid
* Media Queries
* Responsive typography
* Mobile navigation

The website automatically adapts to different screen sizes.

---

## 🎨 Design

The main design colors are based on the internship requirements.

```text
Orange:     #FF6B35
Cream:      #FFF8F0
Dark Brown: #2D1B12
```

### Design Style

* Warm
* Cozy
* Modern
* Food-focused
* Clean
* Responsive
* User-friendly

---

## 📸 Screenshots

Add your project screenshots in this section after completing the website.

### Home Page – Desktop

```text
[ INSERT HOME PAGE SCREENSHOT ]
```

### Home Page – Mobile

```text
[ INSERT MOBILE HOME SCREENSHOT ]
```

### Restaurant Listing

```text
[ INSERT RESTAURANT SCREENSHOT ]
```

### Menu Page

```text
[ INSERT MENU SCREENSHOT ]
```

### Product Details

```text
[ INSERT PRODUCT DETAIL SCREENSHOT ]
```

### Shopping Cart

```text
[ INSERT CART SCREENSHOT ]
```

### Checkout

```text
[ INSERT CHECKOUT SCREENSHOT ]
```

### User Account

```text
[ INSERT ACCOUNT SCREENSHOT ]
```

---

## 🎥 Project Demonstration

A 3–5 minute demonstration video can be uploaded to YouTube.

**YouTube Link:**

```text
[ADD YOUR YOUTUBE LINK HERE]
```

The video should demonstrate:

1. Project introduction
2. Home page
3. Restaurant filtering
4. Food menu
5. Product details
6. Add to cart
7. Quantity adjustment
8. Checkout
9. Login/Register
10. Wishlist
11. Account and order history
12. Mobile responsive design
13. Technology overview

---

## 🌐 Live Demo

The project can be deployed using:

* GitHub Pages
* Vercel
* Netlify

**Live Website:**

```text
[ADD YOUR LIVE WEBSITE LINK HERE]
```

---

## 📚 Learning Outcomes

Through this project, I learned:

* React component development
* React Router
* React Hooks
* Context API
* JavaScript array methods
* State management
* localStorage
* Form handling
* Responsive CSS
* E-commerce UI development
* Reusable component design
* Git and GitHub
* Frontend deployment

---

## ⚠️ Limitations

Since FreshBite is a frontend-only project:

* There is no real backend.
* There is no database.
* Authentication is simulated.
* Payment is simulated.
* Order tracking is simulated.
* Restaurant and food data are static JavaScript data.
* Contact form does not send data to a real server.

These limitations are intentional because the internship task specifies that a **database is not required**.

---

## 🔮 Future Improvements

The project can be extended in the future with:

* Backend API
* MongoDB / PostgreSQL database
* Real authentication
* Real payment gateway
* Restaurant owner dashboard
* Admin dashboard
* Real-time order tracking
* Google Maps integration
* Online notifications
* Customer review system
* Real restaurant registration
* Delivery partner system

---

## 👨‍💻 Developer

**Name:** YOUR NAME

**Course:** B.Tech CSE

**Project:** FreshBite – Online Food Ordering

**Internship Task ID:** WD-EC-001

**Domain:** E-Commerce Food & Restaurant

---

## 📄 Internship Information

**Company:** Data Alcott Systems

**Task:** FreshBite – Online Food Ordering

**Task ID:** WD-EC-001

**Internship Type:** Free Web Development Internship – Online

**Domain:** E-Commerce Food & Restaurant

---

## ⭐ Acknowledgement

This project was developed as part of the **Data Alcott Systems Web Development Internship** task. The project helped me gain practical experience in building a real-world frontend e-commerce application using React.js.

---

## 📜 License

This project is created for **educational and internship purposes**.
