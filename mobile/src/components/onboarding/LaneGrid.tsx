import { View } from 'react-native';

import { LANES } from '@/src/constants/lanes';

import { LaneChip } from './LaneChip';

export interface LaneGridProps {
  selectedLaneIds: string[];
  onToggleLane: (laneId: string) => void;
}

export function LaneGrid({ selectedLaneIds, onToggleLane }: LaneGridProps) {
  return (
    <View className="flex-row flex-wrap justify-center px-2">
      {LANES.map((lane) => (
        <LaneChip
          key={lane.id}
          lane={lane}
          isSelected={selectedLaneIds.includes(lane.id)}
          onToggle={() => onToggleLane(lane.id)}
        />
      ))}
    </View>
  );
}
