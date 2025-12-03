import colors from '@/app/styles/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { Text, TouchableOpacity, View, type ViewProps } from 'react-native'
import { styles } from './styles'

interface BaseSectionProps extends ViewProps {
  title: string
  viewMore?: boolean
  children: React.ReactNode
}

export function BaseSection({
  children,
  title,
  viewMore = false,
  ...rest
}: BaseSectionProps) {
  return (
    <View style={styles.container} {...rest}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {viewMore && (
          <TouchableOpacity>
            <MaterialIcons
              name='keyboard-double-arrow-right'
              color={colors.text}
              size={24}
            />
          </TouchableOpacity>
        )}
      </View>
      {children}
    </View>
  )
}
