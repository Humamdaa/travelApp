import React from 'react'
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Switch,
} from 'react-native'
import Colors from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import { ScrollView } from 'react-native'

const SettingsScreen = () => {
    const [darkMode, setDarkMode] = React.useState(false)
    const [notifications, setNotifications] = React.useState(true)

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Settings</Text>

            {/* Account */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Account</Text>

                <TouchableOpacity style={styles.item}>
                    <Ionicons name="person-outline" size={20} />
                    <Text style={styles.itemText}>Edit Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.item}>
                    <Ionicons name="lock-closed-outline" size={20} />
                    <Text style={styles.itemText}>Change Password</Text>
                </TouchableOpacity>
            </View>

            {/* Preferences */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Preferences</Text>

                <View style={styles.itemRow}>
                    <View style={styles.rowLeft}>
                        <Ionicons name="moon-outline" size={20} />
                        <Text style={styles.itemText}>Dark Mode</Text>
                    </View>
                    <Switch value={darkMode} onValueChange={setDarkMode} />
                </View>

                <View style={styles.itemRow}>
                    <View style={styles.rowLeft}>
                        <Ionicons name="notifications-outline" size={20} />
                        <Text style={styles.itemText}>Notifications</Text>
                    </View>
                    <Switch value={notifications} onValueChange={setNotifications} />
                </View>
            </View>

            {/* More */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>More</Text>

                <TouchableOpacity style={styles.item}>
                    <Ionicons name="help-circle-outline" size={20} />
                    <Text style={styles.itemText}>Help & Support</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.item}>
                    <Ionicons name="information-circle-outline" size={20} />
                    <Text style={styles.itemText}>About App</Text>
                </TouchableOpacity>
            </View>

            {/* Logout */}
            <TouchableOpacity style={styles.logoutBtn}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </ScrollView>
    )
}

export default SettingsScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.bgColor,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 20,
    },
    section: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 14,
        color: '#888',
        marginBottom: 10,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
    },
    itemText: {
        marginLeft: 10,
        fontSize: 16,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.white,
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoutBtn: {
        marginTop: 20,
        backgroundColor: 'red',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    logoutText: {
        color: 'white',
        fontWeight: '600',
    },
})