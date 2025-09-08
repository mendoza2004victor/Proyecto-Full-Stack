import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Tour {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  destino: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column('decimal', { default: 0 })
  precio: number;

  @Column({ type: 'date' })
  fecha_inicio: string;
}
