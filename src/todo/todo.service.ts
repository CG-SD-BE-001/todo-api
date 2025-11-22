import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TodoService {
  constructor(private prisma: PrismaService) {}

  create(data: { title: string; completed?: boolean }) {
    return this.prisma.todo.create({ data });
  }

  findAll() {
    return this.prisma.todo.findMany();
  }

  findOne(id: number) {
    return this.prisma.todo.findUnique({
      where: { id },
    });
  }

  update(id: number, data: { title?: string; completed?: boolean }) {
    return this.prisma.todo.update({
      where: { id },
      data,
    });
  }

  delete(id: number) {
    return this.prisma.todo.delete({
      where: { id },
    });
  }
}
