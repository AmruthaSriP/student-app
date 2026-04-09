// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("PlacementDB");

db.Students.insertOne({
  "student_id": "MCA2401",
  "name": "Amrutha",
  "dept": "MCA",
  "placement_info": {
    "is_placed": true,
    "company": "Cognizant",
    "package": "4.5 LPA"
  },
  "skills": ["Java", "NodeJS", "React"]
})