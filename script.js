function formatList() {
  shoppingList = ["apple", "banana", "orange", "grape"]; // List of items in my store
  console.log("Original list:", shoppingList); //Show my store

  shoppingList.push("milk"); // Add one item to here
  console.log("After adding items:", shoppingList); // Add one item to here

  //Removing the first item from the list
  let firstItem = shoppingList.shift();
  console.log("Removed first item:", firstItem);

  // Display the total number of items
  console.log("Total number of items is ", shoppingList.length);

  // Loop through the list and print each item with its position

  for (let i = 0; i < shoppingList.length; i++) {
    console.log(`${i + 1} is ${shoppingList[i]}`);

    document.getElementById("display-shoppingList").innerHTML += ` <td>${
      i + 1
    }</id><td>${shoppingList[i]}</td>`;
  }
}


