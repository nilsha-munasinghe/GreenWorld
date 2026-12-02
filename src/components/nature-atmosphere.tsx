import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';

type NatureAtmosphereProps = {
  weatherCode?: number;
  isDay?: boolean;
};

export default function NatureAtmosphere({
  weatherCode,
  isDay = true,
}: NatureAtmosphereProps) {
  const cloudMotion = useRef(new Animated.Value(-1)).current;
  const birdMotion = useRef(new Animated.Value(0)).current;
  const butterflyMotion = useRef(new Animated.Value(0)).current;
  const leafMotion = useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions();

  useEffect(() => {
    const cloud = Animated.loop(
      Animated.sequence([
        Animated.timing(cloudMotion, { toValue: 1, duration: 18000, useNativeDriver: true }),
        Animated.timing(cloudMotion, { toValue: -1, duration: 0, useNativeDriver: true }),
      ]),
    );
    const birds = Animated.loop(
      Animated.sequence([
        Animated.timing(birdMotion, { toValue: 1, duration: 9000, useNativeDriver: true }),
        Animated.timing(birdMotion, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
    );
    const butterfly = Animated.loop(
      Animated.sequence([
        Animated.timing(butterflyMotion, { toValue: 1, duration: 6500, useNativeDriver: true }),
        Animated.timing(butterflyMotion, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
    );
    const leaf = Animated.loop(
      Animated.sequence([
        Animated.timing(leafMotion, { toValue: 1, duration: 2600, useNativeDriver: true }),
        Animated.timing(leafMotion, { toValue: 0, duration: 2600, useNativeDriver: true }),
      ]),
    );

    cloud.start();
    birds.start();
    butterfly.start();
    leaf.start();

    return () => {
      cloud.stop();
      birds.stop();
      butterfly.stop();
      leaf.stop();
    };
  }, [birdMotion, butterflyMotion, cloudMotion, leafMotion]);

  const isRainy = weatherCode !== undefined &&
    ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weatherCode));
  const isFoggy = weatherCode !== undefined && [45, 48].includes(weatherCode);
  const hour = new Date().getHours();
  const isSunrise = hour >= 5 && hour < 8;
  const isSunset = hour >= 17 && hour < 19;
  const skyColor = isRainy ? '#C8D5D1' : isFoggy ? '#D9DFD9' : isSunrise ? '#EADCC8' : isSunset ? '#E9D3BE' : !isDay ? '#C9D1D7' : '#DCE6D8';
  const travel = width * 0.72;

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.layer, { backgroundColor: skyColor }]}>
      <Animated.Text
        style={[
          styles.cloud,
          {
            transform: [{
              translateX: cloudMotion.interpolate({
                inputRange: [-1, 1],
                outputRange: [-travel, travel],
              }),
            }],
          },
        ]}
      >
        {isRainy ? '☁️' : isFoggy ? '🌫️' : '☁️'}
      </Animated.Text>

      {!isRainy && !isFoggy && isDay && (
        <Animated.Text
          style={[
            styles.birds,
            {
              opacity: birdMotion.interpolate({ inputRange: [0, 0.15, 0.85, 1], outputRange: [0.25, 1, 1, 0.25] }),
              transform: [{
                translateX: birdMotion.interpolate({ inputRange: [0, 1], outputRange: [-travel * 0.65, travel * 0.65] }),
              }],
            },
          ]}
        >
          🕊️
        </Animated.Text>
      )}

      <Animated.Text
        style={[
          styles.butterfly,
          {
            opacity: butterflyMotion.interpolate({ inputRange: [0, 0.1, 0.9, 1], outputRange: [0.3, 1, 1, 0.3] }),
            transform: [
              { translateX: butterflyMotion.interpolate({ inputRange: [0, 1], outputRange: [travel * 0.55, -travel * 0.35] }) },
              { translateY: butterflyMotion.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, -15, 4] }) },
            ],
          },
        ]}
      >
        🦋
      </Animated.Text>

      <Animated.Text
        style={[
          styles.leaf,
          {
            transform: [{
              rotate: leafMotion.interpolate({ inputRange: [0, 1], outputRange: ['-18deg', '18deg'] }),
            }],
          },
        ]}
      >
        🍃
      </Animated.Text>
      <View style={styles.softGlow} />
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    borderRadius: 25,
    overflow: 'hidden',
  },
  cloud: {
    position: 'absolute',
    top: 18,
    left: '36%',
    fontSize: 31,
  },
  birds: {
    position: 'absolute',
    top: 67,
    left: '42%',
    fontSize: 22,
  },
  butterfly: {
    position: 'absolute',
    top: 112,
    left: '48%',
    fontSize: 23,
  },
  leaf: {
    position: 'absolute',
    top: 16,
    right: 18,
    fontSize: 24,
  },
  softGlow: {
    position: 'absolute',
    top: -45,
    right: -35,
    width: 125,
    height: 125,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 248, 218, 0.22)',
  },
});
