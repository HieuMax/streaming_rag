import { BadRequestException, Body, Controller, HttpCode, HttpException, Post, UnauthorizedException } from "@nestjs/common";
import { Public } from "@nestjs/authentication";
import { AuthDto } from "../dto/auth.dto.js";
import { AuthService } from "../services/auth.service.js";

@Public()
@Controller('auth')
export class AuthController{
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    @HttpCode(200)
    async login(@Body() authDto: AuthDto) {
        const result = await this.authService.login(authDto)

        if(!result) {
            throw new UnauthorizedException("Email or password is not correct")
        }

        return result
    }

    @Post('regist')
    @HttpCode(200)
    async register(@Body() authDto: AuthDto) {
        const result = await this.authService.register(authDto)
        if (!result) {
            throw new BadRequestException("Email already exists!")
        }

        return { email: result.email, role: result.role }
    }
}
