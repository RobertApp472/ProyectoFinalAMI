import React, { useState } from 'react'
import { FlatList, StatusBar, View, } from 'react-native'
import { PRIMARY_COLOR } from '../../commons/constants'
import { TitleComponent } from '../../components/TitleComponent'
import { styles } from '../../theme/appTheme';
import { TouchableOpacity } from 'react-native';
import { BodyComponent } from '../../components/BodyComponent'
import { Text } from 'react-native';
import { CardProduct } from './components/CardProducts'
import { ModalCar } from './components/ModalCar';


//interface arreglo-productos
export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  pathImage: string;
}

//interface para el arreglo del carrito de compras
export interface Car {
 id : number;
 name: string;
 price: number;
totalQuantity: number;
}


    const products: Product[] = [

  {
    id: 1,
    name: 'Laptop Lenovo IdeaPad 3',
    price: 599.99,
    stock: 8,
    pathImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    name: 'Smartphone Samsung Galaxy',
    price: 349.99,
    stock: 12,
    pathImage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    name: 'Audífonos Bluetooth',
    price: 79.99,
    stock: 15,
    pathImage: 'https://m.media-amazon.com/images/I/51xDxsOSw6L._AC_UF350,350_QL50_.jpg'
  },
  {
    id: 4,
    name: 'Monitor 24" Full HD',
    price: 189.99,
    stock: 6,
    pathImage: 'https://www.computron.com.ec/wp-content/uploads/2025/07/20MK40L-B-1.jpg'
  },
  {
    id: 5,
    name: 'Teclado Mecánico Gamer',
    price: 49.99,
    stock: 20,
    pathImage: 'https://web-pro-resources.s3.us-east-2.amazonaws.com/public/optimized-resources/product/9c31805f-d5fa-496e-af25-45ca82dcf1ec/image/teclado-gamming-multimedialuz-lednegro-600x600.jpg'
  },
  {
    id: 6,
    name: 'Mouse Gamer Logitech',
    price: 29.99,
    stock: 18,
    pathImage: 'https://m.media-amazon.com/images/I/61QY3V6A-NL.jpg'
  },
  {
    id: 7,
    name: 'Tablet Xiaomi Pad',
    price: 399.99,
    stock: 7,
    pathImage: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    name: 'Smartwatch Amazfit',
    price: 169.99,
    stock: 9,
    pathImage: 'https://cdn.mos.cms.futurecdn.net/FkGweMeB7hdPgaSFQdgsfj.jpg'
  },
  {
    id: 9,
    name: 'Disco Duro Externo 1TB',
    price: 64.99,
    stock: 14,
    pathImage: 'https://m.media-amazon.com/images/I/61rp7GucANL.jpg'
  },
  {
    id: 10,
    name: 'Cámara Web HD',
    price: 89.99,
    stock: 11,
    pathImage: 'https://www.steren.com.ec/media/catalog/product/cache/0236bbabe616ddcff749ccbc14f38bf2/image/214739381/webcam-usb-full-hd.jpg'
  },
  ];
  export const HomeScreen = () => {
      //Función para resetear el carrito
      const resetCar = () => setCar([]);
    //useState para manipular el estado del carrito de compras
    const [car, setCar] = useState<Car[]>([]);
    //manipular el estado del producto
    const [productState, setProductState] = useState(products);
    //Manipular el modal de car
    const [showModal, setShowModal] = useState<boolean>(false);

    //Funcion para agregar al carrito de compras
    const productAdded = (idProduct: number, quantity: number) => {
      const product = productState.find(item => item.id === idProduct);
      if (!product) {
        return;
      }
      const productInCar: Car = {
        id: product.id,
        name: product.name,
        price: product.price,
        totalQuantity: quantity,
      };
      setCar([...car, productInCar]);
      console.log(car);
    };

    //Funcion para controlar el stock
    const handleStock = (id: number, quantity: number) => {
      const updateStock = productState.map(item => item.id === id ? { ...item, stock: item.stock - quantity } : item);
      setProductState(updateStock);
      //llamar a la función para agregar al carrito de compras
      productAdded(id, quantity);
    };
  return (
    <View style={{ flex: 1 }}>
      <StatusBar backgroundColor={PRIMARY_COLOR} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 8 }}>
        <TitleComponent title='Productos' />
        <View style={styles.cartIconContainer}>
          <TouchableOpacity style={{ position: 'relative' }} onPress={() => setShowModal(true)}>
            {car.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{car.length}</Text>
              </View>
            )}
            <Text style={styles.cartIcon}>💳</Text>
          </TouchableOpacity>
          <Text style={styles.payText}>Pagar</Text>
        </View>
      </View>
      <BodyComponent>
         <FlatList
         data = {productState}
         renderItem = {({item})=> <CardProduct product={item} handleChangeStockProduct={handleStock}/>}
         keyExtractor = {item => item.id.toString()}/> 
      </BodyComponent>
      <ModalCar isVisible={showModal} car={car} 
      setShowmodal={() => setShowModal(!showModal)} resetCar={resetCar}/>
    </View>
  )
}
