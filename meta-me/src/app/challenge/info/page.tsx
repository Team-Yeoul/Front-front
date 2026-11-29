'use client';

import { useAccountToday } from '@/hooks/useSaveTodayRecord';
import { Screen } from '@/components/ui/Screen';
import { BackButton, Button, goBack } from '@/components/ui/primitives';
import { View } from '@/components/ui/rn';
import { Text } from '@/components/ui/Text';
import { withSensitiveGate } from '@/components/SensitiveGate';

const STEPS = [
  { title: '하루 한 번 다이어리 쓰기', body: '오늘의 질문에 답해 다이어리를 남기면 그날을 기록한 날로 세요.' },
  { title: '이어서 기록하기', body: '연달아 다이어리를 쓴 날은 달력에 이어진 막대로 표시돼요.' },
  { title: '하루는 하루만', body: '같은 날 여러 번 기록해도 1일로 계산돼요. 자정에 초기화돼요.' },
];

/** 챌린지 내용 (10c2) */
function ChallengeInfoScreen() {
  // 기록 날짜(recorded_date)와 같은 계정 시간대 기준 오늘
  const { today: now } = useAccountToday();
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const goal = monthEnd.getDate();
  const period = `${now.getFullYear()}.${now.getMonth() + 1}.1 - ${now.getMonth() + 1}.${goal}`;

  return (
    <Screen footer={<Button onPress={() => goBack('/challenge')}>확인</Button>}>
      <View className="h-11 shrink-0 flex-row items-center justify-center px-6 mt-2">
        <View className="absolute left-6">
          <BackButton href="/challenge" />
        </View>
        <Text className="text-[16px] font-bold tracking-tight text-ink">챌린지 내용</Text>
      </View>
      <View className="px-6 pt-5 pb-6">
        <View className="self-start rounded-full bg-primary-soft px-2.5 py-[5px]">
          <Text className="text-[12px] font-bold text-primary-pressed">진행 중</Text>
        </View>
        <Text className="mt-2.5 text-[24px] font-bold tracking-tight text-ink">{goal}일 기록 챌린지</Text>
        <Text className="mt-2 text-[16px] leading-6 text-text-3">한 달 동안 매일 짧게라도 기록을 남기면, 쌓인 기록으로 나를 더 정확하게 알 수 있어요.</Text>
        <Text className="mt-2.5 text-[12px] text-sub tabular-nums">{period} · 매일</Text>

        <Text className="mt-7 text-[12px] font-bold text-sub">참여 방법</Text>
        <View className="mt-3 gap-4">
          {STEPS.map((s, i) => (
            <View key={s.title} className="flex-row gap-3.5">
              <View className="w-7 h-7 shrink-0 rounded-full bg-primary-soft items-center justify-center">
                <Text className="text-[12px] font-semibold text-primary-pressed">{i + 1}</Text>
              </View>
              <View className="flex-1 pt-0.5">
                <Text className="text-[16px] font-semibold text-ink">{s.title}</Text>
                <Text className="mt-1 text-[14px] leading-[22px] text-text-4">{s.body}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}

// 챌린지 화면에서 들어오는 화면이라 챌린지 화면처럼 민감정보 동의가 없으면 동의 화면으로 바꾼다.
export default withSensitiveGate(ChallengeInfoScreen);
