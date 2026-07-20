# Bookstore Management System - Scholar's Shelf

A full-stack MERN (MongoDB, Express.js, React, Node.js) web application designed to automate inventory management, sales processing, customer ordering, and manufacturer restocking for a rare bookstore.

## Project Overview

The Rare Bookstore Management System replaces a traditional paper-based workflow with a centralized digital platform. The application streamlines daily bookstore operations by providing real-time inventory management, automated stock updates, customer ordering, manufacturer restocking, and sales reporting.

The system was developed as a complete end-to-end solution that improves operational efficiency, reduces manual errors, and provides better visibility into bookstore operations.

---

## Features

### Customer Features

- Browse available rare books
- View detailed book information
- Place customer orders
- View previous order history

### Administrator Features

- Manage bookstore inventory
- Add, update, and remove books
- Process customer sales
- Automatically update inventory after each sale
- Create manufacturer restocking orders
- View sales reports
- Track customer orders

### System Features

- RESTful API architecture
- Real-time inventory updates
- Order management
- Sales tracking
- Manufacturer ordering
- Input validation
- Error handling
- Responsive React interface

---

## Tech Stack

### Frontend

- React
- JavaScript (ES6+)
- HTML5
- CSS3

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Development Tools

- Git
- GitHub
- Postman
- npm

---

## Architecture

The application follows a standard MERN client-server architecture.

```
React Client
      │
      │ HTTP Requests
      ▼
Express.js API
      │
Business Logic
      │
      ▼
MongoDB Database
```

The backend exposes RESTful APIs responsible for:

- Inventory management
- Customer orders
- Sales processing
- Manufacturer orders
- Business logic
- Database operations

---

## Database Collections

The application stores data in MongoDB using collections such as:

- Books
- Customer Orders
- Sales Records
- Manufacturer Orders

---

## Development Methodology

The project followed an Agile-inspired development process using sprint-based planning.

### Sprint 1

- Designed MongoDB database structure
- Implemented inventory management
- Built inventory display interface
- Developed sales processing module
- Implemented automatic inventory updates
- Conducted unit testing

### Sprint 2

- Added manufacturer ordering
- Developed customer ordering system
- Created sales reporting
- Added customer order history
- Improved UI/UX
- Implemented validation and error handling
- Performed integration testing

---

## Definition of Done

A feature was considered complete when it:

- Was fully implemented
- Passed unit testing
- Successfully integrated into the application
- Met all project requirements
- Included appropriate documentation
- Introduced no regressions or system instability

---

## Project Responsibilities

This project was completed independently by a single developer who fulfilled the following roles:

- Project Manager
- Frontend Developer
- Backend Developer
- Database Designer
- QA Tester

Responsibilities included:

- Project planning
- Sprint management
- API development
- React frontend development
- MongoDB database design
- Testing and debugging
- System integration

---

## Project Goals

- Replace manual inventory tracking
- Improve inventory accuracy
- Automate sales processing
- Simplify customer ordering
- Support manufacturer restocking
- Maintain historical sales records
- Improve operational efficiency

---

## Future Improvements

Potential enhancements include:

- User authentication with role-based access
- Payment gateway integration
- Advanced search and filtering
- Barcode scanning
- Email notifications
- Dashboard analytics
- Inventory alerts
- Image uploads for books
- Exportable sales reports
- Mobile responsive enhancements

---

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/rare-bookstore-management.git
```

### Install backend dependencies

```bash
cd server
npm install
```

### Install frontend dependencies

```bash
cd client
npm install
```

### Configure environment variables

Create a `.env` file inside the server directory.

Example:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Start the backend

```bash
npm start
```

### Start the frontend

```bash
npm start
```

---

## Project Status

Completed

This project demonstrates the implementation of a full-stack MERN application that manages inventory, sales, customer orders, and manufacturer ordering within a rare bookstore environment.

---

## License

This project was developed for educational purposes.
