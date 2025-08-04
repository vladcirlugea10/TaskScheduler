const amqplib = require('amqplib');
const EXCHANGE = 'task-events';

(async () => {
    const conn = await amqplib.connect('amqp://localhost');
    const channel = await conn.createChannel();

    await channel.assertExchange(EXCHANGE, 'fanout', { durable: false });
    const queue = await channel.assertQueue('', { exclusive: true });
    await channel.bindQueue(queue.queue, EXCHANGE, '');

    channel.consume(queue.queue, (msg) => {
        const event = JSON.parse(msg.content.toString());
        console.log(`Received event: ${event.type} for task ${event.id}`);
    }, { noAck: true });

    console.log('RabbitMQ connected and listening for task events');
})();