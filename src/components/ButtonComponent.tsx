import React from 'react'
import { TouchableOpacity } from 'react-native'
import { Text } from 'react-native-gesture-handler'
import { styles } from '../theme/appTheme'
interface Props {
    texto: string;
    onPress?: () => void;
}

export const ButtonComponent = ({ texto, onPress }: Props) => {
  return (
    <TouchableOpacity  onPress={onPress} style={styles.button}>
        <Text style={styles.buttonText}>{texto}</Text>
    </TouchableOpacity>
  )
}
