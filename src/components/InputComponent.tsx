import React from 'react'
import { TextInput } from 'react-native'
import { styles } from '../theme/appTheme'

interface Props {
    placeholder: string;
    handleSetValue?: (name: string, value: string) => void;
    name: string;
    isPassword?: boolean;

}

export const InputComponent = ({ placeholder, handleSetValue, name, isPassword=false }: Props) => {
  return (
    <TextInput 
    placeholder={placeholder}
    keyboardType='default'
    secureTextEntry={isPassword}
    onChangeText={(value) => handleSetValue && handleSetValue(name, value)}
    style={styles.inputText}
    />
  )
}
