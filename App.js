import React from 'react';
import {SafeAreaView, StatusBar} from 'react-native';
import {Provider as ReduxProvider} from 'react-redux';
import store from './src/store/reduxStore';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <SafeAreaView style={{flex: 1}}>
        <StatusBar barStyle="dark-content" />
        <HomeScreen />
      </SafeAreaView>
    </ReduxProvider>
  );
}
