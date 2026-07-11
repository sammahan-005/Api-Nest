import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'types/usersType';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';


@Injectable()
export class UsersService {
    private users: User[] = [   
        { id: 1, name: 'John', email: 'john.doe@example.com', role: 'admin' },
        { id: 2, name: 'Jane', email: 'jane.doe@example.com', role: 'user' },
        { id: 3, name: 'Bob', email: 'bob.smith@example.com', role: 'user' },
        { id: 4, name: 'Alice', email: 'alice.smith@example.com', role: 'admin' },
        { id: 5, name: 'James', email: 'james.wilson@example.com', role: 'user' },
    ];

    findAll(): User[] {
        return this.users;
    }

    findOne(id: number): User {
        const user = this.users.find(user => user.id === id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    create(user: CreateUserDto): User {
        const id = this.users.length + 1;
        const newUser = { ...user, id: Number(id) };
        this.users.push(newUser);
        return newUser;
    }

    update(id: number, user: UpdateUserDto): User {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new Error('User not found');
        }
        this.users[userIndex] = { ...this.users[userIndex], ...user };
        return this.users[userIndex];
    }

    delete(id: number): string {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new Error('User not found');
        }
        this.users = this.users.filter(user => user.id !== id);
        return 'User deleted successfully';
    }
    


}
