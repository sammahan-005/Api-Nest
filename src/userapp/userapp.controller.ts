import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, BadRequestException, Query, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { UserappService } from './userapp.service';
import type { Prisma } from '@prisma/client';
import { error } from 'console';



@Controller('userapp')
export class UserappController {
  constructor(private readonly userappService: UserappService) {}

  @Post()
  @HttpCode(201)
  create(@Body() createuser: Prisma.UserCreateInput) {
    const user = this.userappService.create(createuser);
    if (!user) {
      throw new BadRequestException("Failed to create user");
    }
    return user;
  }

  @Get()
  @HttpCode(200)
  findAll(@Query('role') role?: string) {
    const user=this.userappService.findAll(role);
    if (!user) {
      throw new BadRequestException("Failed to find user");
    }
    return user;
  }

  @Get(':id')
  @HttpCode(200)
  findOne(@Param('id', ParseIntPipe) id: number) {
    const user=this.userappService.findOne(id);
    if (!user) {
      throw new NotFoundException("Failed to find user");
    }
    return user;
  }

  @Patch(':id')
  @HttpCode(200)
  update(@Param('id', ParseIntPipe) id: number, @Body() updatedUser: Prisma.UserUpdateInput ) {
    const user=this.userappService.update(id, updatedUser);
    if (!user) {
      throw new NotFoundException("Failed to update user");
    }
    return user;
  }

  @Delete(':id')
  @HttpCode(200)
  remove(@Param('id', ParseIntPipe) id: number) {
    const user=this.userappService.remove(id);
    if (!user) {
      throw new NotFoundException("Failed to delete user");
    }
    return user; 
  }
}

