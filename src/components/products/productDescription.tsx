import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ProductDescription = ({ product }) => {
  return (
    <View style={styles.container}>
      <Text style={{fontSize:21, fontWeight:"700",marginBottom:10}}>Description</Text>
      <Text style={{fontSize:18,color:"#9B9999"}}>{product?.description}</Text>
    </View>
  )
}

export default ProductDescription

const styles = StyleSheet.create({
    container : {
        marginVertical:20
    }
})