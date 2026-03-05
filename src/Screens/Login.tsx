import React, { useState } from 'react'
import { StatusBar, View, Text, Alert, TouchableOpacity } from 'react-native';
import { TitleComponent } from '../components/TitleComponent'
import { PRIMARY_COLOR } from '../commons/constants'
import { BodyComponent } from '../components/BodyComponent'
import { styles } from '../theme/appTheme';
import { InputComponent } from '../components/InputComponent'
import { ButtonComponent } from '../components/ButtonComponent'
import { CommonActions, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { User } from '../navigator/StackNavigator';

//Interface - props
interface Props {
  users: User [];
}
interface FormLogin {
    email: string;
    password: string;
}

export const Login = ({users}: Props) => {


  const [formLogin, setFormLogin] = useState<FormLogin>({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
//Navegar a la pantalla de registro
const navigation = useNavigation();

//actualizar el estado del formulario
const handleSetValues = (name: string, value: string) => {
  console.log(name);
  console.log(value);
  setFormLogin({
    ...formLogin,
    [name]: value
  });
}

const handleSingIn = () => {
  //validar que todos los campos esten llenos
  if(formLogin.email === '' || formLogin.password === '') {
    alert('Por favor, complete todos los campos');
    return;
  }
  // validar que el usuario exista
  if(!verifyUser()) { 
    alert('Usuario o contraseña incorrectos');
    return;
  }
  console.log('Iniciar sesion con:', formLogin);
//Si inicio de sesion exitoso, navegar a la pantalla de home
navigation.dispatch(CommonActions.navigate({name: 'Home'}));

}
//Funcion para validar el inicio de sesion si esta registrado
const verifyUser = () => {
  const existUser = users.filter(user=> user.email === formLogin.email && user.password === formLogin.password)[0];
  return existUser;
}

  return (
    <View style={{ flex: 1 }}>
      <StatusBar backgroundColor={PRIMARY_COLOR} />
      <TitleComponent title="Iniciar Sesion" />
      <BodyComponent>
        <View>
          <Text style={styles.titleBody}>Bienvenidoo!</Text>
          <Text style={styles.descriptionBody}>Realiza tus compras de manera rápida y segura</Text>
        </View>
        <View style={styles.contentInput}>
          <InputComponent placeholder="Correo" handleSetValue={handleSetValues} name={"email"} />
          <View style={{ position: 'relative' }}>
            <InputComponent
              placeholder="Contraseña"
              handleSetValue={handleSetValues}
              name={"password"}
              isPassword={!showPassword}
            />
            <TouchableOpacity
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={24} color="#888" />
            </TouchableOpacity>
          </View>
        </View>
          <ButtonComponent texto="Iniciar Sesion" onPress={handleSingIn} />
        
        <TouchableOpacity
          onPress={() => navigation.dispatch(CommonActions.navigate({name: 'Register'}))}>
          <Text style={styles.textRedirection}>No tienes una cuenta? Regístrate.</Text>
        </TouchableOpacity>
      </BodyComponent>
    </View>
  );
}
