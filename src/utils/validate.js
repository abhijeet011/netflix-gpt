export const checkValidData = (email, password, name) => {
  const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
    email
  );
  const isPasswordValid =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password
    );

  const isNameValid = name ? /^[a-zA-Z\s]{3,30}$/.test(name) : true;

  if (!isEmailValid) return 'Email ID is not valid';
  if (!isPasswordValid)
    return 'Password must have at least 8 characters, 1 uppercase, 1 lowercase, 1 number & 1 special char';
  if (!isNameValid)
    return 'Name must be 3–30 letters (no numbers or special chars)';

  return null; // ✅ everything valid
};
