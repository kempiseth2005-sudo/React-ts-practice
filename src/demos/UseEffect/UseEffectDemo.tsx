import { useState, useEffect } from "react";
import { createConnection } from "./chat";

function ChatRoom({ roomId }: { roomId: string }) {

  const [serverURL, setServerURL] = useState('http://localhost:1234')

  useEffect(() => {
    const connection = createConnection(serverURL, roomId);
    connection.connect();
    return () => {
      connection.disconnect();
    }
  }, [roomId, serverURL]);

  return (
    <div>
      <label>
        Server URL:{' '}
        <input
          value={serverURL}
          onChange={(e) => setServerURL(e.target.value)}
        />
      </label>
      <h1>Welcome to {roomId}</h1>
    </div>
  )
}

export default function UseEffectDemo() {
  const [roomId, setRoomId] = useState('general');
  const [show, setShow] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(e: PointerEvent) {
      setPosition({x: e.clientX , y:e.clientY})
    }
    window.addEventListener('pointermove', handleMove)
    return () => {
      window.removeEventListener('pointermove', handleMove)
    }
  }, [])

  


  return (
    <div>
      {/* //Practice 1: ChatRoom */}
      <div>
        <label>
          Choose chat room: {' '}
          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          >
            <option value="general">General</option>
            <option value="random">Random</option>
            <option value="ask">Ask</option>
          </select>
        </label>
        <button onClick={() => setShow(!show)}>
          {show ? "close" : "open"}

        </button>
        {show && <ChatRoom roomId={roomId} />}
      </div>
<div style={{
      position: 'absolute',
      backgroundColor: 'pink',
      borderRadius: '50%',
      opacity: 0.6,
      transform: `translate(${position.x}px, ${position.y}px)`,
      pointerEvents: 'none',
      left: -20,
      top: -20,
      width: 40,
      height: 40,
    }} />

    </div>
  )
}
