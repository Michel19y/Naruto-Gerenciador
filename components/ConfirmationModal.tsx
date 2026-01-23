// components/ConfirmationModal.tsx

import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
  confirmText: string;
  cancelText: string;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  visible,
  onClose,
  title,
  message,
  onConfirm,
  confirmText,
  cancelText,
}) => {
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          
          <Icon name="alert-circle-outline" size={30} color="#f59e0b" style={styles.icon} />
          
          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.modalText}>{message}</Text>

          <View style={styles.buttonContainer}>
            
            {/* Botão Cancelar (Cor Secundária) */}
            <TouchableOpacity 
              style={[styles.button, styles.buttonCancel]} 
              onPress={onClose}
            >
              <Text style={styles.textCancel}>{cancelText}</Text>
            </TouchableOpacity>
            
            {/* Botão Confirmar (Cor Primária/Destrutiva) */}
            <TouchableOpacity
              style={[styles.button, styles.buttonConfirm]}
              onPress={onConfirm}
            >
              <Text style={styles.textConfirm}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalView: {
    margin: 20,
    backgroundColor: '#1e1e1e', // Fundo escuro
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#f59e0b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxWidth: 300,
  },
  icon: {
    marginBottom: 10,
  },
  modalTitle: {
    marginBottom: 10,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ddd',
  },
  modalText: {
    marginBottom: 25,
    textAlign: 'center',
    color: '#aaa',
    fontSize: 14,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  button: {
    borderRadius: 8,
    padding: 10,
    elevation: 2,
    flex: 1,
    alignItems: 'center',
  },
  buttonConfirm: {
    backgroundColor: '#ff3333', // Vermelho Destrutivo
  },
  buttonCancel: {
    backgroundColor: '#3a3a3a', // Cinza para cancelar
  },
  textConfirm: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  textCancel: {
    color: '#f59e0b', // Cor de destaque para o cancelamento
    fontWeight: 'bold',
    textAlign: 'center',
  },
});