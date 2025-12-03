import { ScrollView } from 'react-native'
import { ProcutCard } from '../ProductCard'
import { styles } from './styles'

const products = [
  {
    id: 'V123987AB452',
    title: 'Apple 2022 MacBook Pro',
  },
  {
    id: 'K789321RT884',
    title: 'Samsung Galaxy S24 Ultra',
  },
  {
    id: 'M456872PL221',
    title: 'Sony WH-1000XM5 Headphones',
  },
  {
    id: 'Z889154QW732',
    title: 'Logitech MX Master 3S Mouse',
  },
  {
    id: 'Q123456RT789',
    title: 'Microsoft Surface Pro 8',
  },
  {
    id: 'A789321QW123',
    title: 'OnePlus 10 Pro',
  },
  {
    id: 'K456872PL789',
    title: 'Nikon Z6',
  },
  {
    id: 'M789154QW321',
    title: 'Canon EOS R6',
  },
]

export function ProductList() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {products.map((item) => (
        <ProcutCard key={item.id} title={item.title} id={item.id} />
      ))}
    </ScrollView>
  )
}
