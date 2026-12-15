# UseEffectDemo — Flow Diagram

## Overall component flow

```
                    ┌─────────────────────────┐
                    │    UseEffectDemo mounts │
                    └───────────┬─────────────┘
                                │
              ┌─────────────────┼──────────────────┐
              ▼                 ▼                  ▼
     ┌────────────────┐ ┌───────────────┐ ┌──────────────────┐
     │  Practice 1    │ │  Practice 2   │ │  Practice 3      │
     │  ChatRoom      │ │  Pointer dot  │ │  Welcome (image) │
     │  effect        │ │  effect       │ │  effect          │
     └───────┬────────┘ └───────┬───────┘ └────────┬─────────┘
             │                  │                  │
             │        runs once on mount []        │  runs when Welcome mounts
             ▼                  ▼                  ▼
   connect(serverURL,    window.addEvent    FadeAnimation(node)
   roomId)               Listener(           .start(1000)
                         'pointermove')           │
             │                  │                 ▼
             │                  │         requestAnimationFrame
             │                  │         loop → opacity 0 → 1
             │                  │                  │
             ▼                  ▼                  ▼
        console:          console:           image fades in
        "Connecting..."   (no log)
```

## Effect lifecycle — the universal pattern all three share

```
   ┌──────────┐
   │  MOUNT   │──────────────────────┐
   └────┬─────┘                      │
        │                            │
        ▼                            │
   ┌──────────┐                      │
   │  SETUP   │  connect()           │
   │  runs    │  addEventListener()  │
   │          │  animation.start()   │
   └────┬─────┘                      │
        │                            │
        │  deps changed?             │
        │  [roomId, serverURL]       │
        ▼                            │
   ┌──────────┐                      │
   │ CLEANUP  │  disconnect()        │
   │ runs     │  removeEventListener │
   │ FIRST    │  animation.stop()    │
   └────┬─────┘                      │
        │                            │
        └────────► setup runs again ─┘
                     (new values)
        │
   ┌────▼──────┐
   │  UNMOUNT  │  show = false
   └────┬──────┘
        │
        ▼
   ┌──────────┐
   │ CLEANUP  │  final disconnect /
   │ (once)   │  removeListener / stop
   └──────────┘
```

## Show/Hide button flow

```
click "Show"                     click "Hide"
setShow1(true)                   setShow1(false)
     │                                │
     ▼                                ▼
{show1 && <Welcome/>}          Welcome UNMOUNTS
Welcome MOUNTS                 cleanup: animation.stop()
     │                                │
     ▼                                ▼
effect runs → start(1000)      img removed from DOM
img fades in 0 → 1             (frame loop cancelled)
     │
     └────► click Show again → REMOUNT → effect re-runs → fade REPLAYS
```

## StrictMode dev behavior (why you see double logs)

```
Normal mount:        setup ──────────────────► cleanup (unmount)

StrictMode mount:    setup ──► cleanup ──► setup ──────► cleanup (unmount)
                          └─ intentional double-check, dev only
```

## Dependency array cheat sheet

- `[]` → setup once, cleanup on unmount (pointer, animation)
- `[roomId, serverURL]` → cleanup + setup *every time* either changes (chat)
