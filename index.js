//Task1
 const studentSystem = {
    className: "Accounting",
    students: [
        {
            id: 111,
            name: 'Augusta',
            details:{
                age: 19,
                city: "Alabama",
            },
            scores: [ 95, 90, 99],
            status: "Active",
        },
        {
            id: 112,
            name: 'Virtue',
            details:{
                age: 29,
                city: "Texas",
            },
            scores: [ 85, 92, 89],
            status: "Active",
        },
        {
            id: 113,
            name: 'Fredrick',
            details:{
                age: 27,
                city: "New York",
            },
            scores: [ 75, 80, 79],
            status: "Active",
        }
     ],
    gradeLoookup:{
        A: "Excellent",
        B: "Good",
        C: "Average",
        D: "Poor"
    },
};

function manageStudents() {
    //Access and log the className using dot notation.
    console.log(studentSystem.className);
   //Access and log the name of the first students name using bracket notation.
   console.log(studentSystem["students"][0]["name"]);
   //Use a variable to dynamically access and log the age of the first student's details. Use bracket notation on the nested object.
   const prop= "age";
   console.log(studentSystem.students[0].details[prop]);
   //Update the status of the second student to "Graduated".
   studentSystem.students[1].status="Graduated";
    //console.log(studentSystem.students[1]);
    //Add a new property enrollmentDate(it should be a sring) to the first student object.
    studentSystem.students[0].enrollmentDate= "2024-23-10";
    //console.log(studentSystem.students[0]);
    //Delete the city property from the second student's details.
    delete studentSystem.students[1].details.city;
    //console.log(studentSystem.students[1]);
    //Use the gradeLookup object to look up and log the description for grade "B".
    console.log(studentSystem[gradeLookup][B]);
}

manageStudents();