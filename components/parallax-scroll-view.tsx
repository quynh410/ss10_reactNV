import { ScrollView, type ScrollViewProps, StyleSheet, useColorScheme } from 'react-native';
import { ThemedView } from './themed-view';

export interface ParallaxScrollViewProps extends Omit<ScrollViewProps, 'contentContainerStyle'> {
  headerBackgroundColor?: { light: string; dark: string };
  headerImage?: React.ReactElement;
  children: React.ReactNode;
}

export default function ParallaxScrollView({
  children,
  headerImage,
  headerBackgroundColor,
  ...otherProps
}: ParallaxScrollViewProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const backgroundColor = headerBackgroundColor?.[colorScheme] ?? '#A1CEDC';

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.contentContainer]}
        showsVerticalScrollIndicator={false}
        {...otherProps}>
        {headerImage && (
          <ThemedView style={[styles.header, { backgroundColor }]}>
            {headerImage}
          </ThemedView>
        )}
        <ThemedView style={styles.content}>{children}</ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
  header: {
    height: 250,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: 32,
    gap: 16,
  },
});
