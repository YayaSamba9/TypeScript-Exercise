let myName: string = 'Yahya Samba';
let myAge : number = 27;
let isStudent: boolean = false;

function displayInfo():string {
    if(isStudent){
        return ("My Name is "+ myName + " I'm "+ myAge + " years old" +  " and I'm student" );
    }
    else {
        return ("My Name is "+ myName + " I'm "+ myAge+ " years old");
    }
}

displayInfo()
