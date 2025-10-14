import {Prop, Schema, SchemaFactory} from '@nestjs/mongoose'
import {IUser} from '../interfaces/user.interface'
import { UserRoles } from '../../../common/enums/roles.enum'
import { Status } from 'src/common/enums/status.enum'

@Schema({timestamps: true})
export class User implements IUser {
    @Prop({ required: true, unique: true})
    email: string

    @Prop({ required: true})
    password: string

    @Prop({ required: true})
    fullname: string

    @Prop({ required: true, enum: UserRoles, default: UserRoles.USER})
    role: UserRoles

    @Prop({required: true, enum: Status, default: Status.ACTIVE})
    status: Status

    @Prop()
    createdAt?: Date

    @Prop()
    updatedAt?: Date

}

export const UserSchema = SchemaFactory.createForClass(User)