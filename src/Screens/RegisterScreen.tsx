import React, { useState } from 'react'
import { View, Text, StatusBar } from 'react-native'
import { TouchableOpacity } from 'react-native';
import { Alert } from 'react-native';
import { PRIMARY_COLOR } from '../commons/constants'
import { TitleComponent } from '../components/TitleComponent'
import { styles } from '../theme/appTheme'
import { BodyComponent } from '../components/BodyComponent'
import { InputComponent } from '../components/InputComponent'
import { ButtonComponent } from '../components/ButtonComponent'
import { CommonActions, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { User } from '../navigator/StackNavigator';
//Interface - props
interface Props {
users: User [];
handleAddUser: (user: User) => void;
}

//Interface para el formulario de registro
interface FormRegister {
    nombre: string;
    apellido: string;
    email: string;
    password: string;
}
export const RegisterScreen = ({users, handleAddUser}: Props) => {
const navigation = useNavigation();
//hook useState: manipular el estado del formulario de registro
const [formRegister, setFormRegister] = useState<FormRegister>({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
});
const [showPassword, setShowPassword] = useState(false);
  //Funcion para actualizar el estado del formulario de registro
const handleSetValues = (name: string, value: string) => {
    setFormRegister({
        ...formRegister,
        [name]: value
    });
}             

  //Función para mostrar los datos registrados en consola
const handleRegister = () => {
    if (!formRegister.nombre || !formRegister.apellido || !formRegister.email || !formRegister.password) {
    alert('Por favor, complete todos los campos');
    return;
    }

    //validando que el usuario no este registrado
    if(verifyUser() !=null) {
    alert('El correo ya esta registrado');
    return;
    }

    const getIdUsers = users.map(user => user.id);
    //generar id unico para el nuevo usuario
    const getNewId = Math.max(...getIdUsers) + 1;
    //crear nuevo usuario
    const newUser: User = {
    id: getNewId,
    name: formRegister.nombre,
    apellido: formRegister.apellido,
    email: formRegister.email,
    password: formRegister.password
    };
    //añadir nuevo usuario al arreglo de lista de usuarios
    handleAddUser(newUser);
    Alert.alert('Registro exitoso', 'El usuario ha sido registrado correctamente');
    console.log('Datos registrados:', formRegister);
    //volver a la pantalla de login
    navigation.goBack();

}
  //funcion para validar que el usuario no esta registrado
    const verifyUser = () => {
    const existUser = users.filter(user=> user.email === formRegister.email)[0];
    return existUser;
    }

return (
    <View style={{ flex: 1 }}>
    <StatusBar backgroundColor={PRIMARY_COLOR} />
    <TitleComponent title="Registrarse" />
    <BodyComponent>
        <View>
        <Text style={styles.titleBody}>Estas muy cerca</Text>
        <Text style={styles.descriptionBody}>Realiza tus compras de manera rápida y segura</Text>
        </View>
        <View style={styles.contentInput}>
        <InputComponent placeholder="Nombre" handleSetValue={handleSetValues} name={"nombre"} />
        <InputComponent placeholder="Apellido" handleSetValue={handleSetValues} name={"apellido"} />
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
        <View style={{marginTop: 20}}>
        <ButtonComponent texto="Registrarse" onPress={handleRegister} />
        </View>
        <TouchableOpacity
        onPress={() => navigation.dispatch(CommonActions.navigate({name: 'Login'}))}>
        <Text style={styles.textRedirection}>Ya tienes una cuenta? Inicia sesión.</Text>
        </TouchableOpacity>
    </BodyComponent>
    </View>
)
}
