const profiles = require("../models/profileModel");

// FGET - Get all profiles
const getAllProfiles = (req, res) => {
    res.status(200).json(profiles);
};

// GET - Get profile by ID
const getProfileById = (req, res) => {
    const id = Number(req.params.id);

    const profile = profiles.find(p => p.id === id);

    if (!profile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    res.status(200).json(profile);
};

// POST - Create a new profile
const createProfile = (req, res) => {
    const newId = profiles.length > 0
        ? Math.max(...profiles.map(p => p.id)) + 1
        : 1;

    const newProfile = {
        id: newId,
        name: req.body.name,
        email: req.body.email,
        professionalTitle: req.body.professionalTitle,
        biography: req.body.biography
    };

    profiles.push(newProfile);

    res.status(201).json(newProfile);
};

// PUT - Update a profile
const updateProfile = (req, res) => {
    const id = Number(req.params.id);

    const profile = profiles.find(p => p.id === id);

    if (!profile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    profile.name = req.body.name;
    profile.email = req.body.email;
    profile.professionalTitle = req.body.professionalTitle;
    profile.biography = req.body.biography;

    res.status(200).json(profile);
};

// DELETE - Delete a profile
const deleteProfile = (req, res) => {
    const id = Number(req.params.id);

    const index = profiles.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    profiles.splice(index, 1);

    res.status(200).json({
        message: "Profile deleted successfully"
    });
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
