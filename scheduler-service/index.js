const grpcServer = require('./grpc-server');
const rabbit = require('./rabbitmq');

(async () => {
    try {
        await rabbit.connect();
        grpcServer.start();
    } catch (error) {
        console.error('Error starting gRPC server:', error);
    }
})();