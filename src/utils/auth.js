export function validateRegistration({ studentId, email, password }, registeredStudents) {
  const cleanedId = studentId.trim().toUpperCase();
  const cleanedEmail = email.trim().toLowerCase();
  const cleanedPassword = password.trim();

  if (!/^[A-Z0-9-]{4,16}$/.test(cleanedId)) {
    return { error: "Enter a valid student ID, for example STU-22041." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
    return { error: "Enter a valid email ID." };
  }

  if (cleanedPassword.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const alreadyExists = registeredStudents.some(
    (student) => student.studentId === cleanedId || student.email === cleanedEmail
  );

  if (alreadyExists) {
    return { error: "This student ID or email is already registered." };
  }

  return {
    student: {
      studentId: cleanedId,
      email: cleanedEmail,
      password: cleanedPassword
    }
  };
}

export function findStudentForLogin({ identifier, password }, registeredStudents) {
  const cleanedIdentifier = identifier.trim().toLowerCase();
  const cleanedPassword = password.trim();

  return registeredStudents.find(
    (student) =>
      (student.studentId.toLowerCase() === cleanedIdentifier || student.email === cleanedIdentifier) &&
      student.password === cleanedPassword
  );
}

export function findDepartmentForLogin({ department, password }, departmentUsers) {
  const cleanedDepartmentId = department.trim().toUpperCase();
  const cleanedPassword = password.trim();

  return departmentUsers.find(
    (user) => user.departmentId === cleanedDepartmentId && user.password === cleanedPassword
  );
}
