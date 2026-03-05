import React, { useState } from 'react'
import { Modal, View, Text, useWindowDimensions, Image, TouchableOpacityProps } from 'react-native';
import { styles } from '../../../theme/appTheme';
import { TouchableOpacity } from 'react-native';
import { Product } from '../HomeScreen';

interface Props {
    product: Product;
    isInvisible: boolean;
    setShowModal: (value: boolean) => void;
    handleChangeStockProduct: (id: number, quantity: number) => void;
}
export const ModalProduct = ({ isInvisible, setShowModal, product, handleChangeStockProduct }: Props) => {
//hook useDimentions: obtener las dimensiones de la pantalla
const { width, height } = useWindowDimensions();
//manipular el estado del contador
const [quantity, setquantity] = useState<number>(1);
//Funcion para actualizar el estado del contador
const handleQuantity = (value: number) => {
    setquantity(quantity + value);
}

//Funcion para agregar al carrito y actualizar el stock del producto
const handleAddProduct = () => {
    handleChangeStockProduct(product.id, quantity);
    setquantity(1);
    setShowModal(false);
}

return (
  <Modal visible={isInvisible} animationType="slide" transparent={true}>
    <View style={styles.contentPrincipalModal}>
      <View 
        style={[
          styles.contentModal, 
          { width: width * 0.8, height: height * 0.4 }
        ]}>
        <TouchableOpacity
          onPress={() => setShowModal(false)}
          style={styles.closeButton}>
          <Text style={styles.closeButtonText}>X</Text>
        </TouchableOpacity>
        <Text style={styles.modalTitle}>
        {product.name} - ${product.price.toFixed(2)}
        </Text>
        <View style={styles.divider} />
        <View style={styles.contentBodyModal}>
            <Image 
            source={{
                uri: product.pathImage 
                }} 
                style={styles.imageModal} />
        </View>
        <View style={styles.contentQuantity}>
            <TouchableOpacity onPress={() => handleQuantity(1)}
            disabled={quantity === product.stock}
            style={styles.buttonQuantity}>
                <Text style={styles.textButtonQuantity}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity>
                <Text style={styles.textQuantity}>{quantity}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleQuantity(-1)}
            disabled={quantity === 1}
            style={styles.buttonQuantity}>
                <Text style={styles.textButtonQuantity}>-</Text>
            </TouchableOpacity>

        </View>
                    <View>
                <Text style={styles.textQuantity}>
                    Total: ${(product.price * quantity).toFixed(2)}
                </Text>
            </View>
        <TouchableOpacity style={styles.buttonAddCart} onPress={handleAddProduct}>
            <Text style={styles.textButtonQuantity}>Agregar al carrito + </Text>
        </TouchableOpacity>
    </View>
    </View>
  </Modal>
)};