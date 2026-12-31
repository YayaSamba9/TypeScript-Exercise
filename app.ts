// // Let is for the declaration like (const but it's used for a value you won't reassign)
// let firstName: string = "Yahya Samba";
// console.log(firstName);
// // Typeof is to get the type of the value 
// console.log(typeof firstName);
// //any switches off type checking, so avoid it. If a value can really be a number or text, write the type as number | string.
// let anyType: any = 45;
// anyType = "I love code "
// console.log(anyType);
// console.log(typeof anyType);
// // Unknown 
// let unknownType: unknown = 90;
// console.log(unknownType);
// console.log(typeof unknownType);



// In TypeScript we have many type to declare a table 
// Firstly 
// let numberArray: number[] = [12, 32, 56, 677, 90]
// console.log(numberArray);

// enum CardinalDirections{
//     North,
//     South,
//     East,
//     West
// }

// let currentDirection = CardinalDirections.North ;
// console.log(currentDirection);
// console.log(CardinalDirections);


// enum PrintMedia{
//     Newspaper = 1,
//     Newsletter = getPrintMediaCode('newsletter'),
//     Magazine = Newsletter * 3,
//     Book = 10
// }

// function getPrintMediaCode(mediaName: string): number{
//     if(mediaName === 'Newsletter'){
//         // return 5;
//     }
//     return 5;
// }


// console.log(PrintMedia.Newsletter);
// console.log(PrintMedia.Magazine);

// type EmployeeInfo = {
//     id : EmployeeID;
//     name : EmployeeName;
// };

// interface Employee extends EmployeeInfo{
//     role : string;
// }

// let myEmployee : Employee = {
//     id : "E123",
//     name : "Yahya",
//     role : "Developer"
// };

// console.log(myEmployee);
