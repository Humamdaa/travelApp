import Colors from '@/constants/Colors'
import { ListingType } from '@/types/listingType'
import { FontAwesome5, Ionicons } from '@expo/vector-icons'
import { Link } from 'expo-router'
import { useBookmarks } from '@/context/BookmarkContext'
import React, { useEffect, useState } from 'react'
import {
  FlatList,
  Image,
  ListRenderItem,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

type Props = {
  listings: any[]
  category: string
}

const Listings = ({ listings, category }: Props) => {
  const [loading, setLoading] = useState(false)
  const { bookmarks, addBookmark, removeBookmark } = useBookmarks()

  useEffect(() => {
    console.log('Update Listing')
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
    }, 200)
  }, [category])

  const renderItems: ListRenderItem<ListingType> = ({ item }) => {

    // Q: why we put isBookmarked inside renderItems ?
    const isBookmarked = bookmarks.some((b) => b.id === item.id)

    return (

      <View style={styles.item}>

        {/* IMAGE + CONTENT = NAVIGATION */}
        <Link href={`/listing/${item.id}`} asChild>
          <TouchableOpacity>
            <Image source={{ uri: item.image }} style={styles.image} />

            <Text style={styles.itemTxt} numberOfLines={1}>
              {item.name}
            </Text>

            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <FontAwesome5
                  name="map-marker-alt"
                  size={18}
                  color={Colors.primaryColor}
                />
                <Text style={styles.itemLocationTxt}>{item.location}</Text>
              </View>

              <Text style={styles.itemPriceTxt}>${item.price}</Text>
            </View>
          </TouchableOpacity>
        </Link>

        {/* BOOKMARK = NO NAVIGATION */}
        <View style={styles.bookmark}>
          <TouchableOpacity
            onPress={() => {
              if (isBookmarked) {
                removeBookmark(item.id)
              } else {
                addBookmark(item)
              }
            }}
          >
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={Colors.white}
            />
          </TouchableOpacity>
        </View>

      </View>
    )
  }

  return (
    <View>
      <FlatList
        data={loading ? [] : listings}
        renderItem={renderItems}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  )
}

export default Listings

const styles = StyleSheet.create({
  item: {
    backgroundColor: Colors.white,
    padding: 10,
    borderRadius: 10,
    marginRight: 20,
    width: 220,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 30,
  },
  bookmark: {
    position: 'absolute',
    top: 185,
    right: 30,
    backgroundColor: Colors.primaryColor,
    padding: 10,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  itemTxt: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 10,
  },
  itemLocationTxt: {
    fontSize: 12,
    marginLeft: 5,
  },
  itemPriceTxt: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryColor,
  },
})