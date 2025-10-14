import { UserRoles } from "src/common/enums/roles.enum";
import { Status } from "src/common/enums/status.enum";

export interface IUser {
    email: string;
    password: string;
    fullname: string;
    role: UserRoles;
    status: Status
    createdAt?: Date;
    updatedAt?: Date;
}