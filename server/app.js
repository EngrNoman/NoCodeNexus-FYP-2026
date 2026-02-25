const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const fileRoutes = require("./routes/fileRoutes");
const data_preview = require("./routes/previewRoutes");
const data_summary = require("./routes/summaryRoutes")
const columnSummaryRoute = require("./routes/columnSummaryRoute");
const data_cleanRoutes = require("./routes/dataCleaningRoutes");
const numericCleaningRoutes = require("./routes/numericCleaningRoutes");
const dateCleaning = require("./routes/dateCleaning.routes")
const categoricalCleaningRoutes = require('./routes/categoricalCleaning.routes');
const completeDataCleanRoutes = require('./routes/alldataCleaning.routes');
const booleanCleaningRoutes = require('./routes/booleanCleaning.routes');
const featureEngineeringRoutes = require('./routes/featureEngineering.routes');
const pcaRoutes = require('./routes/pca.routes');
const downloadfileRoutes = require('./routes/downloadfileRoutes');
const recommendationRoutes = require('./routes/ai.routes');
const high_summaryRoutes = require('./routes/summary.routes');
const cors = require("cors");
const multer = require('multer');

dotenv.config();


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for form bodies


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
app.use('/api/data-cleaning',dateCleaning)
app.use('/api/data-cleaning',numericCleaningRoutes )
app.use('/api/data-cleaning', categoricalCleaningRoutes);
app.use('/api/data-cleaning', booleanCleaningRoutes);
app.use('/api/data-cleaning', columnSummaryRoute);
app.use('/api/data-cleaning', completeDataCleanRoutes);

app.use('/api/ml', featureEngineeringRoutes);
app.use('/api/ml',pcaRoutes)
app.use('/api/file', downloadfileRoutes);
app.use('/api/ai', recommendationRoutes);
app.use('/api', high_summaryRoutes);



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
// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const authRoutes = require("./routes/authRoutes");
// const fileRoutes = require("./routes/fileRoutes");
// const data_preview = require("./routes/previewRoutes");
// const data_summary = require("./routes/summaryRoutes");
// const data_cleanRoutes = require("./routes/dataCleaningRoutes");
// const cleanTest = require("./routes/dateCleaning.routes");
// const multer = require("multer");
// const cors = require('cors');

// dotenv.config();

// const app = express();
// app.use(cors({
//     origin: 'http://127.0.0.1:5500' // HTML page ka origin
// }));

// // ===== JSON Body Parser =====
// app.use(express.json());




// // Enable CORS for all origins
// // app.use(cors());
// // ===== CORS Setup (Multiple Frontends + OPTIONS) =====
// // const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5500"];
// // app.use((req, res, next) => {
// //   const origin = req.headers.origin;
// //   if (allowedOrigins.includes(origin)) {
// //     res.setHeader("Access-Control-Allow-Origin", origin);
// //     res.setHeader("Access-Control-Allow-Credentials", "true");
// //   }

// //   res.setHeader(
// //     "Access-Control-Allow-Methods",
// //     "GET, POST, PUT, PATCH, DELETE, OPTIONS"
// //   );
// //   res.setHeader(
// //     "Access-Control-Allow-Headers",
// //     "Content-Type, Authorization"
// //   );

// //   if (req.method === "OPTIONS") {
// //     return res.sendStatus(200);
// //   }

// //   next();
// // });

// // ===== Routes =====
// app.use("/api/auth", authRoutes);
// app.use("/api/files", fileRoutes);
// app.use("/api/data-cleaning", data_cleanRoutes);
// app.use("/api/files", data_preview);
// app.use("/api/files", data_summary);

// // Test API (date cleaning)
// app.use("/api/date-cleaning", cleanTest);

// // ===== Multer error handling =====
// app.use((err, req, res, next) => {
//   if (err instanceof multer.MulterError) {
//     return res.status(400).json({ message: err.message });
//   } else if (err) {
//     return res.status(400).json({ message: err.message });
//   }
//   next();
// });

// // ===== Connect DB & Start Server =====
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB connected");
//     app.listen(process.env.PORT, () => {
//       console.log(`Server running on port ${process.env.PORT}`);
//     });
//   })
//   .catch((err) => console.error(err));
