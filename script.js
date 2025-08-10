//Constants
const input = document.querySelector('#item-input');
const form = document.querySelector('#item-form');
const itemsList = document.querySelector('.items');
const clearBtn = document.querySelector('#clear');
const filter = document.querySelector('.filter');

function addItemToDOM(item) {
	// Create list item
	if (item === '') return;
	const li = document.createElement('li');
	li.appendChild(document.createTextNode(item));

	const button = createButton('remove-item btn-link text-red');
	li.appendChild(button);

	// Add li to the DOM
	itemsList.appendChild(li);
}

function createButton(classes) {
	const button = document.createElement('button');
	button.className = classes;
	const icon = createIcon('fa-solid fa-xmark');
	button.appendChild(icon);
	return button;
}

function createIcon(classes) {
	const icon = document.createElement('i');
	icon.className = classes;
	return icon;
}

function checkUI() {
	const items = itemsList.querySelectorAll('li');
	if (items.length === 0) {
		filter.style.display = 'none';
		clearBtn.style.display = 'none';
	} else {
		filter.style.display = 'block';
		clearBtn.style.display = 'block';
	}
}

function getItemsFromStorage() {
	let itemsFromStorage;

	if (localStorage.getItem('items') === null) {
		console.log(typeof localStorage.getItem('items'), 1);
		itemsFromStorage = [];
	} else {
		console.log(typeof localStorage.getItem('items'), 2);
		itemsFromStorage = JSON.parse(localStorage.getItem('items'));
	}

	return itemsFromStorage;
}

function addItemToStorage(item) {
	let itemsInStorage = getItemsFromStorage();
	itemsInStorage.push(item);
	localStorage.setItem('items', JSON.stringify(itemsInStorage));
}

function displayItems() {
	const itemsFromStorage = getItemsFromStorage();
	itemsFromStorage.forEach(item => addItemToDOM(item));
	checkUI();
}

function deleteItems(itemToBeDeleted) {
	const itemsFromStorage = getItemsFromStorage();
	console.log(itemsFromStorage);
	itemsFromStorage.forEach((item, index) => {
		if (item === itemToBeDeleted) itemsFromStorage.splice(index, 1);
	});
	localStorage.setItem('items', JSON.stringify(itemsFromStorage));
	checkUI();
}

function deleteAllItems() {
	let itemsFromStorage = getItemsFromStorage();
	itemsFromStorage = [];
	localStorage.setItem('items', JSON.stringify(itemsFromStorage));
}
// Event Listeners
form.addEventListener('submit', e => {
	e.preventDefault();
	if (input.value === '') {
		alert('Please add item name!');
		return;
	}
	addItemToDOM(input.value);
	addItemToStorage(input.value);
	input.value = '';
	checkUI();
});

itemsList.addEventListener('click', e => {
	if (e.target.parentElement.classList.contains('remove-item')) {
		e.target.parentElement.parentElement.remove();
		const itemToBeDeleted = e.target.parentElement.parentElement.innerText;
		checkUI();
		deleteItems(itemToBeDeleted);
	}
});

clearBtn.addEventListener('click', () => {
	while (itemsList.firstChild) {
		itemsList.firstChild.remove();
	}
	checkUI();
	deleteAllItems();
});

filter.addEventListener('input', e => {
	const filterText = e.target.value.toLocaleLowerCase();
	let items = itemsList.querySelectorAll('li');

	items.forEach(item => {
		const itemName = item.innerText.toLocaleLowerCase();
		if (!itemName.includes(filterText)) item.style.display = 'none';
		else item.style.display = 'flex';
	});
});

document.addEventListener('DOMContentLoaded', displayItems);
checkUI();
