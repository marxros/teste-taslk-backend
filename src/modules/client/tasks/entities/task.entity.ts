import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { ObjectType, Field, ID } from '@nestjs/graphql';



import { TaskPriority, TaskStatus } from '../interfaces/task.interface';

@ObjectType()
@Entity('tasks')
export class TaskEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  name: string;









  @Field({ nullable: true })
  @Column('text', { nullable: true })
  description: string;

  @Field(() => TaskStatus)
  @Column({ type: 'varchar', default: TaskStatus.PENDING, nullable: false })
  status: TaskStatus;

  @Field(() => TaskPriority)
  @Column({ type: 'varchar', default: TaskPriority.MEDIUM, nullable: false })
  priority: TaskPriority;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  @Field({ nullable: true })
  @DeleteDateColumn({ nullable: true })
  deletedAt?: Date;
}
