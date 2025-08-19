function x(){
    var a = 7;
    function y(){
        console.log(a);
    }
    y();
}

x(); 

// it returns 7 because the inner function first tries to find 7 inside its scope ,
// if it is unable to find then it will try to find it in its lexical scope

//:: so closure is a func bind with its lexical environment


function x(){
    var a = 7;
    function y(){
        console.log(a);
    }
    return y;
}

var z = x();
console.log(z); // returns function y(){console.log(a);}
z(); // returns 7

// this y function remembers its lexical environment and hence can access a

function x(){
    var a = 1;
    function y(){
        var b = 2;
        function z(){
            console.log(a,b);   
        }
        z();
    }
    y();

}

x();   // returns 1,2

