export declare enum AssetCategory {
    CONSUMABLE = "Consumable",
    NON_CONSUMABLE = "Non-Consumable"
}
export declare class Asset {
    asset_id: number;
    asset_name: string;
    stock_quantity: number;
    category: AssetCategory;
}
