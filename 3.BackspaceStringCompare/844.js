var backspaceCompare = function(s, t) {
    function processString(Str)
    {
        let Stack =[];
        for(char of Str){
            if(char =="#"){
                if(Stack.length >0){
                    Stack.pop();
                }
                
            }
            else
            Stack.push(char);
        }
        return Stack;
    }
    let result1 = processString(s);
    let result2 = processString(t);

    let Final1= result1.join('')
    let Final2= result2.join('')

    if(Final1 == Final2){
        return true;
    }
    else
    return false;
};