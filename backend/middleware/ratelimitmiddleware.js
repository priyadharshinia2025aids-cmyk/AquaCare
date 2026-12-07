const reatelimit = require("express-rate-limit");

const limiter = reatelimit({
    windowMs: 1 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many requests. Try again after sometime."
    },
    standardHeaders: true,
    legacyHeaders: false
});

module.exports = limiter;
