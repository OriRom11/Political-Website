function validateForm() {
    let x1 = document.forms["contactForm"]["name"].value;
    if (x1 == "") {
        alert("Name must be filled in");
        return false;
    }
}
function getRadioValue(radio) {
    alert("You selected " + radio.value);
}
function getCheckboxClick(checkbox) {
    alert("You selected " + checkbox.value);
} 
function getMenuSelection(menu) {
    alert("You selected " + menu.value)
}
function getTextboxEntry(textbox) {
    alert("You entered " + textbox.value)
}