import React, { useRef, useEffect } from "react";
import useTypingSpeed from "../src/hooks/useTypingSpeed";

const TypingTest: React.FC = () => {
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const prompt = "The quick brown fox jumps over the lazy dog";
	const { userInput, setUserInput, wpm, isComplete } = useTypingSpeed(prompt);

	useEffect(() => {
		if (textareaRef.current) {
			textareaRef.current.focus();
		}
	}, []);

	return (
		<div>
			<p>{prompt}</p>
			<textarea
				ref={textareaRef}
				value={userInput}
				onChange={(e) => setUserInput(e.target.value)}
				placeholder="Start typing here..."
				rows={5}
				cols={50}
			/>
			{isComplete && <p>Your typing speed is {wpm} WPM.</p>}
		</div>
	);
};

export default TypingTest;
