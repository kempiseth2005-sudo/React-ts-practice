import { useState } from 'react'
import type { ComponentType } from 'react'
import UseStateDemo from './demos/UseState/UseStateDemo'
import UseEffectDemo from './demos/UseEffect/UseEffectDemo'
import './App.css'
import UseRefDemo from './demos/useRef/useRef'
import DOM_ref from './demos/useRef/DOM with ref/DOM_ref'
import UseMemoDemo from './demos/UseMemo/useMemo'
import Fragment from './components/Fragment/fragment'
import fragmentId from './components/Fragment/fragmentId'
import ClickbleFragment from './components/Fragment/ClickbleFragment'
import FormFieldDemo from './components/Fragment/formField'
import ScrollableSectionDemo from './components/Fragment/ScrollableSection'
import VisibleGroupDemo from './components/Fragment/VisibleGroup'

// To add a new hook demo: create the file in src/demos/, import it, add an entry here.
const demos = [
  { label: 'useState', Component: UseStateDemo },
  { label: 'useEffect', Component: UseEffectDemo },
  { label: 'useRef', Component: UseRefDemo },
  { label: 'DOM with ref', Component: DOM_ref},
  { label: 'useMemo', Component: UseMemoDemo },
  { label: 'Fragment', Component: Fragment },
  { label: 'FragmentId', Component: fragmentId },
  { label: 'ClickbleFragment', Component: ClickbleFragment },
  {label: 'FormField', Component: FormFieldDemo},
  {label: 'ScrollableSection', Component: ScrollableSectionDemo},
  {label: 'VisibleGroup', Component: VisibleGroupDemo},

] satisfies { label: string; Component: ComponentType }[]


type DemoLabel = (typeof demos)[number]['label']

const App = () => {
  const [active, setActive] = useState<DemoLabel>('useState')
  const ActiveDemo = demos.find((d) => d.label === active)?.Component ?? UseStateDemo

  return (
    <div className="app">
      <h1>React Practice</h1>

      <nav className="demo-nav">
        {demos.map(({ label }) => (
          <button
            key={label}
            className={label === active ? 'active' : ''}
            onClick={() => setActive(label)}
          >
            {label}
          </button>
        ))}
      </nav>

      <ActiveDemo />
    </div>
  )
}

export default App
