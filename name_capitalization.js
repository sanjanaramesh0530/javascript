var name1 = prompt("Enter your name");

var first_letter = name1.slice(0, 1);
first_letter = first_letter.toUpperCase();

var rest = name1.slice(1);

alert("Your name is " + first_letter + rest);