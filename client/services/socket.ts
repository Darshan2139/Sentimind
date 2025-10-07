import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io({
      autoConnect: true,
      transports: ["websocket", "polling"],
    });
  }
  return socket;
}

export function onMention(cb: (mention: any) => void) {
  const s = getSocket();
  s.on("mention", cb);
  return () => s.off("mention", cb);
}
