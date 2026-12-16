import { useState } from "react";
import TodoList from "./TodoList";
import { createTodos } from "./utils";

const todos = createTodos();

export default function UseMemo() {
    const [tab, setTab] = useState('all');
    const [isDark, setIsDark] = useState(false);
    return (
        <div>
            <button onClick={() => setTab('all')}>
                all
            </button>
            <button onClick={() => setTab('active')}>
                active
            </button>
            <button onClick={() => setTab('completed')}>
                completed
            </button>
            <br />
            <label>
                <input 
                    type="checkbox"
                    checked={isDark}
                    onChange={e => setIsDark(e.target.checked)}
                 />
                 Dark mode
            </label>
            <hr />
            <TodoList todos={todos} tab={tab} theme={isDark ? 'dark' : 'light'} />
        </div>
    )
}
