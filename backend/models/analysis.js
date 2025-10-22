import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema({
  fileName: String,
  totalRecords: Number,
  uniqueProducts: Number,
  regions: [String],
  aprioriResults: [String],
  fpGrowthResults: [String],
  averagePurchaseValue: Number,
  crossSellSuccessRate: String,
  topSellingCategory: String
}, { timestamps: true });

export default mongoose.model("Analysis", analysisSchema);
