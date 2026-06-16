import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { User } from '../users/user.entity';

export interface PublicServiceView {
  id: number;
  title: string;
  category: string;
  description: string;
  price: number;
  providerName: string;
}

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private serviceRepository: Repository<Service>,
  ) {}

  async create(dto: CreateServiceDto, provider: User): Promise<Service> {
    const service = this.serviceRepository.create({
      title: dto.title,
      category: dto.category,
      description: dto.description,
      price: dto.price,
      provider,
    });

    return this.serviceRepository.save(service);
  }

  async findAll(): Promise<PublicServiceView[]> {
    const services = await this.serviceRepository.find({
      relations: ['provider'],
      order: { id: 'ASC' },
    });

    return services.map((service) => ({
      id: service.id,
      title: service.title,
      category: service.category,
      description: service.description,
      price: Number(service.price),
      providerName: service.provider.name,
    }));
  }
}
