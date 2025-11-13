import { Module, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { TodoModule } from './todo/todo.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    // ✅ Load environment variables globally
    ConfigModule.forRoot({ isGlobal: true }),

    // ✅ Connect to MongoDB
    MongooseModule.forRoot(process.env.MONGODB_URI || ''),

    // ✅ Register Todo feature module
    TodoModule,
  ],
  controllers: [AppController],  // Root controller for "/"
  providers: [AppService],       // Root service for health/info
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  async onModuleInit() {
    // ✅ Log when MongoDB connects
    mongoose.connection.once('open', () => {
      this.logger.log('✅ MongoDB Connected Successfully');
    });

    // ❌ Log if MongoDB fails to connect
    mongoose.connection.on('error', (err) => {
      this.logger.error(`❌ MongoDB Connection Error: ${err.message}`);
    });
  }
}
