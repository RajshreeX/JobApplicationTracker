// controllers/applicationController.js
import Application from "../models/Application.js";

// Create new application
export const createApplication = async (req, res) => {
  try {
    const newApp = new Application({
      ...req.body,
      user: req.user.id   // 🔥 THIS IS THE NEW PART
    });

    const savedApp = await newApp.save();
    res.status(201).json(savedApp);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all applications
export const getApplications = async (req, res) => {
  try {
    const apps = await Application.find({ user: req.user.id })
      .sort({ appliedDate: -1 });

    res.json(apps);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update application
export const updateApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);

    if (!app) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (app.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const updatedApp = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedApp);

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid application ID" });
    }
    res.status(500).json({ message: error.message });
  }
};

// Delete application
export const deleteApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);

    if (!app) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (app.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await app.deleteOne();

    res.json({ message: "Application deleted successfully" });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid application ID" });
    }
    res.status(500).json({ message: error.message });
  }
};

