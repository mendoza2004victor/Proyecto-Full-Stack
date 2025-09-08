import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ToursService } from './tours.service';
import { ToursController } from './tours.controller';
import { Tour } from './tour.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tour])], // <--- esto faltaba
  providers: [ToursService],
  controllers: [ToursController],
})
export class ToursModule {}
