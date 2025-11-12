import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>1.I'd say the React Native View component is a standout feature, hands down. It's super adaptable, which is key, and absolutely central to how layouts are built. You really need it for responsive UI it's both a basic visual element and a good container for other stuff. And let me tell you, pairing the style prop with flexbox is a brilliant move for making the View look really good and polished.
</Text>
  <Text>2.The View component in React Native is an essential building block for constructing user interfaces, offering remarkable adaptability. 
</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
