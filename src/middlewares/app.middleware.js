export function appRequestLogger(req, res, next) {
    const time = new Date().toISOString();
    console.log(`[APP] ${time} ${req.method} ${req.originalUrl}`);
    next();
}
