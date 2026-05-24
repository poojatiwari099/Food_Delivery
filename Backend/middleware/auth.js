import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.status(401).send({ message: "Unauthorized, login again" });
  }

  try {
    const token_decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = token_decoded; // ✅ FIX
    next();

  } catch (error) {
    console.log(error);
    res.status(401).send({ message: "Invalid token, login again" }); // better status
  }
};

export default authMiddleware;