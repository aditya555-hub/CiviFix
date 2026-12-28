

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import Complaint from "./models/Complaint.js";
import User from "./models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import authMiddleware from "./middleware/authMiddleware.js";
import adminMiddleware from "./middleware/adminMiddleware.js";
import upload from "./middleware/uploadMiddleware.js";
import cloudinary from "./config/cloudinary.js";

dotenv.config();


const app = express();

// Security HTTP headers
app.use(helmet());

// Allow frontend requests
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

// Parse JSON requests
app.use(express.json({ limit: "10kb" }));

// Rate limiter for authentication APIs
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: "Too many login or registration attempts. Please try again after 15 minutes."
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Apply rate limiting to login and registration
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

// Home API
app.get("/", (req, res) => {
  res.send("Welcome to CivicFix Backend Server!");
});

// Test API
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "CivicFix Backend is working successfully!"
  });
});

// POST API - Save Complaint

app.post(
  "/api/complaints",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, description, category, location } = req.body;

      let imageUrl = "";

      // Upload image to Cloudinary if an image is selected
      if (req.file) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: "civicfix/complaints",
              resource_type: "image"
            },
            (error, result) => {
              if (error) {
                reject(error);
              } else {
                resolve(result);
              }
            }
          );

          stream.end(req.file.buffer);
        });

        imageUrl = result.secure_url;
      }

      // Create complaint in MongoDB
      const newComplaint = new Complaint({
        title,
        description,
        category,
        location,
        imageUrl,
        user: req.user._id
      });

      const savedComplaint = await newComplaint.save();

      res.status(201).json({
        success: true,
        message: "Complaint submitted successfully!",
        complaint: savedComplaint
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// GET API - Fetch Single Complaint by ID

app.get("/api/complaints", authMiddleware, async (req, res) => {
  try {
    let complaints;

    // Admin can see all complaints
    if (req.user.role === "admin") {
      complaints = await Complaint.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 });
    } 
    
    // Normal users can see only their own complaints
    else {
      complaints = await Complaint.find({
        user: req.user._id
      })
        .populate("user", "name email")
        .sort({ createdAt: -1 });
    }

    res.status(200).json({
      success: true,
      totalComplaints: complaints.length,
      complaints
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
// GET API - Fetch Single Complaint by ID
app.get("/api/complaints/:id", authMiddleware, async (req, res) => {
  try {
    let complaint;

    // Admin can view any complaint
    if (req.user.role === "admin") {
      complaint = await Complaint.findById(req.params.id)
        .populate("user", "name email");
    } else {
      // Normal users can view only their own complaints
      complaint = await Complaint.findOne({
        _id: req.params.id,
        user: req.user._id
      }).populate("user", "name email");
    }

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    res.status(200).json({
      success: true,
      complaint
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid complaint ID"
    });
  }
});

// PUT API - Update Complaint
app.put("/api/complaints/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedComplaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint updated successfully!",
      complaint: updatedComplaint
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});


 // DELETE API - Delete Complaint
app.delete("/api/complaints/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const deletedComplaint = await Complaint.findByIdAndDelete(
      req.params.id
    );

    if (!deletedComplaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Complaint deleted successfully!"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid complaint ID"
    });
  }
});


// REGISTER API
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and password"
      });
    }

    // Check password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters"
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Create new user
    const newUser = new User({
      name,
      email,
      password
    });

    // Save user (password is hashed automatically)
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "Registration successful!",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


 // LOGIN API
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password"
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Compare password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    // Generate JWT token
    const secret = process.env.JWT_SECRET;

    console.log("JWT secret available:", Boolean(secret));

    const token = jwt.sign(
     {
       id: user._id,
       role: user.role
     },
     secret,
     {
       expiresIn: "1d"
     }
   );

    res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// PROTECTED API - Get Logged-in User
app.get("/api/auth/profile", authMiddleware, async (req, res) => {
  res.status(200).json({
    success: true,
    message: "You are authenticated!",
    user: req.user
  });
});


// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

