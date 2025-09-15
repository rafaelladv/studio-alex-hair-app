import { View, Text } from 'react-native';
import React from 'react';

import { styles } from './styleHeader';

export const HeaderScreen = ( {color}) => {
  return (
    <View style={[styles.container, {backgroundColor: color},]}>
        <Text style={styles.text}>Salão Mobile</Text>
    </View>
  );
}