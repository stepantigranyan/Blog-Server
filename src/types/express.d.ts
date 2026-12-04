import UserTokenDto from "@/dtos/user.dto.js";

declare global {
    namespace Express {
        interface Request {
            user: UserTokenDto;
        }
    }
}