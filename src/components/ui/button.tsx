import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { ShoppingCart } from 'iconsax-react-nativejs'
import AppColors from '../../theme/colors'

const Button = (props) => {
const{ type,title,icon,color,disabled} = props
  if (type=="fullFiled")
    return (
  <TouchableOpacity {...props} style={[styles.fullFiledContainer, { backgroundColor: disabled?AppColors.GRAY:(color ? color : AppColors.PRIMARY )}]}>
    <Text style={{fontSize:20, fontWeight:"600", color:AppColors.WHITE}}>{title}</Text>
  </TouchableOpacity>)
  else if(type=="icon")
  return (
    <TouchableOpacity {...props} style={styles.iconButtonContainer}>
      {icon}
    </TouchableOpacity>
  )
  else if (type == "outline")
    return (
  <TouchableOpacity {...props} style={styles.outlineButtonContainer}>
<Text style={{fontSize:21, color:AppColors.BLACK, fontWeight: "500"}}>
  {title}
</Text>
  </TouchableOpacity>
    )
    else if ( type ==  "linear")
      return (
     <TouchableOpacity {...props} style={styles.linearButtonContainer}>
<Text style={{fontSize:21,color:AppColors.BLACK,fontWeight:"500"}}>
{title}
</Text>
     </TouchableOpacity>
      )
}

export default Button

const styles = StyleSheet.create({
  fullFiledContainer : {
    alignItems:"center",
    height:56,
    justifyContent:"center",
    backgroundColor:AppColors.PRIMARY,
    borderRadius:100

  },
  iconButtonContainer : {
backgroundColor: AppColors.SOFTGRAY,
justifyContent:"center",
alignItems:"center",
height:56,
borderRadius:100,
borderWidth:1,
borderColor: AppColors.GRAY,
  },
  outlineButtonContainer : {
    justifyContent:"center",
    alignItems:"center",
    marginVertical:20
  },
    linearButtonContainer:{
    backgroundColor: AppColors.SOFTGRAY,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: AppColors.GRAY,
    marginVertical:5

  }
})