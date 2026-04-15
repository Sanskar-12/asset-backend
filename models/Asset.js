const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
  {
    assetId: {
      type: String,
      unique: true,
      automatic: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        "Electronics",
        "Furniture",
        "Machinery",
        "Vehicles",
        "Office Equipment",
        "Software",
      ],
      default: "Electronics",
    },
    type: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    model: {
      type: String,
      trim: true,
    },
    barcodeNumber: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    qrCode: {
      type: String,
      sparse: true,
    },
    purchaseDate: {
      type: Date,
      required: true,
    },
    purchaseCost: {
      type: Number,
      required: true,
    },
    vendorName: {
      type: String,
      trim: true,
    },
    warrantyExpiry: {
      type: Date,
    },
    status: {
      type: String,
      enum: [
        "Available",
        "Assigned",
        "In Use",
        "Maintenance",
        "Damaged",
        "Lost",
        "Retired",
      ],
      default: "Available",
    },
    location: {
      type: String,
      default: "Headquarters",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    condition: {
      type: String,
      enum: ["Excellent", "Good", "Fair", "Poor"],
      default: "Good",
    },
    remarks: {
      type: String,
      default: "",
    },
    serialNumber: {
      type: String,
      sparse: true,
      trim: true,
    },
    depreciation: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

// Auto-generate Asset ID before saving
assetSchema.pre("save", async function (next) {
  if (!this.assetId) {
    const count = await mongoose.model("Asset").countDocuments();
    this.assetId = `ASSET-${Date.now()}-${count + 1}`;
  }
  next();
});

module.exports = mongoose.model("Asset", assetSchema);
