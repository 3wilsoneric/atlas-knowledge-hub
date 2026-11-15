import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const roleFile = new URL('../content/roles/role-library.v1.json', import.meta.url)
const skillFile = new URL('../content/imports/alamoagent-skills.v1.json', import.meta.url)
const manifestFile = new URL('../content/imports/alamoagent-skills.manifest.json', import.meta.url)
const roleBytes = readFileSync(roleFile)
const skillBytes = readFileSync(skillFile)
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'))
const roles = JSON.parse(roleBytes.toString('utf8'))
const skills = JSON.parse(skillBytes.toString('utf8'))
const errors = []
const externalMissing = []
const strictSources = process.argv.includes('--strict-sources')
const workflowRoot = fileURLToPath(new URL('../', import.meta.url))

function check(condition, message) {
  if (!condition) errors.push(message)
}

function uniqueIds(items, label) {
  const ids = items.map((item) => item.id)
  check(new Set(ids).size === ids.length, `${label} IDs must be unique`)
  return new Set(ids)
}

check(roles.schemaVersion === 1 && skills.schemaVersion === 1, 'Expected schema version 1')
check(roles.revision > 0 && skills.revision > 0, 'Revisions must be positive')
check(roles.ownerApplication === 'workflow', 'Workflow must own the role library')
check(skills.ownerApplication === 'alamoagent', 'AlamoAgent must own the imported skill designs')
check(roles.status === 'draft-authoring-library' && skills.status === 'draft-authoring-library', 'Both libraries must remain draft')
check(skills.executionEnabled === false, 'Skill import must not enable execution')
check(roles.roles.length === 16, 'Expected 16 role families')
const workflows = roles.roles.flatMap(role => role.workflows)
check(workflows.length === 62, 'Expected 60 existing and two data-function workflow drafts')
uniqueIds(workflows, 'Workflow')
check(skills.skills.length === 40, 'Expected 40 skill designs')
check(skills.skills.filter((skill) => skill.implementation === 'local-synthetic').length === 5, 'Expected five local-synthetic skills')
check(skills.skills.filter((skill) => skill.implementation === 'design-only').length === 35, 'Expected 35 design-only skills')
const skillDigest = createHash('sha256').update(skillBytes).digest('hex')
check(manifest.schemaVersion === 1 && manifest.sourceApplication === 'alamoagent', 'Invalid skill import manifest')
check(manifest.sourceRevision === skills.revision && manifest.sourceUpdated === skills.updated, 'Skill snapshot version differs from manifest')
check(manifest.sha256 === skillDigest, 'Skill snapshot digest differs from pinned import manifest')

const roleIds = uniqueIds(roles.roles, 'Role')
const skillIds = uniqueIds(skills.skills, 'Skill')
const appIds = uniqueIds(roles.applications, 'Application')
const roleSourceIds = new Set(Object.keys(roles.sources))
const skillSourceIds = new Set(Object.keys(skills.sources))

for (const [id, source] of Object.entries(roles.sources)) {
  check(!source.path.startsWith('/'), `Role source path must be repo-relative: ${id}`)
  if (!existsSync(resolve(workflowRoot, source.path))) {
    if (source.path.startsWith('../') && !strictSources) externalMissing.push(`${id} (${source.path})`)
    else errors.push(`Missing role source path: ${id} (${source.path})`)
  }
}

for (const role of roles.roles) {
  check(['source-supported-role-family', 'inferred-role-split'].includes(role.grounding), `Unknown grounding: ${role.id}`)
  check(role.reviewStatus === 'draft-not-reviewed', `Role is not draft: ${role.id}`)
  for (const id of role.applications) check(appIds.has(id), `Unknown app ${id} in role ${role.id}`)
  for (const id of role.sources) check(roleSourceIds.has(id), `Unknown source ${id} in role ${role.id}`)
  for (const id of role.sharedSkillIds) check(skillIds.has(id), `Unknown shared skill ${id} in role ${role.id}`)
  for (const workflow of role.workflows) {
    check(['source-supported', 'inferred'].includes(workflow.grounding), `Unknown workflow grounding: ${workflow.id}`)
    for (const id of workflow.handoffTo) check(roleIds.has(id), `Unknown handoff role ${id} in ${workflow.id}`)
    for (const id of workflow.skillIds) check(skillIds.has(id), `Unknown skill ${id} in ${workflow.id}`)
    for (const source of workflow.sourceEvidence ?? []) {
      // Evidence is an exact historical quotation, including earlier product names.
      check(typeof source.excerpt === 'string' && createHash('sha256').update(source.excerpt).digest('hex') === source.excerptSha256,
        `Retained source quotation changed: ${workflow.id} / ${source.path}`)
    }
  }
}

for (const skill of skills.skills) {
  check(skill.reviewStatus === 'draft-not-reviewed', `Skill is not draft: ${skill.id}`)
  check(['local-synthetic', 'design-only'].includes(skill.implementation), `Unknown implementation: ${skill.id}`)
  check(skill.activation === 'not-enabled-by-library', `Skill unexpectedly enabled: ${skill.id}`)
  check(skill.evaluationCases.length >= 3, `Skill needs at least three proposed evaluation cases: ${skill.id}`)
  for (const id of skill.ownerRoleIds) check(roleIds.has(id), `Unknown owner role ${id} in skill ${skill.id}`)
  for (const id of skill.applications) check(appIds.has(id), `Unknown app ${id} in skill ${skill.id}`)
  for (const id of skill.sources) check(skillSourceIds.has(id), `Unknown source ${id} in skill ${skill.id}`)
}

if (errors.length) {
  for (const error of errors) process.stderr.write(`- ${error}\n`)
  process.exitCode = 1
} else {
  const roleDigest = createHash('sha256').update(roleBytes).digest('hex')
  process.stdout.write(`Libraries OK: Workflow roles rev ${roles.revision} (${roles.roles.length} roles, ${workflows.length} workflows) SHA-256 ${roleDigest}; AlamoAgent skill snapshot rev ${skills.revision} (${skills.skills.length} skills) SHA-256 ${skillDigest}\n`)
  if (externalMissing.length) process.stdout.write(`External source files unavailable (${externalMissing.length}); rerun with --strict-sources to require sibling checkouts:\n${externalMissing.map((item) => `- ${item}`).join('\n')}\n`)
}
