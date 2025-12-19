//
//  Clear the inputs
//
function clearInput() {

 // TODO 
firstNameInput.value = ""; 
lastNameInput.value = "";
provinceDropDown.selectedIndex = 0;
genderRadios.forEach(radio => radio.checked = false);
skillsCheckboxes.forEach(checkbox => checkbox.checked = false);
commentTextArea.value = "";
}

//
//  Get the input and create a new row on the table
//
function onAddUser(event) {
  event.preventDefault();

  // TODO Create a row
const row = document.createElement("tr");
  ;
  // TODO Add the first name to the row
const firstName = firstNameInput.value.trim();
  // TODO Add the last name to the row
const lastName = lastNameInput.value.trim();
  // TODO Add the province to the row
const province = provinceDropDown.value;
  // TODO Add the gender to the row
const gender = [...genderRadios].find(radio => radio.checked)?.value;
  // TODO Add the skills  to the row
const skills = [...skillsCheckboxes].filter(checkbox => checkbox.checked).map(checkbox => checkbox.value).join(", ");
  // TODO Add the comment to the row
const comment = commentTextArea.value.trim();
  // TODO Add TR to tbody
table.appendChild(newRow);
  // TODO Clear inputs
clearInput();
// Validate input (optional)
if (!firstName || !lastName) {
    alert("Please enter both first name and last name.");
    return;
}

// Create a new row and populate it with user data
const newRow = document.createElement("tr");
newRow.innerHTML = `
    <td>${firstName}</td>
    <td>${lastName}</td>
    <td>${province}</td>
    <td>${gender}</td>
    <td>${skills}</td>
    <td>${comment}</td>
`;

// Append the new row to the table
table.appendChild(newRow);

// Clear input fields after adding user
clearInput();

}

// Main
const firstNameInput = document.querySelector("#firstname");
const lastNameInput = document.querySelector("#lastname");
const provinceDropDown = document.querySelector("#province");
const genderRadios = document.querySelectorAll('input[type="radio"]');    // This will return a collection of DOM elements
const skillsCheckboxes = document.querySelectorAll(".skill");             // This will return a collection of DOM elements
const commentTextArea = document.querySelector("#comment");

const table = document.querySelector("tbody");
const submitButton = document.querySelector("button");

submitButton.addEventListener("click", onAddUser);
