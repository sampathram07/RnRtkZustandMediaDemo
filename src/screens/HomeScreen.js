import React from 'react';
import {View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView} from 'react-native';
import {useGetPostsQuery} from '../store/rtk/apiSlice';
import usePlayerStore from '../store/usePlayerStore';
import AudioPlayer from '../components/AudioPlayer';
import VideoPlayer from '../components/VideoPlayer';

const MEDIA = [
  {
    id: 'a1',
    title: 'Sample Audio - SoundHelix 1',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    type: 'audio',
  },
  {
    id: 'v1',
    title: 'Sample Video - Big Buck Bunny',
    url: 'https://www.w3schools.com/html/mov_bbb.mp4',
    type: 'video',
  },
];

export default function HomeScreen() {
  const {data: posts, error, isLoading} = useGetPostsQuery();
  const setTrack = usePlayerStore(state => state.setTrack);
  const stop = usePlayerStore(state => state.stop);

  return (
    <ScrollView style={{flex: 1}} contentContainerStyle={{padding: 16}}>
      <Text style={styles.heading}>RTK Query - Posts</Text>
      {isLoading && <Text>Loading posts...</Text>}
      {error && <Text>Error loading posts</Text>}
      {posts && (
        <FlatList
          data={posts}
          keyExtractor={item => String(item.id)}
          renderItem={({item}) => (
            <View style={styles.postItem}>
              <Text style={{fontWeight: '600'}}>{item.title}</Text>
              <Text numberOfLines={2}>{item.body}</Text>
            </View>
          )}
          style={{maxHeight: 250}}
        />
      )}

      <Text style={[styles.heading, {marginTop: 18}]}>Media (Zustand Player)</Text>
      <FlatList
        data={MEDIA}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity onPress={() => setTrack(item)} style={styles.mediaItem}>
            <Text style={{fontWeight: '600'}}>{item.title}</Text>
            <Text>{item.type.toUpperCase()}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={{height: 16}} />
      <Text style={styles.heading}>Active Player</Text>
      <VideoPlayer />
      <AudioPlayer />

      <View style={{height: 40}} />
      <TouchableOpacity onPress={() => stop()} style={styles.stopAll}>
        <Text style={{color: '#fff'}}>Stop All</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heading: {fontSize: 18, fontWeight: '700', marginBottom: 8},
  postItem: {padding: 8, borderWidth: 1, borderColor: '#eee', marginBottom: 8, borderRadius: 6},
  mediaItem: {padding: 12, borderWidth: 1, borderColor: '#ddd', borderRadius: 6, marginBottom: 8},
  stopAll: {backgroundColor: '#e74c3c', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 12},
});
