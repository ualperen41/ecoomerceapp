import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { WidgetHeaderProps } from '../../model/ui/widgetHeaderProps';
import AppColors from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import AppRoutes from '../../utils/routes';

const WidgetHeader: React.FC<WidgetHeaderProps> = ({ title }) => {
  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Pressable
      onPress={()=>navigation.navigate(AppRoutes.PRODUCTLIST)}
      >
        <Text style={styles.seeAllButton}>Tümünü Gör</Text>
      </Pressable>
    </View>
  );
};

export default WidgetHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
    paddingHorizontal: 15,
  },
  title: {
    color: AppColors.BLACK,
    fontSize: 18,
    fontWeight: '600',
  },
  seeAllButton : {
    color: AppColors.PRIMARY,
    fontSize:16,
  }
});
