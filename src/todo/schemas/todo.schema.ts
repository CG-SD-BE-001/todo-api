// import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
// import { Document } from 'mongoose';

// export type TodoDocument = Todo & Document;

// // @Schema() decorator tells Nest that this is a MongoDB collection schema
// @Schema({ timestamps: true }) // adds createdAt / updatedAt automatically
// export class Todo {
//   @Prop({ required: true })
//   title: string;  // short title of the task

//   @Prop()
//   description?: string;  // optional details

//   @Prop({ default: false })
//   isCompleted: boolean;  // task status
// }

// // Create the Mongoose schema based on the class above
// export const TodoSchema = SchemaFactory.createForClass(Todo);
