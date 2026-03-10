import { useMemo, useState } from 'react';
import { Link } from 'expo-router';
import { Text, View } from 'react-native';

import { signUp } from '@/src/lib/api/auth';
import { PrimaryButton } from '@/src/components/common/PrimaryButton';
import { TextField } from '@/src/components/common/TextField';
import { calculateAgeYears } from '@/src/utils/date';

type DobStatus =
  | { kind: 'ok'; dateOfBirth: string; ageYears: number; isMinor: boolean }
  | { kind: 'error'; message: string };

function evaluateDob(dateOfBirth: string): DobStatus {
  try {
    const ageYears = calculateAgeYears(dateOfBirth, new Date());
    if (ageYears < 13) return { kind: 'error', message: 'You must be 13 or older to create an account.' };
    return { kind: 'ok', dateOfBirth, ageYears, isMinor: ageYears < 18 };
  } catch {
    return { kind: 'error', message: 'Enter your date of birth as YYYY-MM-DD.' };
  }
}

export default function SignUpScreen() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [dateOfBirth, setDateOfBirth] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const dobStatus = useMemo(() => (dateOfBirth.length === 0 ? null : evaluateDob(dateOfBirth)), [dateOfBirth]);
  const canSubmit = useMemo(() => {
    if (!email.includes('@')) return false;
    if (password.length < 8) return false;
    if (!dobStatus || dobStatus.kind !== 'ok') return false;
    return true;
  }, [dobStatus, email, password]);

  const onSubmit = async (): Promise<void> => {
    setErrorMessage(null);
    if (!dobStatus || dobStatus.kind !== 'ok') return;

    setIsSubmitting(true);
    try {
      const profileVisibility = dobStatus.isMinor ? 'private' : 'public';
      await signUp({
        email,
        password,
        dateOfBirth: dobStatus.dateOfBirth,
        isMinor: dobStatus.isMinor,
        profileVisibility,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Sign up failed';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const dobError = dobStatus && dobStatus.kind === 'error' ? dobStatus.message : null;

  return (
    <View className="flex-1 bg-white px-5 pt-10 dark:bg-black">
      <Text className="text-3xl font-semibold text-black dark:text-white">Create account</Text>
      <Text className="mt-2 text-base text-neutral-700 dark:text-neutral-300">
        We use your birthday to keep minors safer. If you’re under 18, your profile is private by default.
      </Text>

      <View className="mt-8 gap-4">
        <TextField
          label="Email"
          value={email}
          placeholder="you@example.com"
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextField
          label="Password"
          value={password}
          placeholder="Minimum 8 characters"
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
        />
        <TextField
          label="Date of birth"
          value={dateOfBirth}
          placeholder="YYYY-MM-DD"
          onChangeText={setDateOfBirth}
          keyboardType="default"
          autoCapitalize="none"
        />

        {dobError ? <Text className="text-sm text-red-600 dark:text-red-400">{dobError}</Text> : null}
        {errorMessage ? (
          <Text className="text-sm text-red-600 dark:text-red-400">{errorMessage}</Text>
        ) : null}

        <PrimaryButton title={isSubmitting ? 'Creating…' : 'Create account'} isDisabled={!canSubmit || isSubmitting} onPress={onSubmit} />

        <Text className="text-sm text-neutral-700 dark:text-neutral-300">
          Already have an account?{' '}
          <Link href="/(auth)/sign-in" className="font-semibold text-black dark:text-white">
            Sign in
          </Link>
        </Text>
      </View>
    </View>
  );
}

