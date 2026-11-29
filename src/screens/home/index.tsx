import {  FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';

import defaultScreenStyle from '../../styles/defaultScreenStyle';
import Widget from '../../components/widgets/widget';

import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

const Home = () => {
 const {productList} = useSelector((state:RootState) => state.products)
 const {homeWidgets} = useSelector((state:RootState) => state.home)

  return (
    <View style={defaultScreenStyle.safeArea}>
      <View style={defaultScreenStyle.container}>
        <FlatList
        data={homeWidgets}
        renderItem={({ item }) => <Widget widget={item} title={item.title} data={productList} />}
        
        />
      
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({});
