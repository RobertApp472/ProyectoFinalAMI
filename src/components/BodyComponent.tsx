import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { styles } from '../theme/appTheme';

interface Props {
  children: React.ReactNode;
}

export const BodyComponent = ({ children }: Props) => {
  const { height } = useWindowDimensions();
  return (
    <View style={{ ...styles.contentBody, height: height * 0.9 }}>
      {children}
    </View>
  );
};
