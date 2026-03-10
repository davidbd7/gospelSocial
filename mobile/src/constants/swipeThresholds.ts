import { Dimensions } from 'react-native';
import type { WithSpringConfig } from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const CARD_WIDTH = SCREEN_WIDTH - 48;
export const CARD_HEIGHT = CARD_WIDTH * 1.35;

export const SWIPE_X_THRESHOLD = 120;
export const SWIPE_Y_THRESHOLD = -100;

export const CARD_SPRING: WithSpringConfig = {
  damping: 18,
  stiffness: 200,
  mass: 0.8,
};

export const SWIPE_SPRING: WithSpringConfig = {
  damping: 20,
  stiffness: 160,
  mass: 1.0,
};

export const FLY_OUT_X = SCREEN_WIDTH + 100;
export const FLY_OUT_Y = -600;

export const MAX_ROTATION_DEG = 15;
export const HINT_OPACITY_THRESHOLD = 0.3;
