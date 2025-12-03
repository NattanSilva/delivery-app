import colors from '@/app/styles/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'column',
    gap: 16,
  },
  searchContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.bgLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 50,
  },
  searchInput: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
  },
  scan: {
    marginRight: 6,
  },
  scrollContainer: {
    width: '100%',
    flexDirection: 'row',
  },
  scrollMenuContent: {
    gap: 8,
  },
  option: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 50,
    backgroundColor: colors.bgLight,
  },
  optionSelected: {
    backgroundColor: colors.orange,
  },
  optionText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
  },
})
