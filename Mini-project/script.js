console.log("Testing");
const welcomeForm = document.getElementById("favdate-form");
const favdateInput = document.querySelector("#favdate-input");
const welcomeMessage = document.querySelector("#perfect-choice-message");

function perfectChoiceMessage(day) {
  return `${day} is your perfect choice.`;
}
function handleWelcomeSubmit(event) {
  // by default all forms they perform an action
  event.preventDefault();

  console.log("hope the day shows correctly");
  const favdate = favdateInput.value.trim();

  if (favdate === "") {
    welcomeMessage.textContent = "Enter a day as deadline";
    return;
  }

  welcomeMessage.textContent = perfectChoiceMessage(favdate);
}

welcomeForm.addEventListener("submit", handleWelcomeSubmit);