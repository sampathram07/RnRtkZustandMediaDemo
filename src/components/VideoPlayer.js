import React from 'react';
import {View, Text, Button} from 'react-native';
import Video from 'react-native-video';
import usePlayerStore from '../store/usePlayerStore';

export default function VideoPlayer() {
  const {currentTrack, isPlaying, setPlaying} = usePlayerStore();

  if (!currentTrack || currentTrack.type !== 'video') return null;

  return (
    <View style={{height: 220, backgroundColor: '#000'}}>
      <Video
        source={{uri: currentTrack.url}}
        style={{flex: 1}}
        controls={true}
        paused={!isPlaying}
        resizeMode="contain"
        onError={e => console.warn('video error', e)}
        onEnd={() => setPlaying(false)}
      />
      <View style={{padding: 8, backgroundColor: '#fff'}}>
        <Text style={{fontWeight: 'bold'}}>{currentTrack.title}</Text>
        <Button title={isPlaying ? 'Pause' : 'Play'} onPress={() => setPlaying(!isPlaying)} />
      </View>
    </View>
  );
}
