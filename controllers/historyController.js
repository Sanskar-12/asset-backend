const AssetHistory = require("../models/AssetHistory");

// Get asset history
exports.getAssetHistory = async (req, res) => {
  try {
    const { assetId } = req.params;

    const history = await AssetHistory.find({ asset: assetId })
      .populate("actionBy", "name email")
      .populate("previousAssignee", "name email")
      .populate("newAssignee", "name email")
      .populate("asset", "name assetId")
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all history
exports.getAllHistory = async (req, res) => {
  try {
    const { actionType, limit = 50 } = req.query;
    let filter = {};

    if (actionType) filter.actionType = actionType;

    const history = await AssetHistory.find(filter)
      .populate("actionBy", "name email")
      .populate("asset", "name assetId")
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get recent activity
exports.getRecentActivity = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const activity = await AssetHistory.find({ createdAt: { $gte: startDate } })
      .populate("actionBy", "name email")
      .populate("asset", "name assetId category")
      .sort({ createdAt: -1 })
      .limit(100);

    // Group by date for activity timeline
    const groupedActivity = activity.reduce((acc, item) => {
      const date = new Date(item.createdAt).toLocaleDateString();
      if (!acc[date]) acc[date] = [];
      acc[date].push(item);
      return acc;
    }, {});

    res.json(groupedActivity);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get monthly activity data
exports.getMonthlyActivityData = async (req, res) => {
  try {
    const data = await AssetHistory.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 },
      },
    ]);

    const formattedData = data.map((item) => ({
      month: `${item._id.month}/${item._id.year}`,
      activities: item.count,
    }));

    res.json(formattedData);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
