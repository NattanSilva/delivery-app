import colors from '@/app/styles/colors'
import { AntDesign, Feather } from '@expo/vector-icons'
import { useState } from 'react'
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import { ProductList } from '../ProductList'
import { styles } from './styles'

export function RecentShipmnent() {
  const [options, setOptions] = useState([
    {
      id: 1,
      name: 'All',
      selected: true,
    },
    {
      id: 2,
      name: 'Pending',
      selected: false,
    },
    {
      id: 3,
      name: 'Delivered',
      selected: false,
    },
    {
      id: 4,
      name: 'Cancelled',
      selected: false,
    },
    {
      id: 5,
      name: 'Returned',
      selected: false,
    },
    {
      id: 6,
      name: 'Lost',
      selected: false,
    },
  ])

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TouchableOpacity>
          <Feather name='search' size={24} color={colors.textGray} />
        </TouchableOpacity>
        <TextInput
          style={styles.searchInput}
          placeholderTextColor={colors.textGray}
          placeholder='Enter your receipt number'
        />
        <TouchableOpacity style={styles.scan}>
          <AntDesign name='scan' size={24} color={colors.textGray} />
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollMenuContent}
      >
        {options.map((option) => (
          <TouchableOpacity
            activeOpacity={0.8}
            key={option.id}
            style={[styles.option, option.selected && styles.optionSelected]}
          >
            <Text style={styles.optionText}>{option.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ProductList />
    </View>
  )
}
