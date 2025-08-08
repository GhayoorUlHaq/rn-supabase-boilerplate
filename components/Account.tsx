import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { StyleSheet, Alert, ScrollView } from 'react-native';
import { Session } from '@supabase/supabase-js';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { ThemedTextInput } from './ThemedTextInput';
import { ThemedButton } from './ThemedButton';
import Avatar from './Avatar';

export default function Account({ session }: { session: Session }) {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [website, setWebsite] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => {
    if (session) getProfile();
  }, [session]);

  async function getProfile() {
    try {
      setLoading(true);
      if (!session?.user) throw new Error('No user on the session!');

      let { data, error, status } = await supabase
        .from('profiles')
        .select(`username, website, avatar_url`)
        .eq('id', session?.user.id)
        .single();

      if (error && status !== 406) {
        throw error;
      }

      if (data) {
        setUsername(data.username || '');
        setWebsite(data.website || '');
        setAvatarUrl(data.avatar_url || '');
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile({
    username,
    website,
    avatar_url,
  }: {
    username: string;
    website: string;
    avatar_url: string;
  }) {
    try {
      setLoading(true);
      if (!session?.user) throw new Error('No user on the session!');

      const updates = {
        id: session?.user.id,
        username,
        website,
        avatar_url,
        updated_at: new Date(),
      };

      let { error } = await supabase.from('profiles').upsert(updates);

      if (error) {
        throw error;
      }
    } catch (error) {
      if (error instanceof Error) {
        Alert.alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <ThemedView style={styles.profileContainer}>
          <ThemedText type="title" style={styles.title}>
            Profile
          </ThemedText>

          <Avatar
            size={200}
            url={avatarUrl}
            onUpload={(url: string) => {
              setAvatarUrl(url);
              updateProfile({ username, website, avatar_url: url });
            }}
          />

          <ThemedView style={styles.inputContainer}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Email
            </ThemedText>
            <ThemedTextInput
              value={session?.user?.email || ''}
              editable={false}
              style={styles.disabledInput}
            />
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Username
            </ThemedText>
            <ThemedTextInput
              value={username}
              onChangeText={(text) => setUsername(text)}
              placeholder="Enter your username"
            />
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Website
            </ThemedText>
            <ThemedTextInput
              value={website}
              onChangeText={(text) => setWebsite(text)}
              placeholder="https://yourwebsite.com"
              autoCapitalize="none"
              keyboardType="url"
            />
          </ThemedView>

          <ThemedView style={styles.buttonContainer}>
            <ThemedButton
              title={loading ? 'Loading...' : 'Update Profile'}
              onPress={() => updateProfile({ username, website, avatar_url: avatarUrl })}
              disabled={loading}
            />

            <ThemedButton
              title="Sign Out"
              onPress={() => supabase.auth.signOut()}
              variant="secondary"
            />
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 100,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  profileContainer: {
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 4,
  },
  disabledInput: {
    opacity: 0.6,
  },
  buttonContainer: {
    marginTop: 30,
  },
});
