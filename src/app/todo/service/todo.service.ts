import { Injectable, computed, signal } from '@angular/core';
import { Todo, TodoStatus } from '../model/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  // The single source of truth
  private readonly todos = signal<Todo[]>([]);

  // Three automatically updated lists
  readonly waitingTodos = computed(() =>
    this.todos().filter((todo) => todo.status === 'waiting')
  );

  readonly inProgressTodos = computed(() =>
    this.todos().filter((todo) => todo.status === 'in progress')
  );

  readonly doneTodos = computed(() =>
    this.todos().filter((todo) => todo.status === 'done')
  );

  // Generate unique IDs for this in-memory example
  private nextId = 1;

  // Add a new todo
  addTodo(name: string, content: string): void {
    const newTodo: Todo = {
      id: this.nextId++,
      name,
      content,
      status: 'waiting',
    };

    this.todos.update((todos) => [...todos, newTodo]);
  }

  // Change the status of an existing todo
  updateStatus(id: number, status: TodoStatus): void {
    this.todos.update((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, status } : todo
      )
    );
  }

  // Delete a todo
  deleteTodo(id: number): void {
    this.todos.update((todos) =>
      todos.filter((todo) => todo.id !== id)
    );
  }
}