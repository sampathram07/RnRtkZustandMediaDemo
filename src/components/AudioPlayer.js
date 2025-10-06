import React, {useEffect, useRef} from 'react';
import {View, Text, Button} from 'react-native';
import Sound from 'react-native-sound';
import usePlayerStore from '../store/usePlayerStore';

Sound.setCategory('Playback');

export default function AudioPlayer() {
  const {currentTrack, isPlaying, setPlaying, setPosition, setDuration, stop} = usePlayerStore();
  const soundRef = useRef(null);

  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.release();
      soundRef.current = null;
    }

    if (currentTrack && currentTrack.type === 'audio') {
      const s = new Sound(currentTrack.url, null, error => {
        if (error) {
          console.warn('failed to load the sound', error);
          return;
        }
        setDuration(s.getDuration());
        if (isPlaying) s.play(onEnd);
      });
      soundRef.current = s;
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.release();
        soundRef.current = null;
      }
    };
  }, [currentTrack]);

  useEffect(() => {
    if (!soundRef.current) return;
    if (isPlaying) {
      soundRef.current.play(onEnd);
    } else {
      soundRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    let iv;
    if (soundRef.current && isPlaying) {
      iv = setInterval(() => {
        soundRef.current.getCurrentTime(sec => setPosition(sec));
      }, 500);
    }
    return () => clearInterval(iv);
  }, [isPlaying]);

  const onEnd = success => {
    setPlaying(false);
  };

  if (!currentTrack || currentTrack.type !== 'audio') return null;

  return (
    <View style={{padding: 12, borderTopWidth: 1, borderColor: '#ddd'}}>
      <Text style={{fontWeight: 'bold'}}>{currentTrack.title}</Text>
      <View style={{flexDirection: 'row', marginTop: 8}}>
        <Button title={isPlaying ? 'Pause' : 'Play'} onPress={() => setPlaying(!isPlaying)} />
        <View style={{width: 12}} />
        <Button title="Stop" onPress={() => { stop(); if (soundRef.current) soundRef.current.stop(); }} />
      </View>
    </View>
  );
}
