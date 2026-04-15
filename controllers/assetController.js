const Asset = require("../models/Asset");
const AssetHistory = require("../models/AssetHistory");

// Get all assets
exports.getAllAssets = async (req, res) => {
  try {
    const { category, status, location, search } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;
    if (location) filter.location = location;

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { assetId: { $regex: search, $options: "i" } },
        { barcodeNumber: { $regex: search, $options: "i" } },
        { serialNumber: { $regex: search, $options: "i" } },
      ];
    }

    const assets = await Asset.find(filter)
      .populate("assignedTo", "name email department")
      .sort({ createdAt: -1 });

    res.json(assets);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get asset by ID
exports.getAssetById = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id).populate(
      "assignedTo",
      "name email department location",
    );
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }
    res.json(asset);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Create asset
exports.createAsset = async (req, res) => {
  try {
    const asset = new Asset(req.body);
    await asset.save();

    // Create history record
    await AssetHistory.create({
      asset: asset._id,
      actionType: "Created",
      actionBy: req.user?.userId,
      newStatus: asset.status,
      notes: `Asset ${asset.name} created`,
    });

    res.status(201).json({ message: "Asset created successfully", asset });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update asset
exports.updateAsset = async (req, res) => {
  try {
    const oldAsset = await Asset.findById(req.params.id);
    const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).populate("assignedTo", "name email department");

    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    // Create history record for status change
    if (oldAsset.status !== asset.status) {
      await AssetHistory.create({
        asset: asset._id,
        actionType: "Status Changed",
        actionBy: req.user?.userId,
        previousStatus: oldAsset.status,
        newStatus: asset.status,
        notes: `Status changed from ${oldAsset.status} to ${asset.status}`,
      });
    }

    res.json({ message: "Asset updated successfully", asset });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete asset
exports.deleteAsset = async (req, res) => {
  try {
    const asset = await Asset.findByIdAndDelete(req.params.id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    // Create history record
    await AssetHistory.create({
      asset: req.params.id,
      actionType: "Deleted",
      actionBy: req.user?.userId,
      notes: `Asset ${asset.name} deleted`,
    });

    res.json({ message: "Asset deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get asset statistics
exports.getAssetStats = async (req, res) => {
  try {
    const totalAssets = await Asset.countDocuments();
    const assignedAssets = await Asset.countDocuments({
      status: { $in: ["Assigned", "In Use"] },
    });
    const availableAssets = await Asset.countDocuments({ status: "Available" });
    const maintenanceAssets = await Asset.countDocuments({
      status: "Maintenance",
    });
    const damagedAssets = await Asset.countDocuments({
      status: { $in: ["Damaged", "Lost"] },
    });

    const categoryStats = await Asset.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
    ]);

    const statusStats = await Asset.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    res.json({
      totalAssets,
      assignedAssets,
      availableAssets,
      maintenanceAssets,
      damagedAssets,
      categoryStats,
      statusStats,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get recently added assets
exports.getRecentAssets = async (req, res) => {
  try {
    const assets = await Asset.find()
      .limit(10)
      .sort({ createdAt: -1 })
      .populate("assignedTo", "name email");
    res.json(assets);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
