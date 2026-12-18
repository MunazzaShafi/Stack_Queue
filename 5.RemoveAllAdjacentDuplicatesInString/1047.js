/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicates = function(s) {
    let Stack=[];
    for(let char of s){
        if(Stack.length>0 && Math.abs(Stack[Stack.length-1].charCodeAt(0)- char.charCodeAt(0)) == 0)
                        Stack.pop();
        else 
        Stack.push(char);

        
    }
    return Stack.join("");
    
};