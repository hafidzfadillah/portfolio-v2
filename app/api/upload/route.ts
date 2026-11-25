// Commits an uploaded file into public/images or public/cv. Returns the public path to store in the content.
import { branch, fail, github, guard } from "@/lib/admin"

export const dynamic = "force-dynamic"

const DIRS: Record<string, string[]> = {
  images: ["png", "jpg", "jpeg", "webp", "svg", "gif", "avif"],
  cv: ["pdf"],
}
const MAX = 4 * 1024 * 1024 // Vercel request bodies cap at 4.5 MB.

export async function POST(req: Request) {
  const denied = guard(req)
  if (denied) return denied
  const form = await req.formData()
  const file = form.get("file")
  const dir = String(form.get("dir"))
  if (!(file instanceof File) || !DIRS[dir]) return fail("Bad upload", 400)

  const ext = file.name.split(".").pop()?.toLowerCase() ?? ""
  if (!DIRS[dir].includes(ext)) return fail(`Allowed: ${DIRS[dir].join(", ")}`, 400)
  if (file.size > MAX) return fail("Max 4 MB", 400)

  const name = file.name.slice(0, -(ext.length + 1)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "file"
  const path = `public/${dir}/${name}.${ext}`

  // Overwriting an existing file needs its sha.
  const existing = await github(path, `?ref=${branch()}`)
  const sha = existing.ok ? (await existing.json()).sha : undefined

  const res = await github(path, "", {
    method: "PUT",
    body: JSON.stringify({
      message: `content: upload ${name}.${ext}`,
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
      sha,
      branch: branch(),
    }),
  })
  if (!res.ok) return fail(`GitHub: ${res.status}`, 502)
  return Response.json({ path: `/${dir}/${name}.${ext}` })
}
