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
  publishedSlug: string | null   // slug of the associated public prompt, null if not published
}
```

## publicPrompts/{slug}

Doc ID = slug (stable public URL).

```ts
type PublicPromptStatus = 'published' | 'draft'

interface PublicPrompt {
  slug: string
  authorId: string
  authorName: string
  title: string
  description: string            
  content: string
  tags: string[]
  variableValues: Record<string, string> 
  sourcePromptId: string | null        
  status: PublicPromptStatus
  forkCount: number
  copyCount: number
  createdAt: Timestamp
  updatedAt: Timestamp
  publishedAt: Timestamp | null
}
```

### Firestore rules (configure in Firebase Console)

```
match /publicPrompts/{slug} {
  allow read: if resource.data.status == 'published'
              || (request.auth != null && request.auth.uid == resource.data.authorId);

  allow create: if request.auth != null
              && request.resource.data.authorId == request.auth.uid;

  allow update, delete: if request.auth != null
              && resource.data.authorId == request.auth.uid;
}
```

The `forkCount` / `copyCount` counters can be incremented by any authenticated user (MVP); tighten with a Cloud Function when needed.
