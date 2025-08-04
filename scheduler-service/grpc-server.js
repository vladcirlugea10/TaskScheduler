const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');
const taskManager = require('./task-manager');

const PROTO_PATH = path.join(__dirname, '../proto/task.proto');
const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const taskProto = grpc.loadPackageDefinition(packageDefinition).task;

function start() {
    const server = new grpc.Server();

    server.addService(taskProto.TaskService.service, {
        CreateTask: (call, callback) => {
            const success = taskManager.createTask(call.request);
            callback(null, { message: success ? 'Task created successfully' : 'Task already exists' });
        },
        DeleteTask: (call, callback) => {
            const success = taskManager.deleteTask(call.request.id);
            callback(null, { message: success ? 'Task deleted successfully' : 'Task not found' });
        },
        GetAllTasks: (call, callback) => {
            const tasks = taskManager.getAllTasks();
            callback(null, { tasks });
        },
        GetRunningTasks: (call, callback) => {
            const runningTasks = taskManager.getRunningTasks();
            callback(null, { tasks: runningTasks });
        }
    });

    server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
        server.start();
        console.log('gRPC server running on port 50051');
    });
}

module.exports = { start };