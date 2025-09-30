// Toggle light/dark theme
function changeTheme() {
  document.body.classList.toggle('dark');
}

// Form submission handler
function handleSubmit(event) {
  event.preventDefault();
  alert("Thank you for your message, " + document.getElementById('name').value + "!");
  // Reset form
  event.target.reset();
  return false;
}
