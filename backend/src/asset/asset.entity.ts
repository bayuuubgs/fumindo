import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

export enum AssetCategory {
  CONSUMABLE = 'Consumable',
  NON_CONSUMABLE = 'Non-Consumable',
}

@Entity('asset')
export class Asset {
  @PrimaryGeneratedColumn()
  asset_id: number;

  @Column({ type: 'varchar', length: 255 })
  asset_name: string;

  @Column({ type: 'int', default: 0 })
  stock_quantity: number;

  @Column({
    type: 'enum',
    enum: AssetCategory,
  })
  category: AssetCategory;
}
