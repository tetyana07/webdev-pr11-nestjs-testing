import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('gadgets')
export class GadgetEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('float')
  price: number;

  // Обсяг оперативної пам'яті в ГБ
  @Column('int')
  ramGb: number;

  @Column({ nullable: true })
  description?: string;
}
