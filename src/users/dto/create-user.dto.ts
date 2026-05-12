import { IsEmail, 
    IsEnum, 
    IsNotEmpty, 
    IsString,
    MaxLength,
    MinLength 
 } from "class-validator";


export class CreateUserDto {
    @IsString({message: 'Le nom doit etre une chaine de caractere'})
    @IsNotEmpty({message: 'Le nom est requis'})
    @MaxLength(10)
    @MinLength(2)
    name?: string;

    @IsEmail({}, {message: 'Le mail doit être valide'})
    @IsNotEmpty({message: 'Le mail est requis'})
    email?: string;

    @IsEnum(['admin', 'user'], {message: 'Le role doit etre admin ou user'})
    @IsNotEmpty({message: 'Le role est requis'})
    role?: 'admin' | 'user'
}