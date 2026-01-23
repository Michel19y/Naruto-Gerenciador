import { StyleSheet } from 'react-native';

export const headerstyles = StyleSheet.create({
  titleContainer: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 18,
    borderBottomColor: '#f59e0b',
    borderBottomWidth: 2,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  titleText: { 
    color: '#f59e0b', 
    fontSize: 28, 
    fontWeight: 'bold' 
  },
  actionsRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    paddingVertical: 12, 
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
  },
  actionButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8, 
    backgroundColor: '#f59e0b', 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 10, 
    elevation: 3,
    minWidth: 100,
    justifyContent: 'center',
  },
  actionButtonText: { 
    fontWeight: 'bold', 
    color: '#000',
    fontSize: 14,
  },
  loadingText: { 
    textAlign: 'center', 
    color: '#f59e0b', 
    marginTop: 20, 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});
