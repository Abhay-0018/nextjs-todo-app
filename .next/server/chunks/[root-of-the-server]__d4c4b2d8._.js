module.exports = {

"[project]/.next-internal/server/app/api/todos/[id]/route/actions.js [app-rsc] (server actions loader, ecmascript)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/crypto [external] (crypto, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}}),
"[project]/src/lib/todoStore.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "todoStore": ()=>todoStore
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2f$v4$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__ = __turbopack_context__.i("[project]/node_modules/uuid/dist/esm/v4.js [app-route] (ecmascript) <export default as v4>");
;
class TodoStore {
    todos = [];
    // Initialize with some sample data
    constructor(){
        this.todos = [
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2f$v4$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                title: 'Learn Next.js fundamentals',
                description: 'Master server components, client components, and API routes',
                completed: false,
                createdAt: new Date(),
                updatedAt: new Date(),
                priority: 'high'
            },
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2f$v4$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
                title: 'Build a todo application',
                description: 'Create a full-stack todo app with modern UI',
                completed: true,
                createdAt: new Date(Date.now() - 86400000),
                updatedAt: new Date(),
                priority: 'medium'
            }
        ];
    }
    getAllTodos() {
        return [
            ...this.todos
        ].sort((a, b)=>new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    getTodoById(id) {
        return this.todos.find((todo)=>todo.id === id);
    }
    createTodo(todoData) {
        const newTodo = {
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$uuid$2f$dist$2f$esm$2f$v4$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__v4$3e$__["v4"])(),
            title: todoData.title,
            description: todoData.description,
            completed: false,
            createdAt: new Date(),
            updatedAt: new Date(),
            priority: todoData.priority || 'medium'
        };
        this.todos.push(newTodo);
        return newTodo;
    }
    updateTodo(id, updates) {
        const todoIndex = this.todos.findIndex((todo)=>todo.id === id);
        if (todoIndex === -1) {
            return null;
        }
        const updatedTodo = {
            ...this.todos[todoIndex],
            ...updates,
            updatedAt: new Date()
        };
        this.todos[todoIndex] = updatedTodo;
        return updatedTodo;
    }
    deleteTodo(id) {
        const todoIndex = this.todos.findIndex((todo)=>todo.id === id);
        if (todoIndex === -1) {
            return false;
        }
        this.todos.splice(todoIndex, 1);
        return true;
    }
    getStats() {
        const total = this.todos.length;
        const completed = this.todos.filter((todo)=>todo.completed).length;
        const pending = total - completed;
        const highPriority = this.todos.filter((todo)=>todo.priority === 'high' && !todo.completed).length;
        return {
            total,
            completed,
            pending,
            highPriority
        };
    }
}
const todoStore = new TodoStore();
}),
"[project]/src/app/api/todos/[id]/route.ts [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "DELETE": ()=>DELETE,
    "GET": ()=>GET,
    "PUT": ()=>PUT
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$todoStore$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/todoStore.ts [app-route] (ecmascript)");
;
;
async function GET(request, { params }) {
    try {
        const todo = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$todoStore$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["todoStore"].getTodoById(params.id);
        if (!todo) {
            const response = {
                success: false,
                error: 'Todo not found'
            };
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
                status: 404
            });
        }
        const response = {
            success: true,
            data: todo
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response);
    } catch (error) {
        const response = {
            success: false,
            error: 'Failed to fetch todo'
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
            status: 500
        });
    }
}
async function PUT(request, { params }) {
    try {
        const body = await request.json();
        // Validation
        if (body.title !== undefined && body.title.trim().length === 0) {
            const response = {
                success: false,
                error: 'Title cannot be empty'
            };
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
                status: 400
            });
        }
        if (body.title && body.title.length > 100) {
            const response = {
                success: false,
                error: 'Title must be less than 100 characters'
            };
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
                status: 400
            });
        }
        const updatedTodo = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$todoStore$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["todoStore"].updateTodo(params.id, body);
        if (!updatedTodo) {
            const response = {
                success: false,
                error: 'Todo not found'
            };
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
                status: 404
            });
        }
        const response = {
            success: true,
            data: updatedTodo
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response);
    } catch (error) {
        const response = {
            success: false,
            error: 'Failed to update todo'
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
            status: 500
        });
    }
}
async function DELETE(request, { params }) {
    try {
        const deleted = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$todoStore$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["todoStore"].deleteTodo(params.id);
        if (!deleted) {
            const response = {
                success: false,
                error: 'Todo not found'
            };
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
                status: 404
            });
        }
        const response = {
            success: true,
            data: {
                id: params.id
            }
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response);
    } catch (error) {
        const response = {
            success: false,
            error: 'Failed to delete todo'
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
            status: 500
        });
    }
}
}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__d4c4b2d8._.js.map