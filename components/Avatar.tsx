import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import DocumentPicker, { isCancel, isInProgress, types } from 'react-native-document-picker';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { ThemedButton } from './ThemedButton';
import { useThemeColor } from '@/hooks/useThemeColor';

interface Props {
  size: number;
  url: string | null;
  onUpload: (filePath: string) => void;
}

export default function Avatar({ url, size = 150, onUpload }: Props) {
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const avatarSize = { height: size, width: size };
  const backgroundColor = useThemeColor({}, 'icon');

  useEffect(() => {
    if (url) downloadImage(url);
  }, [url]);

  async function downloadImage(path: string) {
    try {
      const { data, error } = await supabase.storage
        .from('avatars')
        .download(path);
      
      if (error) {
        throw error;
      }

      const fr = new FileReader();
      fr.readAsDataURL(data);
      fr.onload = () => {
        setAvatarUrl(fr.result as string);
      };
    } catch (error) {
      if (error instanceof Error) {
        console.log('Error downloading image: ', error.message);
      }
    }
  }

  async function uploadAvatar() {
    try {
      setUploading(true);

      const file = await DocumentPicker.pickSingle({
        presentationStyle: 'fullScreen',
        copyTo: 'cachesDirectory',
        type: types.images,
        mode: 'open'
      });

      const photo = {
        uri: file.fileCopyUri,
        type: file.type,
        name: file.name
      };

      const formData = new FormData();
      formData.append("file", photo);

      const fileExt = file.name.split('.').pop();
      const filePath = `${Math.random()}.${fileExt}`;

      let { error } = await supabase.storage
        .from('avatars')
        .upload(filePath, formData);

      if (error) {
        throw error;
      }

      onUpload(filePath);
    } catch (error) {
      if (isCancel(error)) {
        console.warn('cancelled');
      } else if (isInProgress(error)) {
        console.warn('multiple pickers were opened, only the last will be considered');
      } else if (error instanceof Error) {
        Alert.alert(error.message);
      } else {
        throw error;
      }
    } finally {
      setUploading(false);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity onPress={uploadAvatar} disabled={uploading}>
        {avatarUrl ? (
          <Image 
            source={{ uri: avatarUrl }} 
            style={[avatarSize, styles.avatar]} 
            contentFit="cover"
          />
        ) : (
          <ThemedView 
            style={[
              avatarSize, 
              styles.avatar, 
              styles.noImage, 
              { backgroundColor }
            ]} 
          >
            <ThemedText style={styles.noImageText}>
              Tap to upload
            </ThemedText>
          </ThemedView>
        )}
      </TouchableOpacity>
      
      <ThemedButton 
        title={uploading ? 'Uploading...' : 'Upload Avatar'} 
        onPress={uploadAvatar} 
        disabled={uploading}
        variant="secondary"
        style={styles.uploadButton}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    borderRadius: 75,
    overflow: 'hidden',
    marginBottom: 10,
  },
  noImage: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  noImageText: {
    fontSize: 12,
    textAlign: 'center',
  },
  uploadButton: {
    minWidth: 120,
  },
});
