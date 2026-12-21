const employee = {
    name : "Philip",
    age : 25,
    introduce : function(){
        return `My name is ${this.name}`;
    }
}

console.log(employee.introduce());