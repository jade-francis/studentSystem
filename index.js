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
    console.log(studentSystem.gradeLoookup["B"]);

    //Test if the first student has a scores property and log "Scores available" if true.
    console.log(studentSystem.students[0].hasOwnProperty("scores"));
    
    //Manipulate a complex part: Add a new score to the first student's score array.
    studentSystem.students[0].scores.push(97);
    //console.log(studentSystem.students[0].scores);

    //Access and log the nested age from the first student's details using dot notation.
    console.log(studentSystem.students[0].details.age);

    //Access and log the second score from the second student's array using nested access.
    console.log(studentSystem.students[1].scores[1]);

    //Add a new student object to the students array with similar structure.
    studentSystem.students[3] = {
        id: 114,
        name: "Mark",
        details:{
            age:25,
            city: "Texas",
        },
        scores: [92, 98, 95],
        status: "Active",
    }
    //console.log(studentSystem.students[3]);

    //Return the fully updated studentSystem object and log it to verify all changes.
    return(studentSystem);
}

console.log(manageStudents());
