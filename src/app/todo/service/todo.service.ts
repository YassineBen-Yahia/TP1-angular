import { Injectable } from '@angular/core';
import { Todo } from '../model/todo';
import { LoggerService } from '../../services/logger.service';
import { BehaviorSubject } from 'rxjs';

let n = 1;

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  readonly todos$ = new BehaviorSubject<readonly Todo[]>([]);
  constructor(private loggerService: LoggerService) {}

  /**
   * elle retourne la liste des todos
   *
   * @returns Todo[]
   */
  getTodos(): Todo[] {
    return [...this.todos$.value];
  }

  /**
   *Elle permet d'ajouter un todo
   *
   * @param todo: Todo
   *
   */
  addTodo(todo: Todo): void {
    this.todos$.next([...this.todos$.value, todo]);
  }

  /**
   * Delete le todo s'il existe
   *
   * @param todo: Todo
   * @returns boolean
   */
  deleteTodo(todo: Todo): boolean {
    const todos = this.todos$.value;
    const index = todos.indexOf(todo);
    if (index > -1) {
      this.todos$.next([...todos.slice(0, index), ...todos.slice(index + 1)]);
      return true;
    }
    return false;
  }

  /**
   * Logger la liste des todos
   */
  logTodos() {
    this.loggerService.logger(this.todos$.value);
  }
}
