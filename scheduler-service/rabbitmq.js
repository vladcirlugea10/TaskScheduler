const amqp = require('amqplib');
const taskManager = require('./task-manager');

const EXCHANGE = 'task-events';

module.exports = {
    connect: async () => {
        const conn = await amqp.connect('amqp://localhost');
        const channel = await conn.createChannel();

        await channel.assertExchange(EXCHANGE, 'fanout', { durable: false });

        const queue = await channel.assertQueue('', { exclusive: true });
        await channel.bindQueue(queue.queue, EXCHANGE, '');

        channel.consume(queue.queue, (msg) => {
            const { type, id } = JSON.parse(msg.content.toString());
            switch (type) {
                case 'schedule':
                    taskManager.setTaskRunning(id, true);
                    console.log(`Task ${id} scheduled`);
                    break;
                case 'unschedule':
                    taskManager.setTaskRunning(id, false);
                    console.log(`Task ${id} unscheduled`);
                    break;
                default:
                    console.log(`Unknown event type: ${type}`);
            }
        }, { noAck: true });

        console.log('RabbitMQ connected and listening for task events');
    }
};