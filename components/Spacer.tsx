import { DimensionValue, View } from 'react-native';
type SpacerProps = {
  width?: DimensionValue;
  height?: DimensionValue;
};

const Spacer = ({width = '100%', height = 16}:SpacerProps) => {
  return (
    <View style={{width, height}} />
  )
}

export default Spacer