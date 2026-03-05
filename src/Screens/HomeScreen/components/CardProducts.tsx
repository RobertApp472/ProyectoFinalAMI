import React, { useState } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { Product } from '../HomeScreen'
import { styles } from '../../../theme/appTheme';
import { ModalProduct } from './ModalProduct';


interface Props {
    product: Product
    handleChangeStockProduct: (id: number, quantity: number) => void;
}
export const CardProduct = ({ product, handleChangeStockProduct }: Props) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <View>
      <View style={styles.contentCard}>
        <Image
          source={{ uri: product.pathImage }}
          style={styles.imageCard}
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.titleCard}>{product.name}</Text>
        </View>

        {product.stock === 0 ? (
          <Text style={styles.outOfStock}>Producto agotado</Text>
        ) : (
          <TouchableOpacity onPress={() => setShowModal(!showModal)}>
            <Text style={{ fontSize: 30 }}>🛒</Text>
          </TouchableOpacity>
        )}
      </View>

      <ModalProduct isInvisible={showModal} setShowModal={() => setShowModal(!showModal)} 
        product={product}
        handleChangeStockProduct={handleChangeStockProduct}/>
    </View>
  );
};