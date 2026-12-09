console.log("Testing");

// This are the selectors
const welcomeForm = document.getElementById("welcome-form");
const nicknameInput = document.querySelector("#nickname-input");
const welcomeMessage = document.querySelector("#welcome-message");

function getWelcomeMessage(nickname) {
  return "Welcome to the hub, " + nickname + ".";
}

function handleWelcomeSubmit(event) {
  event.preventDefault();

  console.log("this is for the TESTS.md file");

  const nickname = nicknameInput.value.trim();

  if (nickname === "") {
    welcomeMessage.textContent = "Type a name you prefer.";
    return;
  }

  welcomeMessage.textContent = getWelcomeMessage(nickname);
}

welcomeForm.addEventListener("submit", handleWelcomeSubmit);
