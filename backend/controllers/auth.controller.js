import { User } from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import {
  generateVerificationCode,
  generateTokenAndSetCookie,
} from "../utils.js";

export async function signup(req, res) {
  const { email, password, name } = req.body;
  try {
    // early return validation
    if (!email || !password || !name) {
      throw new Error("All fields are required!");
    }

    // if user already exists, early return
    const userAlreadyExists = await User.findOne({ email });
    if (userAlreadyExists) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists!" });
    }

    // raw password shouldn't be saved in DB
    const hashedPassword = await bcryptjs.hash(password, 12);
    // Generate verification code and set expiry in DB
    const verificationToken = generateVerificationCode();
    // store the user in DB
    const user = new User({
      email,
      password: hashedPassword,
      name,
      verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    });

    await user.save();
    const token = generateTokenAndSetCookie(res, user._id);

    return res.status(201).json({
      success: true,
      message: "User created succressfully.",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
}
export async function login(req, res) {
  res.send("login");
}
export async function logout(req, res) {
  res.send("logout");
}
