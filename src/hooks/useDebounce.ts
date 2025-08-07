import { useState, useEffect } from "react";

export const useDebounce = (value, timout) => {
	const [Debouncedvalue, setDebouncedvalue] = useState(0);
	useEffect(() => {
			const TimerReset = setTimeout(() => {
			setDebouncedvalue(value);
		}, timout);
		return () => {
			clearInterval(TimerReset);
		};
	}, [value, timout]);

	return Debouncedvalue;
};
