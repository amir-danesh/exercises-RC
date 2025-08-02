type TodoStatus = 'done' | 'todo';

interface ToDo {
	id: number;
	title: string;
	status: TodoStatus;
}

class ToDoList<T extends ToDo> {
	private todoList: T[] = [];
	private todoId: number = 1;

	public getTasks(): T[] {
		return this.todoList;
	}

	public addTask(todo: Omit<T, 'id' | 'status'>): T {
		const newTask: T = {
			...todo,
			id: this.todoId++,
			status: 'todo'
		} as T;
		this.todoList.push(newTask);
		return newTask;
	}

	public removeTaskById(id: number): T[] {
		const filter: T[] = this.todoList.filter((todo) => todo.id !== id);
		this.todoList = [ ...filter ];
		return this.todoList;
	}

	public changeTaskStatus(id: number): T[] {
		const index: number = this.todoList.findIndex((todo) => todo.id === id);
		this.todoList[index].status = this.todoList[index].status === 'todo' ? 'done' : 'todo';
		return this.todoList;
	}

	public filterTask(filter: Partial<T>): T[] {
		const result: T[] = this.todoList.filter((todo) =>
			Object.entries(filter).every(([ key, value ]) => todo[key].includes(value))
		);
		return result;
	}

	public searchByTitle(keyword: string): T[] {
		const search: T[] = this.todoList.filter((todo) => todo.title.includes(keyword));
		return search;
	}
}

/**********usage**********/
const myTasks = new ToDoList<ToDo>();

myTasks.addTask({ title: 'test1' });
myTasks.addTask({ title: 'test2' });
myTasks.addTask({ title: 'test3' });
myTasks.addTask({ title: 'test4' });
console.log(myTasks.getTasks());

myTasks.removeTaskById(2);
console.log('delete task: ', myTasks.getTasks());

myTasks.changeTaskStatus(1);
console.log('change status: ', myTasks.getTasks());

const filter = myTasks.filterTask({ status: 'done' });
console.log('filter :', filter);

const search = myTasks.searchByTitle('test22');
console.log('search :', search);
