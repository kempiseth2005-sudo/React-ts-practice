import { useMemo } from "react";
import { filterTodos } from "./utils";
import type { Todo } from "./utils";

interface TodoListProps {
    todos: Todo[];
    tab: string;
    theme: string;
}

export default function TodoList({ todos, tab, theme }: TodoListProps) {
    // useMemo: only re-filters when todos or tab change.
    // Toggle dark mode → theme changes → re-render → but filterTodos does NOT re-run.
    const visibleTodos = useMemo(
        () => filterTodos(todos, tab),
        [todos, tab],
    );

    return (
        <div
            className={theme}
            style={{
                padding: "12px",
                borderRadius: "8px",
                background: theme === "dark" ? "#1c1c21" : "transparent",
                color: theme === "dark" ? "#fff" : "inherit",
            }}
        >
            <h3>Todo List ({visibleTodos.length})</h3>
            <ul>
                {visibleTodos.map((todo) => (
                    <li key={todo.id}>
                        {todo.completed ? <s>{todo.text}</s> : todo.text}
                    </li>
                ))}
            </ul>
        </div>
    );
}
