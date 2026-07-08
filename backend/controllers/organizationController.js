const Organization = require("../models/Organization");

// Create Organization
const createOrganization = async (req, res) => {
  try {
    const { name } = req.body;

    // Check if organization already exists
    const existingOrganization = await Organization.findOne({ name });

    if (existingOrganization) {
      return res.status(400).json({
        success: false,
        message: "Organization already exists",
      });
    }

    // Create organization
    const organization = await Organization.create({ name });

    res.status(201).json({
      success: true,
      message: "Organization created successfully",
      data: organization,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Organizations
const getOrganizations = async (req, res) => {
  try {
    const organizations = await Organization.find();

    res.status(200).json({
      success: true,
      count: organizations.length,
      data: organizations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrganization,
  getOrganizations,
};