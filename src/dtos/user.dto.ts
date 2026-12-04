import { UserAttributes } from "@models/user.model.js";

export class UserTokenDto {
    readonly id: string;
    readonly username: string;
    readonly email: string;

    constructor(data: UserAttributes) {
        this.id = data.id;
        this.username = data.username;
        this.email = data.email;
    }
}

export class UserInfoDto {
    readonly id: string;
    readonly username: string;
    readonly email: string;
    readonly createdAt: string;

    constructor(data: UserAttributes) {
        this.id = data.id;
        this.username = data.username;
        this.email = data.email;
        this.createdAt = data.createdAt;
    }
}