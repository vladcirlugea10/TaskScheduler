const express = require('express');
const grpcClient = require('./grpc-client');
const rabbit = require('./rabbitmq');

const app = express();
app.use(express.json());

app.post('/task', async (req, res) => {
  const response = await grpcClient.createTask(req.body);
  res.send(response);
});

app.delete('/task/:id', async (req, res) => {
  const response = await grpcClient.deleteTask({ id: req.params.id });
  res.send(response);
});

app.get('/tasks', async (req, res) => {
  const response = await grpcClient.getAllTasks();
  res.send(response);
});

app.get('/tasks/running', async (req, res) => {
  const response = await grpcClient.getRunningTasks();
  res.send(response);
});

app.post('/task/:id/schedule', async (req, res) => {
  await rabbit.publish('schedule', req.params.id);
  res.send({ message: 'Task scheduled' });
});

app.post('/task/:id/unschedule', async (req, res) => {
  await rabbit.publish('unschedule', req.params.id);
  res.send({ message: 'Task unscheduled' });
});

app.listen(3000, () => console.log('API service running on port 3000'));