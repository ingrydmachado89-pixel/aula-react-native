import { StatusBar } from 'expo-status-bar';

import './global.css';

import { SafeAreaView } from 'react-native-safe-area-context';

import { TelaImparParScreen } from '@/screens/telaimparpar';

export default function App() {
  return (
    <>
      <SafeAreaView className="flex-1 mt-5">
        <TelaImparParScreen/>
      </SafeAreaView>
      <StatusBar style="auto" />
      </>
  )
}