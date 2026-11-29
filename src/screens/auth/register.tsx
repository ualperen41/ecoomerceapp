import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import defaultScreenStyle from '../../styles/defaultScreenStyle';
import { windowHeight, windowWidth } from '../../utils/constants';
import Input from '../../components/ui/input';
import Button from '../../components/ui/button';
import AppColors from '../../theme/colors';
import AppRoutes from '../../utils/routes';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { register } from '../../store/slice/authSlice';

const Login: React.FC = ({ navigation, route }) => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch: AppDispatch = useDispatch();
  const handleRegister = () => {
    const userValues = {
      name,
      surname,
      email,
      password,
    };
   if (name && surname && email && password) {
  dispatch(register(userValues));
  Alert.alert('Kayıt Olma', 'Kayıt Başarılı', [
    {
      text: 'Giriş Yap',
      onPress: () => navigation.navigate(AppRoutes.LOGIN),
    },
    {
      text: 'Vazgeç',
      onPress: () => console.log('Cancel Pressed'),
      style: 'cancel',
    },
  
  ]);
} else {
  Alert.alert('Lütfen tüm bilgileri doldurunuz');
} }
  return (
    <View style={defaultScreenStyle.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <Image
          style={styles.image}
          source={require('../../assets/images/login.jpg')}
        />
        <Input
          onChangeText={value => setName(value)}
          value={name}
          label="Ad"
          placeholder="Adınızı giriniz"
        />
        <Input
          onChangeText={value => setSurname(value)}
          value={surname}
          label="Soyad"
          placeholder="Soyadınızı giriniz"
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
        <View style={{ marginTop: 30 }}>
          <Button onPress={handleRegister} type="fullFiled" title="Kayıt Ol" />
          <Text
            style={{
              marginVertical: 20,
              textAlign: 'center',
              fontSize: 16,
              color: AppColors.GRAY,
            }}
          >
            Zaten hesabınız var mı?
          </Text>
          <Button
            onPress={() => navigation.navigate(AppRoutes.LOGIN)}
            type="linear"
            title="Giriş Yap"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  image: {
    width: windowWidth,
    height: windowHeight * 0.35,
  },
});
