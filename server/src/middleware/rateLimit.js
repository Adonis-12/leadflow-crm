import { redisRateLimiter } from "../config/redis.js";
const rateLimit = (limit) => 
    async (req, res, next) => {
        const ip = req.ip;
        const key = `rate-limit:${ip}`;
        const current = await redisRateLimiter.incr(key);
        console.log(`Current request count for ${ip}: ${current}`);       
        if( current === 1) {
            await redisRateLimiter.expire(key, 60);
        }
        if(current > limit){
            const error = new Error("Too many requests, please try again later.");
            error.statusCode = 429;         
            throw error
        }
        next();
}

export default rateLimit;