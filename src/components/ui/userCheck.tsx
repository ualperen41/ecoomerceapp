import {  StyleSheet, Text, View } from 'react-native'
import React from 'react'
import defaultScreenStyle from '../../styles/defaultScreenStyle'
import Button from './button'
import { Login } from 'iconsax-react-nativejs'
import AppColors from '../../theme/colors'
import { useNavigation } from '@react-navigation/native'
import AppRoutes from '../../utils/routes'

const UserCheck:React.FC = ({description}) => {
  const navigaton = useNavigation()
  return (
    <View style={styles.container}>
        <Login size={120} variant='Bold' color={AppColors.PRIMARY} style={{alignSelf:"center"}}/>
      <Text style={styles.description}>{description}</Text>
      <Button
     onPress={() => navigaton.navigate(AppRoutes.LOGIN)}
      title='Giriş Yap' type="fullFiled"/>
      <Button
      onPress={() => navigaton.navigate(AppRoutes.REGISTER)}
      title='Kayıt Ol' type="linear"/>

    </View>
  )
}

export default UserCheck

const styles = StyleSheet.create({
    container : {
        flex:1,
        justifyContent:"center",
        paddingHorizontal:15,
        backgroundColor:AppColors.WHITE
    },
    description : {
        fontSize:18,
        textAlign:"center",
        marginVertical:25
    }
})