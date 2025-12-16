import { StatusBar } from 'expo-status-bar';

import './global.css';

import { SafeAreaView } from 'react-native-safe-area-context';

import { TelaMediaScreen } from '@/screens/telamedia';

export default function App() {
  return (
    <>
      <SafeAreaView className="flex-1 mt-5">
        <TelaMediaScreen/>
      </SafeAreaView>
      <StatusBar style="auto" />
      </>
  )
}