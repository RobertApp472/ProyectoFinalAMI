
import {StyleSheet} from 'react-native';
import { INPUT_COLOR, PRIMARY_COLOR, SECONDARY_COLOR } from '../commons/constants';

export const styles = StyleSheet.create({
    // Textos y títulos globales
    globalTitle: {
        color: SECONDARY_COLOR,
        fontSize: 25,
        paddingHorizontal: 30,
        paddingVertical: 30,
        fontWeight: 'bold',
    },
    titleBody: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    descriptionBody: {
        fontSize: 16,
        color: 'black',
    },
    textRedirection: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        marginTop: 20,
    },

    // Inputs
    inputText: {
        backgroundColor: INPUT_COLOR,
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 10,
    },
    contentInput: {
        marginTop: 40,
        gap: 10,
    },

    // Botones
    button: {
        backgroundColor: PRIMARY_COLOR,
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: SECONDARY_COLOR,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    registerButton: {
        backgroundColor: PRIMARY_COLOR,
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        alignItems: 'center',
    },
    registerButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 16,
    },

    // Tarjetas de producto
    contentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: SECONDARY_COLOR,
        borderRadius: 10,
        padding: 16,
        shadowColor: '#000',
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 16,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    titleCard: {
        fontWeight: 'bold',
        fontSize: 18,
        color: 'black',
    },
    imageCard: {
        width: 70,
        height: 70,
        borderRadius: 10,
        marginBottom: 10,
    },
    iconCard: {
        flex: 1,
        alignItems: 'flex-end',
        backgroundColor: 'red',
    },
    outOfStock: {
        color: 'red',
        fontWeight: 'bold',
        fontSize: 16,
        marginLeft: 10,
    },

    // Modal general
    contentPrincipalModal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    contentModal: {
        margin: 10,
        backgroundColor: SECONDARY_COLOR,
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        borderColor: '#ccc',
        borderWidth: 1,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        minHeight: '60%',
        minWidth: '90%',
        maxHeight: '90%',
        alignSelf: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
    },
    closeButtonText: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    modalTitle: {
        marginTop: 40,
        fontSize: 20,
        fontWeight: 'bold',
        color: 'black',
    },
    divider: {
        height: 1,
        backgroundColor: '#ccc',
        marginVertical: 10,
        width: '100%',
    },
    imageModal: {
        width: 150,
        height: 150,
        borderRadius: 10,
    },
    contentBodyModal: {
        alignItems: 'center',
    },

    // Modal cantidad
    contentQuantity: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonQuantity: {
        backgroundColor: PRIMARY_COLOR,
        width: 40,
        height: 40,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
    },
    textButtonQuantity: {
        color: SECONDARY_COLOR,
        fontSize: 18,
        fontWeight: 'bold',
    },
    textQuantity: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    buttonAddCart: {
        backgroundColor: PRIMARY_COLOR,
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },

    // Carrito y badge
    cartIconContainer: {
        alignItems: 'center',
    },
    cartIcon: {
        fontSize: 32,
    },
    cartBadge: {
        position: 'absolute',
        top: -8,
        right: -8,
        backgroundColor: 'red',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 5,
        zIndex: 1,
    },
    cartBadgeText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
    },
    payText: {
        fontSize: 14,
        color: SECONDARY_COLOR,
        marginTop: -2,
    },

    // Tabla de carrito
    carTableHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    carTableHeaderText: {
        fontWeight: 'bold',
    },
    carTableRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    carTableCellName: {
        flex: 2,
    },
    carTableCell: {
        flex: 1,
        textAlign: 'center',
    },
    payButton: {
        backgroundColor: '#2ecc71',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    payButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    payTotal: {
        fontWeight: 'bold',
        fontSize: 18,
        marginLeft: 12,
    },

    // Iconos y utilidades
    eyeIcon: {
        position: 'absolute',
        right: 10,
        top: 25,
    },
});
