import { UserAttributes } from "@models/user.model.js";

export default class UserDto {
    readonly id: string;
    readonly username: string;
    readonly email: string;

    constructor(data: UserAttributes) {
        this.id = data.id;
        this.username = data.username;
        this.email = data.email;
    }
}