import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store/store'
import defaultScreenStyle from '../../styles/defaultScreenStyle'
import CartItem from '../../components/cart/cartItem'
import OrderSummary from '../../components/cart/orderSummary'
import Button from '../../components/ui/button'
import AppRoutes from '../../utils/routes'
import { windowHeight } from '../../utils/constants'
import { ShoppingCart } from 'iconsax-react-nativejs'
import AppColors from '../../theme/colors'
import UserCheck from '../../components/ui/userCheck'
import { openModal } from '../../store/slice/authSlice'

interface Props {}

const Cart:React.FC<Props> = ({ navigation, route }) => {
  const {cart} = useSelector((state:RootState)=> state.cart)
  const {isLogin} = useSelector((state:RootState) => state.auth)
  const dispatch: AppDispatch = useDispatch()
  const cartProduct = cart?.length
  const handleCheckOut = () => {
    if (isLogin)
      navigation.navigate(AppRoutes.CHECKOUT)
    else 
      dispatch(openModal())
  }
  
  return (
    <View style={defaultScreenStyle.container}>
        <FlatList
        ListEmptyComponent={<View style={{
          justifyContent: "center",
          height: windowHeight * 0.5
        }}>
          <View style={{ justifyContent: "center", alignItems: "center", marginBottom: 50 }}>
            <ShoppingCart size={100} color={AppColors.PRIMARY} variant="TwoTone" />
            <Text style={{ fontSize: 18, fontWeight: "500", color: AppColors.GRAY, marginVertical: 10 }}>Henüz sepete ürün eklenmedi</Text>
          </View>
          <Button
            onPress={() => navigation.navigate(AppRoutes.PRODUCTLIST)}
            type="fullFiled" title="Ürünlere Göz At" />
        </View>}
        data={cart}
        renderItem={({ item }) => <CartItem product={item} />}
        ListFooterComponent={<OrderSummary />}
      />
       {
        cartProduct !== 0 && <View>
          <Button
           onPress={handleCheckOut}
            type="fullFiled" title="Check Out" />
        </View>
      }
     
    </View>
  )
 
}

export default Cart

const styles = StyleSheet.create({})