import { db } from './firebase'
import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    onSnapshot,
} from 'firebase/firestore'
import { ListingType } from '@/types/listingType'

const BOOKMARKS_COLLECTION = 'bookmarks'

// ➕ إضافة Bookmark
export const addBookmarkToFirestore = async (item: ListingType) => {
    await addDoc(collection(db, BOOKMARKS_COLLECTION), item)
}

// ❌ حذف Bookmark
export const removeBookmarkFromFirestore = async (firestoreId: string) => {
    await deleteDoc(doc(db, BOOKMARKS_COLLECTION, firestoreId))
}

// 🔄 real-time listener
export const subscribeToBookmarks = (callback: (data: any[], changes: any[]) => void) => {
  return onSnapshot(collection(db, BOOKMARKS_COLLECTION), (snapshot) => {

    const data = snapshot.docs.map((docItem) => ({
      firestoreId: docItem.id,
      ...(docItem.data() as ListingType),
    }))

    const changes = snapshot.docChanges()

    callback(data, changes)
  })
}