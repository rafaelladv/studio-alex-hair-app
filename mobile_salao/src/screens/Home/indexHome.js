import { View, Text } from "react-native";
import React from "react";

import { HeaderScreen } from "../../components/Header/indexHeader";


export default function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <HeaderScreen color={'#880E4F'} />
    </View>
  );
}
