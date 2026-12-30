const express = require("express");
const router = express.Router();

const validateProfile = require("../middleware/validateProfile");

const {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
} = require("../controllers/profileController");

// GET all profiles
router.get("/", getAllProfiles);

// GET profile by ID
router.get("/:id", getProfileById);

// POST create profile
router.post("/", validateProfile, createProfile);

// PUT update profile
router.put("/:id", validateProfile, updateProfile);

// DELETE profile
router.delete("/:id", deleteProfile);

module.exports = router;
