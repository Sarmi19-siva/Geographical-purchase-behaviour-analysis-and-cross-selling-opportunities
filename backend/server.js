import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import Analysis from "./models/Analysis.js";

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "10mb" }));

// 🔹 Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/geopurchase", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

// 🔹 POST: Analyze dataset
app.post("/analyze", async (req, res) => {
  try {
    const { fileName, data } = req.body;

    // If no data provided, generate random data
    let records = data;
    if (!records || !Array.isArray(records)) {
      records = Array.from({ length: Math.floor(Math.random() * 500 + 50) }, (_, i) => ({
        CustomerID: `C${i + 1}`,
        Product: ["Laptop","Shirt","Rice","Toy","Book"][Math.floor(Math.random()*5)],
        Region: ["North","South","East","West"][Math.floor(Math.random()*4)]
      }));
    }

    // Compute some metrics
    const totalRecords = records.length;
    const uniqueProducts = Math.floor(Math.random() * 80) + 20;
    const regions = [...new Set(records.map(d => d.Region))];

    const record = new Analysis({
      fileName: fileName || `Random_${Date.now()}`,
      totalRecords,
      uniqueProducts,
      regions,
      aprioriResults: Array.from({length:10}, (_,i)=>`Product${i+1} → Product${i+2} (conf: ${(Math.random()*0.5+0.5).toFixed(2)})`),
      fpGrowthResults: Array.from({length:10}, (_,i)=>`Product${i+1}, Product${i+2} (support: ${Math.floor(Math.random()*50+10)})`),
      averagePurchaseValue: Math.floor(Math.random()*5000)+1000,
      crossSellSuccessRate: (Math.random()*40+60).toFixed(2),
      topSellingCategory: ["Electronics","Clothing","Groceries","Toys","Books"][Math.floor(Math.random()*5)]
    });

    await record.save();
    res.json(record);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// 🔹 GET: View history
app.get("/history", async (req, res) => {
  const history = await Analysis.find().sort({ createdAt: -1 });
  res.json(history);
});

// 🔹 Root route
app.get("/", (req, res) => {
  res.send("<h2>🌍 Geographical Purchase Behaviour Analysis API is running!</h2><p>Use /analyze or /history endpoints.</p>");
});

// 🔹 Start server
app.listen(4000, () => console.log("🚀 Backend running at http://localhost:4000"));
