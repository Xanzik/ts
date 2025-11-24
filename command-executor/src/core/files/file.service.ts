import { join, dirname, isAbsolute } from 'path';
import {promises} from "node:fs";

export class FileService {
    private async isExists(path: string): Promise<boolean> {
        try {
            await promises.stat(path);
            return true;
        } catch (err) {
            return false;
        }
    }

    public getFilePath(path: string, name: string, ext: string): string {
        if(!isAbsolute(path)) {
            path = join(__dirname + '/' + path);
        }
        return join(dirname(path) + '/' + name + '.' + ext);
    }

    async deleteFileIfExists(path: string){
        if(await this.isExists(path)) {
            await promises.unlink(path);
        }
    }
}