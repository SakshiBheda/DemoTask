import {TouchableOpacity} from 'react-native';
import Svg, {Path} from 'react-native-svg';
import {find} from 'lodash';

import {icons} from './icons';

interface RenderIconProps {
  name: string;
  size?: number;
  color?: string;
  onPress?: () => void;
}

const RenderIcon = ({
  name,
  size = 20,
  color = '#000',
  onPress,
}: RenderIconProps) => {
  let icon = find(icons, {name});

  if (!icon) {
    icon = find(icons, {name: 'notification'});
  }

  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress} activeOpacity={0.7}>
      <Svg width={size} height={size} viewBox={icon?.viewBox}>
        <Path fill={color} d={icon?.d} />
      </Svg>
    </TouchableOpacity>
  );
};

export default RenderIcon;
