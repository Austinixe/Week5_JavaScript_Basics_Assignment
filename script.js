// ==========================
// PART 1: BASICS
// ==========================

// Variable declaration + conditionals
function checkAge() {
  let age = parseInt(document.getElementById("userAge").value);

  if (age >= 18) {
    document.getElementById("ageResult").textContent = "✅ You are an adult.";
  } else if (age > 0) {
    document.getElementById("ageResult").textContent = "👶 You are a minor.";
  } else {
    document.getElementById("ageResult").textContent = "⚠️ Please enter a valid age.";
  }
}

// ==========================
// PART 2: FUNCTIONS
// ==========================

// Function 1: Calculate total
function calculateTotal(quantity, price) {
  let total = quantity * price;
  document.getElementById("totalResult").textContent = `Total: $${total}`;
}

// Function 2: Format string
function greetUser(name) {
  return `Hello, ${name}! Welcome aboard 🚀`;
}
// Example usage in console:
console.log(greetUser("Austin"));

// ==========================
// PART 3: LOOPS
// ==========================

// Loop Example 1: Countdown using for loop
function countdown() {
  let list = document.getElementById("countdownList");
  list.innerHTML = ""; // clear before running again

  for (let i = 5; i >= 0; i--) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }
}

// Loop Example 2: Array iteration with forEach
let fruits = ["Apple", "Banana", "Orange"];
fruits.forEach(fruit => console.log(`I like ${fruit}`));

// ==========================
// PART 4: DOM MANIPULATION
// ==========================

// Example 1: Toggle visibility
document.getElementById("toggleBtn").addEventListener("click", function() {
  let msg = document.getElementById("message");
  msg.classList.toggle("hidden");
});

// Example 2: Add new list item from user input
document.getElementById("addItemBtn").addEventListener("click", function() {
  let inputValue = document.getElementById("itemInput").value; // get user input

  if (inputValue.trim() !== "") {
    let newItem = document.createElement("li");
    newItem.textContent = inputValue; // assign value to <li>
    document.getElementById("itemList").appendChild(newItem);

    console.log("Value of list item:", newItem.textContent); // show in console
    document.getElementById("itemInput").value = ""; // clear input after adding
  } else {
    alert("Please enter an item before adding.");
  }
});

// Example 3: Changing style via JS
document.body.style.backgroundColor = "#f9f9f9";
