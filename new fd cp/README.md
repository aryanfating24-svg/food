# Food Ordering System with DSA Demonstrations

A presentation-ready food ordering web application showcasing real-world Data Structures & Algorithms implementations.

## Architecture Overview

### Frontend (React)
- Modern, clean UI/UX with visual DSA demonstrations
- Real-time queue visualization (Normal, VIP, Kitchen)
- Order history with doubly-linked list navigation
- Admin panel for system monitoring and simulation

### Backend (Express + Node.js)
- API-first design for easy C++ migration
- Layered architecture: Routes → Services → DSA Layer → Database
- All business logic isolated in DSA implementations

### Database & Auth (Supabase)
- PostgreSQL for order persistence
- Authentication system
- Real-time subscriptions for live updates

## DSA Implementations

### 1. Normal Orders Queue (Linked List FIFO)
- Singly linked list implementation
- First-In-First-Out processing
- O(1) enqueue, O(1) dequeue

### 2. VIP Orders Queue (Linked List FIFO)
- Separate priority queue for VIP customers
- Fast-lane processing
- Same FIFO guarantees within VIP tier

### 3. Kitchen Buffer (Circular Queue)
- Bounded circular buffer (default capacity: 3)
- Efficient space utilization
- Prevents kitchen overload

### 4. Order History (Doubly Linked List)
- Bidirectional navigation
- O(1) insertion at head
- Forward/backward traversal support

### 5. Cart Operations
- Dynamic add/remove items
- Order cancellation support
- Simple array-based implementation

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Supabase (Optional):**
   - Create a Supabase project at https://supabase.com
   - Copy `.env.example` to `.env`
   - Add your Supabase URL and anon key
   - Run the SQL schema (see `database/schema.sql`)
   - App works without Supabase (in-memory mode)

3. **Start development server:**

   **Option A: Single Port (Recommended)**
   ```bash
   npm run dev:single
   # Or use: start-app.bat (Windows) / ./start-app.sh (macOS/Linux)
   ```
   - Everything on: http://localhost:5000
   - Simpler, no port conflicts, production-like

   **Option B: Traditional Two Ports**
   ```bash
   npm run dev
   ```
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## API Endpoints

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `DELETE /api/orders/:id` - Cancel pending order
- `GET /api/orders/history` - Get completed orders

### Queue Management
- `GET /api/queue/status` - Get all queue states
- `POST /api/queue/tick` - Advance simulation (admin)
- `POST /api/queue/demo` - Generate demo orders (admin)

### Cart
- `POST /api/cart/add` - Add item to cart
- `DELETE /api/cart/remove/:itemId` - Remove item from cart

## C++ Migration Guide

The backend is designed for straightforward C++ porting:

1. **DSA Layer** (`server/dsa/`) - Direct C++ class translations
2. **Service Layer** (`server/services/`) - Business logic → C++ services
3. **API Layer** (`server/routes/`) - REST endpoints → C++ web framework (e.g., Crow, Drogon)
4. **Database** - Use libpqxx or similar for PostgreSQL

### Migration Steps:
1. Port DSA classes first (LinkedList, CircularQueue, DoublyLinkedList)
2. Implement service layer with same interfaces
3. Set up C++ web framework with matching routes
4. Update frontend API base URL
5. Test with same Supabase database

## Project Structure

```
food-ordering-dsa/
├── server/
│   ├── index.js              # Express server entry
│   ├── config/               # Configuration
│   ├── dsa/                  # DSA implementations
│   │   ├── LinkedList.js     # FIFO queue
│   │   ├── CircularQueue.js  # Kitchen buffer
│   │   └── DoublyLinkedList.js # Order history
│   ├── services/             # Business logic
│   └── routes/               # API endpoints
├── src/
│   ├── components/           # React components
│   ├── pages/                # Page components
│   ├── services/             # API client
│   └── App.jsx               # Root component
├── database/
│   └── schema.sql            # Supabase schema
└── public/                   # Static assets
```

## Features

- ✅ Visual queue demonstrations
- ✅ VIP vs Normal order separation
- ✅ Kitchen capacity management
- ✅ Order history with navigation
- ✅ Cart management
- ✅ Order cancellation
- ✅ Admin simulation panel
- ✅ Real-time updates
- ✅ Persistent storage
- ✅ C++-ready architecture

## Tech Stack

- **Frontend:** React 18, Vite, React Router
- **Backend:** Node.js, Express
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Future:** C++ backend migration
