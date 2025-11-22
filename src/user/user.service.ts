import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // Create a new user
  create(data: { email: string; password: string }) {
    return this.prisma.user.create({
      data,
    });
  }

  // Get all users
  findAll() {
    return this.prisma.user.findMany();
  }

  // Get user by ID
  findOne(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // Full update
  update(id: number, data: { email?: string; password?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // Partial update
  patch(id: number, data: Partial<{ email: string; password: string }>) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // Delete user
  delete(id: number) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}
