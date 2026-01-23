// assets/styles/addModalStyles.ts

import { Platform, StyleSheet } from 'react-native';

// Cores centrais para melhor manutenção
const COLORS = {
    BACKGROUND_DARK: '#121212',
    MODAL_BG: '#1c1c1e',
    TEXT_LIGHT: '#fff',
    TEXT_DARK: '#000',
    ACCENT: '#f59e0b',
    BORDER_DARK: '#444',
    INPUT_BG: '#2a2a2a',
};

export const addStyles = StyleSheet.create({
    overlay: { 
        flex: 1, 
        backgroundColor: 'rgba(0,0,0,0.8)', 
        // ⭐️ REMOVIDO: justifyContent: 'center' 
        // A centralização será feita com alignItems, mas o KeyboardAvoidingView deve gerenciar a posição vertical.
        padding: 20,
        // Garante que ele ocupe todo o espaço e permita o scrolling/ajuste.
        // O `justifyContent` será mantido no modal, mas o container principal não o ancorará.
        alignItems: 'center', 
    },
    modal: { 
        backgroundColor: COLORS.MODAL_BG, 
        borderRadius: 16, // Um pouco menor para visual desktop
        padding: 24, 
        borderWidth: 1, 
        borderColor: COLORS.ACCENT,
        // Adiciona justifyContent para centralizar o conteúdo dentro do modal, 
        // mas a posição vertical é determinada pela KeyboardAvoidingView no componente.
        justifyContent: 'center', 
        
        // Ajuste para PC: Define um tamanho fixo e centraliza
        ...Platform.select({
            web: {
                width: '90%', 
                maxWidth: 450, // Limita a largura em telas grandes
                maxHeight: '90%',
                overflow: 'hidden',
            },
        }),
    },
    title: { 
        fontSize: 24, 
        fontWeight: 'bold', 
        color: COLORS.ACCENT, 
        textAlign: 'center', 
        marginBottom: 20 
    },
    input: { 
        backgroundColor: COLORS.INPUT_BG, 
        color: COLORS.TEXT_LIGHT, 
        borderRadius: 12, 
        padding: 14, 
        marginBottom: 16, 
        borderWidth: 1, 
        borderColor: COLORS.BORDER_DARK, 
        fontSize: 16,
        // Ajuste para PC: Garante que o cursor e o texto se alinhem bem
        ...Platform.select({
            web: {
                // Garante que o texto seja centralizado verticalmente no web
                outlineWidth: 0, 
            },
        }),
    },
    picker: { 
        marginBottom: 16 
    },
    // ⭐️ CORREÇÃO: A cor do placeholder deve ser alterada no componente, mas 
    // se esta propriedade for usada para forçar a cor, a ajustamos aqui:
    placeholder: {
        color: '#9ca3af' // Cinza claro (substituindo o 'red' original)
    },
    label: { 
        color: COLORS.ACCENT, 
        fontWeight: '600', 
        marginBottom: 8, 
        fontSize: 15 
    },
    optionsContainer: { 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        gap: 8, 
        justifyContent: 'center' 
    },
    option: { 
        backgroundColor: COLORS.INPUT_BG, 
        paddingHorizontal: 14, 
        paddingVertical: 8, 
        borderRadius: 10, 
        minWidth: 80, 
        alignItems: 'center', 
        borderWidth: 1, 
        borderColor: COLORS.BORDER_DARK,
        // Ajuste para PC: Efeito hover visual (se estiver usando TouchableOpacity)
        ...Platform.select({
             web: {
                 cursor: 'pointer',
             }
        })
    },
    optionSelected: { 
        backgroundColor: COLORS.ACCENT, 
        borderColor: COLORS.ACCENT 
    },
    optionText: { 
        color: COLORS.TEXT_LIGHT, 
        fontSize: 14, 
        fontWeight: '500' 
    },
    optionTextSelected: { 
        color: COLORS.TEXT_DARK, 
        fontWeight: 'bold' 
    },
    buttons: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginTop: 10, 
        gap: 12 
    },
    confirmButton: { 
        flex: 1, 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'center', 
        backgroundColor: COLORS.ACCENT, 
        paddingVertical: 14, 
        borderRadius: 12, 
        gap: 8,
        ...Platform.select({ web: { cursor: 'pointer' } })
    },
    cancelButton: { 
        flex: 1, 
        backgroundColor: '#333', 
        paddingVertical: 14, 
        borderRadius: 12, 
        alignItems: 'center',
        ...Platform.select({ web: { cursor: 'pointer' } })
    },
    buttonText: { 
        color: COLORS.TEXT_DARK, 
        fontWeight: 'bold', 
        fontSize: 16 
    },
});

