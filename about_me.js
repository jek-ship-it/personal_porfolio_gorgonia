document.getElementById("edit-btn").addEventListener("click", function () {
  const paragraph = document.getElementById("editable-paragraph");
  const newText = prompt("Edit text:", paragraph.textContent);
  if (newText !== null) {
    paragraph.textContent = newText;
  }
});


