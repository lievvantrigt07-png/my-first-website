import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './login.dto.js';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  login(data: LoginDto) {
    const expectedUsername = process.env.ADMIN_USERNAME;
    const expectedPassword = process.env.ADMIN_PASSWORD;

    if (!expectedUsername || !expectedPassword) {
      throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD are required.');
    }

    if (
      data.username !== expectedUsername ||
      data.password !== expectedPassword
    ) {
      throw new UnauthorizedException('Invalid username or password.');
    }

    const payload = {
      username: data.username,
      role: 'admin',
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
