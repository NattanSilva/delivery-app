import colors from '@/app/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './styles'

export function UserTab() {
  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: 'https://avatars.githubusercontent.com/u/103470844?v=4',
          }}
          alt='Avatar'
          style={styles.avatar}
        />
        <View>
          <Text style={styles.title}>Nattan Silva</Text>
          <Text style={styles.subtitle}>João Pessoa, BR</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.notification} activeOpacity={0.8}>
        <MaterialCommunityIcons name='bell' color={colors.text} size={24} />
      </TouchableOpacity>
    </View>
  )
}
