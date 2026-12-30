"use client"

/**
 * CONNECT YOUR SIGN-IN HERE.
 *
 * THIS IS NOT REAL SECURITY. Any email and any password get in, and passwords are not
 * checked, sent or saved. It only makes the screens work. Replace the functions below
 * with your sign-in service, and check the session on your server for every page and
 * every request that shows private data.
 */
import * as React from "react"

import { pretend, sample } from "@/lib/saas/api"

export type Session = { name: string; email: string; /** False until the first steps are done. */ ready: boolean }

const key = "saas-sample-session"
const listeners = new Set<() => void>()
let text: string | null | undefined
let session: Session | null = null

function current() {
  if (text === undefined) {
    try {
      text = localStorage.getItem(key)
    } catch {
      text = null
    }
    session = text ? (JSON.parse(text) as Session) : null
  }
  return session
}

function save(next: Session | null) {
  session = next
  text = next ? JSON.stringify(next) : null
  try {
    if (text) localStorage.setItem(key, text)
    else localStorage.removeItem(key)
  } catch {
    // Storage can be blocked. The sign-in then lasts until the page reloads.
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  // Signing out in one tab signs out the others.
  const other = (event: StorageEvent) => {
    if (event.key !== key) return
    text = undefined
    listener()
  }
  listeners.add(listener)
  addEventListener("storage", other)
  return () => {
    listeners.delete(listener)
    removeEventListener("storage", other)
  }
}

/** Undefined while the page starts, null when nobody is signed in. */
export const useSession = () => React.useSyncExternalStore<Session | null | undefined>(subscribe, current, () => undefined)

export const auth = {
  /** Throw an Error with a message to show above the form. */
  async signIn(email: string, password: string) {
    void password // Never checked in the sample.
    await pretend()
    const known = sample.person()
    const name = known.email === email ? known.name : nameFrom(email)
    sample.open({ name, email }, false)
    save({ name, email, ready: true })
  },
  async signUp(name: string, email: string, password: string) {
    void password
    await pretend()
    sample.open({ name, email }, true)
    save({ name, email, ready: false })
  },
  /** Say the same thing whether or not the account exists, so nobody can test for addresses. */
  async sendReset(email: string) {
    void email
    await pretend()
  },
  async resetPassword(password: string) {
    void password
    await pretend()
  },
  async signOut() {
    save(null)
  },
  /** Call it when the first steps are done, or when the name or email changes. */
  update(change: Partial<Session>) {
    const now = current()
    if (now) save({ ...now, ...change })
  },
}

const nameFrom = (email: string) =>
  email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ") || "You"
