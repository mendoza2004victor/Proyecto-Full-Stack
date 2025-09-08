import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ToursModule } from './tours/tours.module';
import { User } from './users/user.entity';
import { Tour } from './tours/tour.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [User, Tour],
      synchronize: true, // solo desarrollo
    }),
    AuthModule,
    ToursModule,
  ],
})
export class AppModule {}
