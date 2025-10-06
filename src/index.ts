import { Source } from "./types/source";
import { FileOutputDriver } from "./drivers/fileOutputDriver";

console.log("starting");
const outputDirectory = './output';

(async () => {
    const source: Source = 'Beatport';
    const driver = new FileOutputDriver(source, outputDirectory);
    await driver.drive();
})();
