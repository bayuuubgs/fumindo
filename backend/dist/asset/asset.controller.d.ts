import { AssetService } from './asset.service';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
export declare class AssetController {
    private readonly assetService;
    constructor(assetService: AssetService);
    create(createAssetDto: CreateAssetDto): Promise<import("./asset.entity").Asset>;
    findAll(): Promise<import("./asset.entity").Asset[]>;
    findOne(id: number): Promise<import("./asset.entity").Asset>;
    update(id: number, updateAssetDto: UpdateAssetDto): Promise<import("./asset.entity").Asset>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
