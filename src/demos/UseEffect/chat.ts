

function createConnection(serverURL: string, roomId: string) {
  return {
    connect() {
      console.log(`Connecting to ${roomId} room at ${serverURL}...`);
    },
    disconnect() {
      console.log(`Disconnected from ${roomId} room at ${serverURL}`);
    }
  };
}

export { createConnection };