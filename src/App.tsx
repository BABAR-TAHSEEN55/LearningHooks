//NOTE : Whenever a component mounts ,unmounts there are termed as Life Cycles events
//TODO : Import all the hooks
import { useEffect, useState } from "react";
import { useTodos } from "./hooks/useTodos";
import { useIsOnline } from "./hooks/useIsOnline";
import { useInterval } from "./hooks/useInterval";
import { useDebounce } from "./hooks/useDebounce";

interface TodoProps {
	Deadline: string;
	desc: string;
	id?: number;
}
//Might a better approach by giving the setInteravl(fn,timout)

const useMousePointer = () => {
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

const App = () => {
	const [value, setValue] = useState("");
	const DebouncedValue = useDebounce(value, 500);
	useEffect(() => {
		//Stimulate a Backend Call
	}, [DebouncedValue]);
	// If the value of n is constant then there is no need to have clean up function but if it then you gotta if not otherwise it would create 2 intervals
	// const
	// const count = useInterval(1);
	// const Online = useIsOnline();
	// console.log("What am I ", Online);
	// const { todos, loading } = useTodos(20);
	return (
		// <div>
		// 	{!loading ? (
		// 		<div>
		// 			{todos.map((todo) => (
		// 				// <p key={index}>{todo.description}</p>
		// 				// <p key={todo.id}>{todo.desc}</p>
		// 				<Track key={todo.id} Deadline={todo.Deadline} desc={todo.desc} />
		// 			))}
		// 		</div>
		// 	) : (
		// 		<p>Loading...</p>
		// 	)}
		// 	<p>{count}</p>
		// </div>
		<div className="bg-red-200">
			Debounced Value :{DebouncedValue}
			<input type="text" onChange={(e) => setValue(e.target.value)} />
		</div>
	);
	// const [render, setRender] = useState(true);
	// useEffect(() => {
	// 	setTimeout(() => {
	// 		setRender(false);
	// 	}, 3000);
	// }, []);
	// return <div className="">{render ? <MyComponent /> : <div>Random Div</div>}</div>;
};
export default App;
const Track = ({ Deadline, desc }: TodoProps) => {
	return (
		<div>
			<p>{desc}</p>
			<p>{Deadline}</p>
		</div>
	);
};

const MyComponent = () => {
	const [Name, setName] = useState("");
	useEffect(() => {
		console.error("Component Mounted");
		console.log("Name Changes : ", Name);
		// setName("Hola");

		return () => {
			console.log("CleanUp Performed");
		};
	}, [Name]);
	return (
		<div className="bg-red-200 place-content-center min-h-screen">
			<input
				// onChange={Name}
				onChange={(e) => setName(e.target.value)}
			/>
			<p>{Name}</p>
		</div>
	);
};
