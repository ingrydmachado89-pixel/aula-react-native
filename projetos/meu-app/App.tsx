import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ola Mundo</Text>
      <StatusBar style="auto" backgroundColor='#3c5a3cce' />
    </View>
  ); 
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#664d4dff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text:{
    fontSize: 64,
    color:'black',
  }
});
