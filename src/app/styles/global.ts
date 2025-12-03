import { StyleSheet } from 'react-native'
import colors from './colors'

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: colors.bgDark,
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  scrollContent: {
    flexDirection: 'column',
    gap: 24,
    flexGrow: 1,
    paddingBottom: 40,
  },
})

export default styles
