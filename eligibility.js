// ============================================================
// KUCCPS ELIGIBILITY ENGINE
// ============================================================
const { courses, GRADE_MAP } = require('../data/courses');

const LEVEL_MIN_GRADE = {
  "Diploma":     "C-",   // grade value: 5
  "Certificate": "D",    // grade value: 3
  "Artisan":     "E"     // grade value: 1
};

function gradeValue(grade) {
  return GRADE_MAP[grade] || 0;
}

function meetsGrade(studentGrade, requiredGrade) {
  if (!studentGrade || !requiredGrade) return false;
  return gradeValue(studentGrade) >= gradeValue(requiredGrade);
}

function studentMeetsSubjectRequirements(studentGrades, subjectRequirements) {
  for (const [subject, minGrade] of Object.entries(subjectRequirements)) {
    // For Agriculture requirement, accept either Biology or Agriculture
    if (subject === "Agriculture") {
      const hasBio = studentGrades["Biology"] && meetsGrade(studentGrades["Biology"], minGrade);
      const hasAgri = studentGrades["Agriculture"] && meetsGrade(studentGrades["Agriculture"], minGrade);
      if (!hasBio && !hasAgri) return false;
      continue;
    }
    // For Biology/Agriculture dual requirement (horticulture etc.)
    if (!studentGrades[subject]) {
      // Subject not taken — fail unless it's an optional subject
      return false;
    }
    if (!meetsGrade(studentGrades[subject], minGrade)) {
      return false;
    }
  }
  return true;
}

function qualifiesForLevel(meanGradeValue, level) {
  const minGrade = LEVEL_MIN_GRADE[level];
  return meanGradeValue >= gradeValue(minGrade);
}

function getEligibleCourses(studentData) {
  const { meanGrade, subjectGrades } = studentData;
  const meanValue = gradeValue(meanGrade);

  if (!meanValue) {
    return { error: "Invalid mean grade provided." };
  }

  const eligible = [];

  for (const course of courses) {
    // Step 1: Check mean grade eligibility for course level
    if (!qualifiesForLevel(meanValue, course.level)) continue;

    // Step 2: Check if mean grade meets course minimum
    if (meanValue < gradeValue(course.minMean)) continue;

    // Step 3: Check subject requirements
    const hasRequirements = Object.keys(course.subjectRequirements).length > 0;
    if (hasRequirements) {
      // Build student grade lookup (only subjects student took)
      if (!studentMeetsSubjectRequirements(subjectGrades, course.subjectRequirements)) continue;
    }

    eligible.push(course);
  }

  // Sort: Diploma > Certificate > Artisan, then by source (KMTC first in health)
  eligible.sort((a, b) => {
    const levelOrder = { Diploma: 0, Certificate: 1, Artisan: 2 };
    const levelDiff = levelOrder[a.level] - levelOrder[b.level];
    if (levelDiff !== 0) return levelDiff;
    // Within same level, health courses first
    if (a.source === "KMTC" && b.source !== "KMTC") return -1;
    if (b.source === "KMTC" && a.source !== "KMTC") return 1;
    return a.name.localeCompare(b.name);
  });

  return {
    count: eligible.length,
    meanGrade,
    courses: eligible
  };
}

module.exports = { getEligibleCourses, GRADE_MAP };
