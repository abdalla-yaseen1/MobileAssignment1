import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function Assignment1() {
  return (
    <SafeAreaView style={styles.container}>
        <Text style={{fontSize: 20, fontWeight: "bold", textAlign: "center", marginVertical: 10}}>
         Arab WebView Example
        </Text>
      <WebView source={{ uri: "https://www.google.com/" }}
      style={styles.web}
      />
    </SafeAreaView>
  );
}

const styles = {
  container: {
    flex: 1,
  },
  web:{
    flex: 1,
  },
};