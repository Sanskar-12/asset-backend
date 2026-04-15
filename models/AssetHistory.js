const mongoose = require("mongoose");

const assetHistorySchema = new mongoose.Schema(
  {
    asset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asset",
      required: true,
    },
    actionType: {
      type: String,
      enum: [
        "Created",
        "Updated",
        "Assigned",
        "Returned",
        "Status Changed",
        "Maintenance",
        "Repair",
        "Transferred",
        "Deleted",
      ],
      required: true,
    },
    actionBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    previousStatus: {
      type: String,
    },
    newStatus: {
      type: String,
    },
    previousAssignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    newAssignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    notes: {
      type: String,
      trim: true,
    },
    details: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true },
);

module.exports = mongoose.model("AssetHistory", assetHistorySchema);
