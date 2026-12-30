const validateProfile = (req, res, next) => {
    const { name, email, professional_title } = req.body;

    // Check required fields
    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof professional_title !== "string" || !professional_title.trim()
    ) {
        return res.status(400).json({
            message: "Name, email, and professional title are required"
        });
    }

    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            message: "Invalid email format"
        });
    }

    next();
};

module.exports = validateProfile;
