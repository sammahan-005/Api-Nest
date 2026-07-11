import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import type {Prisma, Role} from '@prisma/client'


@Injectable()
export class UserappService {

  constructor(private readonly databaseService: DatabaseService){}
  create( CreateUser: Prisma.UserCreateInput) {
    return this.databaseService.user.create({data: CreateUser});
  }

  findAll(role?: string) {
    if(role){
      return this.databaseService.user.findMany({where:{role:role.toUpperCase() as Role}});
    }
    return this.databaseService.user.findMany();
  }

  findOne(id: number) {
    return this.databaseService.user.findUnique({where:{id}});
  }

  update(id: number, updatedUser: Prisma.UserUpdateInput) {
    return this.databaseService.user.update({where:{id}, data:updatedUser});
  }

  remove(id: number) {
    return this.databaseService.user.delete({where:{id}});
  }
}
