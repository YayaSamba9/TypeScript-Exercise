// That's the Overloading Function 
function add(a:number , b: number ) :number{
    return a * b
}
function parite(num: number): string{
    if (num%2 == 0){
        return 'Pair';
    }
    else{
        return 'Impair'
    }
}
function greet(name: string): string{
    return "Hi "+ name;

}

console.log(add(9 ,29));
console.log(parite(0));
console.log(greet("Yahya"));


