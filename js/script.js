const password = document.querySelector(".password p");
const randomPasswordButton = document.querySelector(".randomPasswordButton");
const password_copy = document.querySelector(".password_copy");

const digitArray = [
  "0","1","A","B","2","3","C","#","a","4","b","o","@","%","D","E","c","F","G","H","I",
  "J","K","L","M","N","P","Q","R","S","T","U","V","W","X","Y","Z"
];

randomPasswordButton.addEventListener("click", generatePassword);

function generatePassword() {
  let randomPassword = [];
  for (let i = 0; i < 12; i++) {
    const index = Math.floor(Math.random() * digitArray.length);
    randomPassword.push(digitArray[index]);
  }

  password.textContent = randomPassword.join("");

  // Optional: copy to clipboard automatically
  navigator.clipboard.writeText(password.textContent)
    .then(() => console.log("Password copied automatically!"))
    .catch((error) => console.log(error.message));
}

password_copy.addEventListener("click", () => copypassword(password.textContent));

function copypassword(text) {
  navigator.clipboard.writeText(text)
    .then(() => console.log("Copied text!"))
    .catch((error) => console.log(error.message));

  password_copy.textContent = "Copied!";
  setTimeout(() => {
    password_copy.textContent = "Copy";
  }, 2000);
}
