import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Tour } from './tour.entity';

@Injectable()
export class ToursService {
  constructor(@InjectRepository(Tour) private repo: Repository<Tour>) {}

  create(data: Partial<Tour>) { return this.repo.save(this.repo.create(data)); }
  findAll() { return this.repo.find(); }
  findOne(id: number) { return this.repo.findOneBy({ id }); }
  async update(id: number, data: Partial<Tour>) {
    await this.repo.update(id, data);
    return this.findOne(id);
  }
  remove(id: number) { return this.repo.delete(id); }
}
