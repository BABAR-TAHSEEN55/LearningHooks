import { useState, useEffect } from "react";

export const useIsOnline = () => {
	const [Online, setOnline] = useState(window.navigator.onLine);
	useEffect(() => {
		window.addEventListener("online", () => {
			setOnline(true);
		});
		window.addEventListener("offline", () => {
			setOnline(false);
		});
		return () => {
			window.removeEventListener("online", () => console.log("Removed"));
			window.removeEventListener("offline", () => console.log("Removed"));
		};
	}, []);

	return Online;
};
