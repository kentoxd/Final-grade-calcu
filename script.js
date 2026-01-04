// Calculate Final Grade
function calculateFinalGrade() {
    const midterm = parseFloat(document.getElementById('midterm-grade').value);
    const classStanding = parseFloat(document.getElementById('class-standing').value);
    const finalExam = parseFloat(document.getElementById('final-exam').value);
    
    if (isNaN(midterm) || isNaN(classStanding) || isNaN(finalExam)) {
        alert('Please enter all grades');
        return;
    }
    
    // Validation: Check if any value is above 100
    if (midterm > 100) {
        alert('Midterm Grade cannot be above 100%');
        return;
    }
    
    if (classStanding > 100) {
        alert('Final Class Standing cannot be above 100%');
        return;
    }
    
    if (finalExam > 100) {
        alert('Final Exam cannot be above 100%');
        return;
    }
    
    // Validation: Check if any value is below 0
    if (midterm < 0 || classStanding < 0 || finalExam < 0) {
        alert('Grades cannot be negative');
        return;
    }
    
    const finalGrade = ((classStanding * 0.5 + finalExam * 0.5) * (2/3)) + (midterm * (1/3));
    
    document.getElementById('results-section').style.display = 'block';
    document.getElementById('final-grade').textContent = finalGrade.toFixed(2) + '%';
    
    const gradeInfo = getGradeInfo(finalGrade);
    const letterEl = document.getElementById('grade-letter');
    letterEl.textContent = gradeInfo.letter;
    letterEl.className = 'result-letter ' + gradeInfo.class;
    document.getElementById('grade-description').textContent = gradeInfo.desc;
    

    document.getElementById('breakdown-details').innerHTML = `
        <p><strong>Midterm Grade:</strong> ${midterm.toFixed(2)}% × 1/3 = ${(midterm * (1/3)).toFixed(2)}%</p>
        <p><strong>Class Standing:</strong> ${classStanding.toFixed(2)}% × 0.5 = ${(classStanding * 0.5).toFixed(2)}%</p>
        <p><strong>Final Exam:</strong> ${finalExam.toFixed(2)}% × 0.5 = ${(finalExam * 0.5).toFixed(2)}%</p>
        <p><strong>Current Term:</strong> (${(classStanding * 0.5).toFixed(2)}% + ${(finalExam * 0.5).toFixed(2)}%) × 2/3 = ${((classStanding * 0.5 + finalExam * 0.5) * (2/3)).toFixed(2)}%</p>
        <p style="font-size: 1.2rem; margin-top: 15px;"><strong>Final Grade:</strong> ${finalGrade.toFixed(2)}%</p>
    `;
    
    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function calculateRequiredExam() {
    const targetGrade = parseFloat(document.getElementById('target-grade').value);
    const midterm = parseFloat(document.getElementById('target-midterm').value);
    const classStanding = parseFloat(document.getElementById('target-cs').value);
    
    if (isNaN(targetGrade) || isNaN(midterm) || isNaN(classStanding)) {
        alert('Please enter all values');
        return;
    }

    if (targetGrade < 50) {
        alert('Target grade must be at least 50%');
        return;
    }
    
    if (targetGrade > 100) {
        alert('Target grade cannot be above 100%');
        return;
    }
    
    // Validation: Check if midterm is valid
    if (midterm > 100) {
        alert('Midterm Grade cannot be above 100%');
        return;
    }
    
    if (midterm < 0) {
        alert('Midterm Grade cannot be negative');
        return;
    }
    
    if (classStanding > 100) {
        alert('Expected Final Class Standing cannot be above 100%');
        return;
    }
    
    if (classStanding < 0) {
        alert('Expected Final Class Standing cannot be negative');
        return;
    }
    
    const requiredExam = ((targetGrade - (midterm / 3)) / (1/3)) - classStanding;
    
    const resultsDiv = document.getElementById('target-results');
    resultsDiv.style.display = 'block';
    
    if (requiredExam > 100) {
        resultsDiv.innerHTML = `
            <h3>Required Final Exam Score</h3>
            <p class="required-score impossible">${requiredExam.toFixed(2)}%</p>
            <p style="color: #dc3545; text-align: center;">❌ Impossible to achieve target grade of ${targetGrade.toFixed(2)}%</p>
            <p style="text-align: center;">The required exam score exceeds 100%</p>
        `;
    } else if (requiredExam < 0) {
        resultsDiv.innerHTML = `
            <h3>Required Final Exam Score</h3>
            <p class="required-score achievable">0%</p>
            <p style="color: #28a745; text-align: center;">✅ You can score 0% and still achieve your target!</p>
            <p style="text-align: center;">Your current grades already guarantee ${targetGrade.toFixed(2)}% or higher</p>
        `;
    } else {
        resultsDiv.innerHTML = `
            <h3>Required Final Exam Score</h3>
            <p class="required-score">${requiredExam.toFixed(2)}%</p>
            <p style="text-align: center;">To achieve a final grade of <strong>${targetGrade.toFixed(2)}%</strong>, you need to score <strong>${requiredExam.toFixed(2)}%</strong> on your Final Exam</p>
            <p style="text-align: center; color: #929AAB; margin-top: 15px; font-size: 0.9rem;">
                Based on: Midterm = ${midterm.toFixed(2)}%, Class Standing = ${classStanding.toFixed(2)}%
            </p>
        `;
    }
    
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function getGradeInfo(grade) {
    if (grade >= 99) return { letter: '1.00', desc: 'Excellent', class: 'grade-a' };
    if (grade >= 96) return { letter: '1.25', desc: 'Superior', class: 'grade-b' };
    if (grade >= 93) return { letter: '1.50', desc: 'Meritorious', class: 'grade-c' };
    if (grade >= 90) return { letter: '1.75', desc: 'Very Good', class: 'grade-d' };
    if (grade >= 87) return { letter: '2.00', desc: 'Good', class: 'grade-e' };
    if (grade >= 84) return { letter: '2.25', desc: 'Very Satisfactory', class: 'grade-f' };
    if (grade >= 81) return { letter: '2.50', desc: 'Satisfactory', class: 'grade-g' };
    if (grade >= 78) return { letter: '2.75', desc: 'Fair', class: 'grade-h' };
    if (grade >= 75) return { letter: '3.00', desc: 'Passing', class: 'grade-i' };
    return { letter: '5.00', desc: 'Failed', class: 'grade-j' };
}