const Feature = require("../models/Feature");
const Organization = require("../models/Organization");

// Create Feature
const createFeature = async (req, res) => {
  try {
    const { name, description, organizationId } = req.body;

    const organization = await Organization.findById(organizationId);

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found",
      });
    }

    const feature = await Feature.create({
      name,
      description,
      organization: organizationId,
    });

    res.status(201).json({
      success: true,
      message: "Feature created successfully",
      data: feature,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Features
const getFeatures = async (req, res) => {
  try {
    const features = await Feature.find().populate("organization", "name");

    res.status(200).json({
      success: true,
      count: features.length,
      data: features,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Feature
const updateFeature = async (req, res) => {
  try {
    const { id } = req.params;

    const feature = await Feature.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate("organization", "name");

    if (!feature) {
      return res.status(404).json({
        success: false,
        message: "Feature not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Feature updated successfully",
      data: feature,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Feature
const deleteFeature = async (req, res) => {
  try {
    const { id } = req.params;

    const feature = await Feature.findByIdAndDelete(id);

    if (!feature) {
      return res.status(404).json({
        success: false,
        message: "Feature not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Feature deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Check Feature Status
const checkFeature = async (req, res) => {
  try {
    const { organizationId, featureName } = req.body;

    const feature = await Feature.findOne({
      organization: organizationId,
      name: featureName,
    });

    if (!feature) {
      return res.status(404).json({
        success: false,
        message: "Feature not found",
        enabled: false,
      });
    }

    res.status(200).json({
      success: true,
      featureName: feature.name,
      enabled: feature.isEnabled,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
};

