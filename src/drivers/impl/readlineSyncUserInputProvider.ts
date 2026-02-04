import * as readlineSync from 'readline-sync';
import { UserInputProvider } from '../userInputProvider';

export class ReadlineSyncUserInputProvider implements UserInputProvider {
  questionInt(prompt: string, options?: { defaultInput?: string }): number {
    return readlineSync.questionInt(prompt, options);
  }

  question(prompt: string, options?: { defaultInput?: string }): string {
    return readlineSync.question(prompt, options);
  }
}
