import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { windowWidth } from '../../utils/constants'
import AppColors from '../../theme/colors'

const ProductSize = ({product}) => {
  return (
    <View style={styles.container}>
      <Text style={{fontSize:21,fontWeight:"700",marginBottom:10}}>Size</Text>
      <View style={{flexDirection:"row"}}>
{product?.size?.map((item,index) => (
<View 
key={index}
style={{
    borderWidth:1,
    width: windowWidth * 0.18,
    height: windowWidth * 0.18,
    borderRadius:10,
    justifyContent:"center",
    alignItems:"center",
    borderColor:item.isHave?AppColors.PRIMARY:"#CFCDCD",
    margin:5
}}
>
    <Text style={{fontSize:18, fontWeight:"700"}}>{item?.size}</Text>
</View>
) )
}
      </View>
    </View>
  )
}

export default ProductSize

const styles = StyleSheet.create({
    container : {},
})