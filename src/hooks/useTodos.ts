import axios from "axios";
import { useEffect, useState } from "react";

export const useTodos = (n: number) => {
	const [todos, setTodo] = useState<TodoProps[]>([]);
	const [loading, setLoading] = useState(false);
	useEffect(() => {
		setLoading(true);
		const value = setInterval(() => {
			axios
				.get("http://localhost:3000/list/todo")
				.then((res) => {
					setTimeout(() => {
						setTodo(res.data.Todos);
						setLoading(false);
					}, 3000);
					console.log(res.data.Todos);
				})
				.catch((err) => {
					console.log("Error while Fetching Data from the DB", err);
				});
		}, n * 1000);
		axios
			.get("http://localhost:3000/list/todo")
			.then((res) => {
				setTimeout(() => {
					setTodo(res.data.Todos);
					setLoading(false);
				}, 3000);
				console.log(res.data.Todos);
			})
			.catch((err) => {
				console.log("Error while Fetching Data from the DB", err);
			});
		// .finally(() => {
		// });

		//CleanUp Logic
		return () => {
			clearInterval(value);
		};
	}, [n]);
	return { todos, loading };
};
