import { IsEnum, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { AssetCategory } from '../asset.entity';

export class CreateAssetDto {
  @IsString()
  @IsNotEmpty()
  asset_name: string;

  @IsInt()
  @Min(0)
  stock_quantity: number;

  @IsEnum(AssetCategory, {
    message: 'category harus salah satu dari: Consumable, Non-Consumable',
  })
  category: AssetCategory;
}
