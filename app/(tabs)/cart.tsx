import { ShoppingBag } from 'phosphor-react-native';

import { TabPlaceholder } from '../../src/screens/TabPlaceholder';

export default function CartScreen() {
  return <TabPlaceholder icon={ShoppingBag} title="Cart" message="Your bag is empty. Cart and checkout are built in a later stage." />;
}
