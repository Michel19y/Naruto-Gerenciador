// assets/styles/modalStyles.ts

import { StyleSheet } from 'react-native';

export const editModalStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: '#000000cc',
        justifyContent: 'center',
        padding: 20,
    },
    modal: {
        backgroundColor: '#1c1c1e',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#f59e0b',
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#444',
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
        backgroundColor: '#2a2a2a',
        color: '#fff',
        fontSize: 16,
    },
    picker: {
        marginBottom: 16,
    },
    label: {
        color: '#f59e0b',
        fontWeight: '600',
        marginBottom: 8,
        fontSize: 15,
    },
    optionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center',
    },
    option: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#2a2a2a',
        marginBottom: 6,
        flexGrow: 1, 
        minWidth: 70, 
    },
    selected: {
        backgroundColor: '#f59e0b',
    },
    optionText: {
        color: '#fff',
        textAlign: 'center',
    },
    selectedText: {
        color: '#000',
        fontWeight: 'bold',
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
        gap: 12,
    },
    confirm: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        justifyContent: 'center',
        backgroundColor: '#f59e0b',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
    },
    cancel: {
        flex: 1,
        backgroundColor: '#444',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnText: {
        color: '#000',
        fontWeight: 'bold',
    },
});