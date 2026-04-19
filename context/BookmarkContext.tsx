import React, { createContext, useContext, useEffect, useState } from 'react'
import { ListingType } from '@/types/listingType'
import {
  addBookmarkToFirestore,
  removeBookmarkFromFirestore,
  subscribeToBookmarks,
} from '../services/bookmarksService'
import { useRef } from 'react'

type BookmarkContextType = {
  bookmarks: any[]
  addBookmark: (item: ListingType) => void
  removeBookmark: (firestoreId: string) => void
}

const BookmarkContext = createContext<BookmarkContextType | null>(null)

export const BookmarkProvider = ({ children }: any) => {
  const [bookmarks, setBookmarks] = useState<ListingType[]>([])

  const previousLength = useRef(0)
  const isFirstLoad = useRef(true)

  // 🔄 Real-time listener من Firestore
  useEffect(() => {
    const unsubscribe = subscribeToBookmarks((data, changes) => {

      // ❌ تجاهل أول تحميل بالكامل
      if (isFirstLoad.current) {
        isFirstLoad.current = false
        setBookmarks(data)
        return
      }

      // ✅ فقط بعد أول تحميل
      changes.forEach((change) => {
        const item = change.doc.data()

        console.log('SUBSCRIBED')
        if (change.type === 'added') {
          console.log('ADDED')

          alert(`🔥 New trip saved: ${item.name}`)
        }

        if (change.type === 'removed') {
          console.log('REMOVED')

          alert(`❌ Trip removed: ${item.name}`)
        }
      })

      setBookmarks(data)
    })

    return () => unsubscribe()
  }, [])


  // ➕ إضافة bookmark
  const addBookmark = async (item: ListingType) => {
    console.log("SAVE TRIP CALLED");
    await addBookmarkToFirestore(item)
  }

  // ❌ حذف bookmark
  const removeBookmark = async (id: string) => {
    console.log("REMOVE TRIP CALLED");
    await removeBookmarkFromFirestore(id)
  }

  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark }}>
      {children}
    </BookmarkContext.Provider>
  )
}

export const useBookmarks = () => {
  const ctx = useContext(BookmarkContext)
  if (!ctx) throw new Error('useBookmarks must be used inside provider')
  return ctx
}