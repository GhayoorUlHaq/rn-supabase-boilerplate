import React, { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import { supabase } from '../lib/supabase';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { ThemedTextInput } from './ThemedTextInput';
import { ThemedButton } from './ThemedButton';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function signInWithEmail() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Validation Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    console.log({ email, password });
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password,
    });

    if (error) {
      Alert.alert('Sign In Error', error.message);
    } else if (data.user) {
      console.log('User signed in successfully:', data.user.email);
    }
    setLoading(false);
  }

  async function signUpWithEmail() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Validation Error', 'Please enter both email and password');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Validation Error', 'Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: password,
    });

    if (error) {
      Alert.alert('Sign Up Error', error.message);
    } else if (data.user) {
      Alert.alert(
        'Sign Up Successful!', 
        'Please check your email for verification link (if email confirmation is enabled).'
      );
    }
    setLoading(false);
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.formContainer}>
        <ThemedText type="title" style={styles.title}>
          Welcome
        </ThemedText>
        
        <ThemedView style={styles.inputContainer}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Email
          </ThemedText>
          <ThemedTextInput
            onChangeText={(text) => setEmail(text)}
            value={email}
            placeholder="email@address.com"
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </ThemedView>

        <ThemedView style={styles.inputContainer}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Password
          </ThemedText>
          <ThemedTextInput
            onChangeText={(text) => setPassword(text)}
            value={password}
            secureTextEntry={true}
            placeholder="Password"
            autoCapitalize="none"
          />
        </ThemedView>

        <ThemedView style={styles.buttonContainer}>
          <ThemedButton 
            title={loading ? 'Loading...' : 'Sign in'} 
            disabled={loading} 
            onPress={signInWithEmail} 
          />
          <ThemedButton 
            title={loading ? 'Loading...' : 'Sign up'} 
            disabled={loading} 
            onPress={signUpWithEmail}
            variant="secondary"
          />
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  formContainer: {
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 4,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
