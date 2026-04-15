const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(
  {
    asset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asset",
      required: true,
    },
    maintenanceType: {
      type: String,
      enum: ["Preventive", "Corrective", "Inspection"],
      default: "Preventive",
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
    },
    details: {
      type: String,
      trim: true,
    },
    cost: {
      type: Number,
      default: 0,
    },
    vendorName: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Scheduled", "In Progress", "Completed"],
      default: "Scheduled",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Maintenance", maintenanceSchema);
