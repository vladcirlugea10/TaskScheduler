const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const PROTO_PATH = path.join(__dirname, '../proto/task.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const taskProto = grpc.loadPackageDefinition(packageDefinition).task;

const client = new taskProto.TaskService(
    'localhost:50051',
    grpc.credentials.createInsecure()
);

module.exports = {
    createTask: (task) => new Promise((resolve) => client.CreateTask(task, (_, res) => resolve(res))),
    deleteTask: (task) => new Promise((resolve) => client.DeleteTask(task, (_, res) => resolve(res))),
    getAllTasks: () => new Promise((resolve) => client.GetAllTasks({}, (_, res) => resolve(res))),
    getRunningTasks: () => new Promise((resolve) => client.GetRunningTasks({}, (_, res) => resolve(res))),
}