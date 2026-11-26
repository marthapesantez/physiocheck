import { StyleSheet, Text, View } from "react-native";
import PhysioNativeModule from "../../../modules/physio-native/src/PhysioNativeModule";

export default function Settings() {
  const info = PhysioNativeModule.getDeviceInfo();
  return (
    <View style={styles.container}>
      <Text>{PhysioNativeModule.hello()}</Text>
      <Text>
        Modelo: {info.model} · Android API {info.apiLevel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
