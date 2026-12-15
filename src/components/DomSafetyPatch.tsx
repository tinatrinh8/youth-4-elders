'use client'

import { useEffect } from 'react'

/**
 * Browser translation / extensions often wrap React text nodes in <font>,
 * which makes React's removeChild/insertBefore throw NotFoundError.
 * Patch once so mismatched parents are a no-op instead of a crash.
 * @see https://martijnhols.nl/blog/everything-about-google-translate-crashing-react
 */
export default function DomSafetyPatch() {
  useEffect(() => {
    if (typeof Node === 'undefined') return
    const proto = Node.prototype
    if ((proto as NodePrototypePatched).__y4eDomPatch) return

    const originalRemoveChild = proto.removeChild
    proto.removeChild = function <T extends Node>(child: T): T {
      if (child.parentNode !== this) {
        return child
      }
      return originalRemoveChild.call(this, child) as T
    }

    const originalInsertBefore = proto.insertBefore
    proto.insertBefore = function <T extends Node>(newNode: T, referenceNode: Node | null): T {
      if (referenceNode && referenceNode.parentNode !== this) {
        return newNode
      }
      return originalInsertBefore.call(this, newNode, referenceNode) as T
    }

    ;(proto as NodePrototypePatched).__y4eDomPatch = true
  }, [])

  return null
}

type NodePrototypePatched = typeof Node.prototype & { __y4eDomPatch?: boolean }
