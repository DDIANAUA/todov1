export const setTodoToLocalStorage = (key, value) => {
	localStorage.setItem(key, JSON.stringify(value));
};

export const getTodoFromLocalStorage = key => {
	return JSON.parse(localStorage.getItem(key)) || [];
};
export const getDateRepresentation = date => {
	return Intl.DateTimeFormat('uk-UA', {
		day: 'numeric',
		month: 'numeric',
		year: 'numeric',
	}).format(date);
};
