import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import defaultScreenStyle from '../../styles/defaultScreenStyle'

import ProductItem from '../../components/products/productItem'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'

const ProductsList = () => {
  const {productList}  = useSelector((state:RootState) => state.products)
  return (
    <SafeAreaView style={defaultScreenStyle.safeArea}>
      <View style={defaultScreenStyle.container}>
        <FlatList
        showsVerticalScrollIndicator={false}
        numColumns={2}
        data={productList}
        renderItem={({item}) => <ProductItem product={item} type="list" /> }
        />
      </View>
    </SafeAreaView>
  )
}

export default ProductsList

const styles = StyleSheet.create({})