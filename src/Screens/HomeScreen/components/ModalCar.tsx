import React from 'react'
import { View, Text, Modal} from 'react-native'
import { TouchableOpacity } from 'react-native';
import { Car } from '../HomeScreen';
import { FlatList } from 'react-native-gesture-handler';
import { styles } from '../../../theme/appTheme';


//interface props
interface Props {   
    isVisible: boolean;
    setShowmodal: () => void;
    car: Car[];
    resetCar: () => void;
}

export const ModalCar = ({ isVisible, setShowmodal, car, resetCar }: Props) => {
  const totalGeneral = car.reduce((acc, item) => acc + item.price * item.totalQuantity, 0);
  const handlePay = () => {
    alert('Gracias por su compra!');
    setShowmodal();
    resetCar();
  };
  return (
    <Modal visible={isVisible} animationType="slide" transparent={true}>
      <View style={styles.contentPrincipalModal}>
        <View style={styles.contentModal}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={styles.modalTitle}>Detalle de compra</Text>
            <TouchableOpacity onPress={setShowmodal} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>X</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
         
          <View style={styles.carTableHeader}>
            <Text style={[styles.carTableHeaderText, styles.carTableCellName]}>Producto</Text>
            <Text style={[styles.carTableHeaderText, styles.carTableCell]}>Precio</Text>
            <Text style={[styles.carTableHeaderText, styles.carTableCell]}>Cantidad</Text>
            <Text style={[styles.carTableHeaderText, styles.carTableCell]}>Total</Text>
          </View>
          <FlatList
            data={car}
            renderItem={({ item }) => (
              <View style={styles.carTableRow}>
                <Text style={styles.carTableCellName}>{item.name}</Text>
                <Text style={styles.carTableCell}>{item.price.toFixed(2)}</Text>
                <Text style={styles.carTableCell}>{item.totalQuantity}</Text>
                <Text style={styles.carTableCell}>{(item.price * item.totalQuantity).toFixed(2)}</Text>
              </View>
            )}
            keyExtractor={(item) => item.id.toString()}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 16 }}>
            <TouchableOpacity style={styles.payButton} onPress={handlePay}>
              <Text style={styles.payButtonText}>Pagar:</Text>
            </TouchableOpacity>
            <Text style={styles.payTotal}>${totalGeneral.toFixed(2)}</Text>
          </View>
        </View>
      </View>
    </Modal>
  )
}
