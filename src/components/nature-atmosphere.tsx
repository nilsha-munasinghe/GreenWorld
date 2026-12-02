import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';

type NatureAtmosphereProps = {
  weatherCode?: number;
  isDay?: boolean;
};

const rainPositions = [
  { left: '12%', delay: 0 },
  { left: '24%', delay: 350 },
  { left: '37%', delay: 700 },
  { left: '49%', delay: 150 },
  { left: '62%', delay: 550 },
  { left: '74%', delay: 900 },
  { left: '87%', delay: 250 },
  { left: '19%', delay: 1100 },
  { left: '56%', delay: 1250 },
  { left: '81%', delay: 650 },
];

export default function NatureAtmosphere({
  weatherCode,
  isDay = true,
}: NatureAtmosphereProps) {
  const cloudMotion = useRef(new Animated.Value(-1)).current;
  const birdMotion = useRef(new Animated.Value(0)).current;
  const butterflyMotion = useRef(new Animated.Value(0)).current;
  const leafMotion = useRef(new Animated.Value(0)).current;
  const flowerMotion = useRef(new Animated.Value(0)).current;
  const rainMotion = useRef(rainPositions.map(() => new Animated.Value(0))).current;
  const mistMotion = useRef(new Animated.Value(-1)).current;
  const sunMotion = useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions();

  useEffect(() => {
    const cloud = Animated.loop(Animated.sequence([
      Animated.timing(cloudMotion, { toValue: 1, duration: 18000, useNativeDriver: true }),
      Animated.timing(cloudMotion, { toValue: -1, duration: 0, useNativeDriver: true }),
    ]));
    const birds = Animated.loop(Animated.sequence([
      Animated.timing(birdMotion, { toValue: 1, duration: 9000, useNativeDriver: true }),
      Animated.timing(birdMotion, { toValue: 0, duration: 0, useNativeDriver: true }),
    ]));
    // The butterfly pauses briefly near the flower before flying around again.
    const butterfly = Animated.loop(Animated.sequence([
      Animated.timing(butterflyMotion, { toValue: 1, duration: 9000, useNativeDriver: true }),
      Animated.timing(butterflyMotion, { toValue: 0, duration: 0, useNativeDriver: true }),
    ]));
    const leaf = Animated.loop(Animated.sequence([
      Animated.timing(leafMotion, { toValue: 1, duration: 2600, useNativeDriver: true }),
      Animated.timing(leafMotion, { toValue: 0, duration: 2600, useNativeDriver: true }),
    ]));
    const flower = Animated.loop(Animated.sequence([
      Animated.timing(flowerMotion, { toValue: 1, duration: 2400, useNativeDriver: true }),
      Animated.delay(1800),
      Animated.timing(flowerMotion, { toValue: 0, duration: 2400, useNativeDriver: true }),
      Animated.delay(1200),
    ]));
    const rainAnimations = rainMotion.map((motion, index) =>
      Animated.loop(Animated.sequence([
        Animated.delay(rainPositions[index].delay),
        Animated.timing(motion, { toValue: 1, duration: 1050 + (index % 3) * 180, useNativeDriver: true }),
        Animated.timing(motion, { toValue: 0, duration: 0, useNativeDriver: true }),
      ])),
    );
    const mist = Animated.loop(Animated.sequence([
      Animated.timing(mistMotion, { toValue: 1, duration: 9000, useNativeDriver: true }),
      Animated.timing(mistMotion, { toValue: -1, duration: 9000, useNativeDriver: true }),
    ]));
    const sun = Animated.loop(Animated.sequence([
      Animated.timing(sunMotion, { toValue: 1, duration: 5000, useNativeDriver: true }),
      Animated.timing(sunMotion, { toValue: 0, duration: 5000, useNativeDriver: true }),
    ]));

    cloud.start();
    birds.start();
    butterfly.start();
    leaf.start();
    flower.start();
    rainAnimations.forEach(animation => animation.start());
    mist.start();
    sun.start();

    return () => {
      cloud.stop();
      birds.stop();
      butterfly.stop();
      leaf.stop();
      flower.stop();
      rainAnimations.forEach(animation => animation.stop());
      mist.stop();
      sun.stop();
    };
  }, [birdMotion, butterflyMotion, cloudMotion, flowerMotion, leafMotion, mistMotion, rainMotion, sunMotion]);

  const isRainy = weatherCode !== undefined &&
    [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weatherCode);
  const isFoggy = weatherCode !== undefined && [45, 48].includes(weatherCode);
  const hour = new Date().getHours();
  const isSunrise = isDay && hour >= 5 && hour < 8;
  const isSunset = isDay && hour >= 17 && hour < 19;
  const isGoldenHour = isSunrise || isSunset;
  const skyColor = isRainy
    ? '#C8D5D1'
    : isFoggy
      ? '#D9DFD9'
      : isSunrise
        ? '#EAD2B8'
        : isSunset
          ? '#E8BFA8'
          : !isDay
            ? '#C9D1D7'
            : '#DCE6D8';
  const travel = width * 0.72;

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.layer, { backgroundColor: skyColor }]}>
      {isGoldenHour && (
        <Animated.View
          style={[
            styles.sun,
            {
              opacity: sunMotion.interpolate({ inputRange: [0, 1], outputRange: [0.72, 1] }),
              transform: [{ translateY: sunMotion.interpolate({ inputRange: [0, 1], outputRange: [13, -5] }) }],
            },
          ]}
        />
      )}

      <Animated.Text
        style={[
          styles.cloud,
          {
            transform: [{
              translateX: cloudMotion.interpolate({ inputRange: [-1, 1], outputRange: [-travel, travel] }),
            }],
          },
        ]}
      >
        {isRainy ? '☁️' : isFoggy ? '🌫️' : '☁️'}
      </Animated.Text>

      {isRainy && rainPositions.map((position, index) => (
        <Animated.View
          key={index}
          style={[
            styles.raindrop,
            {
              left: position.left,
              opacity: rainMotion[index].interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 0.8, 0] }),
              transform: [{ translateY: rainMotion[index].interpolate({ inputRange: [0, 1], outputRange: [-12, 145] }) }],
            },
          ]}
        />
      ))}

      {isFoggy && [0, 1, 2].map((item) => (
        <Animated.View
          key={item}
          style={[
            styles.mistBand,
            {
              top: 82 + item * 28,
              opacity: 0.25 + item * 0.08,
              transform: [{
                translateX: mistMotion.interpolate({
                  inputRange: [-1, 1],
                  outputRange: item % 2 === 0 ? [-travel * 0.55, travel * 0.55] : [travel * 0.55, -travel * 0.55],
                }),
              }],
            },
          ]}
        />
      ))}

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

      <View style={styles.flowerPosition}>
        <Animated.View
          style={[
            styles.flowerHead,
            {
              transform: [{ scale: flowerMotion.interpolate({ inputRange: [0, 1], outputRange: [0.45, 1] }) }],
            },
          ]}
        >
          {Array.from({ length: 6 }, (_, index) => (
            <Animated.View
              key={index}
              style={[
                styles.petal,
                {
                  transform: [
                    { rotate: `${index * 60}deg` },
                    { translateY: flowerMotion.interpolate({ inputRange: [0, 1], outputRange: [-3, -17] }) },
                    { scaleY: flowerMotion.interpolate({ inputRange: [0, 1], outputRange: [0.35, 1] }) },
                  ],
                },
              ]}
            />
          ))}
          <View style={styles.flowerCenter} />
        </Animated.View>
        <View style={styles.flowerStem} />
        <View style={styles.flowerLeaf} />
      </View>

      <Animated.Text
        style={[
          styles.butterfly,
          {
            opacity: butterflyMotion.interpolate({
              inputRange: [0, 0.12, 0.55, 0.72, 0.9, 1],
              outputRange: [0.35, 1, 1, 1, 0.8, 0.35],
            }),
            transform: [
              {
                translateX: butterflyMotion.interpolate({
                  inputRange: [0, 0.55, 0.72, 1],
                  outputRange: [travel * 0.55, 4, -4, travel * 0.55],
                }),
              },
              {
                translateY: butterflyMotion.interpolate({
                  inputRange: [0, 0.55, 0.72, 1],
                  outputRange: [0, 24, 24, 0],
                }),
              },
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
  sun: {
    position: 'absolute',
    top: 24,
    right: 34,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F7C987',
    shadowColor: '#F4B76D',
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 4,
  },
  cloud: {
    position: 'absolute',
    top: 18,
    left: '36%',
    fontSize: 31,
  },
  raindrop: {
    position: 'absolute',
    top: 65,
    width: 2,
    height: 17,
    borderRadius: 2,
    backgroundColor: '#7797A0',
  },
  mistBand: {
    position: 'absolute',
    left: '-20%',
    width: '140%',
    height: 22,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  birds: {
    position: 'absolute',
    top: 67,
    left: '42%',
    fontSize: 22,
  },
  flowerPosition: {
    position: 'absolute',
    top: 139,
    left: '45%',
    width: 62,
    height: 92,
    alignItems: 'center',
  },
  flowerHead: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petal: {
    position: 'absolute',
    width: 17,
    height: 25,
    borderRadius: 12,
    backgroundColor: '#E98EAA',
    borderWidth: 1,
    borderColor: '#F5B5C7',
  },
  flowerCenter: {
    position: 'absolute',
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: '#F6C85F',
    borderWidth: 1,
    borderColor: '#E5A93C',
  },
  flowerStem: {
    position: 'absolute',
    top: 45,
    width: 4,
    height: 38,
    borderRadius: 3,
    backgroundColor: '#66845E',
  },
  flowerLeaf: {
    position: 'absolute',
    top: 58,
    left: 35,
    width: 17,
    height: 9,
    borderTopLeftRadius: 12,
    borderBottomRightRadius: 12,
    backgroundColor: '#829F72',
    transform: [{ rotate: '-25deg' }],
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
