import { Injectable } from '@nestjs/common';
import { CreateStuDto } from './dto/create-stu.dto';
import { UpdateStuDto } from './dto/update-stu.dto';

@Injectable()
export class StuService {
  create(createStuDto: CreateStuDto) {
    return 'This action adds a new stu';
  }

  findAll() {
    return `This action returns all stu`;
  }

  findOne(id: number) {
    return `This action returns a #${id} stu`;
  }

  update(id: number, updateStuDto: UpdateStuDto) {
    return `This action updates a #${id} stu`;
  }

  remove(id: number) {
    return `This action removes a #${id} stu`;
  }
}
