import { createStackNavigator } from '@react-navigation/stack';
import { Login } from '../Screens/Login';
import { PRIMARY_COLOR } from '../commons/constants';
import { RegisterScreen } from '../Screens/RegisterScreen';
import { useState } from 'react';
import { HomeScreen } from '../Screens/HomeScreen/HomeScreen';

//inetrface arreglo usuarios
export interface User {
    id : number;
    name?: string;
    apellido?: string;
    email: string;
    password: string;
}
const Stack = createStackNavigator();

export const StackNavigator = () => {
  //Arreglo de usuarios para el inicio de sesion
  const users: User[] = [ { id: 1, name: 'Robert', apellido: 'De la cruz', email: 'robertdlc@gmail.com', password: '12345678' } ];
//Hook useState para manejar el arreglo de lista de usuarios
const [listUsers, setListUsers] = useState(users);

//Funcion para añadir nuevos usuarios al arreglo de lista de usuarios
const handleAddUser = (user: User) => {
  setListUsers([...listUsers, user]);
}

  return (
    <Stack.Navigator 
      screenOptions={{ 
        cardStyle: {
          backgroundColor:PRIMARY_COLOR
        }
      }}
    >
      <Stack.Screen 
        options={{ headerShown: false }} //ocultar la cabecera
        name="Login" 
        children={() => <Login  users={listUsers}/>}
      />
       <Stack.Screen 
        options={{ headerShown: false }} //ocultar la cabecera
        name="Register" 
        children={()=> <RegisterScreen users={listUsers} handleAddUser={handleAddUser} />}
      />
      <Stack.Screen 
        options={{ headerShown: false }} //ocultar la cabecera
        name="Home" 
        component={HomeScreen} 
      />
    </Stack.Navigator>
  );
}