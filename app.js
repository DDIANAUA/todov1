'use strict';

import {
	setTodoToLocalStorage,
	getTodoFromLocalStorage,
	getDateRepresentation,
} from './utils.js';
import { newTodoItemTemplate } from './functions.js';

const formElement = document.querySelector('#todo-form');
const inputElement = formElement.querySelector('input');
const todoListElement = document.querySelector('#todo-list');
const searchInputElement = document.querySelector('#search-input');

const KEY = 'todoUserList';
const todoList = getTodoFromLocalStorage(KEY);
let filtered = [];
renderTodos(todoList);

formElement.addEventListener('submit', e => {
	e.preventDefault();
	searchInputElement.value = '';
	const inputValue = inputElement.value.trim();
	if (inputValue) {
		const newTodoItem = {
			id: String(Date.now()),
			isDone: false,
			text: inputValue,
			date: getDateRepresentation(new Date()),
		};
		todoList.push(newTodoItem);
		setTodoToLocalStorage(KEY, todoList);
		inputElement.value = '';
		renderTodos(todoList);
	}
});
// change checkbox
todoListElement.addEventListener('change', function (event) {
	const target = event.target;
	const parentLiTarget = target.closest('li[data-id]');
	const targetIndex = parentLiTarget.dataset.id;
	const neededItem = todoList.find(value => value.id === targetIndex);
	neededItem.isDone = !neededItem.isDone;
	setTodoToLocalStorage(KEY, todoList);
	renderTodos(todoList);
});

// delete item
todoListElement.addEventListener('click', function (event) {
	const target = event.target.closest('button');
	if (target) {
		const index = target.closest('li').dataset.id;
		const findedItem = todoList.find(value => value.id === index);
		const neededItem = todoList.indexOf(findedItem);
		todoList.splice(neededItem, 1);
		renderTodos(todoList);
		setTodoToLocalStorage(KEY, todoList);
	}
});
searchInputElement.addEventListener('input', function (event) {
	const target = event.target;
	const inputValue = target.value.trim();
	if (inputValue) {
		console.log(inputValue);
		filtered = todoList.filter(value =>
			value.text.toLowerCase().includes(inputValue.toLowerCase()),
		);
		console.log(filtered);
		renderTodos(filtered);
	} else {
		renderTodos(todoList);
	}
});

function renderTodos(list) {
	todoListElement.innerHTML = '';

	if (list.length === 0) {
		const emptyMsg = document.createElement('div');
		emptyMsg.className = 'empty-state';
		emptyMsg.textContent = 'Ваш список порожній. Час відпочити! ☕';
		todoListElement.append(emptyMsg);
		return;
	}
	todoListElement.innerHTML = '';
	for (const todo of list) {
		todoListElement.append(newTodoItemTemplate(todo));
	}
}
