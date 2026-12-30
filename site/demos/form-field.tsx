import { fieldClass, FormField } from "@/components/swank/form-field"

export default function Demo() {
  return (
    <div className="w-full max-w-xs space-y-5">
      <FormField label="Workspace name" hint="Shown to everyone you invite." required>
        {(props) => (
          <div className={fieldClass}>
            <input {...props} defaultValue="Tall Pine Studio" className="h-9 min-w-0 flex-1 bg-transparent outline-none" />
          </div>
        )}
      </FormField>
      <FormField label="Work email" error="Enter an address with an @ sign.">
        {(props) => (
          <div className={fieldClass}>
            <input {...props} defaultValue="mina.okoye" className="h-9 min-w-0 flex-1 bg-transparent outline-none" />
          </div>
        )}
      </FormField>
    </div>
  )
}
