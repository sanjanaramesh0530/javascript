function isLeap(y) {

    if (y % 4 === 0) {
        if (y % 100 !== 0) {
            return "Leap year";
        }
        else {
            if (y % 400 === 0) {
                return "Leap year";
            }
            else {
                return "Not a leap year";
            }
        }
    }
    else {
        return "Not a leap year";
    }
}

console.log(isLeap(2400));
