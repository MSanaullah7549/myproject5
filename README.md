# Full-Stack Responsive Project

A modern responsive full-stack web application built with:

- Node.js and Express
- MongoDB with Mongoose
- Responsive static HTML pages
- Authentication, contact form handling, user dashboard

## Project Structure

```
project/
│
├── public/
│   ├── index.html
│   ├── about.html
│   ├── services.html
│   ├── projects.html
│   ├── features.html
│   ├── team.html
│   ├── testimonials.html
│   ├── contact.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── uploads/
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── contactRoutes.js
│
├── controllers/
├── middleware/
├── config/
│   └── db.js
├── server.js
├── package.json
├── .env
└── README.md
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a MongoDB database and update `.env` if needed.

3. Start the server:

```bash
npm run dev
```

4. Open `http://localhost:5000` in your browser.

## Features

- Static responsive landing pages
- Register and login flow
- Dashboard protected by JWT cookie auth
- Contact form API with validation
- Simple file upload support for user avatars

## Notes

- `uploads/` is reserved for uploaded files.
- Add more API endpoints in `routes/` and controllers in `controllers/`.
