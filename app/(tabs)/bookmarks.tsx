import React from 'react'
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useBookmarks } from '@/context/BookmarkContext'
import Colors from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'

const Screenbookmarks = () => {
  const { bookmarks, removeBookmark } = useBookmarks()

  return (
    <View style={styles.container}>
      <FlatList
        data={bookmarks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No saved trips yet</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.row}>
              <Text style={styles.title} numberOfLines={1}>
                {item.name}
              </Text>

              <TouchableOpacity onPress={() => removeBookmark(item.firestoreId)}>
                <Ionicons name="trash" size={20} color="red" />
              </TouchableOpacity>
            </View>

            <Text style={styles.location}>{item.location}</Text>
          </View>
        )}
      />
    </View>
  )
}

export default Screenbookmarks

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgColor,
    padding: 15,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginBottom: 15,
    padding: 10,
  },
  image: {
    width: '100%',
    height: 160,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 10,
  },
  location: {
    marginTop: 5,
    color: '#666',
  },
  empty: {
    marginTop: 50,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
})