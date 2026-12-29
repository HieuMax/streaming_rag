import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class AuthDto {
    @IsEmail()
    @ApiProperty({ required: true, format: 'email' })
    readonly email: string

    @IsString()
    @IsNotEmpty()
    @ApiProperty({ required: true, type: 'string', format: 'password' })
    readonly password: string
}
