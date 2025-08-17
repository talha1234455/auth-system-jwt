const Otp = require("../models/Otp");

// Send OTP
exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    const newOtp = new Otp({ email, otp: otpCode });
    await newOtp.save();

    // Normally, you'd send this OTP via email/SMS
    res.json({ message: "✅ OTP generated", otp: otpCode });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Verify OTP
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const validOtp = await Otp.findOne({ email, otp });

    if (!validOtp) return res.status(400).json({ message: "❌ Invalid or expired OTP" });

    res.json({ message: "✅ OTP verified successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
