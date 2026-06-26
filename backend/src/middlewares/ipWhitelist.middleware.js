/**
 * IP Whitelist middleware
 * Reads IP_WHITELIST env var (comma-separated). If empty, all IPs are allowed.
 */
export const ipWhitelist = (req, res, next) => {
  const whitelist = process.env.IP_WHITELIST;

  if (!whitelist || whitelist.trim() === "") {
    return next();
  }

  const allowedIps = whitelist.split(",").map((ip) => ip.trim());
  const clientIp =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.ip ||
    req.connection?.remoteAddress;

  if (!allowedIps.includes(clientIp)) {
    return res.status(403).json({
      success: false,
      message: "Access denied: IP not whitelisted",
    });
  }

  next();
};
