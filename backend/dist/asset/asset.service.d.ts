import { Repository } from 'typeorm';
import { Asset } from './asset.entity';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
export declare class AssetService {
    private readonly assetRepository;
    constructor(assetRepository: Repository<Asset>);
    create(createAssetDto: CreateAssetDto): Promise<Asset>;
    findAll(): Promise<Asset[]>;
    findOne(id: number): Promise<Asset>;
    update(id: number, updateAssetDto: UpdateAssetDto): Promise<Asset>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
