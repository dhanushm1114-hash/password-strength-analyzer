// ==========================================
// PASSWORD STRENGTH ANALYZER
// ==========================================


// Get elements from the webpage

const passwordInput =
    document.getElementById("password");

const strengthText =
    document.getElementById("strengthText");

const strengthProgress =
    document.getElementById("strengthProgress");

const lengthRequirement =
    document.getElementById("lengthRequirement");

const uppercaseRequirement =
    document.getElementById("uppercaseRequirement");

const lowercaseRequirement =
    document.getElementById("lowercaseRequirement");

const numberRequirement =
    document.getElementById("numberRequirement");

const specialRequirement =
    document.getElementById("specialRequirement");

const suggestionList =
    document.getElementById("suggestionList");

const togglePassword =
    document.getElementById("togglePassword");

const generateButton =
    document.getElementById("generatePassword");

const copyButton =
    document.getElementById("copyPassword");


// ==========================================
// COMMON PASSWORD LIST
// ==========================================

const commonPasswords = [

    "password",
    "123456",
    "12345678",
    "123456789",
    "qwerty",
    "abc123",
    "password123",
    "admin",
    "welcome",
    "letmein",
    "iloveyou",
    "monkey",
    "dragon",
    "football",
    "login",
    "passw0rd"

];


// ==========================================
// PASSWORD INPUT EVENT
// ==========================================

passwordInput.addEventListener(
    "input",
    analyzePassword
);


// ==========================================
// MAIN PASSWORD ANALYZER
// ==========================================

function analyzePassword() {

    const password =
        passwordInput.value;


    // Check if password is common

    const isCommonPassword =
        commonPasswords.includes(
            password.toLowerCase()
        );


    // Check repeated characters
    // Example: aaa, 111, $$$

    const hasRepeatedCharacters =
        /(.)\1\1/.test(password);


    // Check simple sequences
    // Example: 1234, abcd, qwer

    const hasSimpleSequence =
        /1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer/i.test(
            password
        );


    // ======================================
    // BASIC REQUIREMENTS
    // ======================================

    const hasLength =
        password.length >= 12;


    const hasUppercase =
        /[A-Z]/.test(password);


    const hasLowercase =
        /[a-z]/.test(password);


    const hasNumber =
        /[0-9]/.test(password);


    const hasSpecial =
        /[^A-Za-z0-9]/.test(password);


    // ======================================
    // CALCULATE SCORE
    // ======================================

    let score = 0;


    if (hasLength) {

        score++;

    }


    if (hasUppercase) {

        score++;

    }


    if (hasLowercase) {

        score++;

    }


    if (hasNumber) {

        score++;

    }


    if (hasSpecial) {

        score++;

    }


    // Common passwords are extremely weak

    if (isCommonPassword) {

        score = 0;

    }


    // Reduce score for repeated characters

    if (hasRepeatedCharacters) {

        score = Math.max(
            0,
            score - 1
        );

    }


    // Reduce score for simple sequences

    if (hasSimpleSequence) {

        score = Math.max(
            0,
            score - 1
        );

    }


    // ======================================
    // UPDATE REQUIREMENTS
    // ======================================

    updateRequirement(
        lengthRequirement,
        hasLength
    );


    updateRequirement(
        uppercaseRequirement,
        hasUppercase
    );


    updateRequirement(
        lowercaseRequirement,
        hasLowercase
    );


    updateRequirement(
        numberRequirement,
        hasNumber
    );


    updateRequirement(
        specialRequirement,
        hasSpecial
    );


    // ======================================
    // UPDATE STRENGTH
    // ======================================

    updateStrength(score);


    // ======================================
    // UPDATE SUGGESTIONS
    // ======================================

    updateSuggestions(

        hasLength,

        hasUppercase,

        hasLowercase,

        hasNumber,

        hasSpecial,

        isCommonPassword,

        hasRepeatedCharacters,

        hasSimpleSequence

    );

}


// ==========================================
// UPDATE REQUIREMENT CHECKMARKS
// ==========================================

function updateRequirement(
    element,
    passed
) {

    const icon =
        element.querySelector(
            "span:first-child"
        );


    if (passed) {

        icon.textContent = "✓";

        element.style.color =
            "#ffffff";

    } else {

        icon.textContent = "○";

        element.style.color =
            "#888888";

    }

}


// ==========================================
// UPDATE PASSWORD STRENGTH
// ==========================================

function updateStrength(score) {

    let strength =
        "Not Checked";

    let width =
        "0%";


    if (score === 0) {

        strength =
            passwordInput.value === ""
                ? "Not Checked"
                : "Very Weak";

        width = "0%";

    }


    else if (score === 1) {

        strength =
            "Very Weak";

        width = "20%";

    }


    else if (score === 2) {

        strength =
            "Weak";

        width = "40%";

    }


    else if (score === 3) {

        strength =
            "Medium";

        width = "60%";

    }


    else if (score === 4) {

        strength =
            "Strong";

        width = "80%";

    }


    else if (score === 5) {

        strength =
            "Very Strong";

        width = "100%";

    }


    strengthText.textContent =
        strength;


    strengthProgress.style.width =
        width;

}


