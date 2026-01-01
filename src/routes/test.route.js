import { protect } from "../middleware/authMiddleware.js";

export default (app) => {
  app.get("/dashboard", protect, (req, res) => {
    res.json({
      message: "Welcome to dashboard",
      user: req.user
    });
  });
};
