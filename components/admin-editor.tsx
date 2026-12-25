"use client"

import { createContext, useContext, useState } from "react"

// Generic form over content/site.json: strings, numbers, booleans, arrays and objects render themselves.
type J = string | number | boolean | J[] | { [k: string]: J }
type Obj = { [k: string]: J }

const LINK = { label: "", href: "" }
const PROJECT: Obj = {
  id: "",
  title: "",
  label: "",
  summary: [],
  highlights: [],
  stack: [],
  links: [],
  image: { src: "", alt: "", width: 960, height: 540 },
  featured: false,
  current: false,
}
// New-item templates, by field name. Anything else is a plain string.
const TEMPLATES: Record<string, J> = {
  projects: PROJECT,
  highlights: { heading: "", items: [] },
  links: LINK,
  nav: LINK,
  socials: LINK,
  experience: { title: "", company: "", period: "", notes: [] },
  skills: { group: "", items: [] },
  recognition: { title: "", issuer: "", date: "" },
  certifications: { title: "", issuer: "" },
}

const OPTIONAL = ["highlights", "links", "image", "featured", "current"]

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v))

// Optional project fields must be absent (not empty) for the site to hide them.
function clean(v: J): J {
  if (Array.isArray(v)) return v.map(clean).filter((x) => x !== "")
  if (typeof v === "string") return v.trim()
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)]))
  return v
}

function prune(data: Obj): Obj {
  const out = clean(data) as Obj
  out.projects = (out.projects as Obj[]).map((p) => {
    const q = { ...p }
    for (const k of OPTIONAL) {
      const x = q[k]
      const empty = x === false || (Array.isArray(x) && !x.length) || (k === "image" && !(x as Obj).src)
      if (empty) delete q[k]
    }
    return q
  })
  return out
}

const input = "w-full rounded border border-neutral-300 bg-white px-2 py-1 text-sm text-black"
const btn = "rounded border border-neutral-400 px-2 py-0.5 text-xs"

// Fields named "src" (images) and "cv" (PDF) get a file picker; it uploads and fills in the path.
const UploadCtx = createContext<(file: File, dir: string) => Promise<string>>(async () => "")

function Node({ name, v, set }: { name: string; v: J; set: (v: J) => void }) {
  const upload = useContext(UploadCtx)
  const [busy, setBusy] = useState("")
  if (typeof v === "string") {
    const Tag = v.length > 70 ? "textarea" : "input"
    const dir = name === "cv" ? "cv" : name === "src" ? "images" : ""
    return (
      <label className="block">
        <span className="text-xs text-neutral-500">{name}</span>
        <Tag className={input} value={v} rows={3} onChange={(e) => set(e.target.value)} />
        {dir && (
          <input
            type="file"
            accept={dir === "cv" ? ".pdf" : "image/*"}
            className="mt-1 block text-xs"
            onChange={async (e) => {
              const file = e.target.files?.[0]
              if (!file) return
              setBusy("Uploading…")
              try {
                set(await upload(file, dir))
                setBusy("Uploaded. Click Save.")
              } catch (err) {
                setBusy((err as Error).message)
              }
            }}
          />
        )}
        {busy && <span className="text-xs">{busy}</span>}
      </label>
    )
  }
  if (typeof v === "number") {
    return (
      <label className="block">
        <span className="text-xs text-neutral-500">{name}</span>
        <input type="number" className={input} value={v} onChange={(e) => set(Number(e.target.value))} />
      </label>
    )
  }
  if (typeof v === "boolean") {
    return (
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={v} onChange={(e) => set(e.target.checked)} /> {name}
      </label>
    )
  }
  if (Array.isArray(v)) {
    const move = (i: number, d: number) => {
      const next = [...v]
      ;[next[i], next[i + d]] = [next[i + d], next[i]]
      set(next)
    }
    return (
      <fieldset className="space-y-2 rounded border border-neutral-300 p-3">
        <legend className="px-1 text-xs font-medium text-neutral-600">{name}</legend>
        {v.map((item, i) => (
          <div key={i} className="space-y-2 rounded bg-neutral-50 p-2">
            <Node name={`${name} #${i + 1}`} v={item} set={(x) => set(v.map((y, j) => (j === i ? x : y)))} />
            <div className="flex gap-1">
              <button className={btn} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
              <button className={btn} disabled={i === v.length - 1} onClick={() => move(i, 1)}>↓</button>
              <button className={btn} onClick={() => set(v.filter((_, j) => j !== i))}>Remove</button>
            </div>
          </div>
        ))}
        <button className={btn} onClick={() => set([...v, clone(TEMPLATES[name] ?? "")])}>+ Add</button>
      </fieldset>
    )
  }
  return (
    <div className="space-y-2">
      {Object.entries(v).map(([k, x]) => (
        <Node key={k} name={k} v={x} set={(nx) => set({ ...v, [k]: nx })} />
      ))}
    </div>
  )
}

export function AdminEditor() {
  const [password, setPassword] = useState("")
  const [data, setData] = useState<Obj | null>(null)
  const [sha, setSha] = useState("")
  const [msg, setMsg] = useState("")

  async function call(method: "GET" | "PUT", body?: unknown) {
    const res = await fetch("/api/content", {
      method,
      headers: { "x-admin-password": password, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    })
    const json = await res.json()
    if (!res.ok) throw new Error(json.error)
    return json
  }

  async function upload(file: File, dir: string) {
    const body = new FormData()
    body.set("file", file)
    body.set("dir", dir)
    const res = await fetch("/api/upload", { method: "POST", headers: { "x-admin-password": password }, body })
    const json = await res.json()
    if (!res.ok) throw new Error(json.error)
    return json.path as string
  }

  async function load() {
    try {
      const json = await call("GET")
      const d = json.data as Obj
      d.projects = (d.projects as Obj[]).map((p) => ({ ...clone(PROJECT), ...p }))
      setData(d)
      setSha(json.sha)
      setMsg("")
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  async function save() {
    setMsg("Saving…")
    try {
      const json = await call("PUT", { data: prune(data!), sha })
      setSha(json.sha)
      setMsg("Saved. Site updates in about a minute.")
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  return (
    <UploadCtx.Provider value={upload}>
    <main className="mx-auto max-w-2xl space-y-4 bg-neutral-100 p-6 text-black">
      {!data ? (
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            load()
          }}
        >
          <h1 className="text-xl font-semibold">Admin</h1>
          <input type="password" className={input} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className={btn}>Log in</button>
        </form>
      ) : (
        <>
          <div className="sticky top-0 z-10 flex items-center gap-3 bg-neutral-100 py-2">
            <button className="rounded bg-black px-3 py-1 text-sm text-white" onClick={save}>Save</button>
            <span className="text-sm">{msg}</span>
          </div>
          {Object.entries(data).map(([k, v]) => (
            <details key={k} className="rounded border border-neutral-300 bg-white p-3">
              <summary className="cursor-pointer font-medium">{k}</summary>
              <div className="mt-3">
                <Node name={k} v={v} set={(nv) => setData({ ...data, [k]: nv as J })} />
              </div>
            </details>
          ))}
        </>
      )}
      {!data && msg && <p className="text-sm text-red-600">{msg}</p>}
    </main>
    </UploadCtx.Provider>
  )
}
