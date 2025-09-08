import { DataSource } from 'typeorm';
import { User } from './users/user.entity';
import * as bcrypt from 'bcrypt';

export async function seed(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(User);
  const user = await userRepo.findOne({ where: { email: 'admin@demo.com' } });
  if (!user) {
    const pwd = await bcrypt.hash('123456', 10);
    const admin = userRepo.create({ nombre: 'Admin', email: 'admin@demo.com', password: pwd });
    await userRepo.save(admin);
    console.log('Usuario demo creado: admin@demo.com / 123456');
  }
}
