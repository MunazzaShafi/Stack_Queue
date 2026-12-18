
/**
 * @param {string} s
 * @return {string}
 */
var makeGood = function(s) {
    let Stack = [];

    for (let char of s) {

        if (Stack.length > 0 &&
            Math.abs(Stack[Stack.length - 1].charCodeAt(0) - char.charCodeAt(0)) === 32) {

            Stack.pop();
        }
        else {
            Stack.push(char);
        }
    }

    return Stack.join("");
};
