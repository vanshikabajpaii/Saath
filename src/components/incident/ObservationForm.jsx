import { useState } from 'react'
import Button from '../ui/Button'
import FormField, { inputClassName, textareaClassName } from '../ui/FormField'

const categories = [
  { value: 'scene', label: 'Scene / traffic' },
  { value: 'vehicles', label: 'Vehicles' },
  { value: 'people', label: 'People present' },
  { value: 'location', label: 'Location landmark' },
  { value: 'other', label: 'Other observation' },
]

export default function ObservationForm({ onSubmit }) {
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('scene')
  const [text, setText] = useState('')
  const [errors, setErrors] = useState({})
  const [submittedNote, setSubmittedNote] = useState('')

  function validate() {
    const nextErrors = {}
    if (!author.trim()) {
      nextErrors.author = 'Add a name so this sample update has an author.'
    }
    if (text.trim().length < 12) {
      nextErrors.text = 'Write at least 12 characters describing what you can see.'
    }
    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedNote('')
      return
    }

    onSubmit({
      author: author.trim(),
      role: 'Bystander',
      category,
      text: text.trim(),
    })

    setText('')
    setSubmittedNote(
      'Saved on this page only. In this prototype the update is not sent to other users.',
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <FormField id="author" label="Your name" error={errors.author}>
        <input
          id="author"
          className={inputClassName}
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          placeholder="For example, Aisha K."
        />
      </FormField>

      <FormField id="category" label="What is this about?">
        <select
          id="category"
          className={inputClassName}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField
        id="observation"
        label="Observation"
        hint="Describe what you can see. Do not guess medical conditions."
        error={errors.text}
      >
        <textarea
          id="observation"
          className={textareaClassName}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Example: Two cars are stopped across the left lane. Hazard lights are on."
        />
      </FormField>

      <Button type="submit">Add observation</Button>
      {submittedNote ? <p className="text-xs text-muted">{submittedNote}</p> : null}
    </form>
  )
}
