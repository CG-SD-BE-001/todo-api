import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: '✅ To-Do API is running and connected to MongoDB!',
      docs: '/todos', // optional hint for your API route
    };
  }
}
