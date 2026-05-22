const textareaEl = document.querySelector('.textarea');
const words = document.querySelector('.state_number--words');
const twitter = document.querySelector('.state_number--twitter');
const facebook = document.querySelector('.state_number--facebook');
const chars = document.querySelector('.state_number--characters');

textareaEl.addEventListener('input', function () {
    if (textareaEl.value.includes('<script>')){
        alert("wrong input")
        textareaEl.value = textareaEl.value.replace("<script>","")
    }
    let numberOfWords = textareaEl.value.split(" ").length;
    words.textContent = numberOfWords
    if (textareaEl.value.length === 0) {
        numberOfWords = 0
    }
    const numberOfChars = textareaEl.value.length;
    const numberOfTwitter = 280 - numberOfChars;
    const numberOfFaceBook = 2200 - numberOfChars;
    if (numberOfTwitter < 0) {
        twitter.classList.add("twitter")
    }
    else {
        twitter.classList.remove("twitter")
    }
    if (numberOfFaceBook < 0) {
        facebook.classList.add("twitter")
    }
    else {
        facebook.classList.remove("twitter")
    }
    chars.textContent = numberOfChars;
    twitter.textContent = numberOfTwitter;
    facebook.textContent = numberOfFaceBook;
})