abstract class Logger {
    abstract log(message: string): void;
    printDate() {
        this.log(new Date().toISOString());
    }
}

class AppLogger extends Logger {
    log(message: string): void {
        console.log(message);
    }

    logWithDate(message: string): void {
        this.printDate();
        this.log(message);
    }
}

const logger = new AppLogger();

logger.logWithDate('info');