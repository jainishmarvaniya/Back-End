import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentModule } from './student/student.module';
import { Student } from './student/entities/student.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [ StudentModule,TypeOrmModule.forRoot({
          type: 'mysql',
          host:"localhost",
          database:"users_db",
          username:"root",
          password:"jainish12345",
          port:3306,
          entities:[Student],
          synchronize:true,

  }),StudentModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
