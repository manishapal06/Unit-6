class Student {
    constructor(name, age, rollNo) {
        this.name = name;
        this.age = age;
        this.rollNo = rollNo;
    }

    displayDetails() {
        console.log(`Student: ${this.name}, Age: ${this.age}, Roll No: ${this.rollNo}`);
    }
}

// Creating two instances
const student1 = new Student("Manish", 20, 101);
const student2 = new Student("Aarav", 22, 102);

// Calling displayDetails()
student1.displayDetails();
student2.displayDetails();
