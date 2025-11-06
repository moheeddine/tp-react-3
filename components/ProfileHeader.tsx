import React from 'react';
import { Image, StyleSheet, Text, View, ImageSourcePropType } from 'react-native';

type Props = {
  name: string;
  bio: string;
  image: ImageSourcePropType;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.avatarWrap}>
        <Image source={image} style={styles.avatar} />
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.bio}>{bio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 16,
  },
  avatarWrap: {
    width: 128,
    height: 128,
    borderRadius: 64,
    overflow: 'hidden',
    marginBottom: 14,
    backgroundColor: '#0ea5e9',
  },
  avatar: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#f1f5f9',
  },
  bio: {
    marginTop: 6,
    textAlign: 'center',
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 18,
  },
});
