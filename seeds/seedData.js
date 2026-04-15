const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Asset = require("../models/Asset");
const Assignment = require("../models/Assignment");
const AssetHistory = require("../models/AssetHistory");

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/asset-management",
    );

    console.log("Clearing existing data...");
    await User.deleteMany({});
    await Asset.deleteMany({});
    await Assignment.deleteMany({});
    await AssetHistory.deleteMany({});

    console.log("Creating users...");
    const hashedPassword = await bcrypt.hash("password123", 10);

    const users = await User.create([
      {
        name: "Admin User",
        email: "admin@assetmgmt.com",
        password: hashedPassword,
        department: "IT",
        designation: "Administrator",
        location: "Headquarters",
        role: "admin",
      },
      {
        name: "John Smith",
        email: "john.smith@assetmgmt.com",
        password: hashedPassword,
        department: "Engineering",
        designation: "Senior Engineer",
        location: "Headquarters",
        role: "manager",
      },
      {
        name: "Sarah Johnson",
        email: "sarah.johnson@assetmgmt.com",
        password: hashedPassword,
        department: "Marketing",
        designation: "Marketing Manager",
        location: "Branch Office",
        role: "manager",
      },
      {
        name: "Michael Chen",
        email: "michael.chen@assetmgmt.com",
        password: hashedPassword,
        department: "Engineering",
        designation: "Junior Engineer",
        location: "Headquarters",
        role: "employee",
      },
      {
        name: "Emily Davis",
        email: "emily.davis@assetmgmt.com",
        password: hashedPassword,
        department: "Sales",
        designation: "Sales Executive",
        location: "Branch Office",
        role: "employee",
      },
      {
        name: "David Wilson",
        email: "david.wilson@assetmgmt.com",
        password: hashedPassword,
        department: "Operations",
        designation: "Operations Specialist",
        location: "Headquarters",
        role: "employee",
      },
    ]);

    console.log("Creating assets...");
    const assets = await Asset.create([
      {
        name: "Dell Laptop",
        category: "Electronics",
        type: "Laptop",
        brand: "Dell",
        model: "XPS 13",
        barcodeNumber: "BARCODE001",
        purchaseDate: new Date("2023-01-15"),
        purchaseCost: 1200,
        vendorName: "Dell Direct",
        warrantyExpiry: new Date("2025-01-15"),
        status: "Assigned",
        location: "Headquarters",
        assignedTo: users[1]._id,
        condition: "Excellent",
        serialNumber: "SN12345001",
      },
      {
        name: "HP Monitor",
        category: "Electronics",
        type: "Monitor",
        brand: "HP",
        model: "27-inch 4K",
        barcodeNumber: "BARCODE002",
        purchaseDate: new Date("2023-02-10"),
        purchaseCost: 450,
        vendorName: "Tech Supplies Inc",
        warrantyExpiry: new Date("2025-02-10"),
        status: "Available",
        location: "Headquarters",
        condition: "Good",
        serialNumber: "SN12345002",
      },
      {
        name: "Logitech Mouse",
        category: "Electronics",
        type: "Computer Peripheral",
        brand: "Logitech",
        model: "MX Master 3",
        barcodeNumber: "BARCODE003",
        purchaseDate: new Date("2023-03-05"),
        purchaseCost: 99,
        vendorName: "Tech Supplies Inc",
        warrantyExpiry: new Date("2024-03-05"),
        status: "Assigned",
        location: "Headquarters",
        assignedTo: users[3]._id,
        condition: "Good",
        serialNumber: "SN12345003",
      },
      {
        name: "Mechanical Keyboard",
        category: "Electronics",
        type: "Computer Peripheral",
        brand: "Cherry",
        model: "MX Board",
        barcodeNumber: "BARCODE004",
        purchaseDate: new Date("2023-04-12"),
        purchaseCost: 150,
        vendorName: "Tech Supplies Inc",
        warrantyExpiry: new Date("2026-04-12"),
        status: "Available",
        location: "Branch Office",
        condition: "Excellent",
        serialNumber: "SN12345004",
      },
      {
        name: "Samsung Printer",
        category: "Office Equipment",
        type: "Printer",
        brand: "Samsung",
        model: "M463FDW",
        barcodeNumber: "BARCODE005",
        purchaseDate: new Date("2022-11-20"),
        purchaseCost: 800,
        vendorName: "Office Systems",
        warrantyExpiry: new Date("2024-11-20"),
        status: "Maintenance",
        location: "Headquarters",
        condition: "Fair",
        serialNumber: "SN12345005",
      },
      {
        name: "Canon Scanner",
        category: "Office Equipment",
        type: "Scanner",
        brand: "Canon",
        model: "imageFORMULA DR-G1130",
        barcodeNumber: "BARCODE006",
        purchaseDate: new Date("2023-05-08"),
        purchaseCost: 2500,
        vendorName: "Canon Distribution",
        warrantyExpiry: new Date("2025-05-08"),
        status: "In Use",
        location: "Headquarters",
        assignedTo: users[4]._id,
        condition: "Excellent",
        serialNumber: "SN12345006",
      },
      {
        name: "Office Chair - Executive",
        category: "Furniture",
        type: "Chair",
        brand: "Herman Miller",
        model: "Aeron",
        barcodeNumber: "BARCODE007",
        purchaseDate: new Date("2022-08-15"),
        purchaseCost: 1350,
        vendorName: "Office Furniture Co",
        warrantyExpiry: new Date("2027-08-15"),
        status: "Assigned",
        location: "Headquarters",
        assignedTo: users[1]._id,
        condition: "Good",
        serialNumber: "SN12345007",
      },
      {
        name: "Standing Desk",
        category: "Furniture",
        type: "Desk",
        brand: "Flexispot",
        model: "E7",
        barcodeNumber: "BARCODE008",
        purchaseDate: new Date("2023-06-01"),
        purchaseCost: 500,
        vendorName: "Office Furniture Co",
        status: "Available",
        location: "Branch Office",
        condition: "Excellent",
        serialNumber: "SN12345008",
      },
      {
        name: "Apple iPad Pro",
        category: "Electronics",
        type: "Tablet",
        brand: "Apple",
        model: "12.9-inch",
        barcodeNumber: "BARCODE009",
        purchaseDate: new Date("2023-07-20"),
        purchaseCost: 1100,
        vendorName: "Apple Direct",
        warrantyExpiry: new Date("2025-07-20"),
        status: "Assigned",
        location: "Branch Office",
        assignedTo: users[4]._id,
        condition: "Excellent",
        serialNumber: "SN12345009",
      },
      {
        name: "iPhone 14 Pro",
        category: "Electronics",
        type: "Mobile Phone",
        brand: "Apple",
        model: "iPhone 14 Pro",
        barcodeNumber: "BARCODE010",
        purchaseDate: new Date("2023-08-10"),
        purchaseCost: 999,
        vendorName: "Apple Direct",
        warrantyExpiry: new Date("2025-08-10"),
        status: "Assigned",
        location: "Headquarters",
        assignedTo: users[3]._id,
        condition: "Excellent",
        serialNumber: "SN12345010",
      },
      {
        name: "Cisco Router",
        category: "Office Equipment",
        type: "Network Equipment",
        brand: "Cisco",
        model: "Nexus 9372PX",
        barcodeNumber: "BARCODE011",
        purchaseDate: new Date("2022-05-15"),
        purchaseCost: 5000,
        vendorName: "Cisco Direct",
        warrantyExpiry: new Date("2024-05-15"),
        status: "In Use",
        location: "Headquarters",
        condition: "Excellent",
        serialNumber: "SN12345011",
      },
      {
        name: 'MacBook Pro 16"',
        category: "Electronics",
        type: "Laptop",
        brand: "Apple",
        model: "M2 Max",
        barcodeNumber: "BARCODE012",
        purchaseDate: new Date("2023-09-05"),
        purchaseCost: 2499,
        vendorName: "Apple Direct",
        warrantyExpiry: new Date("2025-09-05"),
        status: "Assigned",
        location: "Headquarters",
        assignedTo: users[2]._id,
        condition: "Excellent",
        serialNumber: "SN12345012",
      },
      {
        name: "Sony Projector",
        category: "Electronics",
        type: "Projector",
        brand: "Sony",
        model: "VPL-PHZ10",
        barcodeNumber: "BARCODE013",
        purchaseDate: new Date("2023-01-30"),
        purchaseCost: 3500,
        vendorName: "AV Solutions Ltd",
        warrantyExpiry: new Date("2025-01-30"),
        status: "Available",
        location: "Headquarters",
        condition: "Good",
        serialNumber: "SN12345013",
      },
      {
        name: "Lenovo ThinkPad",
        category: "Electronics",
        type: "Laptop",
        brand: "Lenovo",
        model: "X1 Carbon Gen 11",
        barcodeNumber: "BARCODE014",
        purchaseDate: new Date("2023-10-12"),
        purchaseCost: 1800,
        vendorName: "Lenovo Direct",
        warrantyExpiry: new Date("2025-10-12"),
        status: "Damaged",
        location: "Branch Office",
        condition: "Poor",
        remarks: "Screen damage, pending repair",
        serialNumber: "SN12345014",
      },
      {
        name: "External SSD 2TB",
        category: "Electronics",
        type: "Storage Device",
        brand: "Samsung",
        model: "T7 Shield",
        barcodeNumber: "BARCODE015",
        purchaseDate: new Date("2023-11-01"),
        purchaseCost: 200,
        vendorName: "Tech Supplies Inc",
        warrantyExpiry: new Date("2025-11-01"),
        status: "Available",
        location: "Headquarters",
        condition: "Excellent",
        serialNumber: "SN12345015",
      },
      {
        name: "Conference Phone",
        category: "Office Equipment",
        type: "Telephone",
        brand: "Poly",
        model: "Trio C60",
        barcodeNumber: "BARCODE016",
        purchaseDate: new Date("2023-02-20"),
        purchaseCost: 450,
        vendorName: "Telecom Supplies",
        warrantyExpiry: new Date("2025-02-20"),
        status: "Lost",
        location: "Headquarters",
        condition: "Poor",
        remarks: "Missing since October 2023",
        serialNumber: "SN12345016",
      },
    ]);

    console.log("Creating assignments...");
    const assignments = await Assignment.create([
      {
        asset: assets[0]._id,
        assignedTo: users[1]._id,
        assignedBy: users[0]._id,
        dateIssued: new Date("2023-06-01"),
        expectedReturnDate: new Date("2025-12-31"),
        status: "Active",
        purpose: "Development work",
      },
      {
        asset: assets[2]._id,
        assignedTo: users[3]._id,
        assignedBy: users[0]._id,
        dateIssued: new Date("2023-07-15"),
        expectedReturnDate: new Date("2025-12-31"),
        status: "Active",
        purpose: "Daily operational use",
      },
      {
        asset: assets[5]._id,
        assignedTo: users[4]._id,
        assignedBy: users[0]._id,
        dateIssued: new Date("2023-08-10"),
        expectedReturnDate: new Date("2025-12-31"),
        status: "Active",
        purpose: "Document scanning and archival",
      },
    ]);

    console.log("Creating history records...");
    const histories = await AssetHistory.create([
      {
        asset: assets[0]._id,
        actionType: "Created",
        actionBy: users[0]._id,
        newStatus: "Available",
        notes: "Asset added to inventory",
      },
      {
        asset: assets[0]._id,
        actionType: "Assigned",
        actionBy: users[0]._id,
        newAssignee: users[1]._id,
        newStatus: "Assigned",
        notes: "Assigned to John Smith for development work",
      },
      {
        asset: assets[1]._id,
        actionType: "Created",
        actionBy: users[0]._id,
        newStatus: "Available",
        notes: "Asset added to inventory",
      },
    ]);

    console.log("Seed data created successfully!");
    console.log(`
    Sample Login Credentials:
    ========================
    Admin Email: admin@assetmgmt.com
    Password: password123
    
    Manager Email: john.smith@assetmgmt.com
    Password: password123
    
    Employee Email: michael.chen@assetmgmt.com
    Password: password123
    `);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error.message);
    process.exit(1);
  }
};

// Run seed if called directly
if (require.main === module) {
  require("dotenv").config();
  seedDatabase();
}

module.exports = seedDatabase;
