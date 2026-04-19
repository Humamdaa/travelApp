import * as Notifications from 'expo-notifications'
// import * as Device from 'expo-device'
import { Platform } from 'react-native'

// 📌 إعداد شكل الإشعارات
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
    }),
})

// 📌 طلب صلاحية الإشعارات
export const registerForPushNotificationsAsync = async () => {
    //   if (!Device.isDevice) {
    //     console.log('Must use physical device for push notifications')
    //     return null
    //   }

    const { status: existingStatus } =
        await Notifications.getPermissionsAsync()

    let finalStatus = existingStatus

    if (existingStatus !== 'granted') {
        const { status } =
            await Notifications.requestPermissionsAsync()
        finalStatus = status
    }

    if (finalStatus !== 'granted') {
        console.log('Permission not granted!')
        return null
    }

    const token = (
        await Notifications.getExpoPushTokenAsync()
    ).data

    console.log('Expo Push Token:', token)

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.MAX,
        })
    }

    return token
}

// 📌 إرسال إشعار (للاختبار داخل التطبيق)
export const sendLocalNotification = async (
    title: string,
    body: string
) => {
    if (Platform.OS === 'web') {
        alert(`${title}\n${body}`)
        return
    }
    await Notifications.scheduleNotificationAsync({
        content: {
            title,
            body,
        },
        trigger: null,
    })
}