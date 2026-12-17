import { Fragment, useLayoutEffect, useRef, useState } from "react";
import type { FragmentInstance } from "react";

function VisibleGroup({
    onVisibilityChange,
    children,
}: {
    onVisibilityChange: (visible: boolean) => void;
    children: React.ReactNode;
}) {
    const fragmentRef = useRef<FragmentInstance>(null);

    useLayoutEffect(() => {
        const visibleElements = new Set<Element>();
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    visibleElements.add(e.target);
                } else {
                    visibleElements.delete(e.target);
                }
            });
            onVisibilityChange(visibleElements.size > 0);
        });

        const fragmentInstance = fragmentRef.current;
        fragmentInstance?.observeUsing(observer);
        return () => {
            fragmentInstance?.unobserveUsing(observer);
            observer.disconnect();
        };
    }, [onVisibilityChange]);

    return <Fragment ref={fragmentRef}>{children}</Fragment>;
}

export default function VisibleGroupDemo() {
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <p>Group is: <strong>{visible ? "visible" : "not visible"}</strong></p>
            <div
                style={{
                    height: 200,
                    overflow: "auto",
                    border: "1px solid var(--border)",
                }}
            >
                <div style={{ height: 250 }}>Scroll down to reveal the group…</div>
                <VisibleGroup onVisibilityChange={setVisible}>
                    <div>Item 1</div>
                    <div>Item 2</div>
                    <div>Item 3</div>
                </VisibleGroup>
                <div style={{ height: 250 }} />
            </div>
        </div>
    );
}
