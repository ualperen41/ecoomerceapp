import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Add, Minus } from 'iconsax-react-nativejs';
import AppColors from '../../theme/colors';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { decreaseQuantity, increaseQuantity } from '../../store/slice/cartSlice';

const Counting = ({product}) => {
  const dispatch : AppDispatch = useDispatch()
  return (
    <View style={styles.container}>
      <TouchableOpacity
      onPress={() => dispatch(decreaseQuantity(product.id))}
      style={styles.button}>
        <Minus color={AppColors.WHITE} />
      </TouchableOpacity>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <TouchableOpacity
      onPress={() => dispatch(increaseQuantity(product.id))}
      style={styles.button}>
        <Add color={AppColors.WHITE} />
      </TouchableOpacity>
    </View>
  );
};

export default Counting;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    backgroundColor: AppColors.PRIMARY,
    padding: 4,
    borderRadius: 100,
  },
  quantity: {
    marginHorizontal: 8,
    fontSize: 18,
    fontWeight: 500,
  },
});
