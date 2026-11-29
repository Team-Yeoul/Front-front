'use client';

import { Button, TextButton, TopBar } from './primitives';
import { Sheet } from './overlays';
import { Glow, fade, type GlowLayer } from './Glow';
import { Text } from './Text';
import { View } from './rn';
import { useTheme } from '@/lib/theme';

/* ── 빛 번짐 배경 (웹 GradientBg와 같은 색·위치) ──────────── */

const GRADIENT_BG: Record<'a' | 'b' | 'c', GlowLayer[]> = {
  a: [fade(60, 40, 15, 5, '160,164,255', 0.75), fade(55, 35, 95, 18, '255,226,140', 0.85), fade(70, 40, 70, 65, '190,193,255', 0.6)],
  b: [fade(55, 35, 5, 25, '150,155,255', 0.75), fade(50, 30, 90, 5, '255,226,140', 0.85), fade(60, 35, 85, 65, '190,193,255', 0.65)],
  c: [
    fade(60, 45, 5, 10, '255,226,140', 0.9),
    fade(50, 35, 100, 28, '150,155,255', 0.7),
    fade(60, 40, 40, 75, '255,236,170', 0.6),
    fade(60, 30, 90, 100, '190,193,255', 0.6),
  ],
};

/** 다크에서는 어두운 바탕 위에 빛 번짐이 너무 밝지 않게 진하기를 낮춘다. */
const dimLayers = (layers: GlowLayer[]) => layers.map((l) => ({ ...l, stops: l.stops.map(([p, a]) => [p, a * 0.35] as [number, number]) }));

export function GradientBg({ variant = 'a' }: { variant?: 'a' | 'b' | 'c' }) {
  const { isDark, bg } = useTheme();
  return <Glow layers={isDark ? dimLayers(GRADIENT_BG[variant]) : GRADIENT_BG[variant]} bg={bg('#FBFBFF')} />;
}

/** 코그니 특징 목록에 쓰는 작은 선 아이콘. */
const ICON = { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', className: 'shrink-0' } as const;
const STROKE = { stroke: '#6367FF', strokeWidth: 2 } as const;

export const FeatureIcons = {
  target: (
    <svg {...ICON}>
      <circle cx={12} cy={12} r={8} {...STROKE} />
      <circle cx={12} cy={12} r={3.5} {...STROKE} />
    </svg>
  ),
  clock: (
    <svg {...ICON}>
      <circle cx={12} cy={12} r={8} {...STROKE} />
      <path d="M12 8v4l2.5 2" {...STROKE} strokeLinecap="round" />
    </svg>
  ),
  bolt: (
    <svg {...ICON}>
      <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" {...STROKE} strokeLinejoin="round" />
    </svg>
  ),
  search: (
    <svg {...ICON}>
      <circle cx={11} cy={11} r={6} {...STROKE} />
      <path d="M16 16l3.5 3.5" {...STROKE} strokeLinecap="round" />
    </svg>
  ),
  cloud: (
    <svg {...ICON}>
      <path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 9.5 4.25 4.25 0 0 0 7 18Z" {...STROKE} strokeLinejoin="round" />
    </svg>
  ),
  eye: (
    <svg {...ICON}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" {...STROKE} />
      <circle cx={12} cy={12} r={2.5} {...STROKE} />
    </svg>
  ),
  sparkle: (
    <svg {...ICON}>
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5" {...STROKE} strokeLinecap="round" />
    </svg>
  ),
};

/* ── "친구는 나를 어떤 유형으로 볼지" 비교 시트 ───────────── */

export function AskFriendSheet({
  open,
  onClose,
  myType,
  onAsk,
}: {
  open: boolean;
  onClose: () => void;
  myType: string;
  onAsk: () => void;
}) {
  return (
    <Sheet open={open} onClose={onClose}>
      <View className="px-5 pt-4 pb-4">
        <Text className="text-[20px] font-bold text-ink leading-[29px]">{'친구는 나를 어떤 유형으로\n볼지 물어보세요'}</Text>
        <Text className="text-[14px] text-sub mt-2">총 9가지 유형이 있어요.</Text>
        <View className="flex-row items-center gap-3 my-5">
          <View className="flex-1 h-px bg-line" />
          <View className="h-6 px-3 rounded-full bg-surface-2 justify-center">
            <Text className="text-[12px] text-sub">비교</Text>
          </View>
          <View className="flex-1 h-px bg-line" />
        </View>
        <View className="flex-row gap-3">
          <View className="flex-1 items-center">
            <View className="w-full h-[120px] rounded-2xl bg-surface-2 items-center justify-center">
              <Text className="text-[24px] font-bold text-primary">m</Text>
              <View className="absolute right-3 bottom-3 h-6 px-2 rounded-full bg-primary justify-center">
                <Text className="text-[10px] font-semibold text-white">나</Text>
              </View>
            </View>
            <Text className="text-[16px] font-semibold text-ink mt-3 text-center">{myType}</Text>
            <Text className="text-[12px] text-mute mt-1">내가 고른 나</Text>
          </View>
          <View className="flex-1 items-center">
            <View className="w-full h-[120px] rounded-2xl bg-yellow-soft items-center justify-center">
              <Text className="text-[24px] font-bold text-[#E5B92E]">?</Text>
            </View>
            <Text className="text-[16px] font-semibold text-ink mt-3">아직 비어 있음</Text>
            <Text className="text-[12px] text-mute mt-1">친구가 고른 나</Text>
          </View>
        </View>
        <Button variant="dark" className="mt-6" onPress={onAsk}>
          친구에게 물어보기
        </Button>
        <TextButton className="mt-1" onPress={onClose}>
          다음에
        </TextButton>
      </View>
    </Sheet>
  );
}

export { TopBar };
