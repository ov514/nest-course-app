import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello NestJS';
  }
  getName(): string {
    return 'Oliver';
  }

  getJson() {
    return {
      name: 'oliver',
      lastname: 'kmkl',
      age: 39,
    };
  }
}
