import Redis from 'ioredis'

const subscriber = new Redis(process.env.REDIS_URL || 'redis://localhost:6379')

subscriber.subscribe("notifications", (error) => {
    if(error) {
        console.log("Failed to subscribe", error.message)
        return
    }

    return console.log("Subscribed successfully")
})

subscriber.on("messages",(channel, message) => {
    console.log("Received on", channel, ":" , JSON.parse(message) )
})