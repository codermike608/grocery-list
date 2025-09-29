/* Lessons learned
  - querySelector or querySelectorAll
  - createElement + setAttribute + appendChild
  - set innerHTML to "" to clear an element
  - add deletion event listener when creating element
  - remove() to remove self from DOM
  - element.classList.contains/add/remove methods
  - splice() to remove elements from arrays
  - localStorage.setItem/getItem/removeItem()
  - JSON.stringify/parse()
 */

/* Features
  - DONE: Feature add - save grocery list in local storage
  - DONE: Feature add - strike through items
  - DONE: Feature add - remove all items 
  - DONE: Feature add - delete individual items
*/

// DOM elements
let groceryItem = document.querySelector(".grocery-item");
let groceryItems = document.querySelector(".grocery-items");
const addButton = document.querySelector(".add-item-btn");
const clearButton = document.querySelector(".clear-items-btn");
const saveButton = document.querySelector(".save-items-btn");

// JS representation of DOM grocery list
let groceryList = [];

// Check if local storage is available
function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === "QuotaExceededError" &&
      // acknowledge QuotaExceededError only if there's something already stored
      storage &&
      storage.length !== 0
    );
  }
}

// Retrieve items from localStorage
function loadItems() {
  let savedList;
  let parsedString;

  // Check for storage support/availability and a stored grocery list, create a list from stored list and display
  if (storageAvailable("localStorage") && localStorage.getItem("groceryList")) {
    try {
      savedList = localStorage.getItem("groceryList");
      parsedString = JSON.parse(savedList);

      parsedString.forEach(item => {
        groceryList.push(item);
      });

      createItem(groceryList);
      console.log("Loaded items from storage");
      } catch (e) {
        console.log("Unable to load from storage: " + e);
      }
  } else {
    console.log("Nothing to load from storage");
  }
}

document.addEventListener("DOMContentLoaded", loadItems);

// Store items in localStorage
function storeItems() {
  if (storageAvailable("localStorage") && groceryList.length > 0) {
    localStorage.setItem("groceryList", JSON.stringify(groceryList));
    console.log("Saved list to storage: " + groceryList);
  } else {
    console.log("Unable to save list");
  }
}

saveButton.addEventListener("click", storeItems);

function createListItem() {
  // Create new <li> with class and event listeners to strike through and delete
  const li = document.createElement("li");
  li.setAttribute('class', 'list-item');

  // Check for a class created in css and toggle between adding and removing when clicking <li>
  li.addEventListener("click", () => {
    if (li.classList.contains("list-item-completed")) {
      li.classList.remove("list-item-completed");
    } else {
      li.classList.add("list-item-completed");
    }
  });

  // Find element in JS list and remove if found then remove from DOM
  li.addEventListener("dblclick", (event) => {
    let index = groceryList.indexOf(event.target.innerHTML);
    if (index > -1) {
      groceryList.splice(index, 1);
    }
    li.remove();
  });

  return li;
}

function createItem(storageItems = null) {
  // Option 1: create list of <li> from storage items
  if (storageItems !== null) {
    for (let i = 0; i < storageItems.length; i++) {
      let li = createListItem();
      li.innerHTML = storageItems[i];
      groceryItems.appendChild(li);
    }
  // Option 2: user input => trim whitespace, add to JS list, append to DOM and clear input
  } else if (groceryItem.value.trim()) {
    let li = createListItem();
    groceryList.push(groceryItem.value.trim());
    li.innerHTML = groceryItem.value.trim();
    groceryItems.appendChild(li);
    groceryItem.value = "";
  }
}

// Add item when "add item" button is clicked or enter is pressed inside input field
addButton.addEventListener("click", createItem);
groceryItem.addEventListener("keydown", (event) => {
  if (event.code === "Enter") createItem();
});

function clearItems() {
  // Clear <ul> items, JavaScript list and localStorage if previous list saved
  groceryItems.innerHTML = "";
  groceryList.splice(0);
  if(storageAvailable("localStorage") && localStorage.getItem("groceryList")) {
    localStorage.removeItem("groceryList");
    console.log("Cleared list from storage");
  }
}

// Clear all items in list
clearButton.addEventListener("click", clearItems);