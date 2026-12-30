const pool = require("../config/db");

// Get all profiles with optional title filter
const getAllProfiles = async (title) => {
    if (title) {
        const result = await pool.query(
            "SELECT * FROM profiles WHERE professional_title ILIKE $1 ORDER BY id",
            [`%${title}%`]
        );
        return result.rows;
    }

    const result = await pool.query(
        "SELECT * FROM profiles ORDER BY id"
    );

    return result.rows;
};

// Get profile by ID
const getProfileById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM profiles WHERE id = $1",
        [id]
    );

    return result.rows[0];
};

// Create profile
const createProfile = async (profile) => {
    const { name, email, professional_title, bio } = profile;

    const result = await pool.query(
        `INSERT INTO profiles (name, email, professional_title, bio)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [name, email, professional_title, bio || null]
    );

    return result.rows[0];
};

// Update profile
const updateProfile = async (id, profile) => {
    const { name, email, professional_title, bio } = profile;

    const result = await pool.query(
        `UPDATE profiles
         SET name = $1,
             email = $2,
             professional_title = $3,
             bio = $4
         WHERE id = $5
         RETURNING *`,
        [name, email, professional_title, bio || null, id]
    );

    return result.rows[0];
};

// Delete profile
const deleteProfile = async (id) => {
    const result = await pool.query(
        "DELETE FROM profiles WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
