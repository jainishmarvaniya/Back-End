import { Module } from '@nestjs/common';
import { StuService } from './stu.service';
import { StuController } from './stu.controller';

@Module({
  controllers: [StuController],
  providers: [StuService],
})
export class StuModule {}
