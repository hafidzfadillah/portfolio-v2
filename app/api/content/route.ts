// Admin API: reads/writes content/site.json in the GitHub repo. A commit triggers the Vercel redeploy.
import { branch, fail, github, guard } from "@/lib/admin"

export const dynamic = "force-dynamic"

const FILE = "content/site.json"
const SECTIONS = ["nav", "projects", "experience", "skills", "recognition", "certifications"]

export async function GET(req: Request) {
  const denied = guard(req)
  if (denied) return denied
  const res = await github(FILE, `?ref=${branch()}`)
  if (!res.ok) return fail(`GitHub: ${res.status}`, 502)
  const file = await res.json()
  return Response.json({ data: JSON.parse(Buffer.from(file.content, "base64").toString()), sha: file.sha })
}

export async function PUT(req: Request) {
  const denied = guard(req)
  if (denied) return denied
  const { data, sha } = await req.json()
  // Reject shapes that would break the build.
  if (!data?.site || typeof data.site !== "object" || !SECTIONS.every((k) => Array.isArray(data[k]))) {
    return fail("Invalid content shape", 400)
  }
  const res = await github(FILE, "", {
    method: "PUT",
    body: JSON.stringify({
      message: "content: update via admin",
      content: Buffer.from(JSON.stringify(data, null, 2) + "\n").toString("base64"),
      sha,
      branch: branch(),
    }),
  })
  if (!res.ok) {
    // 409/422 = file changed since it was loaded.
    return fail(res.status === 409 || res.status === 422 ? "Content changed elsewhere. Reload and retry." : `GitHub: ${res.status}`, 502)
  }
  const out = await res.json()
  return Response.json({ sha: out.content.sha })
}
