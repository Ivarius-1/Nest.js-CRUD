import { Injectable, NotFoundException } from '@nestjs/common';
import { NotFoundError } from 'rxjs';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {

private tasks = [
    {
        id: 1,
        title: 'Task 1',
        isCompleted: false,
    },
    {
        id: 2,
        title: 'Task 2',
        isCompleted: false,
    },
];

    findAll() {
        return this.tasks; // возвращаем в сервисе массив
    }   

    findById(id: number) {
        const task = this.tasks.find((task) => task.id === id);

        if (!task) {
            throw new NotFoundException('Task not found'); //возвращается 404
        }

        return task;
    }

    create(dto: CreateTaskDto){
        const { title } = dto; //указываем что мы из дто забираем поле title

        const newTask = {
            id: this.tasks.length + 1,
            title, // поэтому здесь можно ничего не ставить
            isCompleted: false,
        }
 
        this.tasks.push(newTask);

        return this.tasks
    }

    update(id: number, dto: UpdateTaskDto){ //обновляем задачу по id
        const { title, isCompleted } = dto; // прописываем что мы забираем из дто чтобы сократить код 
       
        const task = this.findById(id); //пользуемся логикой поиска id которая была описана выше 

        task.title = title;
        task.isCompleted = isCompleted;

        return task;
    }

    patchUpdate(id: number, dto: Partial<UpdateTaskDto>) {
        const task = this.findById(id);

        Object.assign(task, dto);

        return task
    }

    deleteTask(id:number){
        const task = this.findById(id);

        this.tasks = this.tasks.filter((t) => t.id !== task.id); // удаляем задачу из массива

        return task
    }
    }
