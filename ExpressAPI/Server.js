/*import express from 'express'
import { getUsers } from './user.js'
//let users=[{"id":1,"name":"Swathi"},{"id":2,"name":"Swathi"},{"id":3,"name":"Swathi"}]
let app=express()
app.use(express.json())

/*
//get method
app.get('/users',(req,res)=>{
    res.send('Stud data')
})

app.get('/users', (req, res) => {
    res.send(users);
});
//get method with id
app.get('/users/:id',(req,res)=>{
    let user=users.find(u=>req.params.id==u.id)
    //res.send(`one user ${req.params.id}`)
    res.send(user)
})

//post method
app.post('/users',(req,res)=>{
    //res.send(req.body)
    res.send('created successfully')
})

//put method
app.put('/user/:id',(req,res)=>{

})

app.listen(5000,()=>{
    console.log('Server running on port 5000')}
)
*/

/*
import express from 'express'
import { getUsers } from './user.js'
let app=express()
app.use(express.json())

app.get('/users',getUsers)

app.listen(5000,()=>{
    console.log('Server running on port 5000')}
)
*/

/*
import express from 'express'
import { getUsers } from './Controller/User.js'
import userRoutes from './Routes/UserRoutes.js'
import StudentsRoutes from './Routes/StudentsRoutes.js'

let app=express()
app.use(express.json())

//middlewares
const agecheck=(req,res,next)=>{
    
    if(req.params.id==1){
        res.status(403).json({
            message:"not allowes"
        })
    }
    else{
        next()
    }
}
app.use(agecheck)
app.use('/users',userRoutes)
app.use('/Students',StudentsRoutes)
app.listen(5000,()=>{
    console.log('Server running on port 5000')}
)

import express from 'express'
import helmet from 'helmet'
import TeachersRouter from './Routes/TeachersRouter.js'
import StudentsRouter from './Routes/StudentsRouter.js'

const app = express()

app.use(helmet())
app.use(cors({
    orgin:'http://localhost:5000'
}))
app.use(express.json())

const agecheck = (req, res, next) => {
    if (["POST", "PUT", "PATCH"].includes(req.method)) {
        const age = Number(req.body?.age)

        if (!Number.isInteger(age) || age < 18) {
            return res.status(400).json({
                message: "Age must be an integer of at least 18"
            })
        }
    }

    next()
}

const idcheck = (req, res, next) => {
    const id = req.params?.id ?? req.body?.id

    if (id == 1) {
        return res.status(403).json({
            message: "not allowed"
        })
    }

    next()
}

//app.use(agecheck)
app.use(idcheck)

app.use('/teachers', TeachersRouter)
app.use('/students', StudentsRouter)

app.listen(5000, () => {
    console.log('server running on port 5000')
})

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import connectDB from './db.js'
import StudentsRouter from './Routes/StudentsRoutes.js'
import UsersRouter from './Routes/UserRoutes.js'

const app = express()

app.use(helmet())

app.use(cors({
    origin: 'http://localhost:5000'
}))

app.use(express.json())

app.use('/users', UsersRouter)
app.use('/students', StudentsRouter)

app.get('/', (req, res) => {
    res.send('Express API is running')
})

const startServer = async () => {
    await connectDB()

    app.listen(5000, () => {
        console.log('server running on port 5000')
    })
}

startServer() 


import 'dotenv/config'
import User from './model/usersSchema.js';
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import connectDB from './db.js'
import StudentsRouter from './Routes/StudentsRoutes.js'
import UsersRouter from './Routes/UserRoutes.js'
const app = express();
app.use(cors())
app.use(UserRoutes())
app.use(express.json());

// POST - Add User
app.post('/users', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json({
            message: 'User added successfully',
            user
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET - Get All Users
app.get('/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET - Get User By ID
app.get('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT - Update User By ID
app.put('/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            message: 'User updated successfully',
            user
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE - Delete User By ID
app.delete('/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Connect Database and Start Server
connectDB()
    .then(() => {
        console.log('MongoDB Connected Successfully');

        app.listen(5000, () => {
            console.log('Server running on port 5000');
        });
    })
    .catch(err => {
        console.error('Server startup failed:', err.message);
    });

    


import express from 'express'
import cors from 'cors'
import connectDB from './db.js'
import upload from './middleware/addfile.js'

import { users, singleusers, create } from './Controller/User.js'

let app = express()

app.use(cors())
app.use(express.json())

// Allow frontend to view uploaded files
app.use('/upload', express.static('upload'))

connectDB()

app.get('/', users)
app.get('/:id', singleusers)
app.post('/', create)

// FILE UPLOAD API
app.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded')
    }

    res.send({
        message: 'File uploaded successfully',
        file: req.file
    })
})

app.listen(5000, () => {
    console.log("server running on port 5000")
})




import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import rateLimit from 'express-rate-limit';
import sanitizeHtml from 'sanitize-html';

dotenv.config();

const app = express();
const PORT = 5000;

// JSON Middleware
app.use(express.json({ limit: '10kb' }));

// API Key Validation
if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY is missing in .env file');
    process.exit(1);
}

// Gemini API Initialization
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

// General Rate Limiter
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        message: 'Too many requests. Please try again later.'
    },
    standardHeaders: 'draft-8',
    legacyHeaders: false
});

app.use(limiter);

// AI Rate Limiter
const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    message: {
        message: 'Too many AI requests. Please try again later.'
    },
    standardHeaders: 'draft-8',
    legacyHeaders: false
});

// Home Route
app.get('/', (req, res) => {
    res.send('Server running successfully');
});

// Gemini AI Route
app.post('/ask', aiLimiter, async (req, res) => {
    try {
        const { question } = req.body;

        // Validate Question
        if (
            typeof question !== 'string' ||
            !question.trim()
        ) {
            return res.status(400).json({
                message: 'Please provide a valid question.'
            });
        }

        if (question.length > 5000) {
            return res.status(400).json({
                message: 'Question must be under 5000 characters.'
            });
        }

        // Connect to Gemini
        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: question.trim()
        });

        // Get AI Response
        const answer = response.text || '';

        // Sanitize AI Output
        const cleanAnswer = sanitizeHtml(answer, {
            allowedTags: [
                'b', 'i', 'em', 'strong',
                'p', 'h1', 'h2',
                'ul', 'ol', 'li',
                'code', 'pre', 'br'
            ],
            allowedAttributes: {}
        });

        // Send Response
        return res.status(200).json({
            success: true,
            answer: cleanAnswer
        });

    } catch (error) {
        console.error('GEMINI API ERROR:', error);

        // Handle Gemini Errors
        return res.status(error.status || 500).json({
            success: false,
            message: 'Gemini API request failed.',
            error: error.message
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



import express from "express";
import { Server } from "socket.io";
import cors from "cors";
import { createServer } from "http";

const app = express();

app.use(cors());

const httpServer = createServer(app);

// Create Socket.IO server
const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5174"
    }
});

// Main browser connects
io.on("connection", (socket) => {
    console.log("User connected", socket.id);

    // Listen for message from browser
    socket.on("chat-message", (data) => {
        console.log("Message received", data);

        // Send message to all connected browsers
        // io.to(socket.id).emit(...)

        io.emit("chat-message", {
            sender: socket.id,
            message: data,
            time: new Date().toLocaleTimeString()
        });
    });

    // When browser disconnects
    socket.on("disconnect", () => {
        console.log("User disconnected", socket.id);
    });
});

// Start server
httpServer.listen(5000, () => {
    console.log("Server running on port 5000");
});


import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();

app.use(cors());
app.use(express.json());

// Create HTTP server
const httpServer = createServer(app);

// Create Socket.IO server
const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5174"
    }
});

// Map userId -> socketId
const users = new Map();

// Socket connection
io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    // 1. Register user
    socket.on("register", (userId) => {

        users.set(userId, socket.id);

        console.log("User registered:", userId);

    });

    // 2. Send private message
    socket.on("private-message", (data) => {

        const receiverSocketId = users.get(data.to);

        const messageData = {
            sender: data.from,
            message: data.message,
            time: new Date().toLocaleTimeString()
        };

        if (receiverSocketId) {

            // Send only to receiver
            io.to(receiverSocketId).emit(
                "private-message",
                messageData
            );

            // Send a copy to sender's chat
            socket.emit("private-message", messageData);

        } else {

            // Receiver is offline
            socket.emit("private-message", {
                sender: "System",
                message: "User is offline",
                time: new Date().toLocaleTimeString()
            });

        }

    });

    // 3. Disconnect
    socket.on("disconnect", () => {

        // Remove only this socket's user mapping
        for (const [userId, socketId] of users.entries()) {

            if (socketId === socket.id) {

                users.delete(userId);

                console.log("User disconnected:", userId);

            }

        }

    });

});

// Start server
const PORT = 5000;

httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const server = createServer(app);

app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173'
}));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));


// USER MODEL
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

const User = mongoose.model('User', userSchema);


// JWT TOKEN GENERATION
const generateToken = (user) => {

    return jwt.sign(
        {
            userId: user._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d'
        }
    );

};


// REGISTER
app.post('/register', async (req, res) => {

    try {

        const { username, email, password } = req.body;

        const existingUser = await User.findOne({
            $or: [
                { email: email.toLowerCase() },
                { username: username }
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        res.status(201).json({
            message: 'Registration successful'
        });

    } catch (error) {

        res.status(500).json({
            message: 'Registration failed'
        });

    }

});


// LOGIN
app.post('/login', async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = generateToken(user);

        res.json({
            message: 'Login successful',
            token,
            userId: user._id,
            username: user.username
        });

    } catch (error) {

        res.status(500).json({
            message: 'Login failed'
        });

    }

});


// SOCKET.IO SERVER
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST']
    }
});


// ONLINE USERS
const users = new Map();


// JWT SOCKET MIDDLEWARE
io.use(async (socket, next) => {

    try {

        // Get token from frontend
        const token = socket.handshake.auth.token;

        if (!token) {
            return next(new Error('Authentication token required'));
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Get user ID from JWT
        const user = await User.findById(decoded.userId)
            .select('_id username');

        if (!user) {
            return next(new Error('User not found'));
        }

        // Store authenticated user ID
        socket.data.userId = user._id.toString();

        // Store username
        socket.data.username = user.username;

        next();

    } catch (error) {

        next(new Error('Invalid or expired token'));

    }

});


// SOCKET CONNECTION
io.on('connection', (socket) => {

    const userId = socket.data.userId;
    const username = socket.data.username;

    console.log('User connected:', userId);

    // Store user ID and socket ID
    users.set(userId, socket.id);

    io.emit('online_users', [...users.keys()]);


    // PRIVATE MESSAGE
    socket.on('private_message', (data) => {

        const senderId = socket.data.userId;

        const { receiverId, message } = data;

        if (
            !mongoose.isValidObjectId(receiverId) ||
            typeof message !== 'string' ||
            !message.trim()
        ) {
            return socket.emit('message_error', 'Invalid message');
        }

        // Find receiver socket
        const receiverSocketId = users.get(receiverId);

        if (!receiverSocketId) {
            return socket.emit('message_error', 'Receiver is offline');
        }

        const messageData = {
            senderId,
            senderName: username,
            receiverId,
            message: message.trim(),
            time: new Date().toLocaleTimeString()
        };

        // Send only to receiver
        io.to(receiverSocketId).emit(
            'private_message',
            messageData
        );

        // Confirmation to sender
        socket.emit('message_sent', messageData);

    });


    // DISCONNECT
    socket.on('disconnect', () => {

        // Remove only this user's current connection
        if (users.get(userId) === socket.id) {

            users.delete(userId);

            io.emit('online_users', [...users.keys()]);

        }

        console.log('User disconnected:', userId);

    });

});


// START SERVER
server.listen(5000, () => {
    console.log('Server running on port 5000');
});



import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import logger from "./config/logger.js";
import auditLogger from "./middleware/auditLogger.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Audit logging middleware
app.use(auditLogger);

// Test API
app.post("/api/test", (req, res) => {
    logger.info("Test API called successfully");

    res.status(201).json({
        message: "Request created successfully",
        data: req.body
    });
});

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Department Management Server is running"
    });
});

// Error handling
app.use((err, req, res, next) => {
    logger.error(err.message);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});
*/
//////////////////////////////
/*
import express from "express";
import cors from "cors";

import auditLogger from "./middleware/auditLogger.js";
import apiRoutes from "./Routes/apiRoutes.js";
import readfile from "./Controller/readfile.js";

const app = express();

app.use(cors());
app.use(express.json());

// Audit logger middleware
app.use(auditLogger);

// 10 APIs
app.use("/api", apiRoutes);

// Display logs in browser
app.get("/logs", readfile);

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});*/


import express from "express";
import cors from "cors";

import auditLogger from "./middleware/auditLogger.js";
import apiRoutes from "./Routes/apiRoutes.js";
import UserRoutes from "./Routes/UserRoutes.js";
import readfile from "./Controller/readfile.js";
import connectDB from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(auditLogger);

app.use("/api", apiRoutes);


app.use("/api", UserRoutes);
app.get("/logs", readfile);

const PORT = 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();

export default app;