// ==========================================
// UPDATE SUGGESTIONS
// ==========================================

function updateSuggestions(

    hasLength,

    hasUppercase,

    hasLowercase,

    hasNumber,

    hasSpecial,

    isCommonPassword,

    hasRepeatedCharacters,

    hasSimpleSequence

) {

    suggestionList.innerHTML = "";


    // Common password warning

    if (isCommonPassword) {

        addSuggestion(
            "⚠ This is a commonly used password. Choose a more unique password."
        );

    }


    // Repeated character warning

    if (hasRepeatedCharacters) {

        addSuggestion(
            "Avoid using the same character three or more times in a row."
        );

    }


    // Simple sequence warning

    if (hasSimpleSequence) {

        addSuggestion(
            "Avoid simple sequences such as 1234, abcd, or qwer."
        );

    }


    // Length suggestion

    if (!hasLength) {

        addSuggestion(
            "Use at least 12 characters."
        );

    }


    // Uppercase suggestion

    if (!hasUppercase) {

        addSuggestion(
            "Add an uppercase letter."
        );

    }


    // Lowercase suggestion

    if (!hasLowercase) {

        addSuggestion(
            "Add a lowercase letter."
        );

    }


    // Number suggestion

    if (!hasNumber) {

        addSuggestion(
            "Add a number."
        );

    }


    // Special character suggestion

    if (!hasSpecial) {

        addSuggestion(
            "Add a special character."
        );

    }


    // Strong password message

    if (

        hasLength &&

        hasUppercase &&

        hasLowercase &&

        hasNumber &&

        hasSpecial &&

        !isCommonPassword &&

        !hasRepeatedCharacters &&

        !hasSimpleSequence

    ) {

        addSuggestion(
            "✓ Great! Your password meets the basic security requirements."
        );

    }

}


// ==========================================
// ADD SUGGESTION
// ==========================================

function addSuggestion(text) {

    const li =
        document.createElement("li");


    li.textContent =
        text;


    suggestionList.appendChild(
        li
    );

}


// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

togglePassword.addEventListener(
    "click",
    function () {

        if (
            passwordInput.type ===
            "password"
        ) {

            passwordInput.type =
                "text";

            togglePassword.textContent =
                "Hide";

        }

        else {

            passwordInput.type =
                "password";

            togglePassword.textContent =
                "Show";

        }

    }
);


// ==========================================
// GENERATE STRONG PASSWORD
// ==========================================

generateButton.addEventListener(
    "click",
    function () {


        const uppercase =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


        const lowercase =
            "abcdefghijklmnopqrstuvwxyz";


        const numbers =
            "0123456789";


        const special =
            "!@#$%^&*";


        const allCharacters =
            uppercase +
            lowercase +
            numbers +
            special;


        let password = "";


        // Guarantee at least one
        // character from every category

        password +=
            uppercase[
                Math.floor(
                    Math.random() *
                    uppercase.length
                )
            ];


        password +=
            lowercase[
                Math.floor(
                    Math.random() *
                    lowercase.length
                )
            ];


        password +=
            numbers[
                Math.floor(
                    Math.random() *
                    numbers.length
                )
            ];


        password +=
            special[
                Math.floor(
                    Math.random() *
                    special.length
                )
            ];


        // Add additional characters

        for (
            let i = 4;
            i < 16;
            i++
        ) {

            password +=
                allCharacters[
                    Math.floor(
                        Math.random() *
                        allCharacters.length
                    )
                ];

        }


        // Put generated password
        // into the input field

        passwordInput.value =
            password;


        // Analyze generated password

        analyzePassword();

    }
);


// ==========================================
// COPY PASSWORD
// ==========================================

copyButton.addEventListener(
    "click",
    async function () {


        const password =
            passwordInput.value;


        // Check if password exists

        if (password === "") {

            copyButton.textContent =
                "Enter a password first";


            setTimeout(
                function () {

                    copyButton.textContent =
                        "Copy Password";

                },
                1500
            );


            return;

        }


        try {

            await navigator.clipboard.writeText(
                password
            );


            copyButton.textContent =
                "Copied!";


            setTimeout(
                function () {

                    copyButton.textContent =
                        "Copy Password";

                },
                1500
            );

        }


        catch (error) {

            copyButton.textContent =
                "Copy failed";


            setTimeout(
                function () {

                    copyButton.textContent =
                        "Copy Password";

                },
                1500
            );

        }

    }
);