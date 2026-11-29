import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect } from 'react';
import defaultScreenStyle from '../../styles/defaultScreenStyle';

import { RouteType } from '../../routes/RouteType';
import { windowHeight, windowWidth } from '../../utils/constants';
import { ArrowLeft, Heart, ShoppingCart } from 'iconsax-react-nativejs';
import ProductInfo from '../../components/products/productInfo';
import ProductDescription from '../../components/products/productDescription';
import ProductSize from '../../components/products/productSize';
import AppColors from '../../theme/colors';
import Button from '../../components/ui/button';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/slice/cartSlice';
import { addToFavorite } from '../../store/slice/favoriteSlice';
import { openModal } from '../../store/slice/authSlice';
type Props = RouteType<'productDetail'>;

const ProductDetail: React.FC<Props> = ({ navigation, route }) => {

 const {product} = route.params
  const { favorites } = useSelector((state: RootState) => state.favorites);
  const {isLogin} = useSelector((state:RootState) => state.auth)
  const isFavorite = favorites.find((item) => item.id === product.id);
  const handleAddToFavorites = () => {
    if (isLogin)
      dispatch(addToFavorite(product))
    else
      dispatch(openModal())
  }
 
  const dispatch:AppDispatch = useDispatch()
  return (
    <View style={defaultScreenStyle.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'absolute',
          top: windowHeight * 0.08,
          width: windowWidth,
          paddingHorizontal: 15,
          zIndex: 99,
        }}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
          style={styles.buttonContainer}
        >
          <ArrowLeft />
        </TouchableOpacity>
        <TouchableOpacity
        onPress={handleAddToFavorites}
        style={styles.buttonContainer}>
          <Heart variant="Bold" color={isFavorite ? AppColors.DELETE : AppColors.GRAY} />
        </TouchableOpacity>
      </View>
      <ScrollView>
        <Image style={styles.image} source={{ uri: product?.image }} />

        <View style={{ paddingHorizontal: 15, marginTop: 20 }}>
          <ProductInfo product={product} />
          <ProductDescription product={product} />
          <ProductSize product={product} />
        </View>
      </ScrollView>
      <View
        style={{
          backgroundColor: AppColors.WHITE,
          height: windowHeight * 0.13,
          flexDirection: 'row',
        }}
      >
        <View style={{ flex: 2, padding: 10, justifyContent: 'center' }}>
          <Button type="fullFiled" title="Buy Now" />
        </View>
        <View style={{ flex: 1, padding: 10, justifyContent: 'center' }}>
          <Button  onPress={() => dispatch(addToCart(product))} type="icon"  icon={<ShoppingCart size={28} variant='Bold' color={AppColors.GRAY }/>}/>
        </View>
      </View>
    </View>
  );
};

export default ProductDetail;

const styles = StyleSheet.create({
  image: {
    width: windowWidth,
    height: windowHeight * 0.6,
    resizeMode: 'cover',
  },
  buttonContainer: {
    backgroundColor: '#D3D0D0',
    padding: 15,
    borderRadius: 100,
  },
});
