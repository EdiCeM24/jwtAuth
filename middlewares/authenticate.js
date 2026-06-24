import jwt from "jsonwebtoken";

export default (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return res.redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.redirect("/login");
  }
};
