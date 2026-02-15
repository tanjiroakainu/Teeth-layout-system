import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface SurveyQuestion {
  id: string
  label: string
  type: 'text' | 'textarea' | 'choice'
  required?: boolean
  options?: string[]
}

export interface SurveyResponse {
  id: number
  name: string
  answers: Record<string, string>
  submittedAt: string
}

const STORAGE_KEY = 'dentist-reservation-survey-responses'

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  { id: 'name', label: 'Your name', type: 'text', required: true },
  {
    id: 'rating',
    label: 'How would you rate your experience with our extraction service?',
    type: 'choice',
    required: true,
    options: ['Excellent', 'Good', 'Fair', 'Poor'],
  },
  {
    id: 'recommend',
    label: 'Would you recommend us to others?',
    type: 'choice',
    required: true,
    options: ['Yes', 'No'],
  },
  {
    id: 'comments',
    label: 'Any additional comments or feedback?',
    type: 'textarea',
    required: false,
  },
]

function loadStored(): SurveyResponse[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as SurveyResponse[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const useSurveyStore = defineStore('survey', () => {
  const responses = ref<SurveyResponse[]>(loadStored())

  const questions = computed(() => SURVEY_QUESTIONS)

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(responses.value))
  }

  function addResponse(name: string, answers: Record<string, string>): SurveyResponse {
    const maxId = responses.value.length ? Math.max(...responses.value.map((r) => r.id)) : 0
    const item: SurveyResponse = {
      id: maxId + 1,
      name: name.trim(),
      answers: { ...answers },
      submittedAt: new Date().toISOString(),
    }
    responses.value = [...responses.value, item]
    persist()
    return item
  }

  function getAllResponses(): SurveyResponse[] {
    return [...responses.value].sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    )
  }

  function getQuestionById(id: string): SurveyQuestion | undefined {
    return SURVEY_QUESTIONS.find((q) => q.id === id)
  }

  return {
    questions,
    responses,
    addResponse,
    getAllResponses,
    getQuestionById,
  }
})
