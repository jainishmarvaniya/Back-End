import { Controller } from '@nestjs/common';
import { Get } from '@nestjs/common'; 

@Controller('students')
export class StudentsController {
    @Get()
    findAll():string{
        return 'This action returns all students';
    }
}
