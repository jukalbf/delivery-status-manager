import { httpServer } from "./app.ts";
import { Server } from "socket.io";

httpServer.listen(3000, () => console.log("Server running on PORT 3000"));

const io = new Server(httpServer);

export function initSocket() {
  io.on("connection", (socket) => {
    socket.on("global", (data, callback) => {
      console.log("=== START DEBUG ===");
      console.log("Usuario conectado.");
      console.log("running global: ", data);

      socket.join(`user_id:${data.user_id}`);

      console.log("callback: ");
      callback(data);
      console.log("---------------------------------");
    });

    socket.on("order-status", (data, callback) => {
      console.log("\norder-status data: ", data);
      console.log("=== END DEBUG ===");
      io.to(`user_id:${data.user_id}`).emit(data.order_status);
    });
  });
}
