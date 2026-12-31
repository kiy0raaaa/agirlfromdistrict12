import { useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function PassphraseModal({ fileId, passphrase, onSuccess, onClose }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  function submit(e) {
    e.preventDefault()
    if (value.trim().toUpperCase() === passphrase) onSuccess()
    else setError(true)
  }

  return (
    <Modal onClose={onClose} label="Restricted access" maxWidth="max-w-[560px]">
      <div className="flex items-center justify-between">
        <span className="stamp text-ember">Restricted access</span>
        <button type="button" onClick={onClose} className="stamp text-onyx-raised hover:text-ember">
          ✕ Back
        </button>
      </div>

      <hr className="border-t-2 border-soot" />

      <p className="font-display text-[96px] leading-[88px] font-extrabold uppercase lg:text-[120px] lg:leading-[110px]">
        File {fileId}
      </p>
      <p className="text-onyx-raised">
        This file requires authorized clearance. Enter passphrase to decrypt.
      </p>

      <form onSubmit={submit} className="flex flex-col gap-5">
        <input
          autoFocus
          type="password"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setError(false)
          }}
          placeholder="_ _ _ _ _ _ _ _"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={error}
          className={`border-2 bg-transparent p-[18px] outline-none placeholder:text-onyx-raised ${
            error ? 'border-ember' : 'border-soot'
          }`}
        />
        {error && (
          <p role="alert" className="stamp text-ember">
            Access denied. Try again.
          </p>
        )}
        <div className="flex gap-3">
          <Button type="submit">Decrypt →</Button>
          <button
            type="button"
            onClick={onClose}
            className="stamp border-[1.5px] border-soot px-7 py-[18px] hover:bg-soot hover:text-bone"
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  )
}