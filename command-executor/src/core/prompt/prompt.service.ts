import inquirer from 'inquirer';
import type {PromptType} from "./promt.types.js";

export class PromptService {
    public async input<T>(message: string, type: PromptType) {
        const { result } = await inquirer.prompt<{ result: T }>([{
            type,
            name: 'result',
            message
        }]);
        return result;
    }
}