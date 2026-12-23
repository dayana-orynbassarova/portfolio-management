const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;

    if (!name || !email || !professionalTitle || !biography) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }
    next();
};
module.exports = validateProfile;