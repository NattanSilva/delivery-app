import colors from '@/app/styles/colors'
import { Ionicons } from '@expo/vector-icons'
import { Linking, TouchableOpacity, View } from 'react-native'
import { styles } from './styles'

export function Footer() {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() =>
          Linking.openURL('https://www.instagram.com/nattan_silva_/')
        }
      >
        <Ionicons name='logo-instagram' size={26} color={colors.textGrayLight} />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          Linking.openURL('https://www.facebook.com/natanel.leitesilva')
        }
      >
        <Ionicons name='logo-facebook' size={26} color={colors.textGrayLight} />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => Linking.openURL('https://x.com/natanxboy')}
      >
        <Ionicons name='logo-twitter' size={26} color={colors.textGrayLight} />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          Linking.openURL('https://www.linkedin.com/in/nattansilva/')
        }
      >
        <Ionicons name='logo-linkedin' size={26} color={colors.textGrayLight} />
      </TouchableOpacity>
    </View>
  )
}
