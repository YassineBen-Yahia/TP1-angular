import { Component, inject } from '@angular/core';
import { TodoService } from '../service/todo.service';
import { TodoStatus } from '../model/todo';

@Component({
  selector: 'app-todo',
  standalone: true,
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css',
})
export class TodoComponent {
  // Inject the service
  readonly todoService = inject(TodoService);

  // Called when the form is submitted
  addTodo(name: string, content: string): void {
    const trimmedName = name.trim();
    const trimmedContent = content.trim();

    if (!trimmedName || !trimmedContent) {
      return;
    }

    this.todoService.addTodo(trimmedName, trimmedContent);
  }

  // Called when the user changes a todo's status
  onStatusChange(id: number, event: Event): void {
    const select = event.target as HTMLSelectElement;
    const status = select.value as TodoStatus;

    this.todoService.updateStatus(id, status);
  }

  // Called when the user deletes a todo
  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }
}