import { Controller, Get, Post, Patch, Delete, Body, Param, HttpCode, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import type { User } from '../../types/usersType';
import { UpdateUserDto } from './dto/update-user.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { ParseIntPipe } from '@nestjs/common';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    @HttpCode(200) 
    findAll(): User[] {
        return this.usersService.findAll();
    }

    @Get()
    @HttpCode(200)
    findAllWithQuery(
        @Query('page') page: number,
        @Query('limit') limit: number,
        @Query('search') search: string,
        @Query('sort') sort: string,
        @Query('order') order: string,
    ) : string{
        return `Page: ${page}, Limit: ${limit}, Search: ${search}, Sort: ${sort}, Order: ${order}`;
    }

    @Get(':id')
    @HttpCode(200)
    findOne(@Param('id', ParseIntPipe) id: number): User {
        return this.usersService.findOne(id);
    }

    @Post()
    @HttpCode(201)
    create(@Body() user: CreateUserDto): User {
        return this.usersService.create(user);
    }

    @Patch(':id')
    @HttpCode(200)
    update(@Param('id', ParseIntPipe) id: number, @Body() user: UpdateUserDto): User {
        return this.usersService.update(id, user);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number): string {
        return this.usersService.delete(id);
    }
}
