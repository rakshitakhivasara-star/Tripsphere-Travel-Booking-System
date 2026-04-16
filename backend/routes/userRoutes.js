const express = require("express");
const router = express.Router();
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const { protect } = require("../middleware/authMiddleware");

// Generate JWT Helper
const generateToken = (id) => {
  return jwt.sign({ id }, 'tripsphere_secret_key', { expiresIn: '30d' });
};

// Generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// @route   POST /api/users/register
// @desc    Register a new user, send OTP
router.post("/register", async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (!email && !mobile) {
      return res.status(400).json({ message: "Please provide either email or mobile." });
    }

    // Check if user exists
    const userExists = await User.findOne({ $or: [{ email }, { mobile }] });
    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email or mobile." });
    }

    const otpCode = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    const user = await User.create({
      name,
      email: email || undefined,
      mobile: mobile || undefined,
      password, // Will be hashed via schema 'pre' hook
      otpCode,
      otpExpires,
      isVerified: false
    });

    // In a real app: Send OTP via Nodemailer (Email) or SMS Gateway (Mobile)
    console.log(`[SIMULATION] OTP for ${email || mobile} is: ${otpCode}`);

    res.status(201).json({
      message: "Registration successful. OTP sent for verification.",
      userId: user._id,
      devOtpCode: otpCode // Returning OTP directly for development purposes
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   POST /api/users/verify-otp
// @desc    Verify OTP and activate account
router.post("/verify-otp", async (req, res) => {
  try {
    const { userId, otpCode } = req.body;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isVerified) return res.status(400).json({ message: "User already verified" });

    if (user.otpCode !== otpCode || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.isVerified = true;
    user.otpCode = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({
      message: "Verification successful!",
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        address: user.address,
        profilePicture: user.profilePicture
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   POST /api/users/login
// @desc    Auth user & get token (Login via Email or Mobile)
router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body; // identifier can be email or mobile

    const user = await User.findOne({ $or: [{ email: identifier }, { mobile: identifier }] });

    if (user && (await user.matchPassword(password))) {
      if (!user.isVerified) {
        return res.status(401).json({ message: "Account not verified. Please verify your OTP first." });
      }

      res.json({
        message: "Login successful",
        token: generateToken(user._id),
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          profilePicture: user.profilePicture,
          address: user.address,
          role: user.role
        }
      });
    } else {
      res.status(401).json({ message: "Invalid email/mobile or password" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   GET /api/users/profile
// @desc    Get user profile (Protected)
router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   PUT /api/users/make-admin
// @desc    Developer route to upgrade self to Admin
router.put("/make-admin", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.role = 'admin';
    await user.save();
    res.json({ message: "You are now an Admin! Please re-login or refresh to see changes.", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile (Protected)
router.put("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user) {
      user.name = req.body.name || user.name;
      user.mobile = req.body.mobile || user.mobile;
      user.address = req.body.address || user.address;
      user.profilePicture = req.body.profilePicture || user.profilePicture;

      // Update password separately if provided
      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();

      res.json({
        message: "Profile updated successfully!",
        user: {
          _id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          mobile: updatedUser.mobile,
          address: updatedUser.address,
          profilePicture: updatedUser.profilePicture
        }
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
