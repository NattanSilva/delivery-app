import { BaseSection } from '@/components/BaseSection'
import { Footer } from '@/components/Footer'
import { LastShipping } from '@/components/LastShipping'
import { RecentShipmnent } from '@/components/RecentShipment'
import { UserTab } from '@/components/UserTab'
import { ScrollView } from 'react-native'
import styles from './styles/global'

export default function Home() {
  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={styles.scrollContent}
    >
      <UserTab />
      <BaseSection title='Current Shipping'>
        <LastShipping />
      </BaseSection>
      <BaseSection title='Recent Shipping' viewMore>
        <RecentShipmnent />
      </BaseSection>
      <Footer />
    </ScrollView>
  )
}
