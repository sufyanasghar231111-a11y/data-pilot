import { Queue } from "bullmq";
import redis from "../redis";


export const businessQueue = new Queue('business-creation', {
    connection: redis
})