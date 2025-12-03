import colors from '@/app/styles/colors'
import { FontAwesome5 } from '@expo/vector-icons'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './styles'

export function LastShipping() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Premium Box Packing</Text>
        <TouchableOpacity activeOpacity={0.8}>
          <FontAwesome5
            name='arrow-circle-right'
            size={32}
            color={colors.text}
          />
        </TouchableOpacity>
      </View>
      <Text style={styles.idCard}>ID: V123456AF789</Text>
      <Image source={require('../../../assets/box.png')} style={styles.image} />
    </View>
  )
}
