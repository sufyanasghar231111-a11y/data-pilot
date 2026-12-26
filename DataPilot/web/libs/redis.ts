import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL!, {
    maxRetriesPerRequest: null
})

redis.on('connect', () => {
    console.log('redis Connect')
})

redis.on('error', (error) => {
    console.log(`Redis:${error.message}`)
})

export default redis