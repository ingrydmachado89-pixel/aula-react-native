import { StatusBar } from 'expo-status-bar';

import './global.css';

import { SafeAreaView } from 'react-native-safe-area-context';

import { TsomaScreen } from '@/screens/tsoma';

export default function App() {
  return (
    <>
      <SafeAreaView className="flex-1 mt-5">
        <TsomaScreen/>
      </SafeAreaView>
      <StatusBar style="auto" />
      </>
  )
}