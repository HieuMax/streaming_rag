import { Body, Controller, Get, HttpCode } from "@nestjs/common";
import { UserService } from "../services/user.service.js";

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get('me')
    @HttpCode(200)
    async getMe(@Body() body: { "email": string }) {
        return await this.userService.getMeByEmail(body.email)
    }
}