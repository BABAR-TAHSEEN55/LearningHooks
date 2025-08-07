import { useState, useEffect } from "react";

export const useInterval = (n: number) => {
	const [count, setCount] = useState(0);
	const HandleCount = () => {
		setCount((c) => c + 1);
	};
	useEffect(() => {
		const value = setInterval(() => {
			HandleCount();
		}, n * 1000);
		return () => {
			clearInterval(value);
		};
	}, [n]);
	return count;
};
