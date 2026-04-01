# Event Booking System (MERN)

## Project Overview
This is a full-stack Event Booking System built using the MERN stack.  
Users can browse events, book tickets, and receive confirmation and reminder emails.  
Admins can create and manage events.

---

##  Features

###  User
- User authentication (Login / Signup)
- Browse all events
- Filter events by date
- View seat availability
- Book tickets
- Secure payment using Stripe
- Email confirmation after booking
- Reminder email before event

###  Admin
- Create events (with date, price, seats)
- Manage event availability

---

##  Tech Stack

- Frontend: React.js
- Backend: Node.js, Express.js
- Database: MongoDB
- Payment: Stripe
- Email: Nodemailer
- Scheduler: Node-cron

---

##  Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone <your-repo-link>
cd event-booking-system



2️⃣ Backend Setup::
cd server
npm install

Create .env file:

PORT=5000
MONGO_URI=mongodb://localhost:27017/eventDB
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

Run backend:
npm run dev

3️⃣ Frontend Setup::
cd client
npm install
npm start

▶️ How to Run the Project
Start backend:
cd server
npm run dev
Start frontend (in new terminal):
cd client
npm start

 Frontend runs on: http://localhost:3000

 Backend runs on: http://localhost:5000

 Test Card (Stripe)::

Card: 4242 4242 4242 4242
Expiry: 12/34
CVC: 123


##  Demo Credentials

###  Admin Login
- Email: jahnavi@gmail.com (Note: Admin role is assigned manually in the database.)
- Password: 123456  

 Admin can:
- Create events
- Manage event availability

---

###  User Login
- You can register a new user using the Signup page  
OR use:
- Email: testuser@gmail.com  
- Password: 123456  

 User can:
- Browse events
- Book tickets
- Make payments
- Receive emails (confirmation + reminder)