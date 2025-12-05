function alertBox() {
    alert("Hello, world!");
}

function biggerText() {
    document.getElementById("userInput").style.fontSize = "24pt";
}

function fancyCheck() {
    if (document.getElementById("fancyRadio").checked) {
        alertBox("FancyShmancy!");
        document.getElementById("userInput").style.fontWeight = "bold";
        document.getElementById("userInput").style.color = "blue";
        document.getElementById("userInput").style.textDecoration = "underline";
    } else {
        document.getElementById("userInput").style.fontWeight = "normal";
        document.getElementById("userInput").style.color = "black";
        document.getElementById("userInput").style.textDecoration = "none";
    }
}

function mooing() {
    let textArea = document.getElementById("userInput");
    let text = textArea.value.toUpperCase();

    let parts = text.split(".");
    
    for (let i = 0; i < parts.length; i++) {
        if (parts[i].trim().length > 0) {
            parts[i] = parts[i].trim() + "-MOO";
        }
    }

    textArea.value = parts.join(".");
}