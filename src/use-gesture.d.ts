declare module "@use-gesture/react";
import { useDrag, DragGestureState } from '@use-gesture/react';

const bind = useDrag((state: DragGestureState) => {
  const [sx, sy] = state.swipe; 
  if (sy < 0) shootBall(); 
});
