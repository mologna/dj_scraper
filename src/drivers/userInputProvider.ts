export interface UserInputProvider {
  questionInt(prompt: string, options?: { defaultInput?: string }): number;
  question(prompt: string, options?: { defaultInput?: string }): string;
}
