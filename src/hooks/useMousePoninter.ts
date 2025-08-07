import { useState, useEffect } from "react";

export const useMousePointer = () => {
	const [positon, setPosition] = useState({ x: 0, y: 0 });
	const HandleMouse = (e: any) => {
		setPosition({ x: e.clientX, y: e.clientY });
	};
	useEffect(() => {
		window.addEventListener("mousemove", HandleMouse);
		return () => {
			window.removeEventListener("mousemove", HandleMouse);
		};
	}, []);
};
