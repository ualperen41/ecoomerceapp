import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import AppColors from '../../theme/colors';
import { Add, Heart } from 'iconsax-react-nativejs';
import { windowHeight, windowWidth } from '../../utils/constants';
import { useNavigation } from '@react-navigation/native';
import AppRoutes from '../../utils/routes';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/slice/cartSlice';
import { addToFavorite } from '../../store/slice/favoriteSlice';
import { ProductItemProps } from '../../model/ui/productItemProps';
import { openModal } from '../../store/slice/authSlice';
const ProductItem:React.FC<ProductItemProps> = ({ product,type }) => {
  const navigation = useNavigation();
  const dispatch:AppDispatch = useDispatch()
  const { favorites } = useSelector((state: RootState) => state.favorites);
  const {isLogin} = useSelector((state:RootState) => state.auth)
  const isFavorite = favorites.find(item => item.id === product.id);
  const handleAddToFavorites = () => {
    if (isLogin) 
      dispatch(addToFavorite(product))
    else
      dispatch(openModal())
  }
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(AppRoutes.PRODUCTDETAIL, { product: product })
      }
      style={styles.container}
    >
      <TouchableOpacity
        onPress={handleAddToFavorites}
        style={{ position: 'absolute', right: 5, top: 5, zIndex: 99 }}
      >
        <Heart color={isFavorite ? AppColors.DELETE : AppColors.GRAY} size={30} variant="Bold" />
      </TouchableOpacity>
      <Image style={styles.image} source={{ uri: product.image }} />
      <View style={{ padding: 10}}>
        <Text style={styles.title} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.price}>{product.price}</Text>
      </View>
      {
        type == "list" && 
        <View>
        <TouchableOpacity
        onPress={() => dispatch(addToCart(product))}
        style={{
          backgroundColor:AppColors.PRIMARY,
          borderRadius:100,
          padding:1,
          justifyContent:"center",
          alignItems:"center"
        }}
        >
          <Add color='white' size={30}/>
        </TouchableOpacity>
      </View>
      }
    </Pressable>
  );
};

export default ProductItem;

const styles = StyleSheet.create({
  image: {
    width: windowWidth / 2 - 20,
    height: windowHeight * 0.2,
    resizeMode: 'cover',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  container: {
    width: windowWidth / 2 - 20,
    backgroundColor: '#F8F7F7',
    borderRadius: 10,
    justifyContent: 'center',
    margin: 5,
  },
  title: {
    color: AppColors.BLACK,
    fontWeight: '700',
    marginVertical: 10,
    fontSize: 14,
  },
  price: {
    color: AppColors.PRIMARY,
    fontWeight: '700',
    fontSize: 16,
  },
});
