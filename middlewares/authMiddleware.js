export const authMiddleware = (req, res, next) => {
  const token = req.headers["authorization"];
  if (token === "1234") {
    next();
  } else {
    res.status(401).json({ error: "No autorizado" });
  }
};