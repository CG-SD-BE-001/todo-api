import { Controller, Get, Post, Body, Param, Delete, Put, Patch } from '@nestjs/common';
import { TodoService } from './todo.service';
import { Todo } from './schemas/todo.schema';

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  // ✅ Create new Todo
  @Post()
  create(@Body() todo: Partial<Todo>) {
    return this.todoService.create(todo);
  }

  // ✅ Get all Todos
  @Get()
  findAll() {
    return this.todoService.findAll();
  }

  // ✅ Get single Todo by ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todoService.findOne(id);
  }

  // ✅ Full update (replace multiple fields)
  @Put(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<Todo>) {
    return this.todoService.update(id, updateData);
  }

  // ✅ Partial update (e.g., mark completed)
  @Patch(':id')
  patch(@Param('id') id: string, @Body() partialData: Partial<Todo>) {
    return this.todoService.update(id, partialData);
  }

  // ✅ Delete Todo by ID
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.todoService.delete(id);
  }
}
