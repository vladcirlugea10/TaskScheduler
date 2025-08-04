const amqp = require('amqplib');
const EXCHANGE = 'task-events';

let channel;

(async () => {
  const conn = await amqp.connect('amqp://localhost');
  channel = await conn.createChannel();
  await channel.assertExchange(EXCHANGE, 'fanout', { durable: false });
})();

module.exports = {
  publish: async (type, id) => {
    if (!channel) return;
    channel.publish(EXCHANGE, '', Buffer.from(JSON.stringify({ type, id })));
  }
};