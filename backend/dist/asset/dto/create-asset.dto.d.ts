import { AssetCategory } from '../asset.entity';
export declare class CreateAssetDto {
    asset_name: string;
    stock_quantity: number;
    category: AssetCategory;
}
