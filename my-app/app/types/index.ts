export type TypingSpeedHook = {
	userInput: string;
	setUserInput: (input: string) => void;
	wpm: number;
	isComplete: boolean;
};
