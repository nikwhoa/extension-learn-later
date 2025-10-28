function loadWords() {
  const textList = document.getElementById("textList");
  textList.innerHTML = "";

  chrome.storage.local.get("selectedText", function (data) {
    const selectedText = data.selectedText;
    if (data.selectedText) {
      for (const text of selectedText) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.className = "word-text";
        span.textContent = text;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function () {
          deleteWord(text);
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        textList.appendChild(li);
      }
    }
  });
}

function deleteWord(wordToDelete) {
  chrome.storage.local.get("selectedText", function (data) {
    const selectedText = data.selectedText || [];
    const updatedText = selectedText.filter(word => word !== wordToDelete);

    chrome.storage.local.set({ selectedText: updatedText }, function () {
      loadWords();
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  loadWords();
});

document.getElementById("clear").addEventListener("click", function () {
  chrome.storage.local.remove("selectedText", function () {
    loadWords();
  });
});

document.getElementById("copy").addEventListener("click", function () {
  const textList = document.getElementById("textList");
  const textArray = Array.from(textList.children).map((li) => li.querySelector('.word-text').textContent);
  const text = textArray.join("\n");

  navigator.clipboard.writeText(text).then(() => {
    console.log("Text copied to clipboard");
  });
});
