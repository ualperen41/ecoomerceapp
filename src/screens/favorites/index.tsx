import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import ProductItem from '../../components/products/productItem'
import defaultScreenStyle from '../../styles/defaultScreenStyle'
import { windowHeight } from '../../utils/constants'
import AppColors from '../../theme/colors'
import { Heart } from 'iconsax-react-nativejs'
import AppRoutes from '../../utils/routes'
import Button from '../../components/ui/button'
import UserCheck from '../../components/ui/userCheck'

const Favorites:React.FC<any> = ({navigation}) => {
    const {favorites} = useSelector((state:RootState) => state.favorites)
    const {isLogin} = useSelector((state:RootState) => state.auth)
    if (isLogin)
  return (
     <View style={defaultScreenStyle.container}>
        <FlatList
          ListEmptyComponent={<View style={{
            justifyContent: "center",
            height: windowHeight * 0.5
          }}>
            <View style={{ justifyContent: "center", alignItems: "center", marginBottom: 50 }}>
              <Heart size={100} color={AppColors.RED} variant="Bold" />
              <Text style={{ fontSize: 18, fontWeight: "500", color: AppColors.GRAY, marginVertical: 10 }}>Henüz favorilere ürün eklenmedi</Text>
            </View>
            <Button
              onPress={() => navigation.navigate(AppRoutes.PRODUCTLIST)}
              type="fullFiled" title="Ürünlere Göz At" />
          </View>}
          numColumns={2}
          data={favorites}
          renderItem={({ item }) => <ProductItem product={item} />}
        />
      </View>
  )
  else 
      return (
  <UserCheck description="Favorileri görüntülemek için lütfen giriş yapın.Hesabınız yoksa hemen bir hesap oluşturun." />)
};     

export default Favorites

const styles = StyleSheet.create({})