const webSocket = require("ws");

const server = new webSocket.Server({ port: 8080 });


server.on("connection", (socket) => {
    console.log("Client connected");
    socket.send("Welcome to the WebSocket server!");

    socket.on("message", (message) => {
        console.log(message);
        socket.send("Hello from server!");
    });

});

console.log("webSocket server running at ws://localhost:8080");


