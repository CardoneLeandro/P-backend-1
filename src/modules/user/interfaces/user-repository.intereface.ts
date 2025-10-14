import { CreateUserDto } from "../dto/create-user.dto";
import { IUser } from "./user.interface";

export interface IUserRepository {
    create(createUserDto: CreateUserDto): Promise<IUser>
    findByEmail(email: string): Promise<IUser>
    findById(id: string): Promise<IUser>
    update(id: string, updateUserDto: any): Promise<IUser>
    remove(id: string): Promise<IUser>
}