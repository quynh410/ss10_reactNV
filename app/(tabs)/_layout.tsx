import { Link } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

function CustomDrawerContent() {

  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>Menu</Text>
      </View>
      <View style={styles.drawerContent}>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.drawerItem}>
            <Text style={styles.drawerItemText}>🏠 Home</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/notifications" asChild>
          <TouchableOpacity style={styles.drawerItem}>
            <Text style={styles.drawerItemText}>🔔 Notifications</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/settings" asChild>
          <TouchableOpacity style={styles.drawerItem}>
            <Text style={styles.drawerItemText}>⚙️ Settings</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/profile" asChild>
          <TouchableOpacity style={styles.drawerItem}>
            <Text style={styles.drawerItemText}>👤 Profile</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Drawer
      drawerContent={CustomDrawerContent}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#f8f9fa',
          width: 250,
        },
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#666',
      }}
    >
      <Drawer.Screen 
        name="index"
        options={{
          drawerLabel: 'Home',
        }}
      />
      <Drawer.Screen 
        name="notifications"
        options={{
          drawerLabel: 'Notifications',
        }}
      />
      <Drawer.Screen 
        name="settings"
        options={{
          drawerLabel: 'Settings',
        }}
      />
      <Drawer.Screen 
        name="profile"
        options={{
          drawerLabel: 'Profile',
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    paddingTop: 50,
  },
  drawerHeader: {
    backgroundColor: '#007AFF',
    padding: 20,
    marginBottom: 20,
  },
  drawerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  drawerContent: {
    padding: 20,
  },
  drawerItem: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginVertical: 2,
  },
  drawerItemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});
