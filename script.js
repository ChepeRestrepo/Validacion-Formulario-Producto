function showError(id) {
  const input = document.querySelector(id);
  input.classList.add("error");
}

function removeError(id) {
  const input = document.querySelector(id);
  input.classList.remove("error");
}

function checkQuantity() {
  const input = document.querySelector("#quantity");
  if (input.value > 0) {
    return true;
  }
}

function checkColor() {
  const input = document.querySelector("#color");
  if (input.value === "--") {
    return false;
  } else {
    return true;
  }
}

function checkState() {
  const input = document.querySelector("#state");
  if (input.value.length === 2) {
    return true;
  } else {
    return false;
  }
}

function checkForm() {
  if (!checkQuantity()) {
    showError("#quantity");
  } else {
    removeError("#quantity");
  }
  if (!checkColor()) {
    showError("#color");
  } else {
    removeError("#color");
  }
  if (!checkState()) {
    showError("#state");
  } else {
    removeError("#state");
  }

  if (checkQuantity() && checkColor() && checkState()) {
    document.querySelector("#status").classList.remove("hidden");
  }
}
