var minRemoveToMakeValid = function(s) {

    let Stack = [];
    let result = s.split("");

    for (let i = 0; i < result.length; i++) {

        if (result[i] === '(') {
            Stack.push(i);
        }
        else if (result[i] === ')') {

            if (Stack.length > 0) {
                Stack.pop();
            }
            else {
                result[i] = "";
            }
        }
    }

    // Remove unmatched opening parentheses
    while (Stack.length > 0) {
        let index = Stack.pop();
        result[index] = "";
    }

    return result.join("");
};
