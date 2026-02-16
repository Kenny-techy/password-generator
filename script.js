// Get DOM elements 
const passwordInput = document.getElementById("password-input");
const generateBtn = document.getElementById("generate-btn");
const checkboxes = document.querySelectorAll("input[type='checkbox']");
const passwordLengthInput = document.getElementById("length");
const copyIcon = document.querySelector(".bx-copy")

// Function to generate password
function generatePassword(includeUppercase, includeLowercase, includeNumbers, includeSymbols, length = 12) {
  // Character sets
  const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+-=[]{}|;:'\",.<>?/`~";

  // Build allowed characters based on user selection
  let allowedChars = "";

  // Stores the generated password
  let password = "";

  // Append selected character sets to allowedChars
  allowedChars += includeUppercase ? uppercaseLetters : "";
  allowedChars += includeLowercase ? lowercaseLetters : "";
  allowedChars += includeNumbers ? numbers : "";
  allowedChars += includeSymbols ? symbols : "";

  // If no character sets are selected, alert the user and return an empty string (end function)
  if (!allowedChars) {
    alert("Please select at least one checkbox!");
    return "";
  }

  // Generate password by randomly selecting characters from allowedChars
  for (let i = 0; i < length; i++) {
    // Generate a random index to pick a character
    let randomIndex = Math.floor(Math.random() * allowedChars.length);
    // Append the character at the random index to the password
    password += allowedChars.substring(randomIndex, randomIndex + 1);
  }

  // Return the generated password
  return password;
}

// Function to copy password to clipboard
function copyPassword() {
  // Do nothing if password input is empty
  if (passwordInput.value === "") return;

  // Select the password text and copy it to clipboard
  passwordInput.select();
  navigator.clipboard.writeText(passwordInput.value);

  // Change copy icon to check icon temporarily
  copyIcon.className = "bx bx-check bx-sm";
  copyIcon.style.color = "rgb(61, 61, 61, .8)";
  setTimeout(() => { // Revert back to copy icon after 2 seconds
    copyIcon.className = "bx bx-copy bx-sm";
    copyIcon.style.color = "rgb(61, 61, 61, 0.8)";
  }, 2000);
}

// Event listener for generate button
generateBtn.addEventListener("click", () => {

  // Get checkbox values from user selection
  let includeUppercase = document.getElementById("uppercase").checked;
  let includeLowercase = document.getElementById("lowercase").checked;
  let includeNumbers = document.getElementById("numbers").checked;
  let includeSymbols = document.getElementById("symbols").checked;

  // Get desired password length
  const passwordLength = passwordLengthInput.value;

  // Generate password
  const password = generatePassword(includeUppercase, includeLowercase, includeNumbers, includeSymbols, passwordLength);

  // Display generated password in input field
  passwordInput.value = password;
});

// Event listener for copy icon
copyIcon.addEventListener("click", copyPassword);