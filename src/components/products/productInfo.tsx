import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import AppColors from '../../theme/colors';
import { Star1 } from 'iconsax-react-nativejs';

const ProductInfo = ({ product }) => {
  return (
    <View style={styles.container}>
      <View style={{ flex: 2 }}>
        <Text style={{ fontSize: 21, fontWeight: '700' }}>{product.name}</Text>
        <View style={{flexDirection:"row",alignItems:"center",marginTop:10}}>
<Star1 variant="Bold" color="#FFC107"/>
<Text>4.5 ( 20 Review )</Text>
        </View>
      </View>
      <View style={{ flex: 1,justifyContent:"flex-end",alignItems:"flex-end" }}>
        <Text
          style={{ fontSize: 21, fontWeight: '700', color: AppColors.PRIMARY }}
        >
          ${product.price}
        </Text>
      </View>
    </View>
  );
};

export default ProductInfo;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
});
