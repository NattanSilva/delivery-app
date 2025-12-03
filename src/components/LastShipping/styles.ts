import colors from '@/app/styles/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'column',
    gap: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.orange,
    position: 'relative',
    overflow: 'hidden',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    width: '45%',
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  idCard: {
    width: '50%',
    padding: 8,
    backgroundColor: colors.text,
    borderRadius: 32,
    color: colors.orange,
    fontWeight: '500',
    fontSize: 16,
    textAlign: 'center',
  },
  image: {
    width: 240,
    height: 240,
    position: 'absolute',
    bottom: -80,
    right: -72,
    opacity: 0.75,
    zIndex: -1,
  }
})
