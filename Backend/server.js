// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');


// dotenv.config();
// connectDB();


// const app = express();
// app.use(cors());
// app.use(express.json());
// app.disable("etag"); // Disable caching so cart always sends fresh JSON



// app.get('/', (req,res) => res.send('API running'));


// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/items', require('./routes/itemRoutes'));
// app.use('/api/cart', require('./routes/cartRoutes'));


// const PORT = process.env.PORT || 5000;
// app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));



const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.disable("etag"); // Prevent cached cart responses

// Routes
app.get("/", (req, res) => res.send("API running"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/items", require("./routes/itemRoutes"));
app.use("/api/cart", require("./routes/cartRoutes")); // ✅ Cart routes

// Error handler (optional, for debugging)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something broke!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
