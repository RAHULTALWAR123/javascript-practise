let name = {
    first:"John",
    last:"Doe",
    printName : function(){
        console.log(this.first + " " + this.last);
    }
}

name.printName();  // John Doe

let name2 = {
    first:"Jane",
    last:"Doe",
}

name.printName.call(name2);  // Jane Doe

// more used way below


let nameX = {
    first:"John",
    last:"Doe",
}
let printName = function(hometown, state){
    console.log(this.first + " " + this.last + " from " + hometown + " " + state);
}

printName.call(nameX, "New York", "NY");
printName.call(name2, "Blow City", "BJ");

// for apply ------

printName.apply(nameX, ["New York", "NY"]);
printName.apply(name2, ["Blow City", "BJ"]);


// for bind ------

let myName = printName.bind(nameX, "New York", "NY");
myName(); 