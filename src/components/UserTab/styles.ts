import colors from '@/app/styles/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 60,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatarContainer: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 50,
    backgroundColor: colors.bgLight,
    paddingHorizontal: 12,
  },
  avatar: {
    borderRadius: 50,
    height: 40,
    width: 40,
  },
  title: {
    color: colors.text,
    fontWeight: '400',
    fontSize: 20,
  },
  subtitle: {
    color: colors.textGray,
    fontSize: 12,
  },
  notification: {
    width: 60,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    backgroundColor: colors.bgLight,
  },
})
