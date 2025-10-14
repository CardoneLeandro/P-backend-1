import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRepository } from './repositories/user.repository';
import { IUser } from './interfaces/user.interface';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async create(createUserDto: CreateUserDto): Promise<IUser> {
    const newUser:IUser = await this.userRepository.create(createUserDto)
    return newUser
  }

  async publicSerch(id:string) {
    const user = await this.userRepository.findById(id)
    const {email, fullname, ...rest} = user
  return { email, fullname }
  }
}
