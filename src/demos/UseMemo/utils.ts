export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

export function createTodos(): Todo[] {
    const todos: Todo[] = [];
    for (let i = 0; i < 50; i++) {
        todos.push({
            id: i,
            text: "Todo " + (i + 1),
            completed: Math.random() > 0.5,
        });
    }
    return todos;
}

export function filterTodos(todos: Todo[], tab: string): Todo[] {
    // Intentionally slow (like the React docs example): watch the console —
    // without useMemo this runs on EVERY render, including dark-mode toggles.
    console.log("[slow] Filtering todos...");
    const startTime = performance.now();
    while (performance.now() - startTime < 500) {
        // artificial 500ms delay
    }

    if (tab === "all") return todos;
    if (tab === "active") return todos.filter((t) => !t.completed);
    return todos.filter((t) => t.completed);
}
