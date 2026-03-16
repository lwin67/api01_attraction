const express = require("express");
const cors = require("cors");
require("dotenv").config();

const attractionsRoutes = require("./routes/attractions");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/attractions", attractionsRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Attraction API running" });
});

/* Global Error Handler */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 3333;

/* Start server only in development */
if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

/* Export for Vercel */
module.exports = app;