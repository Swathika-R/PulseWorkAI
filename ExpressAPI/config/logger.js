/*import winston from "winston";

const logger = winston.createLogger({
    // Log levels
    level: "info",

    // Log format
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    // Where to save logs
    transports: [
        // Display logs in terminal
        new winston.transports.Console(),

        // Save all logs into a file
        new winston.transports.File({
            filename: "logs/application.log"
        })
    ]
});

export default logger;
*/

import winston from "winston";
import fs from "fs";

if (!fs.existsSync("logs")) {
    fs.mkdirSync("logs");
}

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        new winston.transports.File({
            filename: "logs/application.log"
        }),

        new winston.transports.Console()
    ]
});

export default logger;