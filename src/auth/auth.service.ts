import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

// Для навчальної роботи користувачі зберігаються прямо в коді
const USERS = [{ username: 'admin', password: 'admin123' }];

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(dto: LoginDto) {
    const user = USERS.find(
      (u) => u.username === dto.username && u.password === dto.password,
    );
    if (!user) {
      throw new UnauthorizedException('Невірний логін або пароль');
    }

    const token = await this.jwtService.signAsync({
      sub: user.username,
      username: user.username,
    });
    return { access_token: token };
  }
}
