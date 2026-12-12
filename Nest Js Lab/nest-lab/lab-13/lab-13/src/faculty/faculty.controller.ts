import { Controller, Get, Body, Post, Param, Patch, Delete } from '@nestjs/common';
import { FacultyService } from './faculty.service';

@Controller('faculty')
export class FacultyController {
    constructor(private readonly FacultyService: FacultyService) {}

    @Get('getall')
    findall():string{
        return this.FacultyService.findAll();
    }

  @Get(':id')
  findOne(@Param('id') id: string): string {
    return this.FacultyService.findOne(id);
  }

  @Post()
  insert(@Body() body: Record<string, unknown>): string {
    return this.FacultyService.insert(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>): string {
    return this.FacultyService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string): string {
    return this.FacultyService.delete(id);
  }
}
