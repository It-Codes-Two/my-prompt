import type { Ref, ComputedRef } from 'vue'
import type { User as FirebaseUser } from 'firebase/auth'
import type { Folder, Prompt } from '@/types'
import type { EditorPublish } from './editor/useEditorPublish'
import type { EditorShareLink } from '@/composables/community/useShareLink'

export type DashboardFilter = 'all' | 'favorites' | 'recent'

export interface DashboardUserContext {
  user: Ref<FirebaseUser | null | undefined>
  userInitials: ComputedRef<string>
  firstName: ComputedRef<string>
}

export interface DashboardFiltersContext {
  searchQuery: Ref<string>
  activeFilter: Ref<DashboardFilter>
  activeFolderId: Ref<string | null>
  activeTag: Ref<string | null>
  filteredPrompts: ComputedRef<(Prompt & { id: string })[]>
  folderPromptCounts: ComputedRef<Record<string, number>>
  allTags: ComputedRef<string[]>
  filterLabel: ComputedRef<string>
  filterDescription: ComputedRef<string>
  isLibraryEmpty: ComputedRef<boolean>
  setFilter: (f: DashboardFilter | string) => void
  setFolderFilter: (folderId: string) => void
  setTagFilter: (tag: string) => void
}

export interface DashboardSelectionContext {
  selectedId: Ref<string | null>
  selectedPrompt: ComputedRef<(Prompt & { id: string }) | null>
  hasSelection: ComputedRef<boolean>
  selectPrompt: (id: string) => void
  clearSelection: () => void
}

export interface DashboardLayoutContext {
  navWidth: Ref<number>
  onNavResizeStart: (event: PointerEvent) => void
  listWidth: Ref<number>
  onListResizeStart: (event: PointerEvent) => void
  isDesktop: Ref<boolean>
  sidebarOpen: Ref<boolean>
  openSidebar: () => void
  closeSidebar: () => void
  toggleSidebar: () => void
}

export interface DashboardFeedback {
  kind: 'confirm-delete'
  title: string
}

export interface DashboardEditorContext {
  showUpgradeModal: Ref<boolean>
  editorTitle: Ref<string>
  editorContent: Ref<string>
  editorTags: Ref<string[]>
  editorFolderId: Ref<string | null>
  editorVariableValues: Ref<Record<string, string>>
  editorVariables: ComputedRef<string[]>
  handleCreatePrompt: () => Promise<void>
  saveCurrentPrompt: () => Promise<void>
  copyCurrentPrompt: () => Promise<void>
  duplicateCurrentPrompt: () => Promise<void>
  deleteCurrentPrompt: () => Promise<void>
  toggleFavorite: () => Promise<void>
  addTag: (tag: string) => void
  removeTag: (tag: string) => void
  handleTagKeydown: (e: KeyboardEvent) => void
  setVariableValue: (name: string, value: string) => void
  insertVariable: (name: string) => void
  showInsertVar: Ref<boolean>
  newVarName: Ref<string>
  submitInsertVar: () => void
  removeVariable: (name: string) => void
  saveSuccess: Ref<boolean>
  copySuccess: Ref<boolean>
  feedback: Ref<DashboardFeedback | null>
  deleteModalKey: Ref<number>
  closeFeedback: () => void
  requestDelete: () => void
  requestDeletePrompt: (id: string, title: string) => void
  confirmDelete: () => Promise<void>
  duplicatePrompt: (prompt: Prompt & { id: string }) => Promise<void>
  toggleFavoritePrompt: (prompt: Prompt & { id: string }) => Promise<void>
  publish: EditorPublish
  shareLink: EditorShareLink
}

export interface DashboardFoldersContext {
  showUpgradeModal: Ref<boolean>
  folders: Ref<(Folder & { id: string })[] | null | undefined>
  isCreatingFolder: Ref<boolean>
  newFolderName: Ref<string>
  draggingPromptId: Ref<string | null>
  dropTargetFolderId: Ref<string | null>
  isDropTargetUncategorized: Ref<boolean>
  deletingFolderId: Ref<string | null>
  deleteFolderSuccess: Ref<boolean>
  startCreateFolder: () => void
  cancelCreateFolder: () => void
  submitCreateFolder: () => Promise<void>
  handleCreateFolderKeydown: (e: KeyboardEvent) => void
  onPromptDragStart: (promptId: string) => void
  onPromptDragEnd: () => void
  onFolderDragOver: (folderId: string | null) => void
  onFolderDragLeave: () => void
  onPromptDrop: (folderId: string | null, event: DragEvent) => Promise<void>
  movePromptToFolder: (promptId: string, folderId: string | null) => Promise<void>
  requestDeleteFolder: (folderId: string) => void
  cancelDeleteFolder: () => void
  confirmDeleteFolder: () => Promise<void>
}

export interface DashboardContext {
  user: DashboardUserContext
  filters: DashboardFiltersContext
  selection: DashboardSelectionContext
  editor: DashboardEditorContext
  folders: DashboardFoldersContext
  layout: DashboardLayoutContext
  promptsPending: Ref<boolean>
}
