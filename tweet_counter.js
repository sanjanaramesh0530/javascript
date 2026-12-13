var tweet = prompt("Enter your tweet");

alert(
    "You have written " + tweet.length +
    " characters. You have " +
    (150 - tweet.length) +
    " characters remaining."
);