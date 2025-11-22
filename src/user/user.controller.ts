import { Controller, Get, Post, Body, Param, Delete, Put, Patch } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // POST /users
  @Post()
  create(@Body() body: { email: string; password: string }) {
    return this.userService.create(body);
  }

  // GET /users
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  // GET /users/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(Number(id));
  }

  // PUT /users/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.userService.update(Number(id), body);
  }

  // PATCH /users/:id
  @Patch(':id')
  patch(@Param('id') id: string, @Body() body: any) {
    return this.userService.patch(Number(id), body);
  }

  // DELETE /users/:id
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.delete(Number(id));
  }
}
