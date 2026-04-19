import React, { useState } from 'react'

import Colors from '@/constants/Colors'
import destinationCategories from '@/data/categories'
import listingData from '@/data/destinations.json'
import { Link } from 'expo-router'
import { FontAwesome5, Ionicons } from '@expo/vector-icons'
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { ScrollView } from 'react-native'

const ScreenCategory = () => {
    const [selected, setSelected] = useState('All')

    const filteredTrips =
        selected === 'All'
            ? listingData
            : listingData.filter((item) => item.category === selected)

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <Text style={styles.title}>Categories</Text>

            {/* ===== CATEGORIES GRID ===== */}
            <FlatList
                data={destinationCategories}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.title}
                contentContainerStyle={{ paddingVertical: 10 }}
                renderItem={({ item }) => {
                    const isActive = selected === item.title

                    return (
                        <TouchableOpacity
                            onPress={() => setSelected(item.title)}
                            style={[
                                styles.categoryCard,
                                isActive && styles.categoryCardActive,
                            ]}
                        >
                            <View
                                style={[
                                    styles.iconWrapper,
                                    isActive && styles.iconWrapperActive,
                                ]}
                            >
                                <Ionicons
                                    name={item.iconName as any}
                                    size={24}
                                    color={isActive ? Colors.white : Colors.primaryColor}
                                />
                            </View>

                            <Text
                                style={[
                                    styles.categoryText,
                                    isActive && styles.categoryTextActive,
                                ]}
                            >
                                {item.title}
                            </Text>
                        </TouchableOpacity>
                    )
                }}
            />

            {/* ===== RESULTS ===== */}
            <Text style={styles.resultTitle}>{selected} Trips</Text>

            <FlatList
                data={filteredTrips}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <Link href={`/listing/${item.id}`} asChild>
                        <TouchableOpacity style={styles.resultCard}>
                            <Image source={{ uri: item.image }} style={styles.image} />

                            <Text style={styles.itemTxt} numberOfLines={1}>
                                {item.name}
                            </Text>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <FontAwesome5
                                        name="map-marker-alt"
                                        size={14}
                                        color={Colors.primaryColor}
                                    />
                                    <Text style={styles.itemLocationTxt}>{item.location}</Text>
                                </View>

                                <Text style={styles.itemPriceTxt}>${item.price}</Text>
                            </View>
                        </TouchableOpacity>
                    </Link>
                )}
            />
        </ScrollView >

    )
}

export default ScreenCategory


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.bgColor,
        padding: 15,
    },

    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 10,
    },

    card: {
        alignItems: 'center',
        flex: 1,
        marginBottom: 15,
    },

    iconWrapper: {
        backgroundColor: '#f2f2f2',
        padding: 14,
        borderRadius: 50,
    },

    categoryCard: {
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        backgroundColor: '#fff',
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 16,
        width: 90, // 👈 يعطي مساحة كافية للأيقونة
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },

    categoryCardActive: {
        backgroundColor: Colors.primaryColor,
        transform: [{ scale: 1.05 }],
    },


    iconWrapperActive: {
        backgroundColor: 'rgba(255,255,255,0.2)',
    },

    categoryText: {
        fontSize: 12,
        color: '#555',
        textAlign: 'center',
    },

    categoryTextActive: {
        color: Colors.white,
        fontWeight: '600',
    },
    activeIconWrapper: {
        backgroundColor: Colors.primaryColor,
    },

    name: {
        fontSize: 12,
        marginTop: 5,
        color: '#555',
    },

    resultTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginVertical: 10,
    },

    resultCard: {
        backgroundColor: Colors.white,
        padding: 10,
        borderRadius: 10,
        width: '48%',
        marginBottom: 15,
    },

    image: {
        width: '100%',
        height: 120,
        borderRadius: 10,
        marginBottom: 8,
    },

    itemTxt: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 5,
    },

    itemLocationTxt: {
        fontSize: 11,
        marginLeft: 4,
    },

    itemPriceTxt: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.primaryColor,
    },
})