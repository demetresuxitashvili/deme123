// შექმენით Employee კლასი თვისებებით: name, surname, department, experience
// დამალეთ name და surname თვისებები და გეტერით გამოიძახეთ ორივე. department კი დააბრუნეთ ჩვეულებრივი მეთოდით. experience მეთოდს გადაეცით extra არგუმენტი, ამ მეთოდის ყოველ გამოძახებაზე experience უნდა გაიზარდოს extra რაოდენობით.
class Employee{
    constructor(name, surename, department, experience){
        this._name = name
        this._surename = surename
        this.department = department
        this.experience = experience
    }
    get name(){
        return this._name
    }
    get surename(){
        return this._surename
    }
    addExperience(extra){
        this.department += extra
        return this.department
    }
}

const employee = new Employee("demetre", "sukhukhitashvili", "GOA", 40)

console.log(employee.department)
console.log(employee.addExperience(2))
console.log(employee.addExperience(5))