const profileModel = require("../models/profileModel");

// Check if ID is a positive integer
const isValidId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

// GET all profiles
const getAllProfiles = async (req, res, next) => {
    try {
        const { title } = req.query;

        const profiles = await profileModel.getAllProfiles(title);

        res.status(200).json(profiles);
    } catch (error) {
        next(error);
    }
};

// GET profile by ID
const getProfileById = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid profile ID"
            });
        }

        const profile = await profileModel.getProfileById(Number(id));

        if (!profile) {
            return res.status(404).json({
                message: "Profile not found"
            });
        }

        res.status(200).json(profile);
    } catch (error) {
        next(error);
    }
};

// POST create profile
const createProfile = async (req, res, next) => {
    try {
        const newProfile = await profileModel.createProfile(req.body);

        res.status(201).json(newProfile);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        next(error);
    }
};

// PUT update profile
const updateProfile = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid profile ID"
            });
        }

        const updatedProfile = await profileModel.updateProfile(
            Number(id),
            req.body
        );

        if (!updatedProfile) {
            return res.status(404).json({
                message: "Profile not found"
            });
        }

        res.status(200).json(updatedProfile);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        next(error);
    }
};

// DELETE profile
const deleteProfile = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!isValidId(id)) {
            return res.status(400).json({
                message: "Invalid profile ID"
            });
        }

        const deletedProfile = await profileModel.deleteProfile(Number(id));

        if (!deletedProfile) {
            return res.status(404).json({
                message: "Profile not found"
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};