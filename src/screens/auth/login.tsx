import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import defaultScreenStyle from '../../styles/defaultScreenStyle'
import { windowHeight, windowWidth } from '../../utils/constants'
import Input from '../../components/ui/input'
import Button from '../../components/ui/button'
import AppColors from '../../theme/colors'
import AppRoutes from '../../utils/routes'
import { AppDispatch, RootState } from '../../store/store'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../../store/slice/authSlice';
const Login:React.FC = ({navigation,route}) => {
   const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { isLogin } = useSelector((state: RootState) => state.auth);
    const dispatch:AppDispatch=useDispatch()

    useEffect(() => {
      if (isLogin) {
        navigation.reset({
          index: 0,
          routes: [
            {
              name: AppRoutes.TABMENU,
              params: { screen: AppRoutes.HOME },
            },
          ],
        });
      }
    }, [isLogin, navigation]);

    const handleLogin=() => {
      const userValues={
        email,password
      }
if (email && password)
  dispatch(login(userValues))
else
  Alert.alert("Lütfen tüm alanları doldurunuz")
    }
  return (
    <View style={defaultScreenStyle.container}>
      <ScrollView>
        <Image
        style={styles.image}
        source={require("../../assets/images/login.jpg")}
        />
         <Input
          onChangeText={value => setEmail(value)}
          value={email}
          label="E-posta"
          placeholder="E-posta adresinizi giriniz"
        />
        <Input
          onChangeText={value => setPassword(value)}
          value={password}
          label="Şifre"
          placeholder="Şifrenizi giriniz"
        />
<View style={{marginTop:30}}>
<Button onPress={handleLogin} type="fullFiled" title="Giriş Yap" />
<Text
style={
 {
   marginVertical:20,
   textAlign:"center",
   fontSize:16,
   color:AppColors.GRAY
 }

}
>
  Henüz hesabınızı oluşturmadınız mı?
</Text>
<Button
onPress={() => navigation.navigate(AppRoutes.REGISTER)}
type="linear" title="Kayıt Ol" />
</View>

      </ScrollView>
      
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
  image: {
    width:windowWidth,
    height:windowHeight * 0.35
  }
})