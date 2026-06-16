import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly usersService: UsersService) {}

  async onModuleInit(): Promise<void> {
    const count = await this.usersService.count();

    if (count > 0) {
      this.logger.log('Seed omitido: ya habían usuarios en la base de datos');
      return;
    }

    await this.usersService.create({
      email: 'joana@yahoo.com',
      name: 'Joana Pérez',
      password: '123456',
    });

    await this.usersService.create({
      email: 'emanuel@gmail.com',
      name: 'Emanuel Rodríguez',
      password: '123456',
    });

    this.logger.log('Seed hecho: 2 freelancers creados');
  }
}
