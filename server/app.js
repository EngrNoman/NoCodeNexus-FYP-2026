const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const fileRoutes = require("./routes/fileRoutes");
const data_preview = require("./routes/previewRoutes");
const data_summary = require("./routes/summaryRoutes")
const data_cleanRoutes = require("./routes/dataCleaningRoutes");

const cors = require("cors");
const multer = require('multer');

dotenv.config();


const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173", // frontend ka exact origin
    credentials: true, // cookies / auth headers allow karna
  })
);
// Routes
app.use("/api/auth", authRoutes);
app.use('/api/files', fileRoutes);


app.use('/api/data-cleaning', data_cleanRoutes);
app.use('/api/files', data_preview);
app.use('/api/files', data_summary);


app.use("/api/feature-engineering", require("./routes/featureEngineering"));
app.use("/api/pca", require("./routes/pca"));


// Connect DB & Start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.error(err));
``



// Multer error handling
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  } else if (err) {
    return res.status(400).json({ message: err.message });
  }
  next();
});
