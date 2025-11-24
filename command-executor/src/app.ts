import {ConsoleLogger} from "./out/console-logger/console-logger.js";
import {FfmpegExecutor} from "./commands/ffmpeg/ffmpeg.executor.js";

export class App {
    async run() {
        new FfmpegExecutor(ConsoleLogger.getInstance()).execute();
    }
}

const app = new App();

app.run();