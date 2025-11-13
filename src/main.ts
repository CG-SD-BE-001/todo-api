import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import mongoose from 'mongoose';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const port = process.env.PORT;
  const mongoUri = process.env.MONGODB_URI;

  if (!port) {
    throw new Error('❌ PORT is not defined in .env file');
  }

  if (!mongoUri) {
    throw new Error('❌ MONGODB_URI is not defined in .env file');
  }

  // ✅ Manual MongoDB connection with explicit try/catch
  try {
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('❌ MongoDB Connection Failed:', error.message);
    process.exit(1); // stop app if DB fails to connect
  }

  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}`);
}

bootstrap();
