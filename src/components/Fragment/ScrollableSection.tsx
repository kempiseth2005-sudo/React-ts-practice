import { Fragment, useRef, type FragmentInstance } from "react"


function ScrollableSection({children}: {children: React.ReactNode}) {
    const fragmentRef = useRef<FragmentInstance>(null);
    return (
        <div>
            <div className="button">
                <button onClick={() => fragmentRef.current?.scrollIntoView()}>
                    ScrollTop
                </button>
                <button onClick={() => fragmentRef.current?.scrollIntoView(false)}>
                    ScrollButtom
                </button>
            </div>
            <Fragment ref={fragmentRef}>
                {children}
            </Fragment>
        </div>
    )
}

const items: string[] = [];
for (let i = 0; i <= 26; i++) {
    items.push('item ' + i);
}

export default function ScrollableSectionDemo() {
    return (
        <ScrollableSection>
            <h4>Scroll Top</h4>
            {items.map((item) => {
                return (
                    <div key={item}>
                        {item}
                    </div>
                )
            })}
            <h4>Scroll Bottom</h4>
        </ScrollableSection>
    )

}