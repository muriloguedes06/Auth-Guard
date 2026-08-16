import { Controller, Body, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    async create(
        @Body('username') username: string,
        @Body('lastname') lastname: string,
        @Body('email') email: string,
        @Body('password') password: string,
    ) {
        return await this.authService.register(username, lastname, email, password);
    }

    @Post('login')
    async login(
        @Body('email') email: string,
        @Body('password') password: string
    ) {
        return await this.authService.login(email, password);
    }
}
