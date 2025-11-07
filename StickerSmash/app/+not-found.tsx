import React from "react";
import { View, StyleSheet } from "react-native";
import { Stack, Link } from "expo-router";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#fff",
  },
});

const NotFound = () => {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View style={styles.container}>
        <Link href={"/(tabs)"} style={styles.button}>
          Go back to Home screen
        </Link>
      </View>
    </>
  );
};

export default NotFound;
