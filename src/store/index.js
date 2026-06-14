import { reactive } from 'vue'

export const store = reactive({
  conversations: [],
  selectedConversation: null,
  loveLetters: [],
  anonymousPosts: [],
  processing: false,
  error: null,

  setConversations(convs) {
    this.conversations = convs
  },

  setLoveLetters(letters) {
    this.loveLetters = letters
  },

  setSelectedConversation(conv) {
    this.selectedConversation = conv
  },

  addAnonymousPost(post) {
    this.anonymousPosts.unshift(post)
  },

  setProcessing(val) {
    this.processing = val
  },

  setError(err) {
    this.error = err
  },

  updateConversationName(conversationId, newName) {
    const conv = this.conversations.find(c => c.id === conversationId)
    if (conv) {
      const oldName = conv.name
      conv.name = newName
      this.anonymousPosts.forEach(post => {
        if (post.originalConversation === oldName) {
          post.originalConversation = newName
        }
      })
    }
  },

  clearAll() {
    this.conversations = []
    this.selectedConversation = null
    this.loveLetters = []
    this.error = null
  }
})
