import { useState, useEffect } from "react";

const useTypingSpeed = (prompt: string) => {
	const [userInput, setUserInput] = useState("");
	const [startTime, setStartTime] = useState<number | null>(null);
	const [wpm, setWpm] = useState(0);
	const [isComplete, setIsComplete] = useState(false);

	useEffect(() => {
		if (userInput.length === 1 && !startTime) {
			setStartTime(Date.now());
		}

		if (userInput === prompt) {
			if (startTime) {
				const elapsedTime = (Date.now() - startTime) / 1000 / 60; // in minutes
				const wordCount = prompt.split(" ").length;
				setWpm(Math.round(wordCount / elapsedTime));
				setIsComplete(true);
			}
		}
	}, [userInput, prompt, startTime]);

	return { userInput, setUserInput, wpm, isComplete };
};

export default useTypingSpeed;
