const Assignment = require("../models/Assignment");
const Asset = require("../models/Asset");
const AssetHistory = require("../models/AssetHistory");

// Create assignment
exports.createAssignment = async (req, res) => {
  try {
    const { assetId, assignedToId, expectedReturnDate, purpose } = req.body;

    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    const assignment = new Assignment({
      asset: assetId,
      assignedTo: assignedToId,
      assignedBy: req.user?.userId,
      expectedReturnDate,
      purpose,
    });

    await assignment.save();

    // Update asset status
    asset.status = "Assigned";
    asset.assignedTo = assignedToId;
    await asset.save();

    // Create history record
    await AssetHistory.create({
      asset: assetId,
      actionType: "Assigned",
      actionBy: req.user?.userId,
      newAssignee: assignedToId,
      previousStatus: asset.status,
      newStatus: asset.status,
      notes: purpose,
    });

    await assignment.populate(["assignedTo", "assignedBy", "asset"]);

    res
      .status(201)
      .json({ message: "Asset assigned successfully", assignment });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all assignments
exports.getAllAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate("asset", "name assetId category status")
      .populate("assignedTo", "name email department")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get assignment by ID
exports.getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate("asset")
      .populate("assignedTo", "name email department")
      .populate("assignedBy", "name email");

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    res.json(assignment);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Return asset
exports.returnAsset = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const { remarks } = req.body;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    assignment.status = "Returned";
    assignment.actualReturnDate = new Date();
    await assignment.save();

    const asset = await Asset.findById(assignment.asset);
    asset.status = "Available";
    asset.assignedTo = null;
    await asset.save();

    // Create history record
    await AssetHistory.create({
      asset: assignment.asset,
      actionType: "Returned",
      actionBy: req.user?.userId,
      previousAssignee: assignment.assignedTo,
      newStatus: "Available",
      notes: remarks || "Asset returned",
    });

    res.json({ message: "Asset returned successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Transfer asset
exports.transferAsset = async (req, res) => {
  try {
    const { assignmentId, newAssigneeId } = req.body;

    const oldAssignment = await Assignment.findById(assignmentId);
    if (!oldAssignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    // Mark old assignment as transferred
    oldAssignment.status = "Transferred";
    await oldAssignment.save();

    // Create new assignment
    const newAssignment = new Assignment({
      asset: oldAssignment.asset,
      assignedTo: newAssigneeId,
      assignedBy: req.user?.userId,
      transferredFrom: oldAssignment.assignedTo,
    });

    await newAssignment.save();

    // Update asset
    const asset = await Asset.findById(oldAssignment.asset);
    asset.assignedTo = newAssigneeId;
    await asset.save();

    // Create history record
    await AssetHistory.create({
      asset: oldAssignment.asset,
      actionType: "Transferred",
      actionBy: req.user?.userId,
      previousAssignee: oldAssignment.assignedTo,
      newAssignee: newAssigneeId,
      notes: "Asset transferred between users",
    });

    await newAssignment.populate(["assignedTo", "assignedBy", "asset"]);

    res.json({ message: "Asset transferred successfully", newAssignment });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get user's assets
exports.getUserAssets = async (req, res) => {
  try {
    const { userId } = req.params;

    const activeAssignments = await Assignment.find({
      assignedTo: userId,
      status: "Active",
    })
      .populate("asset", "name assetId category status")
      .sort({ createdAt: -1 });

    res.json(activeAssignments);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get assignment history
exports.getAssignmentHistory = async (req, res) => {
  try {
    const { assetId } = req.params;

    const history = await Assignment.find({ asset: assetId })
      .populate("assignedTo", "name email")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
