export function calculateAgeYears(dateOfBirthIso: string, now: Date): number {
  const dob = new Date(dateOfBirthIso);
  if (Number.isNaN(dob.getTime())) {
    throw new Error('Invalid date of birth');
  }

  const yearDiff = now.getFullYear() - dob.getFullYear();
  const monthDiff = now.getMonth() - dob.getMonth();
  const dayDiff = now.getDate() - dob.getDate();

  const hasHadBirthdayThisYear = monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0);
  return hasHadBirthdayThisYear ? yearDiff : yearDiff - 1;
}

