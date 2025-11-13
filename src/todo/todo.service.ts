import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument } from './schemas/todo.schema';

@Injectable()
export class TodoService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

  // ✅ Create a new todo
  async create(todo: Partial<Todo>): Promise<Todo> {
    const newTodo = new this.todoModel(todo);
    return newTodo.save();
  }

  // ✅ Get all todos
  async findAll(): Promise<Todo[]> {
    return this.todoModel.find().exec();
  }

  // ✅ Get one todo by ID
  async findOne(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).exec();
    if (!todo) {
      throw new NotFoundException(`Todo not found with ID ${id}`);
    }
    return todo;
  }

  // ✅ Update todo by ID
  async update(id: string, updateData: Partial<Todo>): Promise<Todo> {
    const updated = await this.todoModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    if (!updated) {
      throw new NotFoundException(`Todo not found with ID ${id}`);
    }
    return updated;
  }

  // ✅ Delete todo by ID
  async delete(id: string): Promise<{ message: string }> {
    const deleted = await this.todoModel.findByIdAndDelete(id);
    if (!deleted) {
      throw new NotFoundException(`Todo not found with ID ${id}`);
    }
    return { message: 'Todo deleted successfully' };
  }
}
