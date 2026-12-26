import {Queue} from 'bullmq'
import redis from './redis'

export const reportQueue = new Queue('report-generation', {
    connection:redis
})

export const reportCreation = new Queue('report-creation', {
    connection:redis
})