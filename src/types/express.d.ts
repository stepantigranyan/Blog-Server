import UserDto from "@/dtos/user.dto.js";

declare global {
    namespace Express {
        interface Request {
            user: UserDto;
        }
    }
}