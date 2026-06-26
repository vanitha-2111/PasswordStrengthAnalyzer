function analyzePassword() {

    let password = document.getElementById("password").value;

    let score = 0;
    let suggestions = [];

    // Length check
    if(password.length >= 8){
        score++;
    } else {
        suggestions.push("Use at least 8 characters");
    }

    // Uppercase
    if(/[A-Z]/.test(password)){
        score++;
    } else {
        suggestions.push("Add uppercase letters");
    }

    // Lowercase
    if(/[a-z]/.test(password)){
        score++;
    } else {
        suggestions.push("Add lowercase letters");
    }

    // Number
    if(/[0-9]/.test(password)){
        score++;
    } else {
        suggestions.push("Add numbers");
    }

    // Special character
    if(/[!@#$%^&*(),.?":{}|<>]/.test(password)){
        score++;
    } else {
        suggestions.push("Add special characters");
    }

    // Repeated character check
    if(/(.)\1{2,}/.test(password)){
        suggestions.push("Avoid repeated characters");
        score--;
    }

    let strength = "";

    if(score <= 2){
        strength = "Weak 🔴";
    }
    else if(score <=4){
        strength = "Medium 🟡";
    }
    else{
        strength = "Strong 🟢";
    }

    document.getElementById("result").innerHTML=
    "Password Strength: " + strength;

    if(suggestions.length>0){
        document.getElementById("suggestion").innerHTML=
        "<b>Suggestions:</b><br>"+ suggestions.join("<br>");
    }
    else{
        document.getElementById("suggestion").innerHTML=
        "Excellent password!";
    }
}