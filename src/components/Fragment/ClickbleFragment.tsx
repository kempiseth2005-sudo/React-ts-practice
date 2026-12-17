import { useState,useEffect, useRef, Fragment } from "react"
import type { FragmentInstance } from "react";


 function ClickbleFragment({children, onClick}:{children: React.ReactNode, onClick: () => void}) {

    const fragmentRef = useRef<FragmentInstance>(null);

    useEffect (() => {
        const fragmentInstance = fragmentRef.current;
        if (fragmentInstance === null) {
            return;
        }
        fragmentInstance.addEventListener('click', onClick);
        return () => {
            fragmentInstance.removeEventListener('click', onClick);
        }
        

    },[onClick])
    return (
        <Fragment ref={fragmentRef}>{children}</Fragment>
    )

}

export default function ClickbleFragmentApp() {
    const [clicks, setClicks] = useState(0);
    return (
        <>
            <p>Total clicks: {clicks}</p>
            <ClickbleFragment onClick={() => setClicks(clicks + 1)}>
                <button>A</button>
                <button>B</button>
                <button>C</button>
            </ClickbleFragment>
        </>
    )
};