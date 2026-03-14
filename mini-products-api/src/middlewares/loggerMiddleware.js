export const logger = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        const durationMs = Date.now() - start
        const { method, originalUrl } = req;
        const { statusCode } = res

        console.log(`${method}-- ${originalUrl}--${statusCode}--${durationMs}`);

    })
    next()
}