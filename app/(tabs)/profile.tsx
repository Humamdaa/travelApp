import React from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import { Ionicons, FontAwesome } from '@expo/vector-icons'
import Colors from '@/constants/Colors'

const ScreenProfile = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Profile</Text>

      {/* Profile Card */}
      <View style={styles.card}>
        <Image
          source={{
            uri: 'https://xsgames.co/randomusers/avatar.php?g=male',
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>johndoe@email.com</Text>
      </View>

      {/* Menu Section */}
      <View style={styles.menu}>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="person-outline" size={20} color={Colors.primaryColor} />
          <Text style={styles.menuText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="notifications-outline" size={20} color={Colors.primaryColor} />
          <Text style={styles.menuText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="heart-outline" size={20} color={Colors.primaryColor} />
          <Text style={styles.menuText}>My Favorites</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="settings-outline" size={20} color={Colors.primaryColor} />
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>

      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logout}>
        <FontAwesome name="sign-out" size={18} color="white" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ScreenProfile

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgColor,
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 20,
  },

  card: {
    backgroundColor: Colors.white,
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
  },

  email: {
    fontSize: 13,
    color: '#777',
    marginTop: 3,
  },

  menu: {
    marginTop: 10,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  menuText: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: '500',
  },

  logout: {
    marginTop: 20,
    backgroundColor: '#ff4d4d',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoutText: {
    color: 'white',
    marginLeft: 10,
    fontWeight: '600',
  },
})