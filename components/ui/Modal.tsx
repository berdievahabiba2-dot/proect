import Icon, { IconName } from "./Icon";

export default function Modal({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
      <div role="dialog" aria-modal="true" className={`max-h-[90vh] w-full overflow-y-auto rounded-xl bg-white shadow-xl shadow-slate-900/10 ${wide ? "max-w-[720px]" : "max-w-[520px]"}`}>
        {children}
      </div>
    </div>
  );
}

type HeaderProps = {
  title: string;
  subtitle?: string;
  icon?: IconName;
  iconColor?: string;
  onClose?: () => void;
};

export function ModalHeader({ title, subtitle, icon, iconColor = "bg-brand-50 text-brand-600", onClose }: HeaderProps) {
  return (
    <div className="flex items-start gap-3.5 border-b border-line px-6 py-5">
      {icon && (
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${iconColor}`}>
          <Icon name={icon} size={22} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        {subtitle && <p className="mt-1 text-[13px] text-slate-500">{subtitle}</p>}
      </div>
      <button type="button" aria-label="Close" onClick={onClose} className="icon-btn">
        <Icon name="x" />
      </button>
    </div>
  );
}

export function ModalFooter({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line bg-slate-50 px-6 py-4">{children}</div>;
}