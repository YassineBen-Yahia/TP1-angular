import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Todo } from '../model/todo';

import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('emits a new immutable todo list when a todo is added', async () => {
    const todo = new Todo('Learn RxJS', 'Use AsyncPipe');
    const initialTodos = await firstValueFrom(service.todos$);

    service.addTodo(todo);
    const updatedTodos = await firstValueFrom(service.todos$);

    expect(updatedTodos).toEqual([todo]);
    expect(updatedTodos).not.toBe(initialTodos);
  });
});
