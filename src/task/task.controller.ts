import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { TaskService } from './task.service';
import { title } from 'process';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get('all')
  findAll() {
      return this.taskService.findAll(); // возвращаем сервс из контроллера
    }
  

  @Get('by-id/:id')
  findById(@Param('id') id: string) { 
    return this.taskService.findById(Number(id)) //чтобы обернуть айди в число пользуемся класом
  }

  @Post()
  create(@Body() dto: CreateTaskDto){ //чтобы вытащить тело запроса используем декоратор @Body
    return this.taskService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    return this.taskService.update(+id, dto); // чтобы обернуть айди в число пользуемся  плюсом
  }

  @Patch(':id') // позволяет обновить конкретную строчку в записи а не всю
  patchUpdate(@Param('id') id: string, @Body() dto: Partial<UpdateTaskDto>) {
    return this.taskService.patchUpdate(+id, dto); // чтобы обернуть айди в число пользуемся  плюсом
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.taskService.deleteTask(+id);
  }
  }
