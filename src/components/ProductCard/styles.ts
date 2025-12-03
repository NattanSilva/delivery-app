import colors from '@/app/styles/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 16,
    gap: 8,
    backgroundColor: colors.bgLight,
    borderRadius: 16,
  },
  boxContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.textGrayLight,
    borderRadius: 50,
    padding: 8,
  },
  infoContainer: {
    flex: 1,
    flexDirection: 'column',
    gap: 8,
    maxWidth: '65%',
  },
  title: {
    color: colors.text,
    fontWeight: 'bold',
    fontSize: 16,
  },
  subtitle: {
    color: colors.textGray,
    fontSize: 16,
  },
  arrowContainer: {
    width: '16%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomRightRadius: 16,
    borderTopRightRadius: 16,
  },
})
