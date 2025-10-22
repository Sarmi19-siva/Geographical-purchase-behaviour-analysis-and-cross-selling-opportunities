import mongoose from "mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/geo_purchase_analysis")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ DB Connection Error:", err));

export default mongoose;
