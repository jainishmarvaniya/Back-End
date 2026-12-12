import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsController } from './students/students.controller';
import { StuModule } from './stu/stu.module';
import { DecoratorController } from './decorator/decorator.controller';
import { FacultyService } from './faculty/faculty.service';
import { FacultyModule } from './faculty/faculty.module';

@Module({
  imports: [StuModule, FacultyModule],
  controllers: [AppController, StudentsController, DecoratorController],
  providers: [AppService, FacultyService],
})
export class AppModule {}
