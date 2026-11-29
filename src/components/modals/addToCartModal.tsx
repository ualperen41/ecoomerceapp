import { Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../../store/store'
import { windowHeight, windowWidth } from '../../utils/constants'
import AppColors from '../../theme/colors'
import { TickCircle } from 'iconsax-react-nativejs'
import Button from '../ui/button'
import { closeModal } from '../../store/slice/cartSlice'

const AddToCartModal = ({navigation,route}) => {
      const {visible}=useSelector((state:RootState)=>state.cart)
    const dispatch:AppDispatch=useDispatch()
  return (
       <Modal
      animationType="fade"
      statusBarTranslucent
      style={styles.container}
      visible={visible}
      transparent
    >
      <View
        style={{
          width: windowWidth,
          height: windowHeight,
          backgroundColor: 'rgba(0,0,0,0.35)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            backgroundColor: AppColors.WHITE,
            width: windowWidth * 0.85,
            height: windowHeight * 0.4,
            borderRadius: 10,
            justifyContent: 'center',
            padding: 15,
          }}
        >
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: 20,
            }}
          >
            <TickCircle size="100" color="#37d67a" variant="Bold" />
            <Text style={{ fontSize: 16, marginTop: 15 }}>
              Ürün başarılı bir sekilde sepete eklendi
            </Text>
          </View>
          <View style={{ marginVertical: 10 }}>
            <Button title="Sepete Git" type="fullFiled" />
          </View>
          <Button
        onPress ={() => dispatch(closeModal())}
          title="Devam Et" type="fullFiled" color={AppColors.GRAY} />
        </View>
      </View>
    </Modal>
  )
}

export default AddToCartModal

const styles = StyleSheet.create({
      container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
})