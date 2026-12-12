import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { StuService } from './stu.service';
import { CreateStuDto } from './dto/create-stu.dto';
import { UpdateStuDto } from './dto/update-stu.dto';

@Controller('stu')
export class StuController {
  constructor(private readonly stuService: StuService) {}
  @Post()
  create(@Body() createStuDto: CreateStuDto) {
    return "This action adds a new stu";
  }

  @Get()
  findAll() {
    return "This action returns all stu";
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return "This action returns a single stu with id: " + id;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateStuDto: UpdateStuDto) {
    return "This action updates a single stu with id: " + id;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return "This action removes a single stu with id: " + id;
  }
}
