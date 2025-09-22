function calculateGrade(score)
{
    if (score >= 90 && score <= 100) {
        return 'A';
    }
    if (score >= 80 && score <= 89) {
        return 'B';
    }
    if (score >= 70 && score <= 79) {
        return 'C';
    }
    if (score >= 60 && score <= 69) {
        return 'D';
    }
    if (score < 60) {
        return 'F';
    }
}

let base_number = 1;
let score = base_number * 10 + 5;
console.log("Score:", score);
console.log("Grade:", calculateGrade(score));
