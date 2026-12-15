import { useState, useEffect, useRef } from "react";
import { createConnection } from "./chat";
import { FadeAnimation } from "./animation";
import reactLogo from "../../assets/react.svg";
import ModalDialog from "./modalDialog";
function ChatRoom({ roomId }: { roomId: string }) {
  const [serverURL, setServerURL] = useState("http://localhost:1234");

  useEffect(() => {
    const connection = createConnection(serverURL, roomId);
    connection.connect();
    return () => {
      connection.disconnect();
    };
  }, [roomId, serverURL]);

  return (
    <div>
      <label>
        Server URL:{" "}
        <input
          value={serverURL}
          onChange={(e) => setServerURL(e.target.value)}
        />
      </label>
      <h1>Welcome to {roomId}</h1>
    </div>
  );
}

function Welcome() {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const animation = new FadeAnimation(node);
    animation.start(1000);
    return () => {
      animation.stop();
    };
  }, []);

  return (
    <img
      ref={ref}
      src={reactLogo}
      alt="React logo"
      width={150}
      style={{ opacity: 0, display: "block", margin: "24px auto" }}
    />
  );
}

export default function UseEffectDemo() {
  const [roomId, setRoomId] = useState("general");
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handleMove(e: PointerEvent) {
      setPosition({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener("pointermove", handleMove);
    return () => {
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <div>
      <div>
        {/* //Practice 1: ChatRoom */}
        <label>
          Choose chat room:{" "}
          <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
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
      <div
        // Practice 2: Pointer
        style={{
          position: "absolute",
          backgroundColor: "pink",
          borderRadius: "50%",
          opacity: 0.6,
          transform: `translate(${position.x}px, ${position.y}px)`,
          pointerEvents: "none",
          left: -20,
          top: -20,
          width: 40,
          height: 40,
        }}
      />
      <div>
        {/* Practice 3: Fade-in animation */}
        <button onClick={() => setShow1(!show1)}>
          {show1 ? "Hide" : "Show"}
        </button>
        <hr />
        {show1 && <Welcome />}
      </div>

      <div>
        <button onClick={() => setOpen(true)}>open dialog</button>
        <ModalDialog
          isOpen={open}      
        >
          Hello There!
          <br />
          <button onClick={() => setOpen(false)}>Close</button>
        </ModalDialog>
      </div>
    </div>
  );
}
