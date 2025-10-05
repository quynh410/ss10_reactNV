import { DrawerActions, useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NotificationsScreen() {
  const navigation = useNavigation();

  const openDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton} onPress={openDrawer}>
          <Text style={styles.menuButtonText}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title}>🔔 Notifications</Text>
        <Text style={styles.subtitle}>Danh sách thông báo của bạn</Text>
        
        <View style={styles.notificationsContainer}>
          <View style={styles.notificationItem}>
            <View style={styles.notificationIcon}>
              <Text style={styles.iconText}>📧</Text>
            </View>
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>Email mới</Text>
              <Text style={styles.notificationMessage}>Bạn có 3 email chưa đọc</Text>
              <Text style={styles.notificationTime}>2 phút trước</Text>
            </View>
          </View>
          
          <View style={styles.notificationItem}>
            <View style={styles.notificationIcon}>
              <Text style={styles.iconText}>💬</Text>
            </View>
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>Tin nhắn mới</Text>
              <Text style={styles.notificationMessage}>John đã gửi tin nhắn cho bạn</Text>
              <Text style={styles.notificationTime}>15 phút trước</Text>
            </View>
          </View>
          
          <View style={styles.notificationItem}>
            <View style={styles.notificationIcon}>
              <Text style={styles.iconText}>🔔</Text>
            </View>
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>Nhắc nhở</Text>
              <Text style={styles.notificationMessage}>Cuộc họp lúc 3:00 PM</Text>
              <Text style={styles.notificationTime}>1 giờ trước</Text>
            </View>
          </View>
          
          <View style={styles.notificationItem}>
            <View style={styles.notificationIcon}>
              <Text style={styles.iconText}>📱</Text>
            </View>
            <View style={styles.notificationContent}>
              <Text style={styles.notificationTitle}>Cập nhật ứng dụng</Text>
              <Text style={styles.notificationMessage}>Phiên bản mới đã có sẵn</Text>
              <Text style={styles.notificationTime}>2 giờ trước</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuButton: {
    padding: 10,
    marginRight: 15,
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  notificationsContainer: {
    gap: 15,
  },
  notificationItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  notificationIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 20,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
});
