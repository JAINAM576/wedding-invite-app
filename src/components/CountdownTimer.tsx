import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { spacing } from '../theme/spacing';
import { getTimeRemaining, TimeRemaining, WEDDING_DATE } from '../utils/dateUtils';

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(getTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (timeLeft.isPast) {
    return (
      <View style={styles.container}>
        <Text style={styles.congratsText}>Happily Married!</Text>
        <Text style={styles.dateText}>{WEDDING_DATE.toDateString()}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Countdown to the Big Day</Text>
      <View style={styles.timerContainer}>
        <TimeUnit value={timeLeft.days} label="Days" />
        <Separator />
        <TimeUnit value={timeLeft.hours} label="Hrs" />
        <Separator />
        <TimeUnit value={timeLeft.minutes} label="Mins" />
        <Separator />
        <TimeUnit value={timeLeft.seconds} label="Secs" />
      </View>
    </View>
  );
};

const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <View style={styles.unitContainer}>
    <Text style={styles.valueText}>{String(value).padStart(2, '0')}</Text>
    <Text style={styles.labelText}>{label}</Text>
  </View>
);

const Separator = () => <Text style={styles.separator}>:</Text>;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: spacing.borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.gold.primary,
    ...spacing.shadows.md,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: fonts.titles,
    color: colors.maroon.primary,
    fontSize: fonts.sizes.lg,
    marginBottom: spacing.md,
  },
  unitContainer: {
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  valueText: {
    fontFamily: fonts.body, // or a mono font if available
    fontSize: fonts.sizes.xl,
    fontWeight: 'bold',
    color: colors.gold.dark,
  },
  labelText: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.xs,
    color: colors.text.secondary,
    textTransform: 'uppercase',
  },
  separator: {
    fontSize: fonts.sizes.xl,
    color: colors.gold.light,
    marginTop: -10,
    marginHorizontal: spacing.xs,
  },
  congratsText: {
    fontFamily: fonts.titles,
    fontSize: fonts.sizes.xxl,
    color: colors.maroon.primary,
  },
  dateText: {
    fontFamily: fonts.body,
    fontSize: fonts.sizes.md,
    color: colors.text.secondary,
    marginTop: spacing.sm,
  }
});
