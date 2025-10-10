function x(){
    var i = 1;
    setTimeout(function() {
        console.log(i);
    }, 3000);
    console.log("ey");
}

x();

// output: ey then after 3 seconds 1
// func inside set timout forms a closure and remebers the reference to i 

function x(){

    for(var i=1;i<=5;i++){
        setTimeout(function() {
            console.log(i);
        }, i*1000);
    }
    console.log("ey");
}

x();

// output: ey then 6 6 6 6 6
// this loop runs a func inside set timout forms a closure and remebers the reference to i
// and points to the same Reference to i,so by the time callback func runs the value of i is 6 

// a very quick way to fix this is by just using let

// let has a block scope so for each and every loop iteration ,
// i is a new variable which forms a closure with the func 


function x(){

    for(var i=1;i<=5;i++){
        function close(i){

            setTimeout(function() {
                console.log(i);
            }, i*1000);
        }
        close(i);
    }
    console.log("heyyyy");      
}

x();

// so we created a new copy of i everytime settimeout was called which solved the problem 