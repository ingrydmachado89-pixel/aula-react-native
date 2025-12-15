import { StatusBar } from 'expo-status-bar';

import './global.css';

import { SafeAreaView } from 'react-native-safe-area-context';

import { TelaContadorScreen } from '@/screens/telacontador';

export default function App() {
  return (
    <>
      <SafeAreaView className="flex-1 mt-5">
        <TelaContadorScreen/>
      </SafeAreaView>
      <StatusBar style="auto" />
      </>
  )
}