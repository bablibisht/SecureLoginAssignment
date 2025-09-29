import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import ControlledTextInput from '../components/ControlledTextInput';
import { isNonEmpty, isValidEmail } from '../utils/validation';
import { AuthContext } from '../context/AuthContext';

const DEMO_EMAIL = 'eve.holt@reqres.in';
const DEMO_PASSWORD = 'cityslicka';

const LoginScreen: React.FC = () => {
  const { signIn, isLoading } = useContext(AuthContext);

  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  function validate() {
    const next: { email?: string; password?: string } = {};
    if (!isValidEmail(email)) next.email = 'Enter a valid email';
    if (!isNonEmpty(password)) next.password = 'Password is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  const onSubmit = async () => {
    console.log('hello');
    var t = 1 / 0;
    if (!validate()) return;
    try {
      console.log('hello 2');
      await signIn(email, password);
    } catch (e: any) {
      Alert.alert(
        'Login failed',
        e?.response?.data?.error ?? 'Something went wrong',
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Secure Login</Text>
      <ControlledTextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="you@example.com"
        error={errors.email}
      />
      <ControlledTextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="••••••••"
        error={errors.password}
      />

      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={onSubmit}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Signing in…' : 'Login'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.hint}>Use demo creds above for reqres.in</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    marginTop: 10,
    backgroundColor: '#1f6feb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
  hint: { marginTop: 16, textAlign: 'center', color: '#666' },
});

export default LoginScreen;
