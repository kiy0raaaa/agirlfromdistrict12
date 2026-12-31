import { useState } from 'react'
import FileFolder from '../components/sections/FileFolder'
import FileViewer from '../components/sections/FileViewer'
import PassphraseModal from '../components/sections/PassphraseModal'
import { files, PASSPHRASE } from '../data/classified'

export default function SealedRecords() {
  const [unlocked, setUnlocked] = useState(false)
  const [openId, setOpenId] = useState(null)
  const [asking, setAsking] = useState(false)

  const lockedFile = files.find((f) => f.locked)
  const sealedCount = unlocked ? 0 : files.filter((f) => f.locked).length
  const current = files.find((f) => f.id === openId)

  function handleOpen(file) {
    if (file.locked && !unlocked) setAsking(true)
    else setOpenId(file.id)
  }

  return (
    <>
      <section className="flex flex-col gap-5 px-6 pt-14 pb-10 lg:px-12 lg:pt-[72px] lg:pb-14">
        <span className="stamp text-ember">
          Restricted archive · {files.length} files · {sealedCount} sealed
        </span>
        <h1 className="font-display text-[clamp(56px,20vw,80px)] leading-none font-extrabold uppercase lg:text-[120px] lg:leading-[110px]">
          Sealed Records
        </h1>
        <p className="max-w-[680px] text-ash">
          Personal notes on how I observe, act and grow. Most are open. One requires clearance.
        </p>
      </section>

      <section className="grid gap-10 px-6 pb-20 lg:grid-cols-2 lg:px-12">
        {files.map((file) => (
          <FileFolder
            key={file.id}
            file={file}
            unlocked={unlocked}
            onOpen={() => handleOpen(file)}
          />
        ))}
      </section>

      {asking && (
        <PassphraseModal
          fileId={lockedFile.id}
          passphrase={PASSPHRASE}
          onClose={() => setAsking(false)}
          onSuccess={() => {
            setUnlocked(true)
            setAsking(false)
            setOpenId(lockedFile.id)
          }}
        />
      )}

      {current && (
        <FileViewer file={current} unlocked={unlocked} onClose={() => setOpenId(null)} />
      )}
    </>
  )
}