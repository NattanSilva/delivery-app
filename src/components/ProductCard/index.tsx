import colors from '@/app/styles/colors'
import { Ionicons, MaterialIcons } from '@expo/vector-icons'
import { Text, TouchableOpacity, View, ViewProps } from 'react-native'
import { styles } from './styles'

interface ProductCardProps extends ViewProps {
  title: string
  id: string
}

export function ProcutCard({ title, id, ...rest }: ProductCardProps) {
  return (
    <View style={styles.container} {...rest}>
      <View style={styles.boxContainer}>
        <Ionicons name='cube-outline' size={32} color={colors.text} />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>
          {title}
        </Text>
        <Text style={styles.subtitle}>ID: {id}</Text>
      </View>
      <TouchableOpacity style={styles.arrowContainer}>
        <MaterialIcons name='arrow-forward-ios' size={24} color={colors.text} />
      </TouchableOpacity>
    </View>
  )
}
