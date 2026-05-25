# DB Schema Firestore

## users/{uid}
```ts
interface User {
  email: string
  displayName: string
  photoURL: string | null
  createdAt: Timestamp
  lastLogin: Timestamp
  preferences: Record<string, unknown>
}
```

## folders/{folderId}
```ts
interface Folder {
  userId: string
  name: string
  color: string | null
  icon: string | null
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

## prompts/{promptId}
```ts
interface Prompt {
  userId: string
  folderId: string | null
  title: string
  content: string
  tags: string[]
  variableValues: Record<string, string>
  isFavorite: boolean
  isPinned: boolean
  isArchived: boolean
  createdAt: Timestamp
  updatedAt: Timestamp
  lastOpenedAt: Timestamp | null
  usageCount: number
}
```
