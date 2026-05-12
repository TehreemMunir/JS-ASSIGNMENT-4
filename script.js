// 1. Declare 3 variables in one statement
var var1, var2, var3;

// 2. Examples (Comments for reference)
// Legal: myVar, $price, _score, user1, first_name
// Illegal: 1stValue, my-var, var, my variable, user#

// 3. Display rules in the browser
var content = document.getElementById("content");

content.innerHTML = `
    <h1>Rules for naming JS variables</h1>
    <p>Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariable</p>
    <p>Variables must begin with a letter, $ or _. For example: _name, $name, or name</p>
    <p>Variable names are case sensitive</p>
    <p>Variable names should not be JavaScript keywords</p>
`;