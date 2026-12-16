import { useRef, useState } from "react";
import videoSrc from "../../../assets/HumanFirewall.mp4";
import "./DOM_ref.css";
import { Search } from "lucide-react";

    function MyInput({ ref }: { ref: React.RefObject<HTMLInputElement | null> }) {
        return <input ref={ref} />
    }

// Scrolling an image into View:
export default function DOM_ref() {
    const [videoPlay, setVideoPlay] = useState(false);
    const listRef = useRef<HTMLUListElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    function handleInput() {
        inputRef.current?.focus();
    }


 
    function scrollWithIndex(index: number) {
        const listNode = listRef.current;

        const imageNode = listNode?.querySelectorAll('li > img')[index];
        imageNode?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    }

    function VideoPlay() {
        const nextIsPlaying = !videoPlay;
        setVideoPlay(nextIsPlaying);
        if (nextIsPlaying) {
            videoRef.current?.play().catch((err) => {
                console.error("play() failed:", err);
            });
        } else {
            videoRef.current?.pause();
        }
    }

    return (
        <div>
            <div className="img-carousel">
                <nav>
                    <button onClick={() => scrollWithIndex(0)}>1</button>
                    <button onClick={() => scrollWithIndex(1)}>2</button>
                    <button onClick={() => scrollWithIndex(2)}>3</button>
                </nav>
                <ul ref={listRef}>
                    <li>
                        <img src="https://i.pinimg.com/736x/90/68/d3/9068d39a1cc4173c33a69bd11a127fab.jpg" alt="pic 1" />
                    </li>
                    <li>
                        <img src="https://i.pinimg.com/736x/58/d2/2a/58d22a5d8973d689d7e612130f4cd235.jpg" alt="pic 2" />
                    </li>
                    <li>
                        <img src="https://i.pinimg.com/736x/53/a3/a6/53a3a6ac7113f2ad6d4e47014f5e4563.jpg" alt="pic 3" />
                    </li>
                </ul>
            </div>
            <div>
                <button onClick={VideoPlay}>
                    {videoPlay ? 'Pause' : 'Play'}
                </button>
                <video width={250}
                    controls
                    ref={videoRef}
                    onPlay={() => setVideoPlay(true)}
                    onPause={() => setVideoPlay(false)}
                >
                    <source src={videoSrc} type="video/mp4" />
                </video>
            </div>
            <div>
                <MyInput ref={inputRef} />
                <Search onClick={handleInput} />
            </div>
        </div>

    );
}
