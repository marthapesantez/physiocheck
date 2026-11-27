import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import PhysioNativeModule from "../../../modules/physio-native/src/PhysioNativeModule";

export default function Settings() {
  const info = PhysioNativeModule.getDeviceInfo();
  const [lastCheckIn, setLastCheckIn] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      setLastCheckIn(PhysioNativeModule.getLastCheckIn());
    }, []),
  );
  return (
    <View style={styles.container}>
      <Text>{PhysioNativeModule.hello()}</Text>
      <Text>
        Modelo: {info.model} · Android API {info.apiLevel}
      </Text>
      <Text>
        Último check-in:{" "}
        {lastCheckIn ? new Date(lastCheckIn).toLocaleString() : "ninguno"}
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
