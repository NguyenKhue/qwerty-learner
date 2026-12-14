import type { RolePlayService } from '../roleplay/service'
import { audioOf, bad, durationOf, idOf, mimeTypeOf } from './audioArgs'
import type { Ctx, Handler } from './support'
import { ProcedureError, argInteger, argObject, argString } from './support'
import type { ProcedureName } from '@/core/contract'
import type { RolePlayRole, RolePlayScenario, RolePlaySide, RolePlayStartInput, RolePlayTurnInput } from '@/core/contract/rolePlay'

const MAX_TEXT_LENGTH = 2000
const MAX_ITEMS = 20

function textOf(value: unknown, name: string): string {
  if (typeof value !== 'string' || value.trim() === '') bad(`${name} must be a non-empty string`)
  if (value.length > MAX_TEXT_LENGTH) bad(`${name} must be at most ${MAX_TEXT_LENGTH} characters`)
  return value
}

function textsOf(value: unknown, name: string): string[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_ITEMS) bad(`${name} must be a list of 1 to ${MAX_ITEMS} strings`)
  return value.map((item, i) => textOf(item, `${name}[${i}]`))
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function roleOf(value: unknown, name: string): RolePlayRole {
  if (!isRecord(value)) bad(`${name} must be a role card`)
  if (typeof value.starts !== 'boolean') bad(`${name}.starts must be true or false`)
  return {
    label: textOf(value.label, `${name}.label`),
    name: textOf(value.name, `${name}.name`),
    goal: textOf(value.goal, `${name}.goal`),
    card: textOf(value.card, `${name}.card`),
    rules: textsOf(value.rules, `${name}.rules`),
    starts: value.starts,
  }
}

function scenarioOf(value: unknown): RolePlayScenario {
  if (!isRecord(value)) bad('scenario must be the role-play block')
  if (!Array.isArray(value.roles) || value.roles.length !== 2) bad('scenario.roles must be the two role cards')
  const roles: [RolePlayRole, RolePlayRole] = [roleOf(value.roles[0], 'scenario.roles[0]'), roleOf(value.roles[1], 'scenario.roles[1]')]
  if (roles.filter((role) => role.starts).length !== 1) bad('exactly one role card must start the conversation')
  return {
    title: textOf(value.title, 'scenario.title'),
    scene: textOf(value.scene, 'scenario.scene'),
    phrases: textsOf(value.phrases, 'scenario.phrases'),
    roles,
  }
}

function sideOf(value: unknown): RolePlaySide {
  if (value !== 'a' && value !== 'b') bad("learnerRole must be 'a' or 'b'")
  return value
}

function startInputOf(args: unknown[]): RolePlayStartInput {
  const raw = argObject(args, 0, 'input')
  return {
    lessonId: idOf(raw.lessonId, 'lessonId'),
    rolePlayId: idOf(raw.rolePlayId, 'rolePlayId'),
    learnerRole: sideOf(raw.learnerRole),
    scenario: scenarioOf(raw.scenario),
  }
}

function turnInputOf(args: unknown[]): RolePlayTurnInput {
  const raw = argObject(args, 0, 'input')
  return {
    sessionId: idOf(raw.sessionId, 'sessionId'),
    audioBase64: audioOf(raw.audioBase64),
    mimeType: mimeTypeOf(raw.mimeType),
    durationMs: durationOf(raw.durationMs),
  }
}

function turnIndexOf(args: unknown[]): number {
  const index = argInteger(args, 1, 'turnIndex')
  if (index < 0) bad('turnIndex must be 0 or more')
  return index
}

function serviceOf(ctx: Ctx): RolePlayService {
  if (!ctx.rolePlay) throw new ProcedureError('INTERNAL', 'Role-plays are not available on this server')
  return ctx.rolePlay
}

const sessionIdOf = (args: unknown[]) => idOf(argString(args, 0, 'sessionId'), 'sessionId')

export const handlers: Partial<Record<ProcedureName, Handler>> = {
  'roleplay.start': (ctx, args) => serviceOf(ctx).start(startInputOf(args)),
  'roleplay.turn': (ctx, args) => serviceOf(ctx).turn(turnInputOf(args)),
  'roleplay.undo': (ctx, args) => serviceOf(ctx).undo(sessionIdOf(args)),
  'roleplay.finish': (ctx, args) => serviceOf(ctx).finish(sessionIdOf(args)),
  'roleplay.sessions': (ctx, args) => serviceOf(ctx).sessions(idOf(argString(args, 0, 'lessonId'), 'lessonId')),
  'roleplay.audio': (ctx, args) => serviceOf(ctx).audio(sessionIdOf(args), turnIndexOf(args)),
}
