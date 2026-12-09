/*import winston from "winston";

// Create logger
const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({
            filename: "logs/audit.log"
        })
    ]
});

// Audit logging middleware
const auditLogger = (req, res, next) => {

    // Capture request details
    res.on("finish", () => {

        logger.info("API Activity", {
            userId: req.user?.id || "Guest",
            method: req.method,
            endpoint: req.originalUrl,
            statusCode: res.statusCode,
            time: new Date().toISOString()
        });

    });

    next();
};

export default auditLogger*/

import logger from "../config/logger.js";

const auditLogger = (req, res, next) => {

    const startTime = Date.now();

    res.on("finish", () => {

        const logData = {
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            responseTime: Date.now() - startTime,
            time: new Date().toISOString()
        };

        logger.info("API Activity", logData);
    });

    next();
};

export default auditLogger;