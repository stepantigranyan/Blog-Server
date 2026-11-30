import { UserAttributes } from "@models/user.model.js";

export default class UserDto {
    readonly id: string;
    readonly name: string;
    readonly email: string;

    constructor(data: UserAttributes) {
        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
    }
}