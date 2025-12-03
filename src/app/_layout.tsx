import { Stack } from 'expo-router'
import { View } from 'react-native'
import colors from './styles/colors'

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bgDark }}>
      <Stack>
        <Stack.Screen name='index' options={{ headerShown: false }} />
      </Stack>
    </View>
  )
}
