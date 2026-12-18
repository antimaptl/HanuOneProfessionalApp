import React from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';

export interface AppLogoProps {
  size?: number;
  showText?: boolean;
  subtitle?: string;
  variant?: 'mark' | 'full';
  showCard?: boolean;
}

export const AppLogo: React.FC<AppLogoProps> = ({
  size = 84,
  showText = false,
  subtitle,
  variant = 'mark',
  showCard = true,
}) => {
  const borderRadius = Math.round(size * 0.22);
  const imageSize = Math.round(size * 0.7);

  const logoSource =
    variant === 'full'
      ? require('../../assets/images/logo/hanuone_logo_full.png')
      : require('../../assets/images/logo/hanuone_logo_mark.png');

  const emblem = showCard ? (
    <View
      style={[
        styles.emblemCard,
        {
          width: size,
          height: size,
          borderRadius,
        },
      ]}>
      <Image
        source={logoSource}
        style={{ width: imageSize, height: imageSize }}
        resizeMode="contain"
      />
    </View>
  ) : (
    <Image
      source={logoSource}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );

  return (
    <View style={styles.wrapper}>
      {emblem}

      {showText && (
        <View style={styles.textContainer}>
          <View style={styles.brandTitleRow}>
            <Text style={styles.brandHanu}>Hanu</Text>
            <Text style={styles.brandOne}>ONE</Text>
          </View>
          {subtitle ? (
            <Text style={styles.brandSubtitle}>{subtitle}</Text>
          ) : null}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblemCard: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: 14,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandHanu: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  brandOne: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FF7A00',
    letterSpacing: 0.3,
  },
  brandSubtitle: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '600',
    color: '#8FE5DB',
    letterSpacing: 2.8,
    textTransform: 'uppercase',
  },
});

export default AppLogo;
