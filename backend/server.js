import express from "express";
import cors from "cors";
import voucherRoutes from './routes/voucherRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/vouchers", voucherRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, (err) => {
  if (err) {
    console.error("Error starting server:", err);
  } else {
    console.log(`✅ Backend running at http://localhost:${PORT}`);
  }
});
``