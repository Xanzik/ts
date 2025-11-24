import type {IStreamLogger} from "../handlers/stream-logger.interface.js";
import type {ChildProcessWithoutNullStreams} from "node:child_process";
import type {ICommandExec} from "./command.types.js";

export abstract class CommandExecutor<Input> {
    protected constructor(private logger: IStreamLogger) {}
    protected abstract prompt(): Promise<Input>;
    protected abstract build(input: Input): ICommandExec;
    protected abstract spawn(command: ICommandExec): ChildProcessWithoutNullStreams;
    protected abstract processStream(stream: ChildProcessWithoutNullStreams, logger: IStreamLogger): void;
    public async execute(...args: any[]) {
        const input = await this.prompt();
        const command = this.build(input);
        const stream = this.spawn(command);
        this.processStream(stream, this.logger);
    }
}